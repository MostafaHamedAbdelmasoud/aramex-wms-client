import { Request, Response, Router } from 'express'
const express = require('express')
const Sentry = require('@sentry/node')
import { AramexWebhookBase, AramexDeliveryWebhookPayload, WebhookEventType } from '../types'
import { AramexLogService } from '../AramexLogService'
import {
	validatePayloadOrThrow,
	aramexAsnWebhookSchema,
	aramexOrderWebhookSchema,
} from '../validation'

// ============================================================================
// Webhook Dispatch Interfaces
// ============================================================================

export interface WebhookHandlers {
	onASN(payload: AramexWebhookBase, logId?: number): Promise<void>
	onReturnASN(payload: AramexWebhookBase, logId?: number): Promise<void>
	onOrder(payload: AramexWebhookBase, logId?: number): Promise<void>
	onTransferInbound(payload: AramexWebhookBase, logId?: number): Promise<void>
	onTransferOutbound(payload: AramexWebhookBase, logId?: number): Promise<void>
	onPR(payload: AramexWebhookBase, logId?: number): Promise<void>
	onStock(payload: any[], stockLogId?: number, startTime?: number): Promise<void>
	onDelivery(payload: AramexDeliveryWebhookPayload, logId?: number): Promise<void>
	isReturnASN(payload: AramexWebhookBase): boolean
}

// ============================================================================
// Logging Middleware
// ============================================================================

function createLoggingMiddleware(logService: AramexLogService, countryCode: string) {
	return async (req: Request, res: Response, next: Function) => {
		// Stock updates (array format) are logged in the route handler
		if (Array.isArray(req.body)) return next()

		try {
			let eventType = 'Unknown'
			let reference: string | null = null
			let status: string | undefined
			let awb: string | undefined
			let deliveryCode: string | undefined
			let comments: string | undefined

			if (req.body?.Key && req.body?.Value) {
				eventType = 'Delivery'
				reference = req.body.Value?.OrderNumber || req.body.Key
				status = req.body.Value?.UpdateDescription || req.body.Value?.UpdateCode
				awb = req.body.Value?.WaybillNumber || req.body.Key
				deliveryCode = req.body.Value?.UpdateCode
				comments = req.body.Value?.Comments
			} else if (req.body?.dataHeader?.receiptKey) {
				eventType = 'ASN'
				reference = req.body.dataHeader.clinetSystemRef || req.body.dataHeader.receiptKey
				status = req.body.dataHeader.receiptStatus
				awb = req.body.dataHeader.returnAwb
			} else if (req.body?.dataHeader?.orderKey) {
				eventType = 'Order'
				reference = req.body.dataHeader.clinetSystemRef || req.body.dataHeader.externalOrderKey
				status = req.body.dataHeader.OrderStatus
				awb = req.body.dataHeader.AWB
			}

			const logId = await logService.createInboundLog({
				eventType,
				reference,
				status,
				awb,
				deliveryCode,
				comments,
				headers: req.headers,
				payload: req.body,
				countryCode: countryCode || undefined,
			})
			res.locals.webhookLogId = logId
		} catch (error) {
			Sentry.captureException(error, {
				tags: { route: 'aramex-webhook', function: 'loggingMiddleware' },
			})
		}

		next()
	}
}

// ============================================================================
// Router Factory
// ============================================================================

/**
 * Creates a configurable Aramex webhook router.
 *
 * @param handlers - Business logic handlers for each event type
 * @param countryCode - ISO-2 country code for log tagging (e.g. 'KW', 'SA')
 */
export function createWebhookRouter(handlers: WebhookHandlers, countryCode = ''): Router {
	const router = express.Router()
	const logService = new AramexLogService()

	router.use(express.json({ limit: '5mb' }))
	router.use(createLoggingMiddleware(logService, countryCode))

	router.post('/', async (req: Request, res: Response) => {
		const startTime = Date.now()

		try {
			console.log('[ARAMEX WEBHOOK] Received', {
				ip: req.ip,
				contentType: req.get('Content-Type'),
				timestamp: new Date().toISOString(),
			})

			if (!req.body) {
				return res.status(200).json({ status: 'error', message: 'Empty payload' })
			}

			// ── Stock update (array format) ─────────────────────────────────
			if (Array.isArray(req.body)) {
				let stockLogId: number | undefined
				try {
					stockLogId = await logService.createStockWebhookLog({
						eventType: 'Stock',
						reference: `stock-update-${req.body.length}-items`,
						headers: req.headers,
						payload: req.body,
						countryCode: countryCode || undefined,
					})
				} catch (err) {
					Sentry.captureException(err, {
						tags: { route: 'aramex-webhook', function: 'createStockWebhookLog' },
					})
				}

				await handlers.onStock(req.body, stockLogId, startTime)
				return res.status(200).json({
					status: 'success',
					message: 'Stock update received and queued',
					itemCount: req.body.length,
				})
			}

			// ── Delivery status (Key/Value format) ──────────────────────────
			if (req.body.Key && req.body.Value) {
				await handlers.onDelivery(req.body, res.locals.webhookLogId)
				return res.status(200).json({
					status: 'success',
					message: 'Delivery status received and queued',
					orderNumber: req.body.Value?.OrderNumber,
					updateCode: req.body.Value?.UpdateCode,
				})
			}

			// ── ASN / Order (dataHeader format) ─────────────────────────────
			const { dataHeader } = req.body
			if (!dataHeader) {
				return res.status(200).json({
					status: 'error',
					message: 'Missing dataHeader',
				})
			}

			let webhookData: AramexWebhookBase

			if (dataHeader.receiptKey) {
				webhookData = validatePayloadOrThrow<AramexWebhookBase>(
					req.body,
					aramexAsnWebhookSchema,
					'ASN webhook'
				)
				const ref = webhookData.dataHeader.clinetSystemRef

				if (ref?.startsWith('TR-IN-')) {
					await handlers.onTransferInbound(webhookData, res.locals.webhookLogId)
				} else if (handlers.isReturnASN(webhookData)) {
					await handlers.onReturnASN(webhookData, res.locals.webhookLogId)
				} else {
					await handlers.onASN(webhookData, res.locals.webhookLogId)
				}
			} else if (dataHeader.orderKey) {
				webhookData = validatePayloadOrThrow<AramexWebhookBase>(
					req.body,
					aramexOrderWebhookSchema,
					'Order webhook'
				)
				const ref = webhookData.dataHeader.clinetSystemRef

				if (ref?.startsWith('TR-OUT-')) {
					await handlers.onTransferOutbound(webhookData, res.locals.webhookLogId)
				} else if (ref?.startsWith('PR-')) {
					await handlers.onPR(webhookData, res.locals.webhookLogId)
				} else {
					await handlers.onOrder(webhookData, res.locals.webhookLogId)
				}
			} else {
				return res.status(200).json({
					status: 'error',
					message: 'Cannot determine webhook type',
				})
			}

			return res.status(200).json({ status: 'success' })
		} catch (error: any) {
			console.error('[ARAMEX WEBHOOK] Processing failed', {
				error: error.message,
				processingTime: Date.now() - startTime,
			})

			Sentry.captureException(error, {
				tags: { webhook: 'aramex' },
				extra: { payload: req.body },
			})

			if (res.locals.webhookLogId) {
				await logService
					.updateInboundLog(res.locals.webhookLogId, {
						processed: false,
						processingError: { message: error.message, stack: error.stack },
						processingTimeMs: Date.now() - startTime,
					})
					.catch((logErr) =>
						Sentry.captureException(logErr, {
							tags: { route: 'aramex-webhook', function: 'updateInboundLog' },
						})
					)
			}

			// Always 200 — Aramex will retry on non-200
			return res.status(200).json({
				status: 'error',
				message: 'Webhook received but processing failed',
				error: error.message,
			})
		}
	})

	return router
}
