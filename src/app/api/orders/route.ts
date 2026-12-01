import { apiJson, apiOptions, isRecord, readLines, readString } from '../../../lib/api'
import { placeCheckout, type CheckoutCard } from '../../../lib/checkout'
import { orders } from '../../../lib/orders'

export function OPTIONS() {
  return apiOptions()
}

export function GET() {
  return apiJson({ orders: orders.list() })
}

export function DELETE() {
  return apiJson({ deleted: orders.clear() })
}

function readCard(value: unknown): CheckoutCard | null {
  if (!isRecord(value)) return null
  if (
    typeof value.name !== 'string' ||
    typeof value.number !== 'string' ||
    typeof value.expiry !== 'string' ||
    typeof value.cvc !== 'string'
  ) {
    return null
  }
  return { name: value.name, number: value.number, expiry: value.expiry, cvc: value.cvc }
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null)
  if (!isRecord(body)) return apiJson({ error: 'Expected a JSON object.' }, 400)

  const lines = readLines(body.lines)
  const card = readCard(body.card)
  if (!lines) return apiJson({ error: 'Expected a lines array.' }, 400)
  if (!card) return apiJson({ error: 'Expected card name, number, expiry, and CVC.' }, 400)
  if (body.promoCode != null && typeof body.promoCode !== 'string') {
    return apiJson({ error: 'Promo code must be a string.' }, 400)
  }

  const result = placeCheckout({
    name: readString(body.name) ?? '',
    email: readString(body.email) ?? '',
    address: readString(body.address) ?? '',
    city: readString(body.city) ?? '',
    postalCode: readString(body.postalCode) ?? '',
    lines,
    promoCode: readString(body.promoCode),
    card,
  }, new Set(orders.list().map((order) => order.id)))

  if ('error' in result) return apiJson({ error: result.error }, 400)
  orders.save(result.order)
  return apiJson(result.order, 201)
}
