import { Link } from 'react-router-dom'
import { OrderSummary } from '../components/OrderSummary.tsx'
import { PromoField } from '../components/PromoField.tsx'
import { StillLife } from '../components/StillLife.tsx'
import { useCart } from '../context/CartContext.tsx'
import { formatMoney } from '../lib/pricing.ts'

export function CartPage() {
  const { items, quote, setQuantity, remove } = useCart()

  if (items.length === 0) {
    return (
      <section className="band narrow">
        <h1>Your cart is empty.</h1>
        <p className="lede">The shelf is clear. The shop is still open.</p>
        <Link className="button" to="/shop">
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
              <Link to={`/product/${item.slug}`} className="line-art">
                <StillLife category={item.product.category} palette={item.product.palette} />
              </Link>
              <div className="line-body">
                <h2>
                  <Link to={`/product/${item.slug}`}>{item.product.name}</Link>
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
          <Link className="button" to="/checkout">
            Checkout
          </Link>
        </aside>
      </div>
    </section>
  )
}
