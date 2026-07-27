import { useState } from 'react'
import Icon from './Icon'
import { useCart } from '../context/CartContext'

export default function MenuItemCard({ item }) {
  const { addToCart } = useCart()
  const sizeKeys = item.sizes ? Object.keys(item.sizes) : null
  const [selectedSize, setSelectedSize] = useState(sizeKeys ? sizeKeys[0] : null)
  const price = item.sizes ? item.sizes[selectedSize] : item.price

  return (
    <div className="bg-char border border-charLine rounded-xl sm:rounded-[14px] p-3 sm:p-5 flex flex-col gap-1.5 sm:gap-2 transition-all duration-200 hover:border-emberDeep hover:-translate-y-1">
      <div className="flex justify-between items-start gap-2.5">
        <h4 className="text-[13px] sm:text-[15.5px] leading-tight">{item.name}</h4>
      </div>
      <p className="hidden sm:block text-[12.5px] text-ashDim flex-grow capitalize">{item.desc}</p>
      <div className="text-[9.5px] sm:text-[11px] text-ashDim font-mono uppercase tracking-wide">{item.cat}</div>
      <div className="flex flex-wrap items-center justify-between mt-1 sm:mt-1.5 pt-2 sm:pt-3 border-t border-dashed border-charLine gap-1.5 sm:gap-2.5">
        <span className="font-mono font-bold text-goldSoft text-xs sm:text-[15px]">Rs. {price}</span>
        {sizeKeys && (
          <select
            className="bg-char border border-charLine text-ash rounded-lg px-1.5 sm:px-2 py-1 sm:py-1.5 font-mono text-[10px] sm:text-[11.5px] max-w-[90px] sm:max-w-[110px]"
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
          >
            {sizeKeys.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        )}
        <button
          className="bg-char3 border border-charLine text-ash w-7 h-7 sm:w-[38px] sm:h-[38px] rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 hover:bg-ember hover:border-ember hover:rotate-90"
          aria-label={`Add ${item.name} to cart`}
          onClick={() => addToCart(item, selectedSize)}
        >
          <Icon name="plus" className="w-3.5 h-3.5 sm:w-[18px] sm:h-[18px]" />
        </button>
      </div>
    </div>
  )
}
