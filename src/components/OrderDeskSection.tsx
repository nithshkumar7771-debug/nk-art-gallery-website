import { motion } from 'motion/react'
import orderDeskWebp640 from '../assets/rooms/order-desk-640.webp'
import orderDeskWebp1024 from '../assets/rooms/order-desk-1024.webp'
import orderDeskWebp1536 from '../assets/rooms/order-desk-1536.webp'
import orderDeskJpg1536 from '../assets/rooms/order-desk-1536.jpg'
import { EASE_LUXE, FADE_UP, STAGGER_CONTAINER } from './motion'

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 focus-visible:rounded-sm'

export default function OrderDeskSection() {
  return (
    <section id="order-desk" className="relative w-full scroll-mt-20 overflow-hidden bg-ink-950">
      <div className="group relative aspect-[3/2] w-full overflow-hidden">
        <picture>
          <source
            type="image/webp"
            srcSet={`${orderDeskWebp640} 640w, ${orderDeskWebp1024} 1024w, ${orderDeskWebp1536} 1536w`}
            sizes="100vw"
          />
          <motion.img
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.2, ease: EASE_LUXE }}
            src={orderDeskJpg1536}
            alt="The NK Art Gallery Order Desk — an empty leather executive chair behind a walnut desk with an open portrait order form, notebook, pen, and coffee mug, flanked by mounted certificates, awards, and framed graphite artwork, beneath a backlit 'NK Art Gallery' sign, with trophies, a tablet displaying a grid of portrait sketches, and potted plants."
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out will-change-transform group-hover:scale-[1.015]"
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={STAGGER_CONTAINER}
        className="mx-auto max-w-2xl px-6 py-12 text-center sm:px-10 sm:py-14 lg:px-16"
      >
        <motion.p variants={FADE_UP} className="font-sans text-[11px] uppercase tracking-[0.35em] text-gold-400">
          Ordering Experience
        </motion.p>
        <motion.h2 variants={FADE_UP} className="mt-4 font-display text-[2rem] text-cream-100 sm:text-[2.5rem]">
          Order Your Custom Portrait
        </motion.h2>
        <motion.p variants={FADE_UP} className="mx-auto mt-4 max-w-lg font-accent text-base text-cream-300/80 sm:text-lg">
          Every portrait begins with your story. Upload your favorite photograph, choose your preferred size, and
          share your ideas. Every artwork is handcrafted with premium graphite techniques and exceptional attention
          to detail.
        </motion.p>
        <motion.div variants={FADE_UP} className="mt-7">
          <a
            href="#contact"
            className={`inline-block rounded-sm bg-gold-500 px-7 py-3 font-sans text-[10.5px] font-medium uppercase tracking-[0.2em] text-ink-950 transition-all duration-300 hover:bg-gold-400 hover:shadow-[0_0_30px_-5px_rgba(201,162,39,0.6)] ${FOCUS_RING}`}
          >
            Start Your Order
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
