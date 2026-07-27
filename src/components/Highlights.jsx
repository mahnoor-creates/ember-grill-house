import Icon from './Icon'
import Eyebrow from './Eyebrow'
import { HIGHLIGHTS } from '../data/highlightsData'
import { useReveal, revealClass } from '../hooks/useReveal'

export default function Highlights() {
  const [headRef, headVisible] = useReveal()

  return (
    <section className="max-w-site mx-auto px-4 sm:px-7 py-14 sm:py-[100px]" id="highlights">
      <div ref={headRef} className={`flex justify-between items-end gap-6 mb-8 sm:mb-12 flex-wrap ${revealClass(headVisible)}`}>
        <div>
          <Eyebrow>Why Ember Grill House</Eyebrow>
          <h2 className="font-bold" style={{ fontSize: 'clamp(28px, 4vw, 46px)' }}>What Sets Us Apart</h2>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-[22px]">
        {HIGHLIGHTS.map(h => (
          <div
            key={h.title}
            className="text-left px-2.5 py-3 sm:px-6 sm:py-7 rounded-lg sm:rounded-[14px] border border-charLine"
            style={{ background: 'linear-gradient(180deg, #221A15, #17120F)' }}
          >
            <Icon name={h.icon} className="w-5 h-5 sm:w-[34px] sm:h-[34px] text-gold mb-1.5 sm:mb-4" />
            <h4 className="text-[12px] sm:text-[17px] mb-0.5 sm:mb-2 leading-tight">{h.title}</h4>
            <p className="hidden sm:block text-[13.5px] text-ashDim m-0">{h.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
