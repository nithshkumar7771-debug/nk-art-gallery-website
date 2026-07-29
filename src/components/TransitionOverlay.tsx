import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import logo from '../assets/nk-logo-gold-mark.png'
import { EASE_LUXE } from './motion'

type Phase = 'idle' | 'covering' | 'holding' | 'revealing'

// Full sequence sums to ~680ms (within the 500-700ms target, under the 800ms
// ceiling). Reduced-motion collapses the whole thing to a quick black flash.
const FULL = { cover: 220, hold: 200, reveal: 260 }
const REDUCED = { cover: 60, hold: 40, reveal: 100 }

/**
 * A full-screen "room to room" cinematic transition, decoupled from the
 * actual route swap: it never gates navigation or page mounting, it's a
 * purely decorative black curtain (driven by wall-clock timers, not
 * animation-completion callbacks) that happens to cover the moment the
 * page underneath changes. Mounted once at the app root, above the sidebar.
 */
export default function TransitionOverlay() {
  const { pathname } = useLocation()
  const prefersReducedMotion = useReducedMotion()
  const [phase, setPhase] = useState<Phase>('idle')
  const isFirstRender = useRef(true)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    const d = prefersReducedMotion ? REDUCED : FULL
    setPhase('covering')
    const toHold = setTimeout(() => setPhase('holding'), d.cover)
    const toReveal = setTimeout(() => setPhase('revealing'), d.cover + d.hold)
    const toIdle = setTimeout(() => setPhase('idle'), d.cover + d.hold + d.reveal)

    return () => {
      clearTimeout(toHold)
      clearTimeout(toReveal)
      clearTimeout(toIdle)
    }
    // Only the route actually changing should retrigger the sequence.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  if (phase === 'idle') return null

  const d = prefersReducedMotion ? REDUCED : FULL
  const overlayVisible = phase === 'covering' || phase === 'holding'
  const logoVisible = phase === 'holding'
  const overlayDuration = phase === 'covering' ? d.cover : phase === 'holding' ? d.hold : d.reveal
  const logoDuration = phase === 'covering' ? d.cover * 0.6 : phase === 'holding' ? d.hold : d.reveal * 0.5

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute inset-0 bg-ink-950"
        initial={{ opacity: 0 }}
        animate={{ opacity: overlayVisible ? 1 : 0 }}
        transition={{ duration: overlayDuration / 1000, ease: EASE_LUXE }}
      />
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: logoVisible ? 1 : 0 }}
        transition={{ duration: logoDuration / 1000, ease: EASE_LUXE }}
      >
        <motion.img
          src={logo}
          alt=""
          className="h-11 w-auto sm:h-12"
          initial={{ scale: 0.92 }}
          animate={{ scale: logoVisible ? 1 : 0.92 }}
          transition={{ duration: logoDuration / 1000, ease: EASE_LUXE }}
        />
        <motion.span
          className="h-px w-14 bg-gold-400 sm:w-16"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: logoVisible ? 1 : 0 }}
          transition={{ duration: logoDuration / 1000, ease: EASE_LUXE }}
        />
      </motion.div>
    </div>
  )
}
