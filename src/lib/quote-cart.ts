import { getProduct } from '../data/products'
import type { PriceQuote } from '../types'
import { quote } from './pricing'

export type CartRequestLine = {
  slug: string
  quantity: number
}

export function quoteCart(
  lines: CartRequestLine[],
  promoCode: string | null,
): { quote: PriceQuote } | { error: string } {
  const priced: { price: number; quantity: number }[] = []

  for (const line of lines) {
    const product = getProduct(line.slug)
    if (!product) return { error: `Unknown product: ${line.slug}` }
    if (!Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > 8) {
      return { error: 'Quantity must be from 1 to 8.' }
    }
    priced.push({ price: product.price, quantity: line.quantity })
  }

  return { quote: quote(priced, promoCode) }
}
