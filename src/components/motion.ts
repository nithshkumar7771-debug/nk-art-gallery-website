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
 * Ref callback for plain (non-Motion) <img> elements: fades the image in the
 * instant it actually finishes loading, instead of the browser "popping" it
 * in abruptly once bytes arrive after the surrounding section has already
 * scrolled into view. Checks `.complete` immediately in case the image was
 * served from cache and loaded before this ref ever attached.
 */
export function fadeInOnLoad(el: HTMLImageElement | null) {
  if (el?.complete) el.style.opacity = '1'
}
