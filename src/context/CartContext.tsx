import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { getProduct } from '../data/products.ts'
import { quote } from '../lib/pricing.ts'
import type { CartLine, PriceQuote, Product } from '../types.ts'

const CART_KEY = 'stillroom.cart'

export type CartItem = {
  slug: string
  quantity: number
  product: Product
}

type StoredCart = {
  lines: CartLine[]
  promoCode: string | null
}

type CartContextValue = {
  items: CartItem[]
  promoCode: string | null
  quote: PriceQuote
  count: number
  add: (slug: string, quantity: number) => void
  setQuantity: (slug: string, quantity: number) => void
  remove: (slug: string) => void
  setPromo: (code: string | null) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

function clampQuantity(quantity: number): number {
  return Math.min(8, Math.max(1, Math.round(quantity)))
}

function isLine(value: unknown): value is CartLine {
  if (!value || typeof value !== 'object') return false
  const line = value as CartLine
  return typeof line.slug === 'string' && typeof line.quantity === 'number'
}

function loadCart(): StoredCart {
  try {
    const raw = localStorage.getItem(CART_KEY)
    if (!raw) return { lines: [], promoCode: null }
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return { lines: [], promoCode: null }
    const stored = parsed as Partial<StoredCart>
    const lines = Array.isArray(stored.lines)
      ? stored.lines.filter(isLine).map((line) => ({
          slug: line.slug,
          quantity: clampQuantity(line.quantity),
        }))
      : []
    const promoCode =
      typeof stored.promoCode === 'string' && stored.promoCode.trim()
        ? stored.promoCode.trim().toUpperCase()
        : null
    return { lines, promoCode }
  } catch {
    return { lines: [], promoCode: null }
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => loadCart().lines)
  const [promoCode, setPromoCode] = useState<string | null>(() => loadCart().promoCode)

  useEffect(() => {
    const payload: StoredCart = { lines, promoCode }
    localStorage.setItem(CART_KEY, JSON.stringify(payload))
  }, [lines, promoCode])

  const value = useMemo<CartContextValue>(() => {
    const items = lines.flatMap((line) => {
      const product = getProduct(line.slug)
      return product ? [{ slug: line.slug, quantity: line.quantity, product }] : []
    })
    const priceQuote = quote(
      items.map((item) => ({ price: item.product.price, quantity: item.quantity })),
      promoCode,
    )

    return {
      items,
      promoCode,
      quote: priceQuote,
      count: items.reduce((sum, item) => sum + item.quantity, 0),
      add(slug, quantity) {
        const nextQuantity = clampQuantity(quantity)
        setLines((current) => {
          const existing = current.find((line) => line.slug === slug)
          if (!existing) return [...current, { slug, quantity: nextQuantity }]
          return current.map((line) =>
            line.slug === slug
              ? { ...line, quantity: Math.min(8, line.quantity + nextQuantity) }
              : line,
          )
        })
      },
      setQuantity(slug, quantity) {
        const nextQuantity = clampQuantity(quantity)
        setLines((current) =>
          current.map((line) =>
            line.slug === slug ? { ...line, quantity: nextQuantity } : line,
          ),
        )
      },
      remove(slug) {
        setLines((current) => current.filter((line) => line.slug !== slug))
      },
      setPromo(code) {
        setPromoCode(code && code.trim() ? code.trim().toUpperCase() : null)
      },
      clear() {
        setLines([])
        setPromoCode(null)
      },
    }
  }, [lines, promoCode])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const value = useContext(CartContext)
  if (!value) throw new Error('useCart must be used within CartProvider')
  return value
}
