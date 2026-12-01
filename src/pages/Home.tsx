import { Link } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard.tsx'
import { categories, getFeatured } from '../data/products.ts'

export function HomePage() {
  const featured = getFeatured()

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">Port Merrow</p>
          <h1>Objects for a quieter house.</h1>
          <p className="lede">
            Stillroom is a fictional shop of ceramics, cloth, lamps, and small
            desk objects, packed by hand and sent from Port Merrow.
          </p>
          <Link className="button" to="/shop">
            Browse the shop
          </Link>
        </div>
        <ul className="category-index">
          {categories.map((category) => (
            <li key={category}>
              <Link to={`/shop?category=${category}`}>{category}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="band">
        <div className="section-head">
          <h2>In the room</h2>
          <Link to="/shop">All objects</Link>
        </div>
        <div className="grid">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </>
  )
}
