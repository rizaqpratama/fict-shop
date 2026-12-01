'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ProductCard } from '../components/ProductCard'
import { categories, products } from '../data/products'
import type { Category } from '../types'

function isCategory(value: string | null): value is Category {
  return categories.some((category) => category === value)
}

export function ShopPage() {
  const params = useSearchParams()
  const requested = params.get('category')
  const category = isCategory(requested) ? requested : null
  const visible = category
    ? products.filter((product) => product.category === category)
    : products

  return (
    <section className="band">
      <div className="section-head">
        <h1>Shop</h1>
        <p>{visible.length} objects</p>
      </div>
      <div className="filters" role="navigation" aria-label="Categories">
        <Link href="/shop" aria-current={category ? undefined : 'page'}>
          All
        </Link>
        {categories.map((item) => (
          <Link
            key={item}
            href={`/shop?category=${item}`}
            aria-current={category === item ? 'page' : undefined}
          >
            {item}
          </Link>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="empty">Nothing in that category.</p>
      ) : (
        <div className="grid">
          {visible.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}
