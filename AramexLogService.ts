import { prisma } from '../../utils/prisma'

export interface OutboundLogData {
	endpoint: string
	method: string
	headers?: any
	payload?: any
	transactionId?: string
	countryCode?: string
}

export interface OutboundLogUpdate {
	responseStatus?: number
	responseBody?: any
	error?: any
	attempts: number
	durationMs?: number
}

export interface InboundLogData {
	eventType: string
	reference?: string | null
	status?: string
	awb?: string
	deliveryCode?: string
	comments?: string
	headers?: any
	payload?: any
	countryCode?: string
}

export interface InboundLogUpdate {
	processed?: boolean
	processingError?: any
	processingTimeMs?: number
}

export interface StockWebhookLogData {
	eventType: string
	reference?: string
	headers?: any
	payload?: any
	countryCode?: string
}

export class AramexLogService {
	async createOutboundLog(data: OutboundLogData): Promise<number> {
		const log = await prisma.aramex_outbound_logs.create({
			data: {
				endpoint: data.endpoint,
				method: data.method,
				headers: data.headers || null,
				payload: data.payload || null,
				transaction_id: data.transactionId || null,
				country_code: data.countryCode || null,
				attempts: 1,
			},
		})
		return log.id
	}

	async updateOutboundLog(id: number, update: OutboundLogUpdate): Promise<void> {
		const data: any = { attempts: update.attempts, updated_at: new Date() }

		if (update.responseStatus !== undefined) data.response_status = update.responseStatus
		if (update.responseBody !== undefined) data.response_body = update.responseBody
		if (update.error !== undefined) data.error = update.error
		if (update.durationMs !== undefined) data.duration_ms = update.durationMs

		await prisma.aramex_outbound_logs.update({ where: { id }, data })
	}

	async createInboundLog(data: InboundLogData): Promise<number> {
		const log = await prisma.aramex_inbound_logs.create({
			data: {
				event_type: data.eventType,
				reference: data.reference || null,
				status: data.status || null,
				awb: data.awb || null,
				delivery_code: data.deliveryCode || null,
				comments: data.comments || null,
				headers: data.headers || null,
				payload: data.payload || null,
				country_code: data.countryCode || null,
			},
		})
		return log.id
	}

	async updateInboundLog(id: number, update: InboundLogUpdate): Promise<void> {
		const data: any = { updated_at: new Date() }

		if (update.processed !== undefined) data.processed = update.processed
		if (update.processingError !== undefined) data.processing_error = update.processingError
		if (update.processingTimeMs !== undefined) data.processing_time_ms = update.processingTimeMs

		await prisma.aramex_inbound_logs.update({ where: { id }, data })
	}

	async createStockWebhookLog(data: StockWebhookLogData): Promise<number> {
		const log = await prisma.aramex_stock_webhook_logs.create({
			data: {
				event_type: data.eventType,
				reference: data.reference || null,
				headers: data.headers || null,
				payload: data.payload || null,
				country_code: data.countryCode || null,
			},
		})
		return log.id
	}
}
