import { motion } from 'motion/react'
import studioWebp640 from '../assets/rooms/studio-640.webp'
import studioWebp1024 from '../assets/rooms/studio-1024.webp'
import studioWebp1536 from '../assets/rooms/studio-1536.webp'
import studioJpg1536 from '../assets/rooms/studio-1536.jpg'
import { FADE_UP, fadeInOnLoad, IMAGE_REVEAL, STAGGER_CONTAINER } from './motion'

export default function StudioSection() {
  return (
    <section id="studio" className="relative w-full scroll-mt-20 overflow-hidden bg-ink-950">
      <div className="group relative aspect-[2776/1536] w-full overflow-hidden">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={IMAGE_REVEAL}
          className="h-full w-full"
        >
          <picture>
            <source
              type="image/webp"
              srcSet={`${studioWebp640} 640w, ${studioWebp1024} 1024w, ${studioWebp1536} 1536w`}
              sizes="100vw"
            />
            <img
              ref={fadeInOnLoad}
              onLoad={(e) => {
                e.currentTarget.style.opacity = '1'
              }}
              style={{ opacity: 0, transition: 'opacity 0.6s ease-out' }}
              src={studioJpg1536}
              alt="Luxury NK Art Gallery studio workspace featuring a professional artist's desk, easel displaying a graphite portrait, premium drawing tools, warm ambient lighting, wooden interior, decorative plants, and the NK ART GALLERY logo."
              className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out will-change-transform group-hover:scale-[1.015]"
              loading="lazy"
              decoding="async"
            />
          </picture>
        </motion.div>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={STAGGER_CONTAINER}
        className="mx-auto max-w-2xl px-6 py-12 text-center sm:px-10 sm:py-14 lg:px-16"
      >
        <motion.p variants={FADE_UP} className="font-sans text-[11px] uppercase tracking-[0.35em] text-gold-400">
          Behind Every Portrait
        </motion.p>
        <motion.h2 variants={FADE_UP} className="mt-4 font-display text-[2rem] text-cream-100 sm:text-[2.5rem]">
          The Studio
        </motion.h2>
        <motion.p variants={FADE_UP} className="mx-auto mt-4 max-w-lg font-accent text-base text-cream-300/80 sm:text-lg">
          Every piece begins here — graphite, paper, and patience, long before a likeness appears.
        </motion.p>
      </motion.div>
    </section>
  )
}
