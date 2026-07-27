// Small reusable label used above every section heading (e.g. "OFF THE MENU").
export default function Eyebrow({ children }) {
  return (
    <div className="font-mono uppercase tracking-[0.22em] text-xs text-gold flex items-center gap-2.5 mb-3.5 before:content-[''] before:w-[22px] before:h-px before:bg-gold">
      {children}
    </div>
  )
}
