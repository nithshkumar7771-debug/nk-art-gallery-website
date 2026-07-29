import { useLocation } from 'react-router-dom'

const GOLD = '201,162,39'
const WALNUT = '74,47,28'

/**
 * Per-room ambient glow — the same soft radial falloff everywhere, only its
 * position/size/tint/peak-opacity differ, so switching rooms cross-fades
 * between pre-rendered layers (smooth via CSS opacity) rather than trying to
 * animate a gradient's own shape. Kept deliberately subtle: felt, not seen.
 */
const ROOMS: { path: string; x: string; y: string; size: string; color: string; opacity: number }[] = [
  { path: '/', x: '50%', y: '38%', size: '65%', color: GOLD, opacity: 0.07 }, // warm luxury
  { path: '/studio', x: '50%', y: '48%', size: '36%', color: GOLD, opacity: 0.1 }, // focused spotlight
  { path: '/family', x: '50%', y: '45%', size: '72%', color: WALNUT, opacity: 0.06 }, // warm elegant
  { path: '/couple', x: '50%', y: '42%', size: '55%', color: GOLD, opacity: 0.07 }, // gentle golden
  { path: '/pet', x: '50%', y: '66%', size: '65%', color: WALNUT, opacity: 0.06 }, // cozy
  { path: '/reviews', x: '50%', y: '78%', size: '78%', color: GOLD, opacity: 0.09 }, // fireplace warmth
  { path: '/order', x: '50%', y: '40%', size: '60%', color: GOLD, opacity: 0.06 }, // confident, ready
  { path: '/about', x: '38%', y: '45%', size: '55%', color: GOLD, opacity: 0.07 }, // artist studio
  { path: '/contact', x: '50%', y: '50%', size: '82%', color: GOLD, opacity: 0.04 }, // calm luxury finish
]

/**
 * A single fixed backdrop shared by every room on the page. It never moves or
 * repaints as you scroll — only the furniture/content in front of it changes
 * per section — so the whole site reads as one continuously-lit house rather
 * than a stack of independently-styled pages. The ambient glow layers below
 * add one extremely subtle per-room variation on top of that shared backdrop,
 * cross-fading slowly enough to feel like the room's own lighting settling in
 * rather than an obvious effect switching on.
 */
export default function HouseAtmosphere() {
  const { pathname } = useLocation()

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div className="room-wall absolute inset-0" />
      <div className="wall-texture absolute inset-0" />
      {ROOMS.map((room) => (
        <div
          key={room.path}
          className="room-ambience absolute inset-0"
          style={{
            opacity: pathname === room.path ? room.opacity : 0,
            background: `radial-gradient(${room.size} circle at ${room.x} ${room.y}, rgba(${room.color},0.9), transparent 70%)`,
          }}
        />
      ))}
      <div className="room-vignette absolute inset-0" />
      <div className="grain-overlay absolute inset-0" />
    </div>
  )
}
