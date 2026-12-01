import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '@fontsource/fraunces/400.css'
import '@fontsource/fraunces/600.css'
import '@fontsource/fraunces/400-italic.css'
import '@fontsource/outfit/400.css'
import '@fontsource/outfit/500.css'
import '../styles.css'
import { Footer, Header } from '../components/Header'
import { CartProvider } from '../context/CartContext'

export const metadata: Metadata = {
  title: 'Stillroom',
  description: 'A fictional store for testing the shop and its API.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <a className="skip" href="#content">
            Skip to content
          </a>
          <Header />
          <main id="content">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
