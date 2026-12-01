import { getProduct } from '../data/products'
import type { Order, OrderItem } from '../types'
import { quoteCart, type CartRequestLine } from './quote-cart'

export type CheckoutCard = {
  name: string
  number: string
  expiry: string
  cvc: string
}

export type CheckoutInput = {
  name: string
  email: string
  address: string
  city: string
  postalCode: string
  lines: CartRequestLine[]
  promoCode: string | null
  card: CheckoutCard
}

export function digits(value: string): string {
  return value.replace(/\D/g, '')
}

export function expiryIsValid(value: string, now = new Date()): boolean {
  const match = /^(\d{2})\/(\d{2})$/.exec(value.trim())
  if (!match) return false
  const month = Number(match[1])
  const year = 2000 + Number(match[2])
  if (month < 1 || month > 12) return false
  const lastMoment = new Date(year, month, 0, 23, 59, 59, 999)
  return lastMoment >= now
}

export function createOrderId(taken: Set<string>): string {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const id = `SR-${Math.floor(1000 + Math.random() * 9000)}`
    if (!taken.has(id)) return id
  }
  return `SR-${Date.now().toString().slice(-6)}`
}

export function placeCheckout(
  input: CheckoutInput,
  taken: Set<string> = new Set(),
  now = new Date(),
): { order: Order } | { error: string } {
  if (!input.name.trim()) return { error: 'Name is required.' }
  if (!/\S+@\S+\.\S+/.test(input.email.trim())) return { error: 'Email is invalid.' }
  if (!input.address.trim()) return { error: 'Address is required.' }
  if (!input.city.trim()) return { error: 'City is required.' }
  if (!input.postalCode.trim()) return { error: 'Postal code is required.' }
  if (!input.lines.length) return { error: 'The cart is empty.' }
  if (!input.card.name.trim()) return { error: 'Card name is required.' }
  if (digits(input.card.number).length !== 16) return { error: 'Card number must be 16 digits.' }
  if (!expiryIsValid(input.card.expiry, now)) {
    return { error: 'Card expiry must be a future month, written MM/YY.' }
  }
  if (!/^\d{3}$/.test(input.card.cvc.trim())) return { error: 'Card CVC must be 3 digits.' }

  const priced = quoteCart(input.lines, input.promoCode)
  if ('error' in priced) return priced

  const items: OrderItem[] = input.lines.map((line) => {
    const product = getProduct(line.slug)
    if (!product) throw new Error(`Unknown product: ${line.slug}`)
    return {
      slug: product.slug,
      name: product.name,
      price: product.price,
      quantity: line.quantity,
    }
  })

  const order: Order = {
    id: createOrderId(taken),
    name: input.name.trim(),
    email: input.email.trim(),
    address: input.address.trim(),
    city: input.city.trim(),
    postalCode: input.postalCode.trim(),
    items,
    promo: priced.quote.appliedCode,
    subtotal: priced.quote.subtotal,
    discount: priced.quote.discount,
    shipping: priced.quote.shipping,
    total: priced.quote.total,
  }

  return { order }
}
