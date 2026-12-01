import { findPromo } from '../data/promos.ts'
import type { PriceQuote } from '../types.ts'

const SHIPPING_CENTS = 800
const FREE_SHIPPING_AT = 150

export function clampDiscount(discount: number, subtotal: number): number {
  const floor = Math.max(subtotal, 0)
  return Math.min(Math.max(discount, 0), floor)
}

function cents(amount: number): number {
  return Math.round(amount * 100)
}

function dollars(amountCents: number): number {
  return Math.round(amountCents) / 100
}

export function formatMoney(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export function quote(
  lines: { price: number; quantity: number }[],
  promoCode: string | null,
): PriceQuote {
  const subtotalCents = lines.reduce(
    (sum, line) => sum + cents(line.price) * line.quantity,
    0,
  )
  const subtotal = dollars(subtotalCents)
  const promo = findPromo(promoCode)

  let discountCents = 0
  let appliedCode: string | null = null
  let message: string | null = null
  let freeShipping = false

  if (promoCode && promoCode.trim() && !promo) {
    message = 'That code isn’t recognized.'
  } else if (promo?.type === 'percent') {
    discountCents = Math.round((subtotalCents * promo.percent) / 100)
    appliedCode = promo.code
  } else if (promo?.type === 'amount') {
    if (subtotal < promo.minSubtotal) {
      message = `${promo.code} needs $100 before it applies.`
    } else {
      discountCents = cents(promo.amount)
      appliedCode = promo.code
    }
  } else if (promo?.type === 'shipping') {
    freeShipping = true
    appliedCode = promo.code
  }

  const discount = clampDiscount(dollars(discountCents), subtotal)
  discountCents = cents(discount)
  const shippingCents =
    subtotalCents === 0 || freeShipping || subtotal >= FREE_SHIPPING_AT
      ? 0
      : SHIPPING_CENTS

  return {
    subtotal,
    discount,
    shipping: dollars(shippingCents),
    total: dollars(subtotalCents - discountCents + shippingCents),
    appliedCode,
    message,
  }
}
