/**
 * A single fixed backdrop shared by every room on the page. It never moves or
 * repaints as you scroll — only the furniture/content in front of it changes
 * per section — so the whole site reads as one continuously-lit house rather
 * than a stack of independently-styled pages.
 */
export default function HouseAtmosphere() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div className="room-wall absolute inset-0" />
      <div className="wall-texture absolute inset-0" />
      <div className="room-vignette absolute inset-0" />
      <div className="grain-overlay absolute inset-0" />
    </div>
  )
}
