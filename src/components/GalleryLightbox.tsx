import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useRef } from 'react'
import type { GalleryImage } from '../data/galleryImages'
import { useArtworkReveal } from '../hooks/useArtworkReveal'
import { EASE_LUXE } from './motion'

const FOCUSABLE_SELECTOR = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
const SWIPE_THRESHOLD = 50

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="h-5 w-5" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

function ChevronIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
      <path d={direction === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  )
}

/** Reusable per-image reveal: keyed by the parent so switching artwork via
 * Previous/Next fully remounts this (fresh scrim, fresh load check) instead
 * of needing a separate transition system for in-lightbox navigation — the
 * exact same "unveiling" effect used across the site handles it. */
function LightboxArtwork({ image }: { image: GalleryImage }) {
  const { imgRef, scrimRef, onLoad } = useArtworkReveal()

  return (
    <div className="relative flex max-h-[80vh] max-w-[92vw] items-center justify-center sm:max-h-[85vh]">
      <picture>
        <source type="image/webp" srcSet={image.webpSrcSet} sizes="90vw" />
        <img
          ref={imgRef}
          onLoad={onLoad}
          src={image.fallbackSrc}
          alt={image.alt}
          style={{ opacity: 0, transition: 'opacity 1.1s ease-out' }}
          className="max-h-[80vh] max-w-[92vw] object-contain sm:max-h-[85vh]"
        />
      </picture>
      <div
        ref={scrimRef}
        aria-hidden="true"
        style={{ opacity: 1, transition: 'opacity 0.9s ease-out' }}
        className="pointer-events-none absolute inset-0 bg-ink-950"
      />
    </div>
  )
}

interface GalleryLightboxProps {
  images: GalleryImage[]
  activeIndex: number | null
  onClose: () => void
  onNavigate: (index: number) => void
}

/** Fullscreen luxury lightbox for viewing any artwork in the gallery in
 * detail — reusable and data-driven: pass any images array/index/handlers,
 * it doesn't know about specific rooms. */
export default function GalleryLightbox({ images, activeIndex, onClose, onNavigate }: GalleryLightboxProps) {
  const isOpen = activeIndex !== null
  const image = activeIndex !== null ? images[activeIndex] : null
  const containerRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previouslyFocused = useRef<HTMLElement | null>(null)
  const touchStartX = useRef<number | null>(null)

  // Kept current via a ref rather than in useCallback's own deps, so goPrev/
  // goNext keep a STABLE identity across navigations — otherwise the
  // focus-trap effect below (which depends on them) would tear down and
  // rebuild its keydown listener on every single Previous/Next press.
  const latest = useRef({ activeIndex, images, onNavigate })
  latest.current = { activeIndex, images, onNavigate }

  const goPrev = useCallback(() => {
    const { activeIndex, images, onNavigate } = latest.current
    if (activeIndex === null) return
    onNavigate((activeIndex - 1 + images.length) % images.length)
  }, [])

  const goNext = useCallback(() => {
    const { activeIndex, images, onNavigate } = latest.current
    if (activeIndex === null) return
    onNavigate((activeIndex + 1) % images.length)
  }, [])

  useEffect(() => {
    if (!isOpen) return

    previouslyFocused.current = document.activeElement as HTMLElement
    closeButtonRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key === 'ArrowLeft') {
        goPrev()
        return
      }
      if (e.key === 'ArrowRight') {
        goNext()
        return
      }
      if (e.key === 'Tab' && containerRef.current) {
        const focusable = containerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused.current?.focus()
    }
  }, [isOpen, onClose, goPrev, goNext])

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (delta > SWIPE_THRESHOLD) goPrev()
    else if (delta < -SWIPE_THRESHOLD) goNext()
    touchStartX.current = null
  }

  return (
    <AnimatePresence>
      {isOpen && image && (
        <motion.div
          ref={containerRef}
          role="dialog"
          aria-modal="true"
          aria-label={image.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE_LUXE }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink-950 px-4 py-12 sm:px-10 sm:py-16"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <motion.div
            key={image.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE_LUXE }}
          >
            <LightboxArtwork image={image} />
          </motion.div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close artwork viewer"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-cream-300/70 transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-gold-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 focus-visible:rounded-sm sm:right-6 sm:top-6"
          >
            <CloseIcon />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous artwork"
                className="absolute left-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-cream-300/70 transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-gold-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 focus-visible:rounded-sm sm:flex sm:left-4 lg:left-8"
              >
                <ChevronIcon direction="left" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next artwork"
                className="absolute right-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-cream-300/70 transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-gold-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 focus-visible:rounded-sm sm:flex sm:right-4 lg:right-8"
              >
                <ChevronIcon direction="right" />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
