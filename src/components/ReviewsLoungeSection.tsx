import { useState, type CSSProperties } from 'react'
import { motion } from 'motion/react'
import AmbientVideo from './AmbientVideo'
import ReviewModal from './ReviewModal'
import { REVIEWS, type Review } from '../data/reviews'
import reviewsPosterJpg from '../assets/rooms/reviews-lounge-poster.jpg'
import reviewsPosterWebp from '../assets/rooms/reviews-lounge-poster.webp'
import reviewsWebm from '../assets/rooms/reviews-lounge.webm'
import reviewsMp4 from '../assets/rooms/reviews-lounge.mp4'
import { FADE_UP, STAGGER_CONTAINER } from './motion'

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 focus-visible:rounded-sm'

/**
 * Percentages are mapped to the frames' actual on-screen positions,
 * accounting for the video's 16:9 source being object-cover-cropped into
 * the section's aspect-[3/2] box (crops ~7.8% off each side horizontally,
 * no vertical crop) — not just raw source-pixel percentages.
 */
const FRAME_HOTSPOTS: { review: Review; style: CSSProperties }[] = [
  { review: REVIEWS[0], style: { left: '38%', top: '14.5%', width: '15.7%', height: '34%' } },
  { review: REVIEWS[1], style: { left: '55%', top: '14.5%', width: '15.7%', height: '34%' } },
  { review: REVIEWS[2], style: { left: '73.5%', top: '14%', width: '17.5%', height: '34.5%' } },
]

export default function ReviewsLoungeSection() {
  const [activeReview, setActiveReview] = useState<Review | null>(null)

  return (
    <section id="reviews" className="relative w-full scroll-mt-20 overflow-hidden bg-ink-950">
      <div className="relative aspect-[3/2] w-full overflow-hidden">
        <AmbientVideo
          posterJpg={reviewsPosterJpg}
          posterWebp={reviewsPosterWebp}
          videoWebm={reviewsWebm}
          videoMp4={reviewsMp4}
          alt="The NK Art Gallery Reviews Lounge — a warm fireplace, leather chesterfield sofa, and bookshelves beneath three framed client reviews on the wall."
        />

        <div className="pointer-events-none absolute inset-0">
          {FRAME_HOTSPOTS.map((spot, i) => (
            <button
              key={spot.review.id}
              type="button"
              onClick={() => setActiveReview(spot.review)}
              aria-label={`View client review ${i + 1}`}
              className={`group pointer-events-auto absolute rounded-sm ${FOCUS_RING}`}
              style={spot.style}
            >
              <span
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-sm opacity-0 shadow-[0_0_28px_6px_rgba(201,162,39,0.4)] transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity] group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-6 py-12 text-center sm:px-10 sm:py-14 lg:px-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={STAGGER_CONTAINER}
        >
          <motion.p variants={FADE_UP} className="font-sans text-[11px] uppercase tracking-[0.35em] text-gold-400">
            Client Experiences
          </motion.p>
          <motion.h2 variants={FADE_UP} className="mt-4 font-display text-[2rem] text-cream-100 sm:text-[2.5rem]">
            Reviews Lounge
          </motion.h2>
          <motion.p variants={FADE_UP} className="mx-auto mt-4 max-w-lg font-accent text-base text-cream-300/80 sm:text-lg">
            Hover or tap a frame above to read a client's story — genuine reviews will appear here as they're shared.
          </motion.p>
        </motion.div>
      </div>

      <ReviewModal review={activeReview} onClose={() => setActiveReview(null)} />
    </section>
  )
}
