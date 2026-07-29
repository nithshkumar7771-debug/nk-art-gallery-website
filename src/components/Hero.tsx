import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import livingWebp640 from '../assets/rooms/living-room-640.webp'
import livingWebp1024 from '../assets/rooms/living-room-1024.webp'
import livingWebp1536 from '../assets/rooms/living-room-1536.webp'
import livingJpg1536 from '../assets/rooms/living-room-1536.jpg'
import { FADE_UP, IMAGE_REVEAL, IMAGE_SCRIM } from './motion'
import { ARTWORK_TRIGGER_CLASS, useGalleryLightbox } from '../context/GalleryLightboxContext'

// Above-the-fold entrance gets its own, longer initial delay (lets the photo
// fade in first) — every other (scroll-triggered) section uses the shared
// STAGGER_CONTAINER from './motion' instead.
const HERO_STAGGER_CONTAINER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
}

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 focus-visible:rounded-sm'

function HeroCopy() {
  return (
    <motion.div initial="hidden" animate="visible" variants={HERO_STAGGER_CONTAINER} className="mx-auto max-w-xl text-center">
      <motion.div variants={FADE_UP} className="flex items-center justify-center gap-3">
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold-500" />
        <span className="font-sans text-[11px] uppercase tracking-[0.35em] text-gold-400">
          Handcrafted Graphite Portraiture
        </span>
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold-500" />
      </motion.div>
      <motion.h1
        variants={FADE_UP}
        className="mt-4 text-balance font-display text-[1.9rem] leading-[1.12] text-cream-100 sm:text-[2.4rem] lg:text-[2.7rem] xl:text-[3.1rem]"
      >
        Timeless Portraits,
        <br />
        <span className="italic text-gold-300">Drawn</span> Entirely by Hand.
      </motion.h1>
      <motion.p variants={FADE_UP} className="mx-auto mt-4 max-w-md font-accent text-[0.9rem] text-cream-100/85 sm:text-base">
        Step into a gallery of hand-drawn graphite portraits — each one composed with the warmth and detail of a
        cherished family heirloom.
      </motion.p>
      <motion.div
        variants={FADE_UP}
        className="mt-6 flex flex-col items-center gap-3 sm:mt-8 sm:flex-row sm:justify-center sm:gap-4"
      >
        <Link
          to="/family"
          className={`group inline-flex w-full items-center justify-center gap-2 rounded-sm bg-gold-500 px-7 py-3 font-sans text-[10.5px] font-medium uppercase tracking-[0.2em] text-ink-950 transition-[background-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-gold-400 hover:shadow-[0_0_30px_-5px_rgba(201,162,39,0.6)] active:translate-y-0 active:scale-[0.98] active:duration-150 sm:w-auto ${FOCUS_RING}`}
        >
          View the Gallery
          <svg
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path d="M2 8h11.5M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
        <Link
          to="/order"
          className={`w-full rounded-sm border border-cream-100/40 px-7 py-3 text-center font-sans text-[10.5px] uppercase tracking-[0.2em] text-cream-100 backdrop-blur-[2px] transition-[border-color,color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-gold-400/70 hover:text-gold-300 active:translate-y-0 active:scale-[0.98] active:duration-150 sm:w-auto ${FOCUS_RING}`}
        >
          Commission Yours
        </Link>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const { openLightbox } = useGalleryLightbox()

  return (
    <section id="living-room" className="relative w-full scroll-mt-20 overflow-hidden bg-ink-950">
      {/* Positioning context shared by the photo and its copy, so the copy can overlay
          the photo's bottom edge at lg+ while flowing normally beneath it below that. */}
      <div className="relative w-full">
        <div className="relative aspect-[3/2] w-full">
          <button
            type="button"
            onClick={() => openLightbox('living-room')}
            aria-label="View full artwork: living room portrait wall"
            className={ARTWORK_TRIGGER_CLASS}
          >
            <picture>
              <source
                type="image/webp"
                srcSet={`${livingWebp640} 640w, ${livingWebp1024} 1024w, ${livingWebp1536} 1536w`}
                sizes="100vw"
              />
              <motion.img
                initial="hidden"
                animate="visible"
                variants={IMAGE_REVEAL}
                src={livingJpg1536}
                alt="A warm, softly lit living room with four framed graphite portraits — a woman in profile, an embracing couple, a laughing baby, and a dog — displayed above a sofa, beside a floor lamp and potted plant, with an archway leading to a hallway of further portraits."
                className="absolute inset-0 h-full w-full object-cover"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </picture>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={IMAGE_SCRIM}
              className="pointer-events-none absolute inset-0 bg-ink-950"
              aria-hidden="true"
            />
          </button>

          {/* Scrim only applies once the copy is overlaid on top (xl+, where the image is
              tall enough that the text can't reach up into the portrait frames) */}
          <div className="photo-scrim-bottom pointer-events-none absolute inset-0 hidden xl:block" aria-hidden="true" />
        </div>

        {/* Below the photo up through lg (at 1024px the image is only ~500px tall — an
            overlaid text block would reach up into the portrait frames); overlaid on the
            photo's bottom edge from xl (1280px) up, where it clears the frames with room
            to spare. */}
        <div className="px-6 py-10 sm:px-10 sm:py-14 xl:absolute xl:inset-x-0 xl:bottom-0 xl:z-10 xl:px-16 xl:py-0 xl:pb-8">
          <HeroCopy />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="flex justify-center pb-6"
      >
        <div className="mouse-indicator">
          <span className="mouse-wheel animate-mouse-scroll" />
        </div>
      </motion.div>
    </section>
  )
}
