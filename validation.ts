import * as Joi from 'joi'

// ============================================================================
// Shared Schemas
// ============================================================================

export const applicationHeaderSchema = Joi.object({
	RequestedDate: Joi.string().required(),
	RequestedSystem: Joi.string().required(),
	TransactionID: Joi.string().required(),
})

export const ssaSchema = Joi.object({
	SSA_Login: Joi.string().required(),
	SSA_Password: Joi.string().required(),
	SSA_Token: Joi.string().allow('').optional(),
})

export const userDefineDataSchema = Joi.object({
	Key: Joi.string().required(),
	Value: Joi.string().required(),
})

export const addressSchema = Joi.object({
	Address1: Joi.string().optional(),
	Address2: Joi.string().optional(),
	Address3: Joi.string().optional(),
	Address4: Joi.string().optional(),
	City: Joi.string().optional(),
	Country: Joi.string().optional(),
	Email: Joi.string().optional(),
	Name1: Joi.string().optional(),
	Name2: Joi.string().optional(),
	Name3: Joi.string().optional(),
	Name4: Joi.string().optional(),
	Postal: Joi.string().optional(),
	Ref: Joi.string().optional(),
	SerialKey: Joi.number().optional(),
	Telephone1: Joi.string().optional(),
	Telephone2: Joi.string().optional(),
	Type: Joi.string().optional(),
	WMSRef: Joi.string().optional(),
})

export const poAddressSchema = Joi.object({
	Address1: Joi.string().optional(),
	Address2: Joi.string().optional(),
	Address3: Joi.string().optional(),
	Address4: Joi.string().optional(),
	C_ID: Joi.string().optional(),
	City: Joi.string().optional(),
	Company: Joi.string().optional(),
	Contact: Joi.string().optional(),
	Contact2: Joi.string().optional(),
	Country: Joi.string().optional(),
	Email: Joi.string().optional(),
	Fax: Joi.string().optional(),
	Phone1: Joi.string().optional(),
	Phone2: Joi.string().optional(),
	Ref: Joi.string().optional(),
	State: Joi.string().optional(),
	W3W: Joi.string().optional(),
	ZipCode: Joi.string().optional(),
})

export const soAddressSchema = poAddressSchema

// ============================================================================
// InBound Schemas
// ============================================================================

export const importASNDataLineSchema = Joi.object({
	BOE: Joi.string().optional(),
	CDOrderKey: Joi.string().optional(),
	COO: Joi.string().optional(),
	DSUSR2: Joi.string().optional(),
	DSUSR3: Joi.string().optional(),
	DSUSR4: Joi.string().optional(),
	DSUSR5: Joi.string().optional(),
	D_RMA: Joi.string().optional(),
	ExternLineNo: Joi.string().required(),
	HSCODE: Joi.string().optional(),
	LinePO: Joi.string().optional(),
	Lottable02: Joi.string().optional(),
	Lottable04: Joi.string().optional(),
	Lottable05: Joi.string().optional(),
	Lottable07: Joi.string().optional(),
	Lottable08: Joi.string().optional(),
	Lottable09: Joi.string().optional(),
	Lottable10: Joi.string().optional(),
	Notes: Joi.string().optional(),
	OriginalLOT: Joi.string().optional(),
	POKEY: Joi.string().optional(),
	POLINENUMBER: Joi.string().optional(),
	PurchaseOrderDocument: Joi.string().optional(),
	PurchaseOrderLine: Joi.string().optional(),
	Qty: Joi.number().positive().required(),
	SKU: Joi.string().required(),
	UnitCost: Joi.number().min(0).required(),
	UserDate: Joi.array().items(userDefineDataSchema).optional(),
}).unknown(true)

export const importASNDataHeaderSchema = Joi.object({
	BOE: Joi.string().optional(),
	ClinetSystemRef: Joi.string().optional(),
	ClientSystemRef: Joi.string().optional(),
	Currency: Joi.string().required(),
	ExpectedDate: Joi.string().required(),
	ExterReceiptKey1: Joi.string().optional(),
	ExterReceiptKey2: Joi.string().optional(),
	Facility: Joi.string().required(),
	Forwarder: Joi.string().required(),
	HSUSR1: Joi.string().optional(),
	HSUSR2: Joi.string().optional(),
	HSUSR3: Joi.string().optional(),
	HSUSR4: Joi.string().optional(),
	HSUSR5: Joi.string().optional(),
	INCOTERMS: Joi.string().optional(),
	Notes: Joi.string().optional(),
	RMA: Joi.string().optional(),
	StorerKey: Joi.string().required(),
	Supplier: Joi.string().required(),
	TransportationMode: Joi.string().required(),
	Type: Joi.string().optional(),
	VEHICLEDATE: Joi.string().optional(),
}).unknown(true)

export const importASNSchema = Joi.object({
	ApplicationHeader: applicationHeaderSchema.required(),
	DataHeader: importASNDataHeaderSchema.required(),
	DataLines: Joi.array().items(importASNDataLineSchema).required(),
	ExtraAddresses: Joi.array().items(addressSchema).optional(),
	UserDate: Joi.array().items(userDefineDataSchema).optional(),
	SSA: ssaSchema.optional(),
})

export const inquiryASNDataHeaderSchema = Joi.object({
	ClinetSystemRef: Joi.string().optional(),
	Facility: Joi.string().required(),
	IncludeLines: Joi.boolean().required(),
	ReceiptKey: Joi.string().optional(),
	StorerKey: Joi.string().required(),
})

export const inquiryASNSchema = Joi.object({
	ApplicationHeader: applicationHeaderSchema.required(),
	DataHeader: inquiryASNDataHeaderSchema.required(),
	SSA: ssaSchema.optional(),
	UserDate: Joi.array().optional(),
})

export const updatePOHeaderDataLineSchema = Joi.object({
	AltSKU: Joi.string().optional(),
	Consignment: Joi.string().optional(),
	Descr: Joi.string().optional(),
	ExternLineNo: Joi.string().optional(),
	HSCODE: Joi.string().optional(),
	InitalPromiseDate: Joi.string().optional(),
	ManufacturerSKU: Joi.string().optional(),
	NewPromiseDate: Joi.string().optional(),
	Notes: Joi.string().optional(),
	Qty: Joi.number().optional(),
	RetailSKU: Joi.string().optional(),
	SKU: Joi.string().optional(),
	SUSR1: Joi.string().optional(),
	SUSR2: Joi.string().optional(),
	SUSR3: Joi.string().optional(),
	SUSR4: Joi.string().optional(),
	SUSR5: Joi.string().optional(),
	UnitCost: Joi.number().optional(),
	UserDate: Joi.array().optional(),
})

export const updatePOHeaderSchema = Joi.object({
	ApplicationHeader: applicationHeaderSchema.required(),
	DataHeader: Joi.object({
		BuyerAddress: poAddressSchema.optional(),
		ClinetSystemRef: Joi.string().optional(),
		Currency: Joi.string().optional(),
		EXTERNALPOKEY2: Joi.string().optional(),
		Facility: Joi.string().required(),
		INCOTERMS: Joi.string().optional(),
		Notes: Joi.string().optional(),
		POKey: Joi.string().optional(),
		POStatus: Joi.string().optional(),
		SUSR1: Joi.string().optional(),
		SUSR2: Joi.string().optional(),
		SUSR3: Joi.string().optional(),
		SUSR4: Joi.string().optional(),
		SUSR5: Joi.string().optional(),
		StorerKey: Joi.string().required(),
		SupplierAddress: poAddressSchema.optional(),
		Type: Joi.string().optional(),
	}).required(),
	DataLines: Joi.array().items(updatePOHeaderDataLineSchema).optional(),
	ExtraAddresses: Joi.array().items(addressSchema).optional(),
	SSA: ssaSchema.optional(),
	UserDate: Joi.array().optional(),
})

// ============================================================================
// OutBound Schemas
// ============================================================================

export const dataLineSOSchema = Joi.object({
	ALTSKU: Joi.string().optional(),
	ARX_ReceiptKey: Joi.string().optional(),
	COO: Joi.string().optional(),
	DSUSR2: Joi.string().optional(),
	DSUSR3: Joi.string().optional(),
	DSUSR4: Joi.string().optional(),
	DSUSR5: Joi.string().optional(),
	ExternLineNo: Joi.string().required(),
	Lottable02: Joi.string().optional(),
	Lottable04: Joi.string().optional(),
	Lottable05: Joi.string().optional(),
	Lottable07: Joi.string().optional(),
	Lottable08: Joi.string().optional(),
	Lottable09: Joi.string().optional(),
	Lottable10: Joi.string().optional(),
	MANUFACTURERSKU: Joi.string().optional(),
	Notes: Joi.string().optional(),
	PickingInstructions: Joi.string().optional(),
	Qty: Joi.number().positive().required(),
	RETAILSKU: Joi.string().optional(),
	RequiredPID: Joi.string().optional(),
	SKU: Joi.string().required(),
	SubInvoice: Joi.string().optional(),
	UnitPrice: Joi.number().min(0).optional(),
	UnitVAT: Joi.number().min(0).optional(),
	UserDate: Joi.array().optional(),
}).unknown(true)

export const importSOSchema = Joi.object({
	ApplicationHeader: applicationHeaderSchema.required(),
	DataHeader: Joi.object({
		B_Address: soAddressSchema.optional(),
		CTSService: Joi.string().optional(),
		CTSValue: Joi.string().optional(),
		C_Address: soAddressSchema.optional(),
		ClinetSystemRef: Joi.string().optional(),
		ClientSystemRef: Joi.string().optional(),
		ConsoleKey: Joi.string().optional(),
		Currency: Joi.string().required(),
		D_Address: soAddressSchema.optional(),
		ExternalOrderKey: Joi.string().optional(),
		Facility: Joi.string().required(),
		Forwarder: Joi.string().required(),
		ForwarderWayBill: Joi.string().optional(),
		FreightChargeAmount: Joi.number().optional(),
		INCOTERM: Joi.string().optional(),
		INCOTERMS: Joi.string().optional(),
		IsRDDOnline: Joi.boolean().optional(),
		Notes: Joi.string().optional(),
		PRIORITY: Joi.string().optional(),
		REFNO: Joi.string().optional(),
		REQDLVDATE: Joi.string().optional(),
		RequestedBy: Joi.string().optional(),
		SUSR5: Joi.string().optional(),
		StorerKey: Joi.string().required(),
		SuspendedIndicator: Joi.string().optional(),
		TransportationMode: Joi.string().required(),
		Type: Joi.string().required(),
	}).unknown(true).required(),
	DataLines: Joi.array().items(dataLineSOSchema).min(1).required(),
	ExtraAddresses: Joi.array().items(addressSchema).optional(),
	UserDate: Joi.array().optional(),
	SSA: ssaSchema.optional(),
})

export const inquirySOSchema = Joi.object({
	ApplicationHeader: applicationHeaderSchema.required(),
	DataHeader: Joi.object({
		AWB: Joi.string().optional(),
		ClinetSystemRef: Joi.string().optional(),
		ClientSystemRef: Joi.string().optional(),
		ExternalOrderKey: Joi.string().optional(),
		Facility: Joi.string().required(),
		IncludeLines: Joi.boolean().required(),
		LatestOnly: Joi.boolean().optional(),
		OrderKey: Joi.string().optional(),
		StorerKey: Joi.string().required(),
	}).required(),
	SSA: ssaSchema.optional(),
	UserDate: Joi.array().optional(),
})

export const editSOHeaderSchema = Joi.object({
	ApplicationHeader: applicationHeaderSchema.required(),
	ClinetSystemRef: Joi.string().optional(),
	ClientSystemRef: Joi.string().optional(),
	Facility: Joi.string().required(),
	Field: Joi.string().required(),
	StorerKey: Joi.string().required(),
	Value: Joi.string().required(),
	SSA: ssaSchema.optional(),
})

export const editSOLineSchema = Joi.object({
	ApplicationHeader: applicationHeaderSchema.required(),
	ClinetSystemRef: Joi.string().optional(),
	ClientSystemRef: Joi.string().optional(),
	Facility: Joi.string().required(),
	Line: dataLineSOSchema.required(),
	SSA: ssaSchema.optional(),
	StorerKey: Joi.string().required(),
})

export const isSOUpdateAllowedSchema = Joi.object({
	ApplicationHeader: applicationHeaderSchema.required(),
	DataHeader: Joi.object({
		AWB: Joi.string().optional(),
		ClinetSystemRef: Joi.string().optional(),
		ClientSystemRef: Joi.string().optional(),
		ExternalOrderKey: Joi.string().optional(),
		Facility: Joi.string().required(),
		IncludeLines: Joi.boolean().required(),
		LatestOnly: Joi.boolean().optional(),
		OrderKey: Joi.string().optional(),
		SOKey: Joi.string().optional(),
		StorerKey: Joi.string().required(),
	}).required(),
	SSA: ssaSchema.optional(),
	UserDate: Joi.array().optional(),
})

export const updateSOBodySchema = Joi.object({
	ApplicationHeader: applicationHeaderSchema.required(),
	DataHeader: Joi.object({
		CTSService: Joi.string().optional(),
		CTSValue: Joi.string().optional(),
		ClinetSystemRef: Joi.string().optional(),
		ClientSystemRef: Joi.string().optional(),
		Currency: Joi.string().optional(),
		D_Address: soAddressSchema.optional(),
		ExternalOrderKey: Joi.string().optional(),
		Facility: Joi.string().required(),
		Forwarder: Joi.string().optional(),
		Notes: Joi.string().optional(),
		OrderKey: Joi.string().optional(),
		REFNO: Joi.string().optional(),
		REQDLVDATE: Joi.string().optional(),
		SOKey: Joi.string().optional(),
		Status: Joi.string().optional(),
		StorerKey: Joi.string().required(),
		TransportationMode: Joi.string().optional(),
		Type: Joi.string().optional(),
	}).unknown(true).required(),
	DataLines: Joi.array().items(dataLineSOSchema).optional(),
	UserDate: Joi.array().optional(),
	CreateAfterCancelling: Joi.number().optional(),
})

// ============================================================================
// SKU Schemas
// ============================================================================

const skuDataHeaderSchema = Joi.object({
	Facility: Joi.string().required(),
	SKU: Joi.string().required(),
	StorerKey: Joi.string().required(),
	Description: Joi.string().optional(),
	Cost: Joi.number().optional(),
	Price: Joi.number().optional(),
	ManufacturerSKU: Joi.string().optional(),
	UPC: Joi.string().optional(),
}).unknown(true)

export const importSKUSchema = Joi.object({
	ApplicationHeader: applicationHeaderSchema.required(),
	DataHeader: skuDataHeaderSchema.required(),
	SSA: ssaSchema.optional(),
	UserDate: Joi.array().optional(),
})

export const importSKUsSchema = Joi.object({
	ApplicationHeader: applicationHeaderSchema.required(),
	DataHeader: Joi.array().items(skuDataHeaderSchema).min(1).required(),
	SSA: ssaSchema.optional(),
	UserDate: Joi.array().optional(),
})

export const inquirySKUSchema = Joi.object({
	ApplicationHeader: applicationHeaderSchema.required(),
	DataHeader: Joi.object({
		EditDateFrom: Joi.string().optional(),
		EditDateTo: Joi.string().optional(),
		Facility: Joi.string().required(),
		SKU_Contains: Joi.string().optional(),
		StorerKey: Joi.string().required(),
	}).required(),
	SSA: ssaSchema.optional(),
	UserDate: Joi.array().optional(),
})

export const inquirySKUsSchema = inquirySKUSchema

// ============================================================================
// Webhook Schemas
// ============================================================================

export const aramexAsnWebhookSchema = Joi.object({
	dataHeader: Joi.object({
		receiptKey: Joi.string().required(),
		clinetSystemRef: Joi.string().optional(),
		receiptStatus: Joi.string().optional(),
		returnAwb: Joi.string().optional(),
	}).unknown(true).required(),
	dataLines: Joi.array().optional(),
}).unknown(true)

export const aramexOrderWebhookSchema = Joi.object({
	dataHeader: Joi.object({
		orderKey: Joi.string().required(),
		clinetSystemRef: Joi.string().optional(),
		externalOrderKey: Joi.string().optional(),
		OrderStatus: Joi.string().optional(),
		AWB: Joi.string().optional(),
	}).unknown(true).required(),
	dataLines: Joi.array().optional(),
}).unknown(true)

// ============================================================================
// Validation Helper
// ============================================================================

export function validatePayloadOrThrow<T>(
	payload: any,
	schema: Joi.Schema,
	context: string
): T {
	const { error, value } = schema.validate(payload, { abortEarly: false })
	if (error) {
		const details = error.details.map((d) => d.message).join('; ')
		throw new Error(`[Aramex ${context}] Validation failed: ${details}`)
	}
	return value as T
}
