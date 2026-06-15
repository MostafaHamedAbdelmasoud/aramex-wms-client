import { AramexClient } from '../AramexClient'
import {
	EditSOHeaderRequest,
	EditSOLineRequest,
	ImportSORequest,
	InquirySORequest,
	InquirySOIncludeSerialsRequest,
	IsSOUpdateAllowedRequest,
	UpdateSOInput,
	UpdateSORequest,
	ApiResponse,
} from '../types'
import {
	validatePayloadOrThrow,
	editSOHeaderSchema,
	editSOLineSchema,
	importSOSchema,
	inquirySOSchema,
	isSOUpdateAllowedSchema,
	updateSOBodySchema,
} from '../validation'

export class OutBoundService {
	private client: AramexClient

	constructor(client: AramexClient) {
		this.client = client
	}

	private get _ssa() {
		return {
			SSA_Login: this.client.config.username,
			SSA_Password: this.client.config.password,
			SSA_Token: this.client.config.ssaToken,
		}
	}

	async importSO(payload: Omit<ImportSORequest, 'SSA'>): Promise<ApiResponse> {
		validatePayloadOrThrow(payload, importSOSchema, 'ImportSO')
		return this.client.post('/OutBound/ImportSO', { ...payload, SSA: this._ssa })
	}

	async inquirySO(payload: Omit<InquirySORequest, 'SSA'>): Promise<ApiResponse> {
		validatePayloadOrThrow(payload, inquirySOSchema, 'InquirySO')
		return this.client.post('/OutBound/InquirySO', { ...payload, SSA: this._ssa })
	}

	async inquirySOIncludeSerials(
		payload: Omit<InquirySOIncludeSerialsRequest, 'SSA'>
	): Promise<ApiResponse> {
		validatePayloadOrThrow(payload, inquirySOSchema, 'InquirySOIncludeSerials')
		return this.client.post('/OutBound/InquirySO_IncludeSerials', {
			...payload,
			SSA: this._ssa,
		})
	}

	async editSOHeader(payload: Omit<EditSOHeaderRequest, 'SSA'>): Promise<ApiResponse> {
		validatePayloadOrThrow(payload, editSOHeaderSchema, 'EditSOHeader')
		return this.client.post('/OutBound/EditSOHeader', { ...payload, SSA: this._ssa })
	}

	async editSOLine(payload: Omit<EditSOLineRequest, 'SSA'>): Promise<ApiResponse> {
		validatePayloadOrThrow(payload, editSOLineSchema, 'EditSOLine')
		return this.client.post('/OutBound/EditSOLine', { ...payload, SSA: this._ssa })
	}

	async isSOUpdateAllowed(
		payload: Omit<IsSOUpdateAllowedRequest, 'SSA'>
	): Promise<ApiResponse> {
		validatePayloadOrThrow(payload, isSOUpdateAllowedSchema, 'IsSOUpdateAllowed')
		return this.client.post('/OutBound/IsSOUpdateAllowed', { ...payload, SSA: this._ssa })
	}

	async updateSO(payload: UpdateSOInput): Promise<ApiResponse> {
		const { CreateAfterCancelling, ...soBody } = payload
		validatePayloadOrThrow(soBody, updateSOBodySchema, 'UpdateSO')

		const fullPayload: UpdateSORequest = {
			SO: { ...soBody, SSA: this._ssa },
			...(CreateAfterCancelling !== undefined ? { CreateAfterCancelling } : {}),
		}
		return this.client.post('/OutBound/UpdateSO', fullPayload)
	}
}
