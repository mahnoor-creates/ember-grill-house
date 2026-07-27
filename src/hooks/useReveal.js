import { useEffect, useRef, useState } from 'react'

// Per-element scroll-reveal hook — attach the returned ref to any element,
// and use `visible` to conditionally apply Tailwind opacity/translate classes.
export function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.15 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, visible]
}

// Shared classes for the fade-up-on-scroll effect.
export const revealClass = (visible) =>
  `transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`
