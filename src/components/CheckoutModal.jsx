import { useState } from 'react'
import Icon from './Icon'
import { useCart } from '../context/CartContext'

const PAYMENT_METHODS = ['Cash on Delivery', 'Credit/Debit Card', 'EasyPaisa', 'JazzCash']

export default function CheckoutModal() {
  const { isCheckoutOpen, setCheckoutOpen, totals, placeOrder } = useCart()
  const [payment, setPayment] = useState(PAYMENT_METHODS[0])
  const t = totals()

  if (!isCheckoutOpen) return null

  function handleSubmit(e) {
    e.preventDefault()
    placeOrder()
  }

  const inputClass = "w-full bg-char border border-charLine rounded-[9px] px-3.5 py-2.5 text-ash font-sans text-sm"

  return (
    <>
      <div className="fixed inset-0 z-[800] bg-[rgba(0,0,0,0.55)]" onClick={() => setCheckoutOpen(false)} />
      <div className="fixed inset-0 z-[1000] flex items-center justify-center p-5 bg-[rgba(0,0,0,0.65)]">
        <div className="bg-char2 border border-charLine rounded-[14px] max-w-[520px] w-full max-h-[88vh] overflow-y-auto p-8 relative">
          <button className="absolute top-5 right-5 bg-transparent border-none text-ashDim" onClick={() => setCheckoutOpen(false)}>
            <Icon name="close" className="w-5 h-5" />
          </button>
          <h3 className="text-2xl mb-1.5">Delivery Details</h3>
          <p className="text-ashDim text-[13.5px] mb-6">Tell us where the order's headed.</p>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-3.5">
              <div className="col-span-2">
                <label className="text-xs text-ashDim uppercase tracking-wider mb-1.5 block font-mono">Full Name</label>
                <input type="text" className={inputClass} required />
              </div>
              <div>
                <label className="text-xs text-ashDim uppercase tracking-wider mb-1.5 block font-mono">Phone Number</label>
                <input type="tel" className={inputClass} required placeholder="03xx-xxxxxxx" />
              </div>
              <div>
                <label className="text-xs text-ashDim uppercase tracking-wider mb-1.5 block font-mono">Email</label>
                <input type="email" className={inputClass} required />
              </div>
              <div className="col-span-2">
                <label className="text-xs text-ashDim uppercase tracking-wider mb-1.5 block font-mono">Delivery Address</label>
                <input type="text" className={inputClass} required />
              </div>
              <div className="col-span-2">
                <label className="text-xs text-ashDim uppercase tracking-wider mb-1.5 block font-mono">City</label>
                <input type="text" className={inputClass} defaultValue="Lahore" required />
              </div>
            </div>

            <div className="mt-[18px]">
              <label className="text-xs text-ashDim uppercase tracking-wider font-mono">Payment Method</label>
              <div className="grid grid-cols-2 gap-2.5 mt-1.5">
                {PAYMENT_METHODS.map(method => (
                  <div
                    key={method}
                    className={`border rounded-[9px] p-3 text-[13px] text-center transition-all duration-200 cursor-pointer ${
                      payment === method ? 'border-ember text-ash bg-ember/10' : 'border-charLine bg-char text-ash'
                    }`}
                    onClick={() => setPayment(method)}
                  >
                    {method}
                  </div>
                ))}
              </div>
            </div>

            <button
              className="w-full mt-6 justify-center font-bold text-sm tracking-wide uppercase px-[30px] py-4 rounded-full inline-flex items-center gap-2.5 text-white transition-transform duration-150 hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, #FF8552, #B3341A)', boxShadow: '0 10px 30px -8px rgba(232,93,44,0.55)' }}
              type="submit"
            >
              Place Order · <span className="font-mono">Rs. {t.total}</span>
            </button>
          </form>
        </div>
      </div>
    </>
  )
}
