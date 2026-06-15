import { AramexClient } from '../AramexClient'
import {
	ImportSKURequest,
	ImportSKUsRequest,
	InquirySKURequest,
	InquirySKUsRequest,
	ApiResponse,
} from '../types'
import {
	validatePayloadOrThrow,
	importSKUSchema,
	importSKUsSchema,
	inquirySKUSchema,
	inquirySKUsSchema,
} from '../validation'

export class SkuService {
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

	async importSKU(payload: Omit<ImportSKURequest, 'SSA'>): Promise<ApiResponse> {
		const fullPayload = { ...payload, SSA: this._ssa }
		validatePayloadOrThrow(fullPayload, importSKUSchema, 'ImportSKU')
		return this.client.post('/SKU/ImportSKU', fullPayload)
	}

	async importSKUs(payload: Omit<ImportSKUsRequest, 'SSA'>): Promise<ApiResponse> {
		const fullPayload = { ...payload, SSA: this._ssa }
		validatePayloadOrThrow(fullPayload, importSKUsSchema, 'ImportSKUs')
		return this.client.post('/SKU/ImportSKUs', fullPayload)
	}

	async inquirySKU(payload: Omit<InquirySKURequest, 'SSA'>): Promise<ApiResponse> {
		const fullPayload = { ...payload, SSA: this._ssa }
		validatePayloadOrThrow(fullPayload, inquirySKUSchema, 'InquirySKU')
		return this.client.post('/SKU/InquirySKU', fullPayload)
	}

	async inquirySKUs(payload: Omit<InquirySKUsRequest, 'SSA'>): Promise<ApiResponse> {
		const fullPayload = { ...payload, SSA: this._ssa }
		validatePayloadOrThrow(fullPayload, inquirySKUsSchema, 'InquirySKUs')
		return this.client.post('/SKU/InquirySKUs', fullPayload)
	}
}
