// ============================================================================
// Common Shared Types
// ============================================================================

export interface SSA {
	SSA_Login: string
	SSA_Password: string
	SSA_Token: string
}

export interface ApplicationHeader {
	RequestedDate: string
	RequestedSystem: string
	TransactionID: string
}

export interface UserDefineData {
	Key: string
	Value: string
}

export interface Address {
	Address1?: string
	Address2?: string
	Address3?: string
	Address4?: string
	City?: string
	Country?: string
	Email?: string
	Name1?: string
	Name2?: string
	Name3?: string
	Name4?: string
	Postal?: string
	Ref?: string
	SerialKey?: number
	Telephone1?: string
	Telephone2?: string
	Type?: string
	WMSRef?: string
}

export interface POAddress {
	Address1?: string
	Address2?: string
	Address3?: string
	Address4?: string
	C_ID?: string
	City?: string
	Company?: string
	Contact?: string
	Contact2?: string
	Country?: string
	Email?: string
	Fax?: string
	Phone1?: string
	Phone2?: string
	Ref?: string
	State?: string
	W3W?: string
	ZipCode?: string
}

export interface SOAddress {
	Address1?: string
	Address2?: string
	Address3?: string
	Address4?: string
	C_ID?: string
	City?: string
	Company?: string
	Contact?: string
	Contact2?: string
	Country?: string
	Email?: string
	Fax?: string
	Phone1?: string
	Phone2?: string
	Ref?: string
	State?: string
	W3W?: string
	ZipCode?: string
}

// ============================================================================
// InBound Types
// ============================================================================

export interface DataLineASN {
	BOE?: string
	CDOrderKey?: string
	COO?: string
	DSUSR2?: string
	DSUSR3?: string
	DSUSR4?: string
	DSUSR5?: string
	D_RMA?: string
	ExternLineNo: string
	HSCODE?: string
	LinePO?: string
	Lottable02?: string
	Lottable04?: string
	Lottable05?: string
	Lottable07?: string
	Lottable08?: string
	Lottable09?: string
	Lottable10?: string
	Notes?: string
	OriginalLOT?: string
	POKEY?: string
	POLINENUMBER?: string
	PurchaseOrderDocument?: string
	PurchaseOrderLine?: string
	Qty: number
	SKU: string
	UnitCost: number
	UserDate?: UserDefineData[]
}

export interface DataLinePO {
	AltSKU?: string
	Consignment?: string
	Descr?: string
	ExternLineNo?: string
	HSCODE?: string
	InitalPromiseDate?: string
	ManufacturerSKU?: string
	NewPromiseDate?: string
	Notes?: string
	Qty?: number
	RetailSKU?: string
	SKU?: string
	SUSR1?: string
	SUSR2?: string
	SUSR3?: string
	SUSR4?: string
	SUSR5?: string
	UnitCost?: number
	UserDate?: UserDefineData[]
}

export interface ImportASNRequest {
	ApplicationHeader: ApplicationHeader
	DataHeader: {
		BOE?: string
		ClinetSystemRef?: string
		ClientSystemRef?: string
		Currency: string
		ExpectedDate: string
		ExterReceiptKey1?: string
		ExterReceiptKey2?: string
		Facility: string
		Forwarder: string
		HSUSR1?: string
		HSUSR2?: string
		HSUSR3?: string
		HSUSR4?: string
		HSUSR5?: string
		INCOTERMS?: string
		Notes?: string
		RMA?: string
		StorerKey: string
		Supplier: string
		TransportationMode: string
		Type: string
		VEHICLEDATE?: string
	}
	DataLines: DataLineASN[]
	ExtraAddresses?: Address[]
	UserDate?: UserDefineData[]
	SSA?: SSA
}

export interface InquiryASNRequest {
	ApplicationHeader: ApplicationHeader
	DataHeader: {
		ClinetSystemRef?: string
		Facility: string
		IncludeLines: boolean
		ReceiptKey?: string
		StorerKey: string
	}
	SSA: SSA
	UserDate?: UserDefineData[]
}

export interface InquiryASNIncludeSerialsRequest extends InquiryASNRequest {}

export interface UpdateASNRequest {
	ApplicationHeader: ApplicationHeader
	DataHeader: {
		ASNKey: string
		[key: string]: any
	}
	DataLines?: Array<{ [key: string]: any }>
	SSA: SSA
}

export interface UpdatePOHeaderRequest {
	ApplicationHeader: ApplicationHeader
	DataHeader: {
		BuyerAddress?: POAddress
		ClinetSystemRef?: string
		Currency?: string
		EXTERNALPOKEY2?: string
		Facility: string
		INCOTERMS?: string
		Notes?: string
		POKey?: string
		POStatus?: string
		SUSR1?: string
		SUSR2?: string
		SUSR3?: string
		SUSR4?: string
		SUSR5?: string
		StorerKey: string
		SupplierAddress?: POAddress
		Type?: string
	}
	DataLines?: DataLinePO[]
	ExtraAddresses?: Address[]
	SSA: SSA
	UserDate?: UserDefineData[]
}

// ============================================================================
// OutBound Types
// ============================================================================

export interface DataLineSO {
	ALTSKU?: string
	ARX_ReceiptKey?: string
	COO?: string
	DSUSR2?: string
	DSUSR3?: string
	DSUSR4?: string
	DSUSR5?: string
	ExternLineNo: string
	Lottable02?: string
	Lottable04?: string
	Lottable05?: string
	Lottable07?: string
	Lottable08?: string
	Lottable09?: string
	Lottable10?: string
	MANUFACTURERSKU?: string
	Notes?: string
	PickingInstructions?: string
	Qty: number
	RETAILSKU?: string
	RequiredPID?: string
	SKU: string
	SubInvoice?: string
	UnitPrice?: number
	UnitVAT?: number
	UserDate?: UserDefineData[]
}

export interface ImportSORequest {
	ApplicationHeader: ApplicationHeader
	DataHeader: {
		B_Address?: SOAddress
		CTSService?: string
		CTSValue?: string
		C_Address?: SOAddress
		ClinetSystemRef?: string
		ClientSystemRef?: string
		ConsoleKey?: string
		Currency: string
		D_Address?: SOAddress
		ExternalOrderKey?: string
		Facility: string
		Forwarder: string
		ForwarderWayBill?: string
		FreightChargeAmount?: number
		INCOTERM?: string
		INCOTERMS?: string
		IsRDDOnline?: boolean
		Notes?: string
		PRIORITY?: string
		REFNO?: string
		REQDLVDATE?: string
		RequestedBy?: string
		SUSR5?: string
		StorerKey: string
		SuspendedIndicator?: string
		TransportationMode: string
		Type: string
	}
	DataLines: DataLineSO[]
	ExtraAddresses?: Address[]
	UserDate?: UserDefineData[]
	SSA: SSA
}

export interface InquirySORequest {
	ApplicationHeader: ApplicationHeader
	DataHeader: {
		AWB?: string
		ClinetSystemRef?: string
		ClientSystemRef?: string
		ExternalOrderKey?: string
		Facility: string
		IncludeLines: boolean
		LatestOnly?: boolean
		OrderKey?: string
		StorerKey: string
	}
	SSA: SSA
	UserDate?: UserDefineData[]
}

export interface InquirySOIncludeSerialsRequest extends InquirySORequest {}

export interface EditSOHeaderRequest {
	ApplicationHeader: ApplicationHeader
	ClinetSystemRef?: string
	ClientSystemRef?: string
	Facility: string
	Field: string
	StorerKey: string
	Value: string
	SSA: SSA
}

export interface EditSOLineRequest {
	ApplicationHeader: ApplicationHeader
	ClinetSystemRef?: string
	ClientSystemRef?: string
	Facility: string
	Line: DataLineSO
	SSA: SSA
	StorerKey: string
}

export interface IsSOUpdateAllowedRequest {
	ApplicationHeader: ApplicationHeader
	DataHeader: {
		AWB?: string
		ClinetSystemRef?: string
		ClientSystemRef?: string
		ExternalOrderKey?: string
		Facility: string
		IncludeLines: boolean
		LatestOnly?: boolean
		OrderKey?: string
		SOKey?: string
		StorerKey: string
	}
	SSA: SSA
	UserDate?: UserDefineData[]
}

export interface UpdateSOInput {
	ApplicationHeader: ApplicationHeader
	DataHeader: {
		CTSService?: string
		CTSValue?: string
		ClinetSystemRef?: string
		ClientSystemRef?: string
		Currency?: string
		D_Address?: SOAddress
		ExternalOrderKey?: string
		Facility: string
		Forwarder?: string
		Notes?: string
		OrderKey?: string
		REFNO?: string
		REQDLVDATE?: string
		SOKey?: string
		Status?: string
		StorerKey: string
		TransportationMode?: string
		Type?: string
		[key: string]: any
	}
	DataLines?: DataLineSO[]
	UserDate?: UserDefineData[]
	CreateAfterCancelling?: number
}

export interface UpdateSORequest {
	SO: {
		ApplicationHeader: ApplicationHeader
		DataHeader: UpdateSOInput['DataHeader']
		DataLines?: DataLineSO[]
		SSA: SSA
		UserDate?: UserDefineData[]
	}
	CreateAfterCancelling?: number
}

// ============================================================================
// SKU Types
// ============================================================================

export interface BOM {
	ComponentQTY?: string
	ComponentSKU?: string
	IsBOMOnly?: boolean
	Sequence?: number
}

export interface Pack {
	Height?: number
	Length?: number
	Name?: string
	Qty?: number
	Type?: string
	Width?: number
}

interface SKUDataHeader {
	BOMs?: BOM[]
	BillingGroup?: string
	CAMPAIGNEND?: string
	CAMPAIGNSTART?: string
	COLLECTION?: string
	COLOR?: string
	COUNTRYOFORIGIN?: string
	Cost?: number
	Description?: string
	Facility: string
	HSCode?: string
	IMGURL?: string
	ITEMCHARACTERISTIC1?: string
	ITEMCHARACTERISTIC2?: string
	InnerPack?: number
	LottableValidationKey?: string
	ManufacturerSKU?: string
	Packs?: Pack[]
	Price?: number
	REORDERPOINT?: number
	SEASON?: string
	SHELFLIFE?: number
	SHELFLIFECODETYPE?: string
	SHELFLIFEINDICATOR?: string
	SHELFLIFEONRECEIVING?: number
	SKU: string
	SKUSIZE?: string
	STDCube?: number
	STDGross?: number
	STDWGT?: number
	STYLE?: string
	SUSR1?: string
	SUSR2?: string
	SUSR3?: string
	SUSR4?: string
	SUSR5?: string
	SUSR6?: string
	SUSR7?: string
	SUSR8?: string
	SUSR9?: string
	SUSR10?: string
	SerialCount?: number
	SerialLength?: number
	StorerKey: string
	THEME?: string
	TOBESTBYDAYS?: number
	TODELIVERBYDAYS?: number
	TOEXPIREDAYS?: number
	UPC?: string
	UPC_UOM?: string
	UserDate?: UserDefineData[]
}

export interface ImportSKURequest {
	ApplicationHeader: ApplicationHeader
	DataHeader: SKUDataHeader
	SSA: SSA
	UserDate?: UserDefineData[]
}

export interface ImportSKUsRequest {
	ApplicationHeader: ApplicationHeader
	DataHeader: SKUDataHeader[]
	SSA: SSA
	UserDate?: UserDefineData[]
}

export interface InquirySKURequest {
	ApplicationHeader: ApplicationHeader
	DataHeader: {
		EditDateFrom?: string
		EditDateTo?: string
		Facility: string
		SKU_Contains?: string
		StorerKey: string
	}
	SSA: SSA
	UserDate?: UserDefineData[]
}

export interface InquirySKUsRequest extends InquirySKURequest {}

// ============================================================================
// Stock Types
// ============================================================================

export interface StockInquiryHeader {
	Facility: string
	GroupBySKU: boolean
	IncludeZeroQty: boolean
	SKUList: string[]
	SKU_Contains?: string
	StorerKey: string
}

export interface InquiryStockRequest {
	ApplicationHeader: ApplicationHeader
	DataHeader: StockInquiryHeader
	SSA: SSA
	UserDate?: UserDefineData[]
}

// ============================================================================
// Response Types
// ============================================================================

export interface StandardResponse {
	ErrorCode: string
	ErrorDescription: string
	ErrorType: string
	Reference: string | null
	Status: string
	TransactionID: string
}

export interface InquiryASNResponse {
	ASNs: any[] | null
	Response: StandardResponse
}

export interface ApiResponse<T = any> {
	success: boolean
	data?: T
	error?: string
	transactionId?: string
}

// ============================================================================
// Webhook Types
// ============================================================================

export type WebhookEventType =
	| 'ASN'
	| 'ReturnASN'
	| 'Order'
	| 'Stock'
	| 'Delivery'
	| 'Unknown'

export interface AramexWebhookDataHeader {
	receiptKey?: string
	orderKey?: string
	clinetSystemRef?: string
	externalOrderKey?: string
	OrderStatus?: string
	receiptStatus?: string
	AWB?: string
	returnAwb?: string
	[key: string]: any
}

export interface AramexWebhookBase {
	dataHeader: AramexWebhookDataHeader
	dataLines?: any[]
	[key: string]: any
}

export interface AramexDeliveryWebhookPayload {
	Key: string
	Value: {
		OrderNumber?: string
		WaybillNumber?: string
		UpdateCode?: string
		UpdateDescription?: string
		Comments?: string
		[key: string]: any
	}
}

// ============================================================================
// Error Types
// ============================================================================

export class AramexApiError extends Error {
	public statusCode?: number
	public responseData?: any

	constructor(message: string, statusCode?: number, responseData?: any) {
		super(message)
		this.name = 'AramexApiError'
		this.statusCode = statusCode
		this.responseData = responseData
	}
}
