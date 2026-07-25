/** Shared entrance-animation variants so every room reveals the same way. */
export const EASE_LUXE = [0.16, 1, 0.3, 1] as const

export const FADE_UP = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_LUXE } },
}

export const STAGGER_CONTAINER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}
