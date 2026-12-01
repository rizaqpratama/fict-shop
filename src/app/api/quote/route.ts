import { apiJson, apiOptions, isRecord, readLines, readString } from '../../../lib/api'
import { quoteCart } from '../../../lib/quote-cart'

export function OPTIONS() {
  return apiOptions()
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null)
  if (!isRecord(body)) return apiJson({ error: 'Expected a JSON object.' }, 400)

  const lines = readLines(body.lines)
  if (!lines) return apiJson({ error: 'Expected a lines array.' }, 400)
  if (body.promoCode != null && typeof body.promoCode !== 'string') {
    return apiJson({ error: 'Promo code must be a string.' }, 400)
  }

  const result = quoteCart(lines, readString(body.promoCode))
  if ('error' in result) return apiJson({ error: result.error }, 400)
  return apiJson(result.quote)
}
