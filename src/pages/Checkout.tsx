import { useRef, useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { OrderSummary } from '../components/OrderSummary.tsx'
import { PromoField } from '../components/PromoField.tsx'
import { useCart } from '../context/CartContext.tsx'
import { createOrderId, saveOrder } from '../lib/orders.ts'
import type { Order } from '../types.ts'

type FormState = {
  name: string
  email: string
  address: string
  city: string
  postalCode: string
  cardName: string
  cardNumber: string
  expiry: string
  cvc: string
}

const emptyForm: FormState = {
  name: '',
  email: '',
  address: '',
  city: '',
  postalCode: '',
  cardName: '',
  cardNumber: '',
  expiry: '',
  cvc: '',
}

function digits(value: string): string {
  return value.replace(/\D/g, '')
}

function expiryIsValid(value: string): boolean {
  const match = /^(\d{2})\/(\d{2})$/.exec(value)
  if (!match) return false
  const month = Number(match[1])
  const year = 2000 + Number(match[2])
  if (month < 1 || month > 12) return false
  const lastMoment = new Date(year, month, 0, 23, 59, 59, 999)
  return lastMoment >= new Date()
}

function formIsValid(form: FormState): boolean {
  return (
    form.name.trim().length > 0 &&
    /\S+@\S+\.\S+/.test(form.email.trim()) &&
    form.address.trim().length > 0 &&
    form.city.trim().length > 0 &&
    form.postalCode.trim().length > 0 &&
    form.cardName.trim().length > 0 &&
    digits(form.cardNumber).length === 16 &&
    expiryIsValid(form.expiry) &&
    /^\d{3}$/.test(form.cvc)
  )
}

export function CheckoutPage() {
  const { items, quote, clear } = useCart()
  const navigate = useNavigate()
  const placed = useRef(false)
  const [form, setForm] = useState<FormState>(emptyForm)

  if (items.length === 0 && !placed.current) {
    return <Navigate to="/cart" replace />
  }

  function update(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function placeOrder(event: FormEvent) {
    event.preventDefault()
    if (!formIsValid(form) || items.length === 0) return

    const order: Order = {
      id: createOrderId(),
      name: form.name.trim(),
      email: form.email.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      postalCode: form.postalCode.trim(),
      items: items.map((item) => ({
        slug: item.slug,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
      })),
      promo: quote.appliedCode,
      subtotal: quote.subtotal,
      discount: quote.discount,
      shipping: quote.shipping,
      total: quote.total,
    }

    placed.current = true
    saveOrder(order)
    clear()
    navigate(`/order/${order.id}`)
  }

  const ready = formIsValid(form) && items.length > 0

  return (
    <section className="band">
      <h1>Checkout</h1>
      <p className="note">
        This is a fictional checkout. Nothing is charged, and your card number is not stored.
      </p>
      <form className="split checkout" onSubmit={placeOrder}>
        <div className="fields">
          <fieldset>
            <legend>Ship to</legend>
            <label>
              Full name
              <input value={form.name} onChange={(event) => update('name', event.target.value)} autoComplete="name" />
            </label>
            <label>
              Email
              <input
                type="email"
                value={form.email}
                onChange={(event) => update('email', event.target.value)}
                autoComplete="email"
              />
            </label>
            <label>
              Address
              <input
                value={form.address}
                onChange={(event) => update('address', event.target.value)}
                autoComplete="address-line1"
              />
            </label>
            <div className="field-pair">
              <label>
                City
                <input value={form.city} onChange={(event) => update('city', event.target.value)} autoComplete="address-level2" />
              </label>
              <label>
                Postal code
                <input
                  value={form.postalCode}
                  onChange={(event) => update('postalCode', event.target.value)}
                  autoComplete="postal-code"
                />
              </label>
            </div>
          </fieldset>
          <fieldset>
            <legend>Fictional card</legend>
            <label>
              Name on card
              <input
                value={form.cardName}
                onChange={(event) => update('cardName', event.target.value)}
                autoComplete="cc-name"
              />
            </label>
            <label>
              Card number
              <input
                inputMode="numeric"
                value={form.cardNumber}
                onChange={(event) => update('cardNumber', event.target.value)}
                autoComplete="off"
                placeholder="4242424242424242"
              />
            </label>
            <div className="field-pair">
              <label>
                Expiry
                <input
                  value={form.expiry}
                  onChange={(event) => update('expiry', event.target.value)}
                  autoComplete="off"
                  placeholder="MM/YY"
                />
              </label>
              <label>
                CVC
                <input
                  value={form.cvc}
                  onChange={(event) => update('cvc', event.target.value)}
                  autoComplete="off"
                  inputMode="numeric"
                />
              </label>
            </div>
          </fieldset>
        </div>
        <aside className="summary">
          <PromoField />
          <OrderSummary quote={quote} />
          <button className="button" type="submit" disabled={!ready}>
            Place order
          </button>
        </aside>
      </form>
    </section>
  )
}
