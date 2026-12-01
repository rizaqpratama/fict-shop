import type { Promo } from '../types.ts'

export const promos: Promo[] = [
  { code: 'STILL10', type: 'percent', percent: 10 },
  { code: 'HEARTH', type: 'amount', amount: 20, minSubtotal: 100 },
  { code: 'FREESHIP', type: 'shipping' },
]

export function findPromo(code: string | null | undefined): Promo | undefined {
  if (!code) return undefined
  const normalized = code.trim().toUpperCase()
  return promos.find((promo) => promo.code === normalized)
}
