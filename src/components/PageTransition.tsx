import { motion } from 'motion/react'
import { Suspense, type ReactNode } from 'react'
import { EASE_LUXE } from './motion'

const VARIANTS = {
  hidden: { opacity: 0, y: 10, scale: 0.99, filter: 'brightness(1)' },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'brightness(1)',
    transition: { duration: 0.45, ease: EASE_LUXE },
  },
  exit: {
    opacity: 0,
    y: -6,
    scale: 0.995,
    filter: 'brightness(0.55)',
    transition: { duration: 0.25, ease: EASE_LUXE },
  },
}

/** Wraps a routed page with the entering/leaving side of the room-to-room
 * transition — a soft fade + tiny lift + scale on entry, and a gentle
 * fade + darken on exit (the room-to-room cinematic overlay covers the
 * moment of the actual swap; this is the subtle motion visible at its
 * edges). Each page owns its own Suspense boundary (rather than one shared
 * boundary around the whole AnimatePresence) so a lazy chunk resolving
 * can't stall the exit/enter sequence of the page that's already animating
 * out. */
export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div initial="hidden" animate="visible" exit="exit" variants={VARIANTS}>
      <Suspense fallback={null}>{children}</Suspense>
    </motion.div>
  )
}
