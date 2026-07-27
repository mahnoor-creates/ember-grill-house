import { CartProvider } from './context/CartContext'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedDishes from './components/FeaturedDishes'
import Highlights from './components/Highlights'
import Reviews from './components/Reviews'
import Offers from './components/Offers'
import Menu from './components/Menu'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import CheckoutModal from './components/CheckoutModal'
import ConfirmModal from './components/ConfirmModal'
import Toast from './components/Toast'

function Page() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedDishes />
      <Highlights />
      <Reviews />
      <Offers />
      <Menu />
      <About />
      <Contact />
      <Footer />
      <CartDrawer />
      <CheckoutModal />
      <ConfirmModal />
      <Toast />
    </>
  )
}

export default function App() {
  return (
    <CartProvider>
      <Page />
    </CartProvider>
  )
}
