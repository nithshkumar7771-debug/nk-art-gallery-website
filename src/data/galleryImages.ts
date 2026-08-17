import livingWebp640 from '../assets/rooms/living-room-640.webp'
import livingWebp1024 from '../assets/rooms/living-room-1024.webp'
import livingWebp1536 from '../assets/rooms/living-room-1536.webp'
import livingJpg1536 from '../assets/rooms/living-room-1536.jpg'
import studioWebp640 from '../assets/rooms/studio-640.webp'
import studioWebp1024 from '../assets/rooms/studio-1024.webp'
import studioWebp1536 from '../assets/rooms/studio-1536.webp'
import studioJpg1536 from '../assets/rooms/studio-1536.jpg'
import familyWebp640 from '../assets/rooms/family-room-640.webp'
import familyWebp1024 from '../assets/rooms/family-room-1024.webp'
import familyWebp1536 from '../assets/rooms/family-room-1536.webp'
import familyJpg1536 from '../assets/rooms/family-room-1536.jpg'
import mountainRetreatWebp320 from '../assets/rooms/mountain-retreat-320.webp'
import mountainRetreatWebp640 from '../assets/rooms/mountain-retreat-640.webp'
import mountainRetreatWebp1170 from '../assets/rooms/mountain-retreat-1170.webp'
import mountainRetreatJpg1170 from '../assets/rooms/mountain-retreat-1170.jpg'
import coupleWebp640 from '../assets/rooms/couple-room-640.webp'
import coupleWebp1024 from '../assets/rooms/couple-room-1024.webp'
import coupleWebp1536 from '../assets/rooms/couple-room-1536.webp'
import coupleJpg1536 from '../assets/rooms/couple-room-1536.jpg'
import orderDeskWebp640 from '../assets/rooms/order-desk-640.webp'
import orderDeskWebp1024 from '../assets/rooms/order-desk-1024.webp'
import orderDeskWebp1536 from '../assets/rooms/order-desk-1536.webp'
import orderDeskJpg1536 from '../assets/rooms/order-desk-1536.jpg'
import portraitWebp320 from '../assets/rooms/about-portrait-320.webp'
import portraitWebp437 from '../assets/rooms/about-portrait-437.webp'
import portraitJpg437 from '../assets/rooms/about-portrait-437.jpg'

export interface GalleryImage {
  id: string
  webpSrcSet: string
  fallbackSrc: string
  alt: string
}

/** Every "artwork" image on the site, in room order — shared between each
 * room section (which triggers the lightbox) and GalleryLightbox itself
 * (which reuses this same list for Previous/Next navigation). */
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'living-room',
    webpSrcSet: `${livingWebp640} 640w, ${livingWebp1024} 1024w, ${livingWebp1536} 1536w`,
    fallbackSrc: livingJpg1536,
    alt: 'A warm, softly lit living room with four framed graphite portraits — a woman in profile, an embracing couple, a laughing baby, and a dog — displayed above a sofa, beside a floor lamp and potted plant, with an archway leading to a hallway of further portraits.',
  },
  {
    id: 'studio',
    webpSrcSet: `${studioWebp640} 640w, ${studioWebp1024} 1024w, ${studioWebp1536} 1536w`,
    fallbackSrc: studioJpg1536,
    alt: "Luxury NK Art Gallery studio workspace featuring a professional artist's desk, easel displaying a graphite portrait, premium drawing tools, warm ambient lighting, wooden interior, decorative plants, and the NK ART GALLERY logo.",
  },
  {
    id: 'family-room',
    webpSrcSet: `${familyWebp640} 640w, ${familyWebp1024} 1024w, ${familyWebp1536} 1536w`,
    fallbackSrc: familyJpg1536,
    alt: 'A cozy family room with five framed graphite portraits above a lit fireplace mantel — a large central family portrait flanked by sibling and individual portraits — with a sofa, armchairs, and a bookshelf.',
  },
  {
    id: 'mountain-retreat',
    webpSrcSet: `${mountainRetreatWebp320} 320w, ${mountainRetreatWebp640} 640w, ${mountainRetreatWebp1170} 1170w`,
    fallbackSrc: mountainRetreatJpg1170,
    alt: "'Mountain Retreat' — a framed graphite pencil sketch of a lakeside gazebo beneath mountain peaks, with a stone-lined path winding past pine trees and wild grasses beside a still pond, hand-drawn and signed by Nithish Kumar.",
  },
  {
    id: 'couple-room',
    webpSrcSet: `${coupleWebp640} 640w, ${coupleWebp1024} 1024w, ${coupleWebp1536} 1536w`,
    fallbackSrc: coupleJpg1536,
    alt: 'A cozy couple room with two framed graphite portraits above a leather sofa — a bride and groom embracing, and a groom adjusting his cufflink — beside a lit fireplace, bookshelf, and a coffee table with an open sketchbook and pencils.',
  },
  {
    id: 'order-desk',
    webpSrcSet: `${orderDeskWebp640} 640w, ${orderDeskWebp1024} 1024w, ${orderDeskWebp1536} 1536w`,
    fallbackSrc: orderDeskJpg1536,
    alt: "The NK Art Gallery Order Desk — an empty leather executive chair behind a walnut desk with an open portrait order form, notebook, pen, and coffee mug, flanked by mounted certificates, awards, and framed graphite artwork, beneath a backlit 'NK Art Gallery' sign, with trophies, a tablet displaying a grid of portrait sketches, and potted plants.",
  },
  {
    id: 'about-artist',
    webpSrcSet: `${portraitWebp320} 320w, ${portraitWebp437} 437w`,
    fallbackSrc: portraitJpg437,
    alt: 'Graphite pencil portrait of Nithish Kumar, founder and artist of NK Art Gallery, wearing glasses and a light button-up shirt.',
  },
]
