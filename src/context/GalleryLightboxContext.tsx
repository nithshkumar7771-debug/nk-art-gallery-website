import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import GalleryLightbox from '../components/GalleryLightbox'
import { GALLERY_IMAGES } from '../data/galleryImages'

interface GalleryLightboxContextValue {
  openLightbox: (id: string) => void
}

const GalleryLightboxContext = createContext<GalleryLightboxContextValue | null>(null)

/** Shared styling for every clickable artwork trigger across the site — a
 * plain, unstyled button sized to fill its image container exactly, so
 * wrapping an existing image in one changes no layout/spacing. */
export const ARTWORK_TRIGGER_CLASS =
  'block h-full w-full cursor-zoom-in appearance-none border-0 bg-transparent p-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400'

/** Mounted once at the app root. Holds which artwork (if any) is currently
 * open and renders the single, shared GalleryLightbox instance — every room
 * section just calls openLightbox(id) rather than managing its own modal. */
export function GalleryLightboxProvider({ children }: { children: ReactNode }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const value = useMemo<GalleryLightboxContextValue>(
    () => ({
      openLightbox: (id: string) => {
        const index = GALLERY_IMAGES.findIndex((image) => image.id === id)
        if (index !== -1) setActiveIndex(index)
      },
    }),
    [],
  )

  const closeLightbox = useCallback(() => setActiveIndex(null), [])

  return (
    <GalleryLightboxContext.Provider value={value}>
      {children}
      <GalleryLightbox
        images={GALLERY_IMAGES}
        activeIndex={activeIndex}
        onClose={closeLightbox}
        onNavigate={setActiveIndex}
      />
    </GalleryLightboxContext.Provider>
  )
}

export function useGalleryLightbox() {
  const ctx = useContext(GalleryLightboxContext)
  if (!ctx) throw new Error('useGalleryLightbox must be used within GalleryLightboxProvider')
  return ctx
}
