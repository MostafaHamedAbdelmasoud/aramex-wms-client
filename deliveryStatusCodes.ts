/**
 * Aramex Delivery Status Codes
 * Based on API_UpdateCods documentation
 *
 * These codes are sent via the delivery status webhook to indicate
 * the current state of a shipment.
 */

// Status code to description mapping
export const AramexDeliveryStatusCodes: Record<string, string> = {
	// Processing & Origin
	SH001: 'Under processing at operations facility',
	SH014: 'Record created',
	SH047: 'Received at Origin Facility',
	SH203: 'Record Created',
	SH406: 'Received at Origin Facility',

	// Pickup
	SH006: 'Picked Up From Shipper',
	SH012: 'Picked Up From Shipper',
	SH308: 'Pickup Scheduled',
	SH312: 'Pickup Re-Scheduled',
	SH313: 'Pickup Cancelled',
	SH314: 'Pickup Completed',

	// In Transit
	SH022: 'Departed Operations facility – In Transit',
	SH073: 'Shipment Forwarded to Beyond/Remote Area Sorting Location',
	SH077: 'Forwarded to Aramex office',
	SH110: 'Forwarded to Delivery Office',
	SH252: 'Shipment Forwarded to Beyond/Remote Area Sorting Location',
	SH272: 'Forwarded to Final Destination',

	// Out for Delivery
	SH003: 'Out for Delivery',
	SH004: 'Out for Delivery - Partial',
	SH273: 'Delivery Scheduled',
	SH513: 'Shipment Delivery Auto-scheduled',

	// Delivered
	SH005: 'Delivered',
	SH154: 'Delivered - Partial Delivery',
	SH234: 'Shipment is Delivered in Letter Box',
	SH597: 'Delivered at Doorstep',

	// Attempted Delivery / On Hold
	SH008: 'Shipment on Hold',
	SH033: 'Attempted Delivery',
	SH043: 'Delay - Delivery Rescheduled',
	SH044: 'Delay - Delivery Rescheduled',
	SH076: 'Situation Update',
	SH160: 'Under processing at operations facility',
	SH162: 'Delay',
	SH275: 'On Hold - Operations Facility',
	SH294: 'On Hold - Attempting to Contact Customer',
	SH375: 'On Hold - Awaiting Correct Delivery Address',
	SH376: 'Delay - Delivery Rescheduled for Next Business Day',
	SH410: 'Customer contact Attempts Completed',
	SH498: 'Customer Contact Attempts Completed - Pending Return to Shipper',

	// Address Updates
	SH070: 'Redirected to New Delivery Address',
	SH295: 'Delivery Address Corrected',
	SH296: 'Delivery Address Corrected',

	// Customs
	SH041: 'Cleared from Customs',
	SH156: 'Held in Customs - Pending Clearance',
	SH158: 'Held in Customs - Pending Clearance',
	SH163: 'On Hold - Pending Customs Value Confirmation',
	SH280: 'Confiscated by Customs Authorities',
	SH281: 'Customs Documents Out for Delivery',
	SH540: 'Shipment arrived / Clearance In Progress',
	SH542: 'Clearance Process Pending - Value Verification',
	SH543: 'Clearance Completed / Awaiting gate pass',
	SH544: 'Clearance Process Pending - Incomplete Information',
	SH546: 'Clearance Process Pending - Incomplete Information',
	SH547: 'Clearance Process Pending - Incomplete Information',
	SH548: 'Clearance In Progress',
	SH549: 'Clearance In Progress - Awaiting Duty and Tax Payment',

	// Returns
	SH069: 'Returned to Shipper',
	SH407: 'Returned to Shipper',
	SH559: 'Shipment Returned to Shipper',

	// Customer Collection / Locker / Drop-off
	SH164: 'Shipment will be prepared for Customer Collection',
	SH484: 'Shipment Delivery Method Set as Aramex Locker',
	SH491: 'SMS Reminder Sent to Pick up Shipment from Aramex Locker',
	SH493: 'Delivery Method Changed - Shipment will be Moved from Aramex Locker',
	SH494: 'Shipment Picked up by Aramex Courier from Locker',
	SH495: 'Shipment Scanned at Operations Facility',
	SH496: 'Shipment Picked up by Consignee',
	SH499: 'Shipment Held at Aramex Locker for Consignee Pick up',
	SH521: 'Shipment being prepared for Customer Collection',
	SH529: 'Shipment Delivery Method Set as Drop-off',
	SH530: 'SMS Reminder Sent to Pick up Shipment from the Drop-off location',
	SH531: 'Consignee Pickup Time Exceeded - Shipment is no Longer Available',
	SH532: 'Shipment dropped off at the drop off location',
	SH533: 'Shipment Held at the Drop off location for Consignee Pick up',
	SH534: 'Shipment Picked up from the Drop-off location',
	SH537: 'Shipment Delivery Method Set as Park and Parcel',
	SH560: 'Awaiting Customer Collection - Will Be Returned In 2 Days',
	SH577: 'Shipment Ready For Customer Pickup',

	// Communication
	SH249: 'SMS Sent to Consignee',
	SH250: 'Shipper Contacted',
	SH251: 'Third Party Customer Contacted',
	SH261: 'Consignee contacted to set delivery Address & Schedule - Email',
	SH271: 'SMS Sent to Consignee',
	SH369: 'SMS Sent to Consignee',
	SH515: 'Courier Called Customer',
	SH516: 'Customer Called Courier - Responded',
	SH556: 'Customer Contacted Successfully',
	SH578: 'WhatsApp Notification Sent to Consignee',
	SH579: 'SMS sent to Consignee',

	// Other
	SH007: 'Will be Delivered by Postal Services',
	SH034: 'Documents Delivered to Consignee/Broker for Self Clearance',
	SH035: 'Awaiting Clearance from Consignee/Broker to Arrange Delivery',
	SH071: 'Issue - Shipment will not be processed further',
	SH157: 'Unable to Forward',
	SH237: 'Please Contact Local Office to Verify Your Shipment Status',
	SH247: 'Supporting Document Returned to Shipper',
	SH299: 'Shipment Not Received from Shipper',
	SH382: 'Shipment Update',
	SH383: 'Credit Card Payment - Completed',
	SH504: 'Delivery Method Changed - Shipment is Oversize',
	SH505: 'Auto-Payment Cancelled',
	SH538: 'Delivery Review – Please contact Local Office',
	SH539: 'Delivery Review – Please contact Local Office',
	SH570: 'Identity Proof Document Attached',
	SH583: 'BIO Shipment Added To Container',
	SH584: 'BIO Shipment Removed From Container',
}

/**
 * Status categories for easier handling
 */
export enum DeliveryStatusCategory {
	PROCESSING = 'PROCESSING',
	PICKUP = 'PICKUP',
	IN_TRANSIT = 'IN_TRANSIT',
	OUT_FOR_DELIVERY = 'OUT_FOR_DELIVERY',
	DELIVERED = 'DELIVERED',
	ATTEMPTED_DELIVERY = 'ATTEMPTED_DELIVERY',
	ON_HOLD = 'ON_HOLD',
	CUSTOMS = 'CUSTOMS',
	RETURNED = 'RETURNED',
	CUSTOMER_COLLECTION = 'CUSTOMER_COLLECTION',
	COMMUNICATION = 'COMMUNICATION',
	OTHER = 'OTHER',
}

// Map status codes to categories
export const StatusCodeToCategory: Record<string, DeliveryStatusCategory> = {
	// Processing
	SH001: DeliveryStatusCategory.PROCESSING,
	SH014: DeliveryStatusCategory.PROCESSING,
	SH047: DeliveryStatusCategory.PROCESSING,
	SH203: DeliveryStatusCategory.PROCESSING,
	SH406: DeliveryStatusCategory.PROCESSING,
	SH160: DeliveryStatusCategory.PROCESSING,
	SH495: DeliveryStatusCategory.PROCESSING,

	// Pickup
	SH006: DeliveryStatusCategory.PICKUP,
	SH012: DeliveryStatusCategory.PICKUP,
	SH308: DeliveryStatusCategory.PICKUP,
	SH312: DeliveryStatusCategory.PICKUP,
	SH313: DeliveryStatusCategory.PICKUP,
	SH314: DeliveryStatusCategory.PICKUP,

	// In Transit
	SH022: DeliveryStatusCategory.IN_TRANSIT,
	SH073: DeliveryStatusCategory.IN_TRANSIT,
	SH077: DeliveryStatusCategory.IN_TRANSIT,
	SH110: DeliveryStatusCategory.IN_TRANSIT,
	SH252: DeliveryStatusCategory.IN_TRANSIT,
	SH272: DeliveryStatusCategory.IN_TRANSIT,

	// Out for Delivery
	SH003: DeliveryStatusCategory.OUT_FOR_DELIVERY,
	SH004: DeliveryStatusCategory.OUT_FOR_DELIVERY,
	SH273: DeliveryStatusCategory.OUT_FOR_DELIVERY,
	SH513: DeliveryStatusCategory.OUT_FOR_DELIVERY,

	// Delivered
	SH005: DeliveryStatusCategory.DELIVERED,
	SH154: DeliveryStatusCategory.DELIVERED,
	SH234: DeliveryStatusCategory.DELIVERED,
	SH597: DeliveryStatusCategory.DELIVERED,

	// Attempted Delivery
	SH033: DeliveryStatusCategory.ATTEMPTED_DELIVERY,
	SH043: DeliveryStatusCategory.ATTEMPTED_DELIVERY,
	SH044: DeliveryStatusCategory.ATTEMPTED_DELIVERY,
	SH376: DeliveryStatusCategory.ATTEMPTED_DELIVERY,

	// On Hold
	SH008: DeliveryStatusCategory.ON_HOLD,
	SH076: DeliveryStatusCategory.ON_HOLD,
	SH162: DeliveryStatusCategory.ON_HOLD,
	SH275: DeliveryStatusCategory.ON_HOLD,
	SH294: DeliveryStatusCategory.ON_HOLD,
	SH375: DeliveryStatusCategory.ON_HOLD,
	SH410: DeliveryStatusCategory.ON_HOLD,
	SH498: DeliveryStatusCategory.ON_HOLD,

	// Customs
	SH041: DeliveryStatusCategory.CUSTOMS,
	SH156: DeliveryStatusCategory.CUSTOMS,
	SH158: DeliveryStatusCategory.CUSTOMS,
	SH163: DeliveryStatusCategory.CUSTOMS,
	SH280: DeliveryStatusCategory.CUSTOMS,
	SH281: DeliveryStatusCategory.CUSTOMS,
	SH540: DeliveryStatusCategory.CUSTOMS,
	SH542: DeliveryStatusCategory.CUSTOMS,
	SH543: DeliveryStatusCategory.CUSTOMS,
	SH544: DeliveryStatusCategory.CUSTOMS,
	SH546: DeliveryStatusCategory.CUSTOMS,
	SH547: DeliveryStatusCategory.CUSTOMS,
	SH548: DeliveryStatusCategory.CUSTOMS,
	SH549: DeliveryStatusCategory.CUSTOMS,

	// Returned
	SH069: DeliveryStatusCategory.RETURNED,
	SH407: DeliveryStatusCategory.RETURNED,
	SH559: DeliveryStatusCategory.RETURNED,

	// Customer Collection
	SH164: DeliveryStatusCategory.CUSTOMER_COLLECTION,
	SH484: DeliveryStatusCategory.CUSTOMER_COLLECTION,
	SH491: DeliveryStatusCategory.CUSTOMER_COLLECTION,
	SH493: DeliveryStatusCategory.CUSTOMER_COLLECTION,
	SH494: DeliveryStatusCategory.CUSTOMER_COLLECTION,
	SH496: DeliveryStatusCategory.CUSTOMER_COLLECTION,
	SH499: DeliveryStatusCategory.CUSTOMER_COLLECTION,
	SH521: DeliveryStatusCategory.CUSTOMER_COLLECTION,
	SH529: DeliveryStatusCategory.CUSTOMER_COLLECTION,
	SH530: DeliveryStatusCategory.CUSTOMER_COLLECTION,
	SH531: DeliveryStatusCategory.CUSTOMER_COLLECTION,
	SH532: DeliveryStatusCategory.CUSTOMER_COLLECTION,
	SH533: DeliveryStatusCategory.CUSTOMER_COLLECTION,
	SH534: DeliveryStatusCategory.CUSTOMER_COLLECTION,
	SH537: DeliveryStatusCategory.CUSTOMER_COLLECTION,
	SH560: DeliveryStatusCategory.CUSTOMER_COLLECTION,
	SH577: DeliveryStatusCategory.CUSTOMER_COLLECTION,

	// Communication
	SH249: DeliveryStatusCategory.COMMUNICATION,
	SH250: DeliveryStatusCategory.COMMUNICATION,
	SH251: DeliveryStatusCategory.COMMUNICATION,
	SH261: DeliveryStatusCategory.COMMUNICATION,
	SH271: DeliveryStatusCategory.COMMUNICATION,
	SH369: DeliveryStatusCategory.COMMUNICATION,
	SH515: DeliveryStatusCategory.COMMUNICATION,
	SH516: DeliveryStatusCategory.COMMUNICATION,
	SH556: DeliveryStatusCategory.COMMUNICATION,
	SH578: DeliveryStatusCategory.COMMUNICATION,
	SH579: DeliveryStatusCategory.COMMUNICATION,
}

/**
 * Get the description for a status code
 */
export function getStatusDescription(code: string): string {
	return AramexDeliveryStatusCodes[code] || 'Unknown status'
}

/**
 * Get the category for a status code
 */
export function getStatusCategory(code: string): DeliveryStatusCategory {
	return StatusCodeToCategory[code] || DeliveryStatusCategory.OTHER
}

/**
 * Check if the status code indicates delivery completion
 */
export function isDeliveredStatus(code: string): boolean {
	return getStatusCategory(code) === DeliveryStatusCategory.DELIVERED
}

/**
 * Check if the status code indicates return to shipper
 */
export function isReturnedStatus(code: string): boolean {
	return getStatusCategory(code) === DeliveryStatusCategory.RETURNED
}

/**
 * Check if the status code indicates the shipment is in transit
 */
export function isInTransitStatus(code: string): boolean {
	const category = getStatusCategory(code)
	return (
		category === DeliveryStatusCategory.IN_TRANSIT ||
		category === DeliveryStatusCategory.OUT_FOR_DELIVERY
	)
}

/**
 * Check if the status code indicates the shipment is on hold or has issues
 */
export function isOnHoldStatus(code: string): boolean {
	const category = getStatusCategory(code)
	return (
		category === DeliveryStatusCategory.ON_HOLD ||
		category === DeliveryStatusCategory.ATTEMPTED_DELIVERY ||
		category === DeliveryStatusCategory.CUSTOMS
	)
}