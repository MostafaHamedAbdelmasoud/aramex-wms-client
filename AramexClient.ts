import axios, { AxiosInstance, AxiosError } from 'axios'
const settings = require('../../utils/settings')
const Sentry = require('@sentry/node')
import { ApiResponse, AramexApiError } from './types'
import { AramexLogService } from './AramexLogService'

// ============================================================================
// Helpers
// ============================================================================

const SENSITIVE_FIELDS = ['password', 'token', 'ssa_password', 'ssa_token', 'auth']

function sanitizeForLogging(obj: any): any {
	if (obj === null || obj === undefined || typeof obj !== 'object') return obj
	const sanitized = Array.isArray(obj) ? [...obj] : { ...obj }
	for (const key in sanitized) {
		if (SENSITIVE_FIELDS.some((f) => key.toLowerCase().includes(f))) {
			sanitized[key] = '***'
		} else {
			sanitized[key] = sanitizeForLogging(sanitized[key])
		}
	}
	return sanitized
}

function log(level: 'info' | 'warn' | 'error', message: string, data?: any): void {
	const prefix = `[ARAMEX ${level.toUpperCase()}] ${new Date().toISOString()}`
	data !== undefined
		? console.log(prefix, message, sanitizeForLogging(data))
		: console.log(prefix, message)
}

// ============================================================================
// Circuit Breaker
// ============================================================================

class CircuitBreaker {
	private failures = 0
	private successes = 0
	private state: 'closed' | 'open' | 'half-open' = 'closed'
	private lastFailureTime = 0
	private readonly failureThreshold: number
	private readonly recoveryTimeout: number
	private readonly successThreshold: number

	constructor(
		failureThreshold = settings.aramex.circuitBreakerFailureThreshold,
		recoveryTimeout = settings.aramex.circuitBreakerRecoveryTimeout,
		successThreshold = settings.aramex.circuitBreakerSuccessThreshold
	) {
		this.failureThreshold = failureThreshold
		this.recoveryTimeout = recoveryTimeout
		this.successThreshold = successThreshold
	}

	async execute<T>(fn: () => Promise<T>): Promise<T> {
		if (this.state === 'open') {
			if (Date.now() - this.lastFailureTime > this.recoveryTimeout) {
				this.state = 'half-open'
				log('info', 'Circuit breaker transitioning to half-open')
			} else {
				throw new AramexApiError(
					'Circuit breaker is open',
					undefined,
					'Service temporarily unavailable'
				)
			}
		}
		try {
			const result = await fn()
			this._onSuccess()
			return result
		} catch (error) {
			this._onFailure()
			throw error
		}
	}

	private _onSuccess() {
		this.failures = 0
		if (this.state === 'half-open') {
			this.successes++
			if (this.successes >= this.successThreshold) {
				this.state = 'closed'
				this.successes = 0
				log('info', 'Circuit breaker closed - service recovered')
			}
		}
	}

	private _onFailure() {
		this.failures++
		this.lastFailureTime = Date.now()
		if (this.state === 'half-open') {
			this.state = 'open'
			this.successes = 0
			log('warn', 'Circuit breaker opened due to failure in half-open state')
		} else if (this.failures >= this.failureThreshold) {
			this.state = 'open'
			log('warn', `Circuit breaker opened after ${this.failures} failures`)
		}
	}

	getState() {
		return this.state
	}
}

// ============================================================================
// AramexClient
// ============================================================================

export interface StoreAramexCredentials {
	facility?: string | null
	storer?: string | null
	username?: string | null
	password?: string | null
	token?: string | null
	base_url?: string | null
}

export class AramexClient {
	private axiosInstance: AxiosInstance
	private circuitBreaker: CircuitBreaker
	private logService: AramexLogService
	readonly countryCode2: string | null
	readonly config: {
		baseURL: string
		facility: string
		storer: string
		username: string
		password: string
		ssaToken: string
		[key: string]: any
	}

	constructor(
		countryCode2?: string | null,
		storeCredentials?: StoreAramexCredentials | null
	) {
		this.circuitBreaker = new CircuitBreaker()
		this.logService = new AramexLogService()
		this.countryCode2 = countryCode2 ? countryCode2.toUpperCase() : null

		const base = settings.aramex
		this.config = storeCredentials
			? {
				...base,
				...(storeCredentials.facility ? { facility: storeCredentials.facility } : {}),
				...(storeCredentials.storer   ? { storer:   storeCredentials.storer   } : {}),
				...(storeCredentials.username ? { username: storeCredentials.username } : {}),
				...(storeCredentials.password ? { password: storeCredentials.password } : {}),
				...(storeCredentials.token    ? { ssaToken: storeCredentials.token    } : {}),
				...(storeCredentials.base_url ? { baseURL:  storeCredentials.base_url } : {}),
			}
			: base

		this.axiosInstance = axios.create({
			baseURL: this.config.baseURL,
			headers: { 'Content-Type': 'application/json' },
			auth: {
				username: this.config.username,
				password: this.config.password,
			},
		})

		this.axiosInstance.interceptors.response.use(
			(response) => {
				log('info', `API Response: ${response.config.method?.toUpperCase()} ${response.config.url}`, {
					status: response.status,
					data: response.data,
				})
				return response
			},
			(error: AxiosError) => {
				log('error', `API Error: ${error.config?.method?.toUpperCase()} ${error.config?.url}`, {
					status: error.response?.status,
					data: error.response?.data,
					message: error.message,
				})

				if (error.response) {
					throw new AramexApiError(
						`Aramex API Error: ${error.response.status} ${error.response.statusText}`,
						error.response.status,
						error.response.data
					)
				} else if (error.request) {
					throw new AramexApiError(
						'Aramex API Error: No response received from server',
						undefined,
						{ message: error.message, code: error.code }
					)
				} else {
					throw new AramexApiError(`Aramex API Error: ${error.message}`)
				}
			}
		)
	}

	async post<T = any>(
		endpoint: string,
		payload: object,
		options: { retries?: number } = {}
	): Promise<ApiResponse<T>> {
		const maxRetries = options.retries ?? settings.aramex.retries
		const startTime = Date.now()
		const transactionId =
			(payload as any).ApplicationHeader?.TransactionID ??
			(payload as any).SO?.ApplicationHeader?.TransactionID

		const logId = await this.logService.createOutboundLog({
			endpoint,
			method: 'POST',
			headers: this.axiosInstance.defaults.headers,
			payload,
			transactionId,
			countryCode: this.countryCode2 || undefined,
		})

		let logUpdated = false

		try {
			return await this.circuitBreaker.execute(async () => {
				let lastError: Error | undefined

				for (let attempt = 0; attempt <= maxRetries; attempt++) {
					try {
						log('info', `Attempt ${attempt + 1}/${maxRetries + 1} to ${endpoint}`)
						const response = await this.axiosInstance.post(endpoint, payload)

						await this.logService.updateOutboundLog(logId, {
							responseStatus: response.status,
							responseBody: response.data,
							attempts: attempt + 1,
							durationMs: Date.now() - startTime,
						})
						logUpdated = true

						return { success: true, data: response.data, transactionId }
					} catch (error) {
						lastError = error as Error
						log('warn', `Attempt ${attempt + 1} failed for ${endpoint}`, {
							error: (error as Error).message,
						})

						if (
							attempt === maxRetries ||
							(error instanceof AramexApiError &&
								error.statusCode &&
								error.statusCode < 500)
						) {
							await this.logService.updateOutboundLog(logId, {
								error: {
									message: (error as Error).message,
									statusCode: (error as AramexApiError).statusCode,
									responseData: (error as AramexApiError).responseData,
								},
								attempts: attempt + 1,
								durationMs: Date.now() - startTime,
							})
							logUpdated = true
							throw error
						}

						const delay = settings.aramex.retryDelay * Math.pow(2, attempt)
						log('info', `Retrying ${endpoint} in ${delay}ms`)
						await new Promise((resolve) => setTimeout(resolve, delay))
					}
				}

				throw lastError!
			})
		} catch (error) {
			const isCircuitOpen =
				error instanceof AramexApiError && error.message === 'Circuit breaker is open'

			if (!logUpdated) {
				await this.logService.updateOutboundLog(logId, {
					error: {
						message: (error as Error).message,
						circuitBreakerState: this.circuitBreaker.getState(),
						...(isCircuitOpen ? { blockedByCircuitBreaker: true } : {}),
					},
					attempts: 0,
					durationMs: Date.now() - startTime,
				}).catch((logErr: any) =>
					log('error', `Failed to update outbound log ${logId}`, { error: logErr.message })
				)
			}

			Sentry.captureException(error, {
				level: isCircuitOpen ? 'fatal' : 'error',
				tags: {
					endpoint,
					transactionId: transactionId || undefined,
					countryCode: this.countryCode2 || undefined,
					circuitBreakerState: this.circuitBreaker.getState(),
					outboundLogId: String(logId),
				},
				extra: {
					payload: sanitizeForLogging(payload),
					durationMs: Date.now() - startTime,
				},
			})

			throw error
		}
	}

	async healthCheck(): Promise<boolean> {
		try {
			await this.axiosInstance.get('/health-check', {
				timeout: 5000,
				validateStatus: () => true,
			})
			return true
		} catch {
			return false
		}
	}

	getCircuitBreakerState(): 'closed' | 'open' | 'half-open' {
		return this.circuitBreaker.getState()
	}
}
