import { ApiResponse } from '../types'

// ============================================================================
// Shared Strategy Types
// ============================================================================

export interface StrategyResult {
	success: boolean
	error?: string
	[key: string]: any
}

// ============================================================================
// Fulfillment Strategy
// ============================================================================

export interface FulfillmentParams {
	parcelId: number
	storeId?: number | null
	countryCode2: string
	[key: string]: any
}

export interface FulfillmentResult extends StrategyResult {
	orderKey?: string
	transactionId?: string
	status?: string
}

export interface IFulfillmentStrategy {
	fulfill(params: FulfillmentParams): Promise<FulfillmentResult>
}

// ============================================================================
// Cancel Strategy
// ============================================================================

export interface CancelParams {
	parcelId: number
	storeId?: number | null
	countryCode2: string
	externalOrderKey?: string
	[key: string]: any
}

export interface CancelResult extends StrategyResult {
	cancelledKey?: string
	transactionId?: string
}

export interface ICancelStrategy {
	cancel(params: CancelParams): Promise<CancelResult>
}

// ============================================================================
// Update Strategy
// ============================================================================

export interface UpdateParams {
	parcelId: number
	storeId?: number | null
	countryCode2: string
	externalOrderKey?: string
	[key: string]: any
}

export interface UpdateResult extends StrategyResult {
	transactionId?: string
}

export interface IUpdateStrategy {
	update(params: UpdateParams): Promise<UpdateResult>
}

// ============================================================================
// Return Strategy
// ============================================================================

export interface ReturnParams {
	parcelId: number
	storeId?: number | null
	countryCode2: string
	externalOrderKey?: string
	[key: string]: any
}

export interface ReturnResult extends StrategyResult {
	asnKey?: string
	transactionId?: string
}

export interface IReturnStrategy {
	processReturn(params: ReturnParams): Promise<ReturnResult>
}
