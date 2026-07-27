import Icon from './Icon'
import { useCart } from '../context/CartContext'

export default function ConfirmModal() {
  const { isConfirmOpen, setConfirmOpen, lastOrder } = useCart()

  if (!isConfirmOpen || !lastOrder) return null

  return (
    <>
      <div className="fixed inset-0 z-[800] bg-[rgba(0,0,0,0.55)]" onClick={() => setConfirmOpen(false)} />
      <div className="fixed inset-0 z-[1000] flex items-center justify-center p-5 bg-[rgba(0,0,0,0.65)]">
        <div className="bg-char2 border border-charLine rounded-[14px] max-w-[520px] w-full max-h-[88vh] overflow-y-auto p-8 relative text-center">
          <button className="absolute top-5 right-5 bg-transparent border-none text-ashDim" onClick={() => setConfirmOpen(false)}>
            <Icon name="close" className="w-5 h-5" />
          </button>
          <Icon name="checkCircle" className="w-16 h-16 text-gold mx-auto mb-[18px]" />
          <h3 className="text-2xl mb-1.5">Order Confirmed</h3>
          <p className="text-ashDim text-[13.5px] mb-6">Thank you — your order is being prepared.</p>
          <div className="font-mono text-2xl text-goldSoft text-center my-3.5">#{lastOrder.number}</div>
          <div className="bg-char border border-charLine rounded-lg p-4 my-5 text-[13.5px] text-left">
            {lastOrder.items.map(item => (
              <div className="flex justify-between py-1 text-ashDim" key={item.key}>
                <span>{item.qty} × {item.name}{item.size ? ` (${item.size})` : ''}</span>
                <span className="font-mono">Rs. {item.price * item.qty}</span>
              </div>
            ))}
            <div className="flex justify-between pt-2 mt-2 border-t border-dashed border-charLine font-bold text-ash">
              <span>Total Paid</span>
              <span className="font-mono">Rs. {lastOrder.total}</span>
            </div>
          </div>
          <div className="flex justify-between text-ash font-bold text-lg font-mono mt-3 pt-3 border-t border-dashed border-charLine justify-center gap-2.5">
            <span>Estimated Delivery</span><span>35–45 min</span>
          </div>
          <button
            className="w-full mt-6 justify-center font-bold text-sm tracking-wide uppercase px-[30px] py-4 rounded-full inline-flex items-center gap-2.5 transition-transform duration-150 hover:-translate-y-0.5"
            style={{ color: '#241A08', background: 'linear-gradient(135deg, #DDBE5E, #C9A227)' }}
            onClick={() => setConfirmOpen(false)}
          >
            Back to Menu
          </button>
        </div>
      </div>
    </>
  )
}
