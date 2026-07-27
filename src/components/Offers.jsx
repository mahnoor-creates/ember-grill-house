import { OFFERS } from '../data/offersData'
import { useReveal, revealClass } from '../hooks/useReveal'
import Eyebrow from './Eyebrow'

export default function Offers() {
  const [headRef, headVisible] = useReveal()

  return (
    <section className="max-w-site mx-auto px-4 sm:px-7 py-14 sm:py-[100px]" id="offers">
      <div ref={headRef} className={`flex justify-between items-end gap-6 mb-8 sm:mb-12 flex-wrap ${revealClass(headVisible)}`}>
        <div>
          <Eyebrow>Deals of the Season</Eyebrow>
          <h2 className="font-bold" style={{ fontSize: 'clamp(28px, 4vw, 46px)' }}>Special Offers</h2>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-[22px]">
        {OFFERS.map(o => (
          <div
            key={o.title}
            className="p-4 sm:p-7 rounded-xl sm:rounded-[14px] relative border border-charLine overflow-hidden"
            style={{ background: 'linear-gradient(160deg, #221A15, #2C2119)' }}
          >
            <span className="font-mono text-[10px] sm:text-[11px] text-char bg-goldSoft px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full inline-block mb-2.5 sm:mb-3.5 font-bold">{o.badge}</span>
            <h4 className="text-base sm:text-xl mb-2 sm:mb-3">{o.title}</h4>
            <ul className="m-0 mb-3 sm:mb-4 p-0 list-none grid gap-1 sm:gap-1.5">
              {o.items.map(i => (
                <li key={i} className="text-[11px] sm:text-[13.5px] text-ashDim flex gap-2 before:content-['—'] before:text-ember">{i}</li>
              ))}
            </ul>
            <div className="font-mono text-lg sm:text-2xl text-goldSoft">{o.price}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
