import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import AmbientVideo from './AmbientVideo'
import petPosterJpg from '../assets/rooms/pet-corner-poster.jpg'
import petPosterWebp from '../assets/rooms/pet-corner-poster.webp'
import petWebm from '../assets/rooms/pet-corner.webm'
import petMp4 from '../assets/rooms/pet-corner.mp4'
import { FADE_UP, STAGGER_CONTAINER } from './motion'

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 focus-visible:rounded-sm'

export default function PetCornerSection() {
  return (
    <section id="pet-corner" className="relative w-full scroll-mt-20 overflow-hidden bg-ink-950">
      <div className="relative aspect-[3/2] w-full overflow-hidden">
        <AmbientVideo
          posterJpg={petPosterJpg}
          posterWebp={petPosterWebp}
          videoWebm={petWebm}
          videoMp4={petMp4}
          alt="A cozy pet corner with graphite portrait drawings of a golden retriever and a tabby cat on the wall alongside framed family portraits with their pets, a real golden retriever resting on a rug with a chew toy, and a gray cat walking along a wooden cabinet, with a sketchbook and pencils on the desk nearby."
        />
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={STAGGER_CONTAINER}
        className="mx-auto max-w-2xl px-6 py-12 text-center sm:px-10 sm:py-14 lg:px-16"
      >
        <motion.p variants={FADE_UP} className="font-sans text-[11px] uppercase tracking-[0.35em] text-gold-400">
          A Space for Every Companion
        </motion.p>
        <motion.h2 variants={FADE_UP} className="mt-4 font-display text-[2rem] text-cream-100 sm:text-[2.5rem]">
          Pet Corner
        </motion.h2>
        <motion.p variants={FADE_UP} className="mx-auto mt-4 max-w-lg font-accent text-base text-cream-300/80 sm:text-lg">
          From loyal companions to cherished friends — portraits that capture the personality only they have.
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
    </section>
  )
}
