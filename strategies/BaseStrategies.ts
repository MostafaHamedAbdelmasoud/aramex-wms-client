import {
	IFulfillmentStrategy,
	ICancelStrategy,
	IUpdateStrategy,
	IReturnStrategy,
	FulfillmentParams,
	FulfillmentResult,
	CancelParams,
	CancelResult,
	UpdateParams,
	UpdateResult,
	ReturnParams,
	ReturnResult,
} from './IStrategies'
import { aramexClientFactory } from '../AramexClientFactory'

/**
 * Base class for Aramex strategies.
 * Provides shared access to the factory and a common error wrapper.
 */
abstract class BaseAramexStrategy {
	protected factory = aramexClientFactory

	protected _wrapError(error: any, context: string): { success: false; error: string } {
		const message = error?.message || String(error)
		console.error(`[Aramex ${context}]`, message)
		return { success: false, error: message }
	}
}

// ============================================================================
// Fulfillment
// ============================================================================

export abstract class AramexFulfillmentStrategy
	extends BaseAramexStrategy
	implements IFulfillmentStrategy
{
	abstract fulfill(params: FulfillmentParams): Promise<FulfillmentResult>
}

// ============================================================================
// Cancel
// ============================================================================

export abstract class AramexCancelStrategy
	extends BaseAramexStrategy
	implements ICancelStrategy
{
	abstract cancel(params: CancelParams): Promise<CancelResult>
}

// ============================================================================
// Update
// ============================================================================

export abstract class AramexUpdateStrategy
	extends BaseAramexStrategy
	implements IUpdateStrategy
{
	abstract update(params: UpdateParams): Promise<UpdateResult>
}

// ============================================================================
// Return
// ============================================================================

export abstract class AramexReturnStrategy
	extends BaseAramexStrategy
	implements IReturnStrategy
{
	abstract processReturn(params: ReturnParams): Promise<ReturnResult>
}
