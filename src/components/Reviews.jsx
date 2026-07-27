import Eyebrow from './Eyebrow'
import { REVIEWS } from '../data/reviewsData'
import { useReveal, revealClass } from '../hooks/useReveal'

function initials(name) {
  return name.split(' ').map(w => w[0]).join('')
}

export default function Reviews() {
  const [headRef, headVisible] = useReveal()

  return (
    <section className="max-w-site mx-auto px-4 sm:px-7 py-14 sm:py-[100px]" id="reviews">
      <div ref={headRef} className={`flex justify-between items-end gap-6 mb-8 sm:mb-12 flex-wrap ${revealClass(headVisible)}`}>
        <div>
          <Eyebrow>Word on the Street</Eyebrow>
          <h2 className="font-bold" style={{ fontSize: 'clamp(28px, 4vw, 46px)' }}>Customer Reviews</h2>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
        {REVIEWS.map(r => (
          <div className="bg-char2 border border-dashed border-charLine rounded-xl sm:rounded-[14px] p-3 sm:p-7" key={r.name + r.text.slice(0, 10)}>
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-4">
              <div
                className="w-7 h-7 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-display font-bold text-[11px] sm:text-base flex-shrink-0"
                style={{ color: '#241A08', background: 'linear-gradient(135deg, #DDBE5E, #E85D2C)' }}
              >
                {initials(r.name)}
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-[11px] sm:text-[14.5px] truncate">{r.name}</div>
                <div className="text-gold text-[10px] sm:text-[13px] tracking-[1px] sm:tracking-[2px]">{'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}</div>
              </div>
            </div>
            <p className="text-[11px] sm:text-sm text-ashDim italic line-clamp-4 sm:line-clamp-none">"{r.text}"</p>
          </div>
        ))}
      </div>
    </section>
  )
}
