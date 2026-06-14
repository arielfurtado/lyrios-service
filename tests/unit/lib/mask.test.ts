import { describe, it, expect } from 'vitest'
import { maskNumber } from '@/lib/utils/mask'

describe('maskNumber', () => {
  it('masks all but last 4 digits with up to 5 dots', () => {
    expect(maskNumber('021000021')).toBe('•••••0021')
    expect(maskNumber('1234567890')).toBe('•••••7890')
  })

  it('returns value unchanged when not longer than visibleDigits', () => {
    expect(maskNumber('123')).toBe('123')
    expect(maskNumber('1234')).toBe('1234')
  })

  it('uses exactly 5 dots when remaining digits exceed 5', () => {
    expect(maskNumber('123456789012')).toBe('•••••9012')
  })

  it('uses fewer dots when remaining digits are less than 5', () => {
    expect(maskNumber('12345')).toBe('•2345')
  })

  it('returns empty string for empty input', () => {
    expect(maskNumber('')).toBe('')
  })

  it('supports custom visibleDigits', () => {
    expect(maskNumber('123456789', 6)).toBe('•••456789')
  })
})
