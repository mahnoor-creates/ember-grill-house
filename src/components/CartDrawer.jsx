import { useState } from 'react'
import Icon from './Icon'
import { useCart } from '../context/CartContext'

export default function CartDrawer() {
  const { cart, changeQty, removeFromCart, applyPromo, totals, isCartOpen, setCartOpen, setCheckoutOpen } = useCart()
  const [promoInput, setPromoInput] = useState('')
  const t = totals()

  function handleCheckout() {
    if (cart.length === 0) return
    setCartOpen(false)
    setCheckoutOpen(true)
  }

  return (
    <>
      {isCartOpen && (
        <div className="fixed inset-0 z-[800] bg-[rgba(0,0,0,0.55)]" onClick={() => setCartOpen(false)} />
      )}
      <aside
        className={`fixed top-0 right-0 h-full w-[420px] max-w-[92vw] bg-char2 border-l border-charLine z-[900] flex flex-col transition-transform duration-300 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
        aria-label="Shopping cart"
      >
        <div className="flex justify-between items-center px-6 py-[22px] border-b border-charLine">
          <h3 className="text-xl">Your Order</h3>
          <button className="bg-transparent border-none text-ashDim p-1.5" onClick={() => setCartOpen(false)}>
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="text-center py-[60px] px-2.5 text-ashDim">
              <Icon name="cart" className="w-11 h-11 mx-auto mb-4 text-charLine" />
              <p>Your cart is empty. Add something from the menu.</p>
            </div>
          ) : (
            cart.map(item => (
              <div className="flex gap-3.5 py-4 border-b border-charLine" key={item.key}>
                <div className="w-11 h-11 rounded-[10px] bg-char3 flex items-center justify-center flex-shrink-0">
                  <Icon name={item.icon} className="w-[22px] h-[22px] text-ember" />
                </div>
                <div className="flex-1">
                  <h5 className="text-sm mb-0.5 font-semibold">{item.name}</h5>
                  {item.size && <span className="text-[11.5px] text-ashDim font-mono">{item.size}</span>}
                  <div><span className="font-mono text-[13px] text-goldSoft">Rs. {item.price * item.qty}</span></div>
                  <div className="flex items-center gap-2.5 mt-2">
                    <button className="w-[26px] h-[26px] rounded-full border border-charLine bg-transparent text-ash text-sm flex items-center justify-center hover:border-ember" onClick={() => changeQty(item.key, -1)}>−</button>
                    <span className="font-mono">{item.qty}</span>
                    <button className="w-[26px] h-[26px] rounded-full border border-charLine bg-transparent text-ash text-sm flex items-center justify-center hover:border-ember" onClick={() => changeQty(item.key, 1)}>+</button>
                    <a className="text-xs text-ashDim ml-auto underline cursor-pointer hover:text-ember" style={{ textUnderlineOffset: 2 }} onClick={() => removeFromCart(item.key)}>Remove</a>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-charLine px-6 pt-5 pb-[26px]">
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              className="flex-1 bg-char border border-charLine rounded-lg px-3 py-2.5 text-ash text-[13px]"
              placeholder="Promo code (try FIRE10)"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
            />
            <button className="bg-char3 border border-charLine text-ash rounded-lg px-3.5 py-2.5 text-[12.5px] font-semibold" onClick={() => applyPromo(promoInput)}>Apply</button>
          </div>
          <div className="flex justify-between text-[13.5px] text-ashDim mb-2"><span>Subtotal</span><span className="font-mono">Rs. {t.subtotal}</span></div>
          <div className="flex justify-between text-[13.5px] text-ashDim mb-2"><span>Delivery Fee</span><span className="font-mono">{t.delivery === 0 ? 'Free' : `Rs. ${t.delivery}`}</span></div>
          {t.discount > 0 && (
            <div className="flex justify-between text-[13.5px] text-ashDim mb-2"><span>Discount</span><span className="font-mono">– Rs. {t.discount}</span></div>
          )}
          <div className="flex justify-between text-[13.5px] text-ashDim mb-2"><span>Estimated Delivery</span><span className="font-mono">35–45 min</span></div>
          <div className="flex justify-between text-ash font-bold text-lg font-mono mt-3 pt-3 border-t border-dashed border-charLine"><span>Total</span><span>Rs. {t.total}</span></div>
          <button
            className="w-full mt-6 justify-center font-bold text-sm tracking-wide uppercase px-[30px] py-4 rounded-full inline-flex items-center gap-2.5 text-white transition-transform duration-150 hover:-translate-y-0.5 disabled:hover:translate-y-0"
            style={{ background: 'linear-gradient(135deg, #FF8552, #B3341A)', boxShadow: '0 10px 30px -8px rgba(232,93,44,0.55)', opacity: cart.length === 0 ? 0.5 : 1 }}
            onClick={handleCheckout}
            disabled={cart.length === 0}
          >
            Checkout
          </button>
        </div>
      </aside>
    </>
  )
}
