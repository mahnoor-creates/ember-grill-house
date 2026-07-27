import { useState } from 'react'
import Icon from './Icon'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { itemCount, setCartOpen } = useCart()

  const links = [
    { href: '#home', label: 'Home' },
    { href: '#menu', label: 'Menu' },
    { href: '#order', label: 'Order Online', onClick: () => setCartOpen(true) },
    { href: '#about', label: 'About Us' },
    { href: '#contact', label: 'Contact' },
  ]

  const navLinkClass =
    "text-sm font-medium text-ashDim relative py-1 transition-colors duration-200 hover:text-ash focus-visible:text-ash " +
    "after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-0 after:h-0.5 after:bg-ember after:transition-all after:duration-300 hover:after:w-full"

  return (
    <nav className="fixed top-0 left-0 right-0 z-[500] backdrop-blur-md border-b border-charLine bg-[rgba(23,18,15,0.9)]">
      <div className="max-w-site mx-auto px-4 sm:px-7 py-3.5 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5 font-display font-bold text-[22px] text-ash">
          <Icon name="flame" className="w-[26px] h-[26px] flex-shrink-0" />
          Ember Grill House
        </a>

        <ul className="hidden md:flex gap-[30px] list-none m-0 p-0">
          {links.map(link => (
            <li key={link.label}>
              <a
                href={link.href}
                className={navLinkClass}
                onClick={link.onClick ? (e) => { e.preventDefault(); link.onClick() } : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <span className="hidden lg:flex font-mono text-[12.5px] text-goldSoft border border-charLine px-3 py-2 rounded-full items-center gap-1.5">
            <Icon name="phone" className="w-[13px] h-[13px]" /> 0312-0987654
          </span>
          <button
            className="relative flex items-center gap-2 bg-transparent border border-charLine text-ash px-3.5 py-2 rounded-full text-[13px] font-semibold transition-colors duration-200 hover:border-gold hover:bg-gold/10"
            onClick={() => setCartOpen(true)}
          >
            <Icon name="cart" />
            Cart
            <span className="absolute -top-1.5 -right-1.5 bg-ember text-white text-[11px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center font-mono">
              {itemCount}
            </span>
          </button>
          <button
            className="md:hidden bg-transparent border-none text-ash p-1.5"
            aria-label="Menu"
            onClick={() => setMobileOpen(o => !o)}
          >
            <Icon name="menuBars" className="w-6 h-6" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <ul className="flex md:hidden flex-col gap-0 list-none m-0 px-7 pb-[18px]">
          {links.map(link => (
            <li key={link.label} className="py-2.5">
              <a
                href={link.href}
                className={navLinkClass}
                onClick={(e) => { if (link.onClick) { e.preventDefault(); link.onClick() }; setMobileOpen(false) }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
