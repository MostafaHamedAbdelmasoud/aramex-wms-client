/**
 * AramexCredentialsStore
 *
 * Internal data-access layer for warehouse-level Aramex credentials.
 * Use via AramexClientFactory — never import this directly.
 *
 * - Looks up credentials by store_id or invoiceParcel.id
 * - Decrypts stored values
 * - Short-TTL in-memory cache to reduce DB pressure
 * - Exposes invalidate() for cache busting after writes
 */

import { StoreAramexCredentials } from './AramexClient'
import { decryptFields } from '../../utils/encryption'

const { prisma } = require('../../utils/prisma')

const ENCRYPTED_FIELDS: (keyof StoreAramexCredentials)[] = [
	'facility',
	'storer',
	'username',
	'password',
	'token',
	'base_url',
]

const DEFAULT_TTL_MS = 60_000

interface CacheEntry {
	value: StoreAramexCredentials | null
	expiresAt: number
}

export class AramexCredentialsStore {
	private cache = new Map<number, CacheEntry>()
	private parcelToStore = new Map<number, { storeId: number | null; expiresAt: number }>()
	private readonly ttlMs: number

	constructor(ttlMs = DEFAULT_TTL_MS) {
		this.ttlMs = ttlMs
	}

	async getByStoreId(storeId?: number | null): Promise<StoreAramexCredentials | null> {
		if (!storeId) return null

		const id = Number(storeId)
		const now = Date.now()
		const cached = this.cache.get(id)
		if (cached && cached.expiresAt > now) return cached.value

		let value: StoreAramexCredentials | null = null
		try {
			const row = await prisma.store.findUnique({
				where: { id },
				select: {
					facility: true,
					storer: true,
					username: true,
					password: true,
					token: true,
					base_url: true,
				},
			})
			value = row ? decryptFields(row, ENCRYPTED_FIELDS) : null
		} catch (err) {
			console.error('[AramexCredentialsStore] getByStoreId failed:', err)
		}

		this.cache.set(id, { value, expiresAt: now + this.ttlMs })
		return value
	}

	async getByParcelId(parcelId?: number | null): Promise<StoreAramexCredentials | null> {
		if (!parcelId) return null

		const pid = Number(parcelId)
		const now = Date.now()
		const cachedParcel = this.parcelToStore.get(pid)
		let storeId: number | null

		if (cachedParcel && cachedParcel.expiresAt > now) {
			storeId = cachedParcel.storeId
		} else {
			try {
				const parcel = await prisma.invoiceParcel.findUnique({
					where: { id: pid },
					select: { store_id: true },
				})
				storeId = parcel?.store_id ?? null
			} catch (err) {
				console.error('[AramexCredentialsStore] parcel lookup failed:', err)
				storeId = null
			}
			this.parcelToStore.set(pid, { storeId, expiresAt: now + this.ttlMs })
		}

		return this.getByStoreId(storeId)
	}

	invalidate(storeId?: number | null): void {
		if (storeId == null) {
			this.cache.clear()
			this.parcelToStore.clear()
			return
		}
		this.cache.delete(Number(storeId))
	}
}
