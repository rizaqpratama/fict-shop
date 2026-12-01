import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.tsx'

export function Header() {
  const { count } = useCart()
  const label = count === 1 ? '1 item' : `${count} items`

  return (
    <header className="site-header">
      <Link to="/" className="wordmark">
        Stillroom
      </Link>
      <nav className="nav" aria-label="Shop">
        <Link to="/shop">Shop</Link>
        <Link to="/cart" aria-label={`Cart, ${label}`}>
          Cart <span className="cart-count">{count}</span>
        </Link>
      </nav>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <p>Stillroom ships from the fictional town of Port Merrow.</p>
    </footer>
  )
}
