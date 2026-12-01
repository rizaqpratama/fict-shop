import Link from 'next/link'
import { formatMoney } from '../lib/pricing'
import type { Product } from '../types'
import { StillLife } from './StillLife'

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link href={`/product/${product.slug}`}>
        <StillLife category={product.category} palette={product.palette} />
        <p className="category">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="price">{formatMoney(product.price)}</p>
      </Link>
    </article>
  )
}
