import { AramexClient, StoreAramexCredentials } from './AramexClient'
import { OutBoundService } from './services/OutBoundService'
import { InBoundService } from './services/InBoundService'
import { SkuService } from './services/SkuService'
import { AramexCredentialsStore } from './AramexCredentialsStore'

export interface AramexServiceBundle {
	client: AramexClient
	outbound: OutBoundService
	inbound: InBoundService
	sku: SkuService
}

/**
 * AramexClientFactory
 *
 * The single public entry point for obtaining a configured AramexClient +
 * service bundle. Encapsulates credential lookup, caching, and decryption.
 *
 * Each forX() call returns a FRESH client + services.
 * Do not share instances across unrelated requests — the client carries
 * mutable circuit-breaker state.
 */
export class AramexClientFactory {
	private credentialsStore: AramexCredentialsStore

	constructor(credentialsStore?: AramexCredentialsStore) {
		this.credentialsStore = credentialsStore ?? new AramexCredentialsStore()
	}

	private _buildBundle(
		countryCode2: string | null,
		creds: StoreAramexCredentials | null
	): AramexServiceBundle {
		const client = new AramexClient(countryCode2, creds)
		return {
			client,
			outbound: new OutBoundService(client),
			inbound: new InBoundService(client),
			sku: new SkuService(client),
		}
	}

	/** Build a bundle using credentials looked up by store id. */
	async forStore(
		storeId: number | null | undefined,
		countryCode2: string | null | undefined
	): Promise<AramexServiceBundle> {
		const creds = await this.credentialsStore.getByStoreId(storeId)
		return this._buildBundle(countryCode2 || null, creds)
	}

	/** Build a bundle by resolving the store that owns a given invoice parcel. */
	async forParcel(
		parcelId: number | null | undefined,
		countryCode2: string | null | undefined
	): Promise<AramexServiceBundle> {
		const creds = await this.credentialsStore.getByParcelId(parcelId)
		return this._buildBundle(countryCode2 || null, creds)
	}

	/** Build a bundle using only country/global settings — no store credentials. */
	forCountry(countryCode2: string | null | undefined): AramexServiceBundle {
		return this._buildBundle(countryCode2 || null, null)
	}

	/** Invalidate cached credentials for a store (or flush all). */
	invalidate(storeId?: number | null): void {
		this.credentialsStore.invalidate(storeId)
	}
}

export const aramexClientFactory = new AramexClientFactory()
