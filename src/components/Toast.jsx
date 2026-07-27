import Icon from './Icon'
import { useCart } from '../context/CartContext'

export default function Toast() {
  const { toastMessage, toastVisible } = useCart()

  return (
    <div
      className={`fixed bottom-[26px] left-1/2 z-[1100] -translate-x-1/2 flex items-center gap-2
        bg-gold text-[#241A08] px-6 py-3.5 rounded-full font-bold text-[13.5px]
        transition-transform duration-300 ${toastVisible ? 'translate-y-0' : 'translate-y-[120%]'}`}
    >
      <Icon name="check" className="w-4 h-4" />
      <span>{toastMessage}</span>
    </div>
  )
}
