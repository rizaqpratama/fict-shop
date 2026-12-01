'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ProductCard } from '../components/ProductCard'
import { StillLife } from '../components/StillLife'
import { useCart } from '../context/CartContext'
import { products, getProduct } from '../data/products'
import { formatMoney } from '../lib/pricing'

export function ProductPage({ slug }: { slug: string }) {
  const product = getProduct(slug)
  const { add } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <section className="band narrow">
        <h1>That object is not in the shop.</h1>
        <Link className="button" href="/shop">
          Back to the shop
        </Link>
      </section>
    )
  }

  const related = [
    ...products.filter(
      (item) => item.slug !== product.slug && item.category === product.category,
    ),
    ...products.filter(
      (item) => item.slug !== product.slug && item.category !== product.category,
    ),
  ].slice(0, 3)

  function changeQuantity(next: number) {
    setQuantity(Math.min(8, Math.max(1, next)))
    setAdded(false)
  }

  return (
    <>
      <article className="product">
        <StillLife category={product.category} palette={product.palette} />
        <div>
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="price large">{formatMoney(product.price)}</p>
          <p className="lede">{product.blurb}</p>
          <div className="buy-row">
            <div className="qty" aria-label="Quantity">
              <button type="button" onClick={() => changeQuantity(quantity - 1)} aria-label="Decrease quantity">
                −
              </button>
              <span>{quantity}</span>
              <button type="button" onClick={() => changeQuantity(quantity + 1)} aria-label="Increase quantity">
                +
              </button>
            </div>
            <button
              className="button"
              type="button"
              onClick={() => {
                add(product.slug, quantity)
                setAdded(true)
              }}
            >
              Add to cart
            </button>
          </div>
          {added && <p className="note">Added to your cart.</p>}
        </div>
      </article>
      <section className="band">
        <h2>Also in the room</h2>
        <div className="grid">
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </>
  )
}
