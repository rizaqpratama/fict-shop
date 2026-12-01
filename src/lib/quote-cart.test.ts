import { describe, expect, it } from 'vitest'
import { quoteCart } from './quote-cart'

describe('quoteCart', () => {
  it('prices a bowl from the catalog', () => {
    const result = quoteCart([{ slug: 'ridge-bowl', quantity: 1 }], 'STILL10')
    expect(result).toEqual({
      quote: {
        subtotal: 42,
        discount: 4.2,
        shipping: 8,
        total: 45.8,
        appliedCode: 'STILL10',
        message: null,
      },
    })
  })

  it('rejects an unknown product', () => {
    expect(quoteCart([{ slug: 'missing-bowl', quantity: 1 }], null)).toEqual({
      error: 'Unknown product: missing-bowl',
    })
  })

  it('rejects a quantity outside 1 to 8', () => {
    expect(quoteCart([{ slug: 'ridge-bowl', quantity: 9 }], null)).toEqual({
      error: 'Quantity must be from 1 to 8.',
    })
  })
})
