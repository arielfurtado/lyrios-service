import { mockApartamentos } from './mock-data/apartamentos'
import { mockFuncionarios } from './mock-data/funcionarios'
import { mockOrdens, mockFotos, mockAprovacoes, mockPagamentos } from './mock-data/ordens'

type WithId = { id: string }

const stores = new Map<string, Map<string, WithId>>()

function getStore(collection: string): Map<string, WithId> {
  if (!stores.has(collection)) {
    stores.set(collection, new Map())
  }
  return stores.get(collection)!
}

function seed() {
  for (const a of mockApartamentos) getStore('apartamentos').set(a.id, a)
  for (const f of mockFuncionarios) getStore('funcionarios').set(f.id, f)
  for (const o of mockOrdens) getStore('ordens').set(o.id, o)
  for (const f of mockFotos) getStore('fotos').set(f.id, f)
  for (const a of mockAprovacoes) getStore('aprovacoes').set(a.id, a)
  for (const p of mockPagamentos) getStore('pagamentos').set(p.id, p)
}

seed()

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
