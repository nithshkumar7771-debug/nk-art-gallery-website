import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import type { Review } from '../data/reviews'
import { EASE_LUXE } from './motion'

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 focus-visible:rounded-sm'

const FOCUSABLE_SELECTOR = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'

export default function ReviewModal({ review, onClose }: { review: Review | null; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previouslyFocused = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!review) return

    previouslyFocused.current = document.activeElement as HTMLElement
    closeButtonRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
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
  }, [review, onClose])

  return (
    <AnimatePresence>
      {review && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE_LUXE }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/70 px-6 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-modal-heading"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.3, ease: EASE_LUXE }}
            className="relative w-full max-w-md rounded-sm border border-gold-500/30 bg-ink-950/80 p-8 text-center shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close review"
              className={`absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-cream-300/60 transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-gold-400 ${FOCUS_RING}`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>

            {review.isPublished ? (
              <>
                {review.rating > 0 && (
                  <p aria-hidden="true" className="text-sm tracking-[0.3em] text-gold-400">
                    {'★'.repeat(review.rating)}
                    <span className="text-cream-100/20">{'★'.repeat(5 - review.rating)}</span>
                  </p>
                )}

                <h3 id="review-modal-heading" className="mt-4 font-display text-xl text-cream-100">
                  {review.name}
                </h3>
                {review.city && (
                  <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.2em] text-cream-300/60">
                    {review.city}
                  </p>
                )}
                {review.date && (
                  <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.16em] text-gold-400/70">
                    {review.date}
                  </p>
                )}

                {review.portraitImage && (
                  <img
                    src={review.portraitImage}
                    alt={review.name}
                    className="mx-auto mt-5 h-20 w-20 rounded-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                )}

                <p className="mx-auto mt-5 max-w-sm font-accent text-base text-cream-300/85">{review.review}</p>
              </>
            ) : (
              <>
                <p aria-hidden="true" className="text-sm tracking-[0.3em] text-gold-400">
                  ★★★★★
                </p>

                <h3 id="review-modal-heading" className="mt-4 font-display text-xl text-cream-100">
                  Real Client Review
                </h3>

                <p className="mx-auto mt-5 max-w-sm font-accent text-base italic text-cream-300/85">
                  "This client's review will be published after receiving verified customer feedback."
                </p>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
