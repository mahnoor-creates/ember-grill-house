import { MENU } from '../data/menuData'
import DishCard from './DishCard'
import { useReveal, revealClass } from '../hooks/useReveal'
import Eyebrow from './Eyebrow'

export default function FeaturedDishes() {
  const featured = MENU.filter(m => m.featured).slice(0, 6)
  const [headRef, headVisible] = useReveal()

  return (
    <section className="max-w-site mx-auto px-4 sm:px-7 py-14 sm:py-[100px]" id="featured">
      <div ref={headRef} className={`flex justify-between items-end gap-6 mb-12 flex-wrap ${revealClass(headVisible)}`}>
        <div>
          <Eyebrow>Off the Menu</Eyebrow>
          <h2 className="font-bold" style={{ fontSize: 'clamp(32px, 4vw, 46px)' }}>Featured Dishes</h2>
        </div>
        <p className="text-ashDim max-w-[440px] text-[15px]">A taste of every corner of the menu — pizza, BBQ, naan, burgers and fries.</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-[26px]">
        {featured.map(item => <DishCard key={item.id} item={item} />)}
      </div>
    </section>
  )
}
