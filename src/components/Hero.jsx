import { useState } from 'react'
import Icon from './Icon'
import { useCart } from '../context/CartContext'
import Eyebrow from './Eyebrow'

export default function Hero() {
  const { setCartOpen } = useCart()
  const [photoLoaded, setPhotoLoaded] = useState(false)
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <header
      className="relative min-h-screen flex items-center overflow-hidden pt-20 bg-char"
      style={{
        backgroundImage:
          'radial-gradient(ellipse at 30% 110%, rgba(232,93,44,0.35), transparent 55%), radial-gradient(ellipse at 75% 20%, rgba(201,162,39,0.12), transparent 50%)',
      }}
      id="home"
    >
      {!photoFailed && (
        <div className={`absolute inset-0 z-[1] transition-opacity duration-700 ${photoLoaded ? 'opacity-[0.28]' : 'opacity-0'}`}>
          <img
            src="/images/hero.jpg"
            alt=""
            className="w-full h-full object-cover"
            onLoad={() => setPhotoLoaded(true)}
            onError={() => setPhotoFailed(true)}
          />
        </div>
      )}

      <div className="relative z-[2] w-full max-w-site mx-auto px-4 sm:px-7 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-[50px] items-center">
        <div>
          <Eyebrow>Pizza · BBQ · Tandoor · Fast Food</Eyebrow>
          <h1
            className="font-bold uppercase text-ash leading-[0.98]"
            style={{ fontSize: 'clamp(48px, 7vw, 92px)', fontWeight: 900 }}
          >
            Ember <span className="text-ember not-italic">Grill</span><br />House
          </h1>
          <p className="mt-5 text-lg text-goldSoft max-w-[480px] font-semibold">
            Bite Into Happiness At Our Food Paradise!
          </p>
          <p className="mt-2.5 text-[15px] text-ashDim max-w-[480px]">
            Wood-fired pizza, charcoal BBQ, fresh tandoor naan and fast food favourites — all under one roof, delivered fast.
          </p>
          <div className="flex gap-4 mt-9 flex-wrap">
            <button
              className="font-bold text-sm tracking-wide uppercase px-[30px] py-4 rounded-full inline-flex items-center gap-2.5 text-white transition-transform duration-150 hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, #FF8552, #B3341A)', boxShadow: '0 10px 30px -8px rgba(232,93,44,0.55)' }}
              onClick={() => setCartOpen(true)}
            >
              <Icon name="cart" />
              Order Now
            </button>
            <a
              href="#menu"
              className="font-bold text-sm tracking-wide uppercase px-[30px] py-4 rounded-full inline-flex items-center gap-2.5 bg-transparent text-ash border border-charLine transition-transform duration-150 hover:-translate-y-0.5 hover:border-gold hover:text-goldSoft"
            >
              View Menu
            </a>
          </div>
        </div>

        <div
          className="hidden lg:block relative z-[2] bg-char2 border border-charLine rounded-[14px] p-[30px]"
          style={{ boxShadow: '0 30px 60px -20px rgba(0,0,0,0.6)' }}
        >
          <div className="font-mono text-xs text-gold uppercase tracking-[0.16em]">Ramadan Deal 2</div>
          <h3 className="text-2xl mt-2.5">Pizza + Burgers + Fries + Drink</h3>
          <p className="text-ashDim text-[13.5px] mt-2">1 medium pizza, 2 zinger burgers, 1 medium masala fries, 1 litre cold drink.</p>
          <div className="font-mono text-3xl text-goldSoft mt-4">Rs. 1599</div>
        </div>
      </div>
    </header>
  )
}
