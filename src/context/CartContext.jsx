import { createContext, useContext, useState } from 'react'
import { MENU, defaultSize } from '../data/menuData'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])
  const [discountPct, setDiscountPct] = useState(0)
  const [isCartOpen, setCartOpen] = useState(false)
  const [isCheckoutOpen, setCheckoutOpen] = useState(false)
  const [isConfirmOpen, setConfirmOpen] = useState(false)
  const [lastOrder, setLastOrder] = useState(null)
  const [toastMessage, setToastMessage] = useState('')
  const [toastVisible, setToastVisible] = useState(false)

  function showToast(text) {
    setToastMessage(text)
    setToastVisible(true)
    setTimeout(() => setToastVisible(false), 2200)
  }

  function addToCart(item, size) {
    const chosenSize = size || defaultSize(item)
    const price = item.sizes ? item.sizes[chosenSize] : item.price
    const key = chosenSize ? `${item.id}-${chosenSize}` : `${item.id}`

    setCart(prev => {
      const existing = prev.find(c => c.key === key)
      if (existing) {
        return prev.map(c => c.key === key ? { ...c, qty: c.qty + 1 } : c)
      }
      return [...prev, { key, id: item.id, name: item.name, icon: item.icon, size: chosenSize, price, qty: 1 }]
    })
    showToast(`${item.name}${chosenSize ? ' (' + chosenSize + ')' : ''} added to cart`)
  }

  function changeQty(key, delta) {
    setCart(prev => {
      const updated = prev.map(c => c.key === key ? { ...c, qty: c.qty + delta } : c)
      return updated.filter(c => c.qty > 0)
    })
  }

  function removeFromCart(key) {
    setCart(prev => prev.filter(c => c.key !== key))
  }

  function applyPromo(code) {
    const upper = code.trim().toUpperCase()
    if (upper === 'FIRE10') {
      setDiscountPct(0.10)
      showToast('Promo applied — 10% off')
    } else if (upper === '') {
      setDiscountPct(0)
    } else {
      setDiscountPct(0)
      showToast('Invalid promo code')
    }
  }

  function totals() {
    const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0)
    const delivery = subtotal > 0 ? (subtotal > 1500 ? 0 : 150) : 0
    const discount = Math.round(subtotal * discountPct)
    const total = subtotal + delivery - discount
    return { subtotal, delivery, discount, total }
  }

  function placeOrder() {
    const t = totals()
    const orderNum = 'EGH-' + Math.floor(100000 + Math.random() * 899999)
    setLastOrder({ number: orderNum, items: [...cart], total: t.total })
    setCheckoutOpen(false)
    setConfirmOpen(true)
    setCart([])
    setDiscountPct(0)
  }

  const value = {
    cart, addToCart, changeQty, removeFromCart, applyPromo, totals,
    isCartOpen, setCartOpen,
    isCheckoutOpen, setCheckoutOpen,
    isConfirmOpen, setConfirmOpen,
    lastOrder, placeOrder,
    toastMessage, toastVisible, showToast,
    itemCount: cart.reduce((s, c) => s + c.qty, 0),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside a <CartProvider>')
  return ctx
}
