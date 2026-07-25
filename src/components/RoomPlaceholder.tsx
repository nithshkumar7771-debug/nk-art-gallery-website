import { motion } from 'motion/react'
import { Icon, type IconName } from './icons'
import { FADE_UP, STAGGER_CONTAINER } from './motion'

export default function RoomPlaceholder({
  id,
  title,
  icon,
  description,
}: {
  id: string
  title: string
  icon: IconName
  description: string
}) {
  return (
    <section id={id} className="relative w-full scroll-mt-20 overflow-hidden px-6 py-24 sm:px-10 lg:px-16 lg:py-28">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={STAGGER_CONTAINER}
        className="relative z-10 mx-auto flex max-w-lg flex-col items-center text-center"
      >
        <motion.p variants={FADE_UP} className="font-sans text-[11px] uppercase tracking-[0.35em] text-gold-400">
          NK Art Gallery
        </motion.p>

        <motion.div
          variants={FADE_UP}
          className="mt-8 flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/30 bg-gold-500/5 text-gold-400"
        >
          <Icon name={icon} className="h-7 w-7" />
        </motion.div>

        <motion.h2 variants={FADE_UP} className="mt-7 font-display text-[2rem] leading-tight text-cream-100 sm:text-[2.5rem]">
          {title}
        </motion.h2>

        <motion.p variants={FADE_UP} className="mx-auto mt-4 max-w-lg font-accent text-base text-cream-300/80 sm:text-lg">
          {description}
        </motion.p>

        <motion.p variants={FADE_UP} className="mt-6 font-sans text-[11px] uppercase tracking-[0.16em] text-gold-400/70">
          This room is being furnished — check back soon
        </motion.p>
      </motion.div>
    </section>
  )
}
