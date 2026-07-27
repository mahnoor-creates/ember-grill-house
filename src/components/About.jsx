import { useReveal, revealClass } from '../hooks/useReveal'
import Eyebrow from './Eyebrow'

export default function About() {
  const [visualRef, visualVisible] = useReveal()
  const [copyRef, copyVisible] = useReveal()

  return (
    <section className="max-w-site mx-auto px-4 sm:px-7 py-14 sm:py-[100px]" id="about">
      <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-9 lg:gap-[60px] items-center">
        <div ref={visualRef} className={`rounded-xl sm:rounded-[14px] border border-charLine bg-char2 p-5 sm:p-[34px] relative ${revealClass(visualVisible)}`}>
          <Eyebrow>Our Story</Eyebrow>
          <svg className="w-full h-auto" viewBox="0 0 320 320" fill="none">
            <circle cx="160" cy="160" r="140" stroke="#3D2E23" strokeWidth="2" />
            <circle cx="160" cy="160" r="105" stroke="#C9A227" strokeWidth="1.5" strokeDasharray="6 8" />
            <circle cx="160" cy="160" r="70" stroke="#E85D2C" strokeWidth="2" />
            <path d="M160 90c8 20-14 26-14 46a20 20 0 0 0 40 0c0-7-3-13-7-13 10 6 20 20 20 40a34 34 0 1 1-68 0c0-26 13-40 20-52 4-8 6-14 9-21z" fill="#E85D2C" opacity="0.9" />
          </svg>
        </div>
        <div ref={copyRef} className={revealClass(copyVisible)}>
          <h2 style={{ fontSize: 36, marginBottom: 18 }}>One Menu, Every Craving</h2>
          <p className="text-ashDim text-[15px] mb-[18px]">Ember Grill House brings together four kitchens under one roof: wood-fired pizza, charcoal BBQ, a working tandoor for fresh naan and paratha, and a full fast-food line-up of burgers, wraps and shawarmas.</p>
          <p className="text-ashDim text-[15px] mb-[18px]">Everything's cooked to order and built for delivery — hot, fast, and straight to your door across the city.</p>
          <ul className="list-none p-0 mt-6 grid gap-3.5">
            <li className="flex gap-3 items-start text-sm text-ashDim">
              <svg className="w-[18px] h-[18px] text-ember flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6 9 17l-5-5" /></svg>
              Fresh dough, fresh marinade, made daily — nothing sits.
            </li>
            <li className="flex gap-3 items-start text-sm text-ashDim">
              <svg className="w-[18px] h-[18px] text-ember flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6 9 17l-5-5" /></svg>
              One number for delivery, one menu for the whole family.
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
