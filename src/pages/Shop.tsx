import { Link, useSearchParams } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard.tsx'
import { categories, products } from '../data/products.ts'
import type { Category } from '../types.ts'

function isCategory(value: string | null): value is Category {
  return categories.some((category) => category === value)
}

export function ShopPage() {
  const [params] = useSearchParams()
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
        <Link to="/shop" aria-current={category ? undefined : 'page'}>
          All
        </Link>
        {categories.map((item) => (
          <Link
            key={item}
            to={`/shop?category=${item}`}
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
