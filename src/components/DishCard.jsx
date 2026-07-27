import { useState } from 'react'
import Icon from './Icon'
import { useCart } from '../context/CartContext'
import { defaultSize } from '../data/menuData'

export default function DishCard({ item }) {
  const { addToCart } = useCart()
  const [imgFailed, setImgFailed] = useState(false)
  const size = defaultSize(item)
  const price = item.sizes ? item.sizes[size] : item.price

  return (
    <div className="group bg-char2 border border-charLine rounded-xl sm:rounded-[14px] p-3 sm:p-[26px] relative overflow-hidden transition-all duration-200 hover:border-ember hover:-translate-y-1">
      <div
        className="absolute top-0 left-0 right-0 h-[3px] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
        style={{ background: 'linear-gradient(90deg, #E85D2C, #C9A227)' }}
      />
      {item.img && !imgFailed ? (
        <div className="w-full h-[90px] sm:h-[150px] rounded-lg sm:rounded-[10px] overflow-hidden mb-2.5 sm:mb-4 bg-char3">
          <img src={item.img} alt={item.name} className="w-full h-full object-cover block" onError={() => setImgFailed(true)} />
        </div>
      ) : (
        <div className="w-8 h-8 sm:w-[50px] sm:h-[50px] mb-2.5 sm:mb-4 text-ember"><Icon name={item.icon} /></div>
      )}
      <h4 className="text-[13px] sm:text-[19px] mb-1 sm:mb-2 leading-tight">{item.name}</h4>
      <p className="hidden sm:block text-ashDim text-[13.5px] min-h-[38px]">{item.desc}</p>
      <div className="flex items-center justify-between mt-2 sm:mt-[18px] pt-2 sm:pt-4 border-t border-dashed border-charLine gap-1.5 sm:gap-2.5">
        <span className="font-mono font-bold text-goldSoft text-xs sm:text-[15px]">Rs. {price}</span>
        <button
          className="bg-char3 border border-charLine text-ash w-7 h-7 sm:w-[38px] sm:h-[38px] rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 hover:bg-ember hover:border-ember hover:rotate-90"
          aria-label={`Add ${item.name} to cart`}
          onClick={() => addToCart(item, size)}
        >
          <Icon name="plus" className="w-3.5 h-3.5 sm:w-[18px] sm:h-[18px]" />
        </button>
      </div>
    </div>
  )
}
