import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import familyWebp640 from '../assets/rooms/family-room-640.webp'
import familyWebp1024 from '../assets/rooms/family-room-1024.webp'
import familyWebp1536 from '../assets/rooms/family-room-1536.webp'
import familyJpg1536 from '../assets/rooms/family-room-1536.jpg'
import mountainRetreatWebp320 from '../assets/rooms/mountain-retreat-320.webp'
import mountainRetreatWebp640 from '../assets/rooms/mountain-retreat-640.webp'
import mountainRetreatWebp1170 from '../assets/rooms/mountain-retreat-1170.webp'
import mountainRetreatJpg1170 from '../assets/rooms/mountain-retreat-1170.jpg'
import { FADE_UP, IMAGE_REVEAL, STAGGER_CONTAINER } from './motion'
import { useArtworkReveal } from '../hooks/useArtworkReveal'
import { ARTWORK_TRIGGER_CLASS, useGalleryLightbox } from '../context/GalleryLightboxContext'

/** Framed originals hung on the Family Room's gallery wall below the room
 * scene. Each entry renders as one framed piece in the wall grid and opens
 * in the shared lightbox via its gallery id — add an object here (plus a
 * matching GALLERY_IMAGES entry) to hang another artwork. */
const WALL_ARTWORKS = [
  {
    id: 'mountain-retreat',
    title: 'Mountain Retreat',
    medium: 'Graphite on Paper',
    aspect: 'aspect-[1170/1600]',
    webpSrcSet: `${mountainRetreatWebp320} 320w, ${mountainRetreatWebp640} 640w, ${mountainRetreatWebp1170} 1170w`,
    fallbackSrc: mountainRetreatJpg1170,
    alt: "'Mountain Retreat' — a framed graphite pencil sketch of a lakeside gazebo beneath mountain peaks, with a stone-lined path winding past pine trees and wild grasses beside a still pond, hand-drawn and signed by Nithish Kumar.",
  },
] as const

function FramedWallArtwork({ artwork }: { artwork: (typeof WALL_ARTWORKS)[number] }) {
  const { imgRef, scrimRef, onLoad } = useArtworkReveal()
  const { openLightbox } = useGalleryLightbox()

  return (
    <motion.figure variants={FADE_UP} className="w-full max-w-[17rem] sm:max-w-[19rem]">
      <div className="group border border-gold-500/25 bg-ink-900 p-2.5 shadow-[0_18px_50px_-12px_rgba(0,0,0,0.85)] sm:p-3">
        <div className={`relative w-full overflow-hidden ${artwork.aspect}`}>
          <motion.div variants={IMAGE_REVEAL} className="relative h-full w-full">
            <button
              type="button"
              onClick={() => openLightbox(artwork.id)}
              aria-label={`View full artwork: ${artwork.title}`}
              className={ARTWORK_TRIGGER_CLASS}
            >
              <picture>
                <source type="image/webp" srcSet={artwork.webpSrcSet} sizes="304px" />
                <img
                  ref={imgRef}
                  onLoad={onLoad}
                  style={{ opacity: 0, transition: 'opacity 1.1s ease-out' }}
                  src={artwork.fallbackSrc}
                  alt={artwork.alt}
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out will-change-transform group-hover:scale-[1.015]"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <div
                ref={scrimRef}
                aria-hidden="true"
                style={{ opacity: 1, transition: 'opacity 0.9s ease-out' }}
                className="pointer-events-none absolute inset-0 bg-ink-950"
              />
            </button>
          </motion.div>
        </div>
      </div>
      <figcaption className="mt-4 text-center">
        <p className="font-display text-lg text-cream-100">{artwork.title}</p>
        <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.16em] text-cream-300/60">{artwork.medium}</p>
      </figcaption>
    </motion.figure>
  )
}

function FamilyWallGallery() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={STAGGER_CONTAINER}
      className="mx-auto max-w-5xl px-6 py-12 text-center sm:px-10 sm:py-14 lg:px-16"
    >
      <motion.p variants={FADE_UP} className="font-sans text-[11px] uppercase tracking-[0.35em] text-gold-400">
        Original Artwork
      </motion.p>
      <div className="mt-8 flex flex-wrap items-start justify-center gap-10">
        {WALL_ARTWORKS.map((artwork) => (
          <FramedWallArtwork key={artwork.id} artwork={artwork} />
        ))}
      </div>
    </motion.div>
  )
}

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 focus-visible:rounded-sm'

function FamilyRoomCopy() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={STAGGER_CONTAINER}
      className="mx-auto max-w-xl text-center"
    >
      <motion.p variants={FADE_UP} className="font-sans text-[11px] uppercase tracking-[0.35em] text-gold-400">
        Celebrate Every Generation
      </motion.p>
      <motion.h2 variants={FADE_UP} className="mt-4 text-balance font-display text-[2rem] text-cream-100 sm:text-[2.5rem]">
        Family Room
      </motion.h2>
      <motion.p variants={FADE_UP} className="mx-auto mt-4 max-w-md font-accent text-[0.9rem] text-cream-100/85 sm:text-base">
        Multi-subject portraits that bring the whole family together on one wall — siblings, parents, and
        grandparents, drawn to be treasured for generations.
      </motion.p>
      <motion.div variants={FADE_UP} className="mt-7">
        <Link
          to="/order"
          className={`inline-block rounded-sm bg-gold-500 px-7 py-3 font-sans text-[10.5px] font-medium uppercase tracking-[0.2em] text-ink-950 transition-[background-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-gold-400 hover:shadow-[0_0_30px_-5px_rgba(201,162,39,0.6)] active:translate-y-0 active:scale-[0.98] active:duration-150 ${FOCUS_RING}`}
        >
          Commission Yours
        </Link>
      </motion.div>
    </motion.div>
  )
}

export default function FamilyRoomSection() {
  const { imgRef, scrimRef, onLoad } = useArtworkReveal()
  const { openLightbox } = useGalleryLightbox()

  return (
    <section id="family-room" className="relative w-full scroll-mt-20 overflow-hidden bg-ink-950">
      <div className="relative w-full">
        <div className="group relative aspect-[3/2] w-full overflow-hidden">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={IMAGE_REVEAL}
            className="absolute inset-0 h-full w-full"
          >
            <button
              type="button"
              onClick={() => openLightbox('family-room')}
              aria-label="View full artwork: family room portrait wall"
              className={ARTWORK_TRIGGER_CLASS}
            >
              <picture>
                <source
                  type="image/webp"
                  srcSet={`${familyWebp640} 640w, ${familyWebp1024} 1024w, ${familyWebp1536} 1536w`}
                  sizes="100vw"
                />
                <img
                  ref={imgRef}
                  onLoad={onLoad}
                  style={{ opacity: 0, transition: 'opacity 1.1s ease-out' }}
                  src={familyJpg1536}
                  alt="A cozy family room with five framed graphite portraits above a lit fireplace mantel — a large central family portrait flanked by sibling and individual portraits — with a sofa, armchairs, and a bookshelf."
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out will-change-transform group-hover:scale-[1.015]"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <div
                ref={scrimRef}
                aria-hidden="true"
                style={{ opacity: 1, transition: 'opacity 0.9s ease-out' }}
                className="pointer-events-none absolute inset-0 bg-ink-950"
              />
            </button>
          </motion.div>

          <div className="photo-scrim-bottom pointer-events-none absolute inset-0 hidden xl:block" aria-hidden="true" />
        </div>

        <div className="px-6 py-12 sm:px-10 sm:py-14 xl:absolute xl:inset-x-0 xl:bottom-0 xl:z-10 xl:px-16 xl:py-0 xl:pb-4">
          <FamilyRoomCopy />
        </div>
      </div>

      <FamilyWallGallery />
    </section>
  )
}
