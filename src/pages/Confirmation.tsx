import { Link, useParams } from 'react-router-dom'
import { loadOrder } from '../lib/orders.ts'
import { formatMoney } from '../lib/pricing.ts'

export function ConfirmationPage() {
  const { id = '' } = useParams()
  const order = loadOrder(id)

  if (!order) {
    return (
      <section className="band narrow">
        <h1>We could not find that order.</h1>
        <Link className="button" to="/shop">
          Back to the shop
        </Link>
      </section>
    )
  }

  return (
    <section className="band narrow">
      <p className="eyebrow">Order {order.id}</p>
      <h1>Thank you, {order.name}.</h1>
      <p className="lede">
        This order is fictional. It lives only in this browser, and nothing was charged.
      </p>
      <p>
        Shipping to {order.address}, {order.city} {order.postalCode}.
      </p>
      <ul className="receipt">
        {order.items.map((item) => (
          <li key={item.slug}>
            <span>
              {item.name} × {item.quantity}
            </span>
            <span>{formatMoney(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <dl className="totals">
        <div>
          <dt>Subtotal</dt>
          <dd>{formatMoney(order.subtotal)}</dd>
        </div>
        <div>
          <dt>Discount</dt>
          <dd>{formatMoney(order.discount)}</dd>
        </div>
        <div>
          <dt>Shipping</dt>
          <dd>{formatMoney(order.shipping)}</dd>
        </div>
        <div className="grand">
          <dt>Total</dt>
          <dd>{formatMoney(order.total)}</dd>
        </div>
      </dl>
      {order.promo && <p className="note">Promo {order.promo} applied.</p>}
      <Link className="button" to="/shop">
        Continue browsing
      </Link>
    </section>
  )
}
