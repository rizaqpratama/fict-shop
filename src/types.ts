export type Category = 'Ceramics' | 'Textiles' | 'Lighting' | 'Objects'

export type Palette = {
  a: string
  b: string
  c: string
}

export type Product = {
  slug: string
  name: string
  price: number
  category: Category
  blurb: string
  palette: Palette
}

export type CartLine = {
  slug: string
  quantity: number
}

export type Promo =
  | { code: 'STILL10'; type: 'percent'; percent: 10 }
  | { code: 'HEARTH'; type: 'amount'; amount: 20; minSubtotal: 100 }
  | { code: 'FREESHIP'; type: 'shipping' }

export type PriceQuote = {
  subtotal: number
  discount: number
  shipping: number
  total: number
  appliedCode: string | null
  message: string | null
}

export type OrderItem = {
  slug: string
  name: string
  price: number
  quantity: number
}

export type Order = {
  id: string
  name: string
  email: string
  address: string
  city: string
  postalCode: string
  items: OrderItem[]
  promo: string | null
  subtotal: number
  discount: number
  shipping: number
  total: number
}
