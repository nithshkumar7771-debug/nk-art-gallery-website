import { motion } from 'motion/react'
import { Icon } from './icons'
import { FADE_UP, IMAGE_REVEAL, IMAGE_SCRIM, STAGGER_CONTAINER } from './motion'
import portraitWebp320 from '../assets/rooms/about-portrait-320.webp'
import portraitWebp437 from '../assets/rooms/about-portrait-437.webp'
import portraitJpg437 from '../assets/rooms/about-portrait-437.jpg'
import { ARTWORK_TRIGGER_CLASS, useGalleryLightbox } from '../context/GalleryLightboxContext'

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 focus-visible:rounded-sm'

const STATS = [
  { icon: 'pencil', value: '100+', label: 'Portraits' },
  { icon: 'star', value: '5★', label: 'Rating' },
  { icon: 'clock', value: '3+', label: 'Years Exp.' },
] as const

function Divider() {
  return (
    <div className="mx-auto flex items-center justify-center gap-2 lg:mx-0 lg:justify-start" aria-hidden="true">
      <span className="h-px w-10 bg-gold-500/40" />
      <span className="h-1 w-1 rotate-45 bg-gold-400" />
      <span className="h-px w-10 bg-gold-500/40" />
    </div>
  )
}

export default function AboutArtistSection() {
  const { openLightbox } = useGalleryLightbox()
  const edgeFade = {
    WebkitMaskImage: 'radial-gradient(ellipse 60% 55% at center, black 55%, transparent 100%)',
    maskImage: 'radial-gradient(ellipse 60% 55% at center, black 55%, transparent 100%)',
  }

  return (
    <section id="about-artist" className="relative w-full scroll-mt-20 overflow-hidden bg-ink-950">
      <div className="mx-auto flex min-h-[100dvh] max-w-[1600px] flex-col lg:flex-row lg:items-stretch">
        {/* LEFT — portrait, 45% at lg+ */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={FADE_UP}
          className="relative flex w-full items-center justify-center px-6 pt-16 sm:px-10 lg:w-[45%] lg:px-0 lg:pt-0"
        >
          <div
            className="ambient-glow animate-glow-pulse absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60"
            aria-hidden="true"
          />
          <div className="relative aspect-[3/4] w-full max-w-sm lg:max-w-none lg:aspect-auto lg:h-full" style={edgeFade}>
            <button
              type="button"
              onClick={() => openLightbox('about-artist')}
              aria-label="View full artwork: portrait of Nithish Kumar"
              className={ARTWORK_TRIGGER_CLASS}
            >
              <picture>
                <source type="image/webp" srcSet={`${portraitWebp320} 320w, ${portraitWebp437} 437w`} sizes="(min-width: 1024px) 45vw, 384px" />
                <motion.img
                  variants={IMAGE_REVEAL}
                  src={portraitJpg437}
                  alt="Graphite pencil portrait of Nithish Kumar, founder and artist of NK Art Gallery, wearing glasses and a light button-up shirt."
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <motion.div
                variants={IMAGE_SCRIM}
                className="pointer-events-none absolute inset-0 bg-ink-950"
                aria-hidden="true"
              />
            </button>
          </div>
        </motion.div>

        {/* RIGHT — content, 55% at lg+ */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={STAGGER_CONTAINER}
          className="flex w-full flex-col items-center px-6 py-16 text-center sm:px-10 lg:w-[55%] lg:items-start lg:px-16 lg:py-0 lg:text-left"
        >
          <motion.div variants={FADE_UP} className="w-full">
            <p className="font-sans text-[11px] uppercase tracking-[0.35em] text-gold-400">About the Artist</p>
            <div className="mt-4">
              <Divider />
            </div>
            <h2 className="mt-4 font-display text-[2.4rem] leading-tight text-cream-100 sm:text-[3rem]">
              Nithish Kumar
            </h2>
            <div className="mt-4">
              <Divider />
            </div>
          </motion.div>

          <motion.p
            variants={FADE_UP}
            className="mx-auto mt-8 max-w-lg font-accent text-base text-cream-300/80 sm:text-lg lg:mx-0"
          >
            Hi, I'm Nithish Kumar, a portrait artist from Chennai specializing in realistic pencil portraits and
            custom artwork. Every piece I create is drawn entirely by hand — with patience, passion, and attention
            to every detail.
          </motion.p>
          <motion.p
            variants={FADE_UP}
            className="mx-auto mt-5 max-w-lg font-accent text-base text-cream-300/80 sm:text-lg lg:mx-0"
          >
            Whether it's a single portrait, a couple sketch, or a full family portrait, I pour my heart into making
            sure each artwork becomes a treasured memory for you.
          </motion.p>

          <motion.div
            variants={STAGGER_CONTAINER}
            className="mt-10 grid w-full max-w-md grid-cols-3 gap-4 lg:max-w-none lg:gap-8"
          >
            {STATS.map((stat) => (
              <motion.div key={stat.label} variants={FADE_UP} className="flex flex-col items-center gap-2 lg:items-start">
                <Icon name={stat.icon} className="h-6 w-6 text-gold-400" />
                <p className="font-display text-2xl text-cream-100 sm:text-3xl">{stat.value}</p>
                <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-cream-300/60">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={FADE_UP}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4"
          >
            <a
              href="https://www.instagram.com/nithishkumar_arts?igsh=MThyenVzZHFsdHV3cQ=="
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 rounded-sm border border-gold-500/50 px-6 py-3 font-sans text-[11px] uppercase tracking-[0.18em] text-cream-100 transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-gold-500 hover:text-ink-950 active:translate-y-0 active:scale-[0.98] active:duration-150 ${FOCUS_RING}`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4" aria-hidden="true">
                <rect x="4" y="4" width="16" height="16" rx="5" />
                <circle cx="12" cy="12" r="3.5" />
                <circle cx="16.2" cy="7.8" r="0.9" fill="currentColor" stroke="none" />
              </svg>
              Instagram
            </a>
            <a
              href="https://wa.me/919551461004?text=Hello%20NK%20Art%20Gallery,%20I%20would%20like%20to%20enquire%20about%20a%20custom%20portrait."
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 rounded-sm border border-gold-500/50 px-6 py-3 font-sans text-[11px] uppercase tracking-[0.18em] text-cream-100 transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-gold-500 hover:text-ink-950 active:translate-y-0 active:scale-[0.98] active:duration-150 ${FOCUS_RING}`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4" aria-hidden="true">
                <path d="M12 3a8 8 0 0 0-7 12l-1 4 4-1a8 8 0 1 0 4-15Z" />
              </svg>
              WhatsApp
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
