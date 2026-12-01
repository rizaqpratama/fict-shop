import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { CartProvider } from './context/CartContext.tsx'
import { Footer, Header } from './components/Header.tsx'
import { CartPage } from './pages/Cart.tsx'
import { CheckoutPage } from './pages/Checkout.tsx'
import { ConfirmationPage } from './pages/Confirmation.tsx'
import { HomePage } from './pages/Home.tsx'
import { ProductPage } from './pages/Product.tsx'
import { ShopPage } from './pages/Shop.tsx'

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Header />
        <main id="content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:slug" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order/:id" element={<ConfirmationPage />} />
          </Routes>
        </main>
        <Footer />
      </CartProvider>
    </BrowserRouter>
  )
}
