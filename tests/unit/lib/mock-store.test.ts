import { describe, it, expect, beforeEach } from 'vitest'
import { getAll, getById, create, update, remove } from '@/lib/mock-store'
import type { Apartamento } from '@/lib/types'

const COL = 'test-collection'

// Reset the test collection before each test by removing all items
beforeEach(() => {
  const all = getAll<Apartamento & { id: string }>(COL)
  for (const item of all) {
    remove(COL, item.id)
  }
})

describe('getAll', () => {
  it('returns empty array when collection has no items', () => {
    expect(getAll(COL)).toEqual([])
  })

  it('returns all items after adding some', () => {
    create(COL, { id: 'a', name: 'A' })
    create(COL, { id: 'b', name: 'B' })
    expect(getAll(COL)).toHaveLength(2)
  })
})

describe('getById', () => {
  it('returns the item with the correct id', () => {
    create(COL, { id: 'x1', name: 'Test' })
    const result = getById(COL, 'x1')
    expect(result).toMatchObject({ id: 'x1', name: 'Test' })
  })

  it('returns undefined for a non-existent id', () => {
    expect(getById(COL, 'ghost')).toBeUndefined()
  })
})

describe('create', () => {
  it('adds the item to the collection', () => {
    create(COL, { id: 'new1', value: 42 })
    expect(getAll(COL)).toHaveLength(1)
  })

  it('returns the item with the provided id', () => {
    const item = create(COL, { id: 'fixed-id', value: 1 })
    expect(item.id).toBe('fixed-id')
  })

  it('generates a uuid when no id is provided', () => {
    const item = create(COL, { value: 'no-id' })
    expect(item.id).toBeTruthy()
    expect(typeof item.id).toBe('string')
  })

  it('returns the created item with all provided fields', () => {
    const item = create(COL, { id: 'full', name: 'Full', count: 3 })
    expect(item).toMatchObject({ id: 'full', name: 'Full', count: 3 })
  })
})

describe('update', () => {
  it('modifies only the patched fields', () => {
    create(COL, { id: 'u1', name: 'Original', extra: 'keep' })
    const result = update(COL, 'u1', { name: 'Updated' })
    expect(result).toMatchObject({ name: 'Updated', extra: 'keep' })
  })

  it('does not affect other records', () => {
    create(COL, { id: 'u1', name: 'One' })
    create(COL, { id: 'u2', name: 'Two' })
    update(COL, 'u1', { name: 'One Updated' })
    expect(getById(COL, 'u2')).toMatchObject({ name: 'Two' })
  })

  it('returns undefined for a non-existent id', () => {
    expect(update(COL, 'missing', { name: 'x' })).toBeUndefined()
  })
})

describe('remove', () => {
  it('removes the item from the collection', () => {
    create(COL, { id: 'r1', name: 'ToDelete' })
    remove(COL, 'r1')
    expect(getById(COL, 'r1')).toBeUndefined()
  })

  it('returns true when item existed', () => {
    create(COL, { id: 'r2', name: 'Exists' })
    expect(remove(COL, 'r2')).toBe(true)
  })

  it('returns false when item did not exist', () => {
    expect(remove(COL, 'never-existed')).toBe(false)
  })

  it('does not affect other items', () => {
    create(COL, { id: 'keep', name: 'Keep' })
    create(COL, { id: 'del', name: 'Delete' })
    remove(COL, 'del')
    expect(getAll(COL)).toHaveLength(1)
    expect(getById(COL, 'keep')).toBeDefined()
  })
})
