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

/** Entrance reveal for artwork/portrait images — subtle fade + scale-down, distinct from FADE_UP's vertical lift. */
export const IMAGE_REVEAL = {
  hidden: { opacity: 0, scale: 1.02 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: EASE_LUXE } },
}

/**
 * Companion scrim for images that reveal via Motion's own hidden/visible
 * variants (as opposed to a load-triggered fade — see useArtworkReveal for
 * that case): a dark veil that starts opaque and fades away on the same
 * trigger as the image itself, so the image feels unveiled rather than
 * simply faded in.
 */
export const IMAGE_SCRIM = {
  hidden: { opacity: 1 },
  visible: { opacity: 0, transition: { duration: 0.9, ease: EASE_LUXE } },
}
