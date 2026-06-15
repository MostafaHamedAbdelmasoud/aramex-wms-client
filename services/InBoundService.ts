import { AramexClient } from '../AramexClient'
import {
	ImportASNRequest,
	InquiryASNRequest,
	InquiryASNIncludeSerialsRequest,
	UpdateASNRequest,
	UpdatePOHeaderRequest,
	ApiResponse,
	StandardResponse,
	InquiryASNResponse,
} from '../types'
import {
	validatePayloadOrThrow,
	importASNSchema,
	inquiryASNSchema,
	updatePOHeaderSchema,
} from '../validation'

export class InBoundService {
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

	async importASN(payload: Omit<ImportASNRequest, 'SSA'>): Promise<ApiResponse> {
		validatePayloadOrThrow(payload, importASNSchema, 'ImportASN')
		return this.client.post('/InBound/ImportASN', { ...payload, SSA: this._ssa })
	}

	async inquiryASN(
		payload: Omit<InquiryASNRequest, 'SSA'>
	): Promise<ApiResponse<InquiryASNResponse>> {
		validatePayloadOrThrow(payload, inquiryASNSchema, 'InquiryASN')
		return this.client.post('/InBound/InquiryASN', { ...payload, SSA: this._ssa })
	}

	async inquiryASNIncludeSerials(
		payload: Omit<InquiryASNIncludeSerialsRequest, 'SSA'>
	): Promise<ApiResponse<InquiryASNResponse>> {
		return this.client.post('/InBound/InquiryASN_IncludeSerials', {
			...payload,
			SSA: this._ssa,
		})
	}

	async updateASN(
		payload: Omit<UpdateASNRequest, 'SSA'>
	): Promise<ApiResponse<StandardResponse>> {
		return this.client.post('/InBound/UpdateASN', { ...payload, SSA: this._ssa })
	}

	async updatePOHeader(payload: Omit<UpdatePOHeaderRequest, 'SSA'>): Promise<ApiResponse> {
		validatePayloadOrThrow(payload, updatePOHeaderSchema, 'UpdatePOHeader')
		return this.client.post('/InBound/UpdatePOHeader', { ...payload, SSA: this._ssa })
	}
}
