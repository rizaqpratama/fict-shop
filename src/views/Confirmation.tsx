'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { formatMoney } from '../lib/pricing'
import type { Order } from '../types'

export function ConfirmationPage({ id }: { id: string }) {
  const [order, setOrder] = useState<Order | null | undefined>(undefined)

  useEffect(() => {
    const controller = new AbortController()
    fetch(`/api/orders/${id}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) {
          setOrder(null)
          return
        }
        setOrder((await response.json()) as Order)
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return
        setOrder(null)
      })
    return () => controller.abort()
  }, [id])

  if (order === undefined) {
    return (
      <section className="band narrow">
        <h1>Looking up the order…</h1>
      </section>
    )
  }

  if (!order) {
    return (
      <section className="band narrow">
        <h1>We could not find that order.</h1>
        <Link className="button" href="/shop">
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
        This order is fictional. It is stored by the shop API, and nothing was charged.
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
      <Link className="button" href="/shop">
        Continue browsing
      </Link>
    </section>
  )
}
