import { describe, expect, it } from 'vitest'
import { clampDiscount, quote } from './pricing.ts'

describe('quote', () => {
  it('returns zeros for an empty cart', () => {
    expect(quote([], null)).toEqual({
      subtotal: 0,
      discount: 0,
      shipping: 0,
      total: 0,
      appliedCode: null,
      message: null,
    })
  })

  it('charges shipping on a $42 bowl', () => {
    expect(quote([{ price: 42, quantity: 1 }], null)).toEqual({
      subtotal: 42,
      discount: 0,
      shipping: 8,
      total: 50,
      appliedCode: null,
      message: null,
    })
  })

  it('waives shipping at $150', () => {
    const result = quote([{ price: 160, quantity: 1 }], null)
    expect(result.subtotal).toBe(160)
    expect(result.shipping).toBe(0)
    expect(result.total).toBe(160)
  })

  it('applies STILL10 as 10 percent off', () => {
    const result = quote([{ price: 42, quantity: 1 }], 'STILL10')
    expect(result.discount).toBe(4.2)
    expect(result.shipping).toBe(8)
    expect(result.total).toBe(45.8)
    expect(result.appliedCode).toBe('STILL10')
    expect(result.message).toBeNull()
  })

  it('refuses HEARTH under $100', () => {
    const result = quote([{ price: 42, quantity: 1 }], 'HEARTH')
    expect(result.appliedCode).toBeNull()
    expect(result.discount).toBe(0)
    expect(result.shipping).toBe(8)
    expect(result.total).toBe(50)
    expect(result.message).toContain('100')
  })

  it('applies HEARTH at $120', () => {
    const result = quote([{ price: 120, quantity: 1 }], 'HEARTH')
    expect(result.appliedCode).toBe('HEARTH')
    expect(result.discount).toBe(20)
    expect(result.shipping).toBe(8)
    expect(result.total).toBe(108)
    expect(result.message).toBeNull()
  })

  it('applies FREESHIP', () => {
    expect(quote([{ price: 42, quantity: 1 }], 'FREESHIP')).toEqual({
      subtotal: 42,
      discount: 0,
      shipping: 0,
      total: 42,
      appliedCode: 'FREESHIP',
      message: null,
    })
  })

  it('matches still10 to STILL10', () => {
    const result = quote([{ price: 42, quantity: 1 }], 'still10')
    expect(result.appliedCode).toBe('STILL10')
    expect(result.discount).toBe(4.2)
  })

  it('rejects an unknown code', () => {
    const result = quote([{ price: 42, quantity: 1 }], 'NOPE')
    expect(result.appliedCode).toBeNull()
    expect(result.discount).toBe(0)
    expect(result.shipping).toBe(8)
    expect(result.message).toBeTruthy()
  })

  it('caps the discount at the subtotal', () => {
    expect(clampDiscount(25, 10)).toBe(10)
    expect(clampDiscount(4.2, 42)).toBe(4.2)
    const result = quote([{ price: 42, quantity: 1 }], 'STILL10')
    expect(result.discount).toBeLessThanOrEqual(result.subtotal)
  })
})
