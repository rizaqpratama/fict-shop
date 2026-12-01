import { describe, expect, it } from 'vitest'
import { placeCheckout, type CheckoutInput } from './checkout'

const now = new Date(2026, 11, 1)

function input(overrides: Partial<CheckoutInput> = {}): CheckoutInput {
  return {
    name: 'Ada Merrow',
    email: 'ada@portmerrow.test',
    address: '12 Harbor Lane',
    city: 'Port Merrow',
    postalCode: '01920',
    lines: [{ slug: 'ridge-bowl', quantity: 1 }],
    promoCode: 'STILL10',
    card: {
      name: 'Ada Merrow',
      number: '4242424242424242',
      expiry: '12/28',
      cvc: '123',
    },
    ...overrides,
  }
}

describe('placeCheckout', () => {
  it('prices the order on the server and drops the card', () => {
    const result = placeCheckout(input(), new Set(), now)
    expect('order' in result).toBe(true)
    if (!('order' in result)) return
    expect(result.order.total).toBe(45.8)
    expect(result.order.promo).toBe('STILL10')
    expect(result.order.items[0]).toMatchObject({ slug: 'ridge-bowl', price: 42, quantity: 1 })
    expect(JSON.stringify(result.order)).not.toContain('4242')
    expect(result.order).not.toHaveProperty('card')
  })

  it('rejects an expired card', () => {
    const result = placeCheckout(
      input({ card: { name: 'Ada Merrow', number: '4242424242424242', expiry: '11/26', cvc: '123' } }),
      new Set(),
      now,
    )
    expect(result).toEqual({ error: 'Card expiry must be a future month, written MM/YY.' })
  })

  it('rejects an unknown product before saving', () => {
    const result = placeCheckout(input({ lines: [{ slug: 'nope', quantity: 1 }] }), new Set(), now)
    expect(result).toEqual({ error: 'Unknown product: nope' })
  })
})
