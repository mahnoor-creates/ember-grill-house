import Icon from './Icon'

export default function Footer() {
  return (
    <footer className="bg-char2 border-t border-charLine pt-[60px] pb-7">
      <div className="max-w-site mx-auto px-4 sm:px-7">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2.5 font-display font-bold text-[22px] text-ash mb-3.5">
              <Icon name="flame" className="w-[26px] h-[26px] flex-shrink-0" />
              Ember Grill House
            </div>
            <p className="text-ashDim text-[13.5px] max-w-[260px]">
              Bite into happiness at our food paradise — pizza, BBQ, tandoor and fast food, delivered hot.
            </p>
          </div>
          <div>
            <h5 className="text-[13px] uppercase tracking-[0.12em] text-gold mb-4 font-mono font-normal">Quick Links</h5>
            <ul className="list-none p-0 m-0 grid gap-2.5">
              <li><a href="#home" className="text-ashDim text-sm transition-colors duration-200 hover:text-ash">Home</a></li>
              <li><a href="#menu" className="text-ashDim text-sm transition-colors duration-200 hover:text-ash">Menu</a></li>
              <li><a href="#about" className="text-ashDim text-sm transition-colors duration-200 hover:text-ash">About Us</a></li>
              <li><a href="#contact" className="text-ashDim text-sm transition-colors duration-200 hover:text-ash">Contact</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-[13px] uppercase tracking-[0.12em] text-gold mb-4 font-mono font-normal">Contact</h5>
            <ul className="list-none p-0 m-0 grid gap-2.5 text-ashDim text-sm">
              <li>0312-0987654</li>
              <li>hello@embergrillhouse.pk</li>
              <li>Lahore</li>
            </ul>
          </div>
          <div>
            <h5 className="text-[13px] uppercase tracking-[0.12em] text-gold mb-4 font-mono font-normal">Follow</h5>
            <div className="flex gap-2.5">
              <a href="#" aria-label="Instagram" className="w-[38px] h-[38px] rounded-full border border-charLine flex items-center justify-center transition-all duration-200 hover:border-gold hover:bg-gold/10">
                <Icon name="instagram" className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Facebook" className="w-[38px] h-[38px] rounded-full border border-charLine flex items-center justify-center transition-all duration-200 hover:border-gold hover:bg-gold/10">
                <Icon name="facebook" className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-charLine pt-6 flex justify-between items-center text-[12.5px] text-ashDim flex-wrap gap-2.5">
          <span>© 2026 Ember Grill House. All rights reserved.</span>
          <span>For Delivery: 0312-0987654</span>
        </div>
      </div>
    </footer>
  )
}
