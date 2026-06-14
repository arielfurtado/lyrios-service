import { mockApartments } from './mock-data/apartamentos'
import { mockEmployees } from './mock-data/funcionarios'
import { mockOrders, mockPhotos, mockApprovals, mockPayments } from './mock-data/ordens'

type WithId = { id: string }

const stores = new Map<string, Map<string, WithId>>()

function getStore(collection: string): Map<string, WithId> {
  if (!stores.has(collection)) {
    stores.set(collection, new Map())
  }
  return stores.get(collection)!
}

function seed() {
  for (const a of mockApartments) getStore('apartments').set(a.id, a)
  for (const e of mockEmployees) getStore('employees').set(e.id, e)
  for (const o of mockOrders) getStore('orders').set(o.id, o)
  for (const p of mockPhotos) getStore('photos').set(p.id, p)
  for (const a of mockApprovals) getStore('approvals').set(a.id, a)
  for (const p of mockPayments) getStore('payments').set(p.id, p)
}

seed()

export function resetStore() {
  stores.clear()
  seed()
}

export function getAll<T extends WithId>(collection: string): T[] {
  return Array.from(getStore(collection).values()) as T[]
}

export function getById<T extends WithId>(collection: string, id: string): T | undefined {
  return getStore(collection).get(id) as T | undefined
}

export function create<T extends WithId>(collection: string, data: Omit<T, 'id'> & { id?: string }): T {
  const id = data.id ?? crypto.randomUUID()
  const item = { ...data, id } as T
  getStore(collection).set(id, item)
  return item
}

export function update<T extends WithId>(collection: string, id: string, patch: Partial<T>): T | undefined {
  const existing = getStore(collection).get(id)
  if (!existing) return undefined
  const updated = { ...existing, ...patch } as T
  getStore(collection).set(id, updated)
  return updated
}

export function remove(collection: string, id: string): boolean {
  return getStore(collection).delete(id)
}
