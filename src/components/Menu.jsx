import { useMemo, useState } from 'react'
import Icon from './Icon'
import { MENU, smallestPrice } from '../data/menuData'
import MenuItemCard from './MenuItemCard'
import { useReveal, revealClass } from '../hooks/useReveal'
import Eyebrow from './Eyebrow'

export default function Menu() {
  const [activeCat, setActiveCat] = useState('All')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')

  const [headRef, headVisible] = useReveal()
  const [controlsRef, controlsVisible] = useReveal()
  const [tabsRef, tabsVisible] = useReveal()

  const categories = useMemo(() => ['All', ...new Set(MENU.map(m => m.cat))], [])

  const items = useMemo(() => {
    let list = MENU.filter(m =>
      (activeCat === 'All' || m.cat === activeCat) &&
      (m.name.toLowerCase().includes(search.toLowerCase()) ||
       m.desc.toLowerCase().includes(search.toLowerCase()))
    )
    if (sort === 'price-asc') list = [...list].sort((a, b) => smallestPrice(a) - smallestPrice(b))
    if (sort === 'price-desc') list = [...list].sort((a, b) => smallestPrice(b) - smallestPrice(a))
    return list
  }, [activeCat, search, sort])

  return (
    <section className="bg-char2 border-t border-b border-charLine" id="menu">
      <div className="max-w-site mx-auto px-4 sm:px-7 py-14 sm:py-[100px]">
        <div ref={headRef} className={`flex justify-between items-end gap-6 mb-12 flex-wrap ${revealClass(headVisible)}`}>
          <div>
            <Eyebrow>The Full Spread</Eyebrow>
            <h2 className="font-bold" style={{ fontSize: 'clamp(32px, 4vw, 46px)' }}>Menu</h2>
          </div>
          <p className="text-ashDim max-w-[440px] text-[15px]">Search, filter by category, or sort by price. Sized items show a size picker.</p>
        </div>

        <div ref={controlsRef} className={`flex gap-4 items-center justify-between mb-[30px] flex-wrap ${revealClass(controlsVisible)}`}>
          <div className="relative flex-1 min-w-[220px]">
            <Icon name="search" className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ashDim" />
            <input
              type="text"
              className="w-full bg-char border border-charLine rounded-full py-3 pl-[42px] pr-[18px] text-ash font-sans text-sm focus:border-gold focus:outline-none"
              placeholder="Search the menu — e.g. pizza, naan, zinger"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="bg-char border border-charLine text-ash rounded-full px-4 py-3 font-mono text-[12.5px]"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort: Recommended</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        <div ref={tabsRef} className={`flex gap-2.5 flex-wrap mb-9 ${revealClass(tabsVisible)}`}>
          {categories.map(cat => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-full text-[12.5px] font-semibold transition-all duration-200 border ${
                cat === activeCat
                  ? 'bg-ember border-ember text-white'
                  : 'bg-char border-charLine text-ashDim hover:bg-ember hover:border-ember hover:text-white'
              }`}
              onClick={() => setActiveCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {items.length === 0 ? (
            <div className="col-span-full text-center py-[60px] px-5 text-ashDim">
              <Icon name="search" className="w-10 h-10 mx-auto mb-4 text-charLine" />
              <p>No dishes match that search. Try "pizza" or "naan".</p>
            </div>
          ) : (
            items.map(item => <MenuItemCard key={item.id} item={item} />)
          )}
        </div>
      </div>
    </section>
  )
}
