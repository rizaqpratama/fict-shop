'use client'

import Link from 'next/link'
import { useCart } from '../context/CartContext'

export function Header() {
  const { count } = useCart()
  const label = count === 1 ? '1 item' : `${count} items`

  return (
    <header className="site-header">
      <Link href="/" className="wordmark">
        Stillroom
      </Link>
      <nav className="nav" aria-label="Shop">
        <Link href="/shop">Shop</Link>
        <Link href="/cart" aria-label={`Cart, ${label}`}>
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
