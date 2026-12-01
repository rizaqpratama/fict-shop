import { Link } from 'react-router-dom'
import { formatMoney } from '../lib/pricing.ts'
import type { Product } from '../types.ts'
import { StillLife } from './StillLife.tsx'

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link to={`/product/${product.slug}`}>
        <StillLife category={product.category} palette={product.palette} />
        <p className="category">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="price">{formatMoney(product.price)}</p>
      </Link>
    </article>
  )
}
