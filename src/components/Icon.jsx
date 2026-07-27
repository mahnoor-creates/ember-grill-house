import { ICONS } from '../data/icons'

// Renders one of the line-art SVG icons from data/icons.js by name.
export default function Icon({ name, className = '' }) {
  const svg = ICONS[name]
  if (!svg) return null
  return <span className={className} dangerouslySetInnerHTML={{ __html: svg }} />
}
