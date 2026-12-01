import { formatMoney } from '../lib/pricing.ts'
import type { PriceQuote } from '../types.ts'

export function OrderSummary({ quote }: { quote: PriceQuote }) {
  return (
    <dl className="totals">
      <div>
        <dt>Subtotal</dt>
        <dd>{formatMoney(quote.subtotal)}</dd>
      </div>
      <div>
        <dt>Discount</dt>
        <dd>{formatMoney(quote.discount)}</dd>
      </div>
      <div>
        <dt>Shipping</dt>
        <dd>{formatMoney(quote.shipping)}</dd>
      </div>
      <div className="grand">
        <dt>Total</dt>
        <dd>{formatMoney(quote.total)}</dd>
      </div>
    </dl>
  )
}
