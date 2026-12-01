'use client'

import Link from 'next/link'
import { OrderSummary } from '../components/OrderSummary'
import { PromoField } from '../components/PromoField'
import { StillLife } from '../components/StillLife'
import { useCart } from '../context/CartContext'
import { formatMoney } from '../lib/pricing'

export function CartPage() {
  const { items, quote, setQuantity, remove } = useCart()

  if (items.length === 0) {
    return (
      <section className="band narrow">
        <h1>Your cart is empty.</h1>
        <p className="lede">The shelf is clear. The shop is still open.</p>
        <Link className="button" href="/shop">
          Browse the shop
        </Link>
      </section>
    )
  }

  return (
    <section className="band">
      <h1>Cart</h1>
      <div className="split">
        <ul className="lines">
          {items.map((item) => (
            <li key={item.slug}>
              <Link href={`/product/${item.slug}`} className="line-art">
                <StillLife category={item.product.category} palette={item.product.palette} />
              </Link>
              <div className="line-body">
                <h2>
                  <Link href={`/product/${item.slug}`}>{item.product.name}</Link>
                </h2>
                <p>{formatMoney(item.product.price)}</p>
                <div className="line-actions">
                  <div className="qty">
                    <button
                      type="button"
                      aria-label={`Decrease ${item.product.name}`}
                      onClick={() => setQuantity(item.slug, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      aria-label={`Increase ${item.product.name}`}
                      onClick={() => setQuantity(item.slug, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button type="button" className="text-button" onClick={() => remove(item.slug)}>
                    Remove
                  </button>
                </div>
              </div>
              <p className="line-total">{formatMoney(item.product.price * item.quantity)}</p>
            </li>
          ))}
        </ul>
        <aside className="summary">
          <PromoField />
          <OrderSummary quote={quote} />
          <Link className="button" href="/checkout">
            Checkout
          </Link>
        </aside>
      </div>
    </section>
  )
}
