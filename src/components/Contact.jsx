import { useState } from 'react'
import Icon from './Icon'
import { useCart } from '../context/CartContext'
import { useReveal, revealClass } from '../hooks/useReveal'
import Eyebrow from './Eyebrow'

export default function Contact() {
  const { showToast } = useCart()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [headRef, headVisible] = useReveal()
  const [formRef, formVisible] = useReveal()

  function handleSubmit(e) {
    e.preventDefault()
    showToast("Message sent — we'll reply shortly")
    setForm({ name: '', email: '', message: '' })
  }

  const inputClass = "w-full bg-char2 border border-charLine rounded-[10px] px-4 py-3.5 text-ash font-sans text-sm"

  return (
    <section className="max-w-site mx-auto px-4 sm:px-7 py-14 sm:py-[100px]" id="contact">
      <div ref={headRef} className={`flex justify-between items-end gap-6 mb-12 flex-wrap ${revealClass(headVisible)}`}>
        <div>
          <Eyebrow>Get In Touch</Eyebrow>
          <h2 className="font-bold" style={{ fontSize: 'clamp(32px, 4vw, 46px)' }}>Contact Us</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-9 lg:gap-[50px]">
        <form ref={formRef} className={`grid gap-4 ${revealClass(formVisible)}`} onSubmit={handleSubmit}>
          <div>
            <label className="text-xs text-ashDim uppercase tracking-wider mb-1.5 block font-mono">Name</label>
            <input type="text" className={inputClass} required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="text-xs text-ashDim uppercase tracking-wider mb-1.5 block font-mono">Email</label>
            <input type="email" className={inputClass} required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="text-xs text-ashDim uppercase tracking-wider mb-1.5 block font-mono">Message</label>
            <textarea className={`${inputClass} resize-y min-h-[110px]`} required placeholder="How can we help?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          </div>
          <button className="font-bold text-sm tracking-wide uppercase px-[30px] py-4 rounded-full inline-flex items-center gap-2.5 justify-center text-white transition-transform duration-150 hover:-translate-y-0.5"
            style={{ background: 'linear-gradient(135deg, #FF8552, #B3341A)', boxShadow: '0 10px 30px -8px rgba(232,93,44,0.55)' }}
            type="submit">
            Send Message
          </button>
        </form>

        <div>
          <div className="bg-char2 border border-charLine rounded-xl sm:rounded-[14px] p-4 sm:p-7">
            <div className="flex gap-3.5 mb-5 items-start">
              <Icon name="phone" className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs uppercase tracking-wider text-ashDim font-mono">For Delivery</div>
                <div className="text-[14.5px] mt-0.5">0312-0987654</div>
              </div>
            </div>
            <div className="flex gap-3.5 mb-5 items-start">
              <Icon name="mail" className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs uppercase tracking-wider text-ashDim font-mono">Email</div>
                <div className="text-[14.5px] mt-0.5">hello@embergrillhouse.pk</div>
              </div>
            </div>
            <div className="flex gap-3.5 mb-5 items-start">
              <Icon name="pin" className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs uppercase tracking-wider text-ashDim font-mono">Address</div>
                <div className="text-[14.5px] mt-0.5">Lahore</div>
              </div>
            </div>
            <div className="flex gap-3.5 mb-5 items-start">
              <Icon name="clock" className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
              <div className="w-full">
                <div className="text-xs uppercase tracking-wider text-ashDim font-mono">Opening Hours</div>
                <table className="w-full mt-1.5 text-[13.5px]">
                  <tbody>
                    <tr><td className="py-0.5 text-ashDim">Mon – Thu</td><td className="py-0.5 text-right text-ash font-mono">12:00 PM – 11:30 PM</td></tr>
                    <tr><td className="py-0.5 text-ashDim">Fri – Sun</td><td className="py-0.5 text-right text-ash font-mono">12:00 PM – 1:00 AM</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="rounded-[14px] overflow-hidden border border-charLine mt-5" style={{ filter: 'grayscale(0.4) invert(0.92) contrast(0.9)' }}>
              <iframe
                className="w-full h-[220px] border-0 block"
                src="https://www.openstreetmap.org/export/embed.html?bbox=74.21%2C31.40%2C74.25%2C31.43&layer=mapnik&marker=31.415%2C74.230"
                loading="lazy"
                title="Restaurant location map"
              />
            </div>
            <div className="flex gap-2.5 mt-[22px]">
              <a href="#" aria-label="Instagram" className="w-[38px] h-[38px] rounded-full border border-charLine flex items-center justify-center transition-all duration-200 hover:border-gold hover:bg-gold/10">
                <Icon name="instagram" className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Facebook" className="w-[38px] h-[38px] rounded-full border border-charLine flex items-center justify-center transition-all duration-200 hover:border-gold hover:bg-gold/10">
                <Icon name="facebook" className="w-4 h-4" />
              </a>
              <a href="#" aria-label="WhatsApp" className="w-[38px] h-[38px] rounded-full border border-charLine flex items-center justify-center transition-all duration-200 hover:border-gold hover:bg-gold/10">
                <Icon name="whatsapp" className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
