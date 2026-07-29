import { useEffect, useRef } from 'react'

/**
 * Drives the "unveiling a framed portrait" image-load effect: a dark scrim
 * sits over the image and fades away as the image itself becomes visible,
 * instead of the image just popping/fading in on its own. Uses direct ref
 * mutation (no re-render) for the same reason the original fade-in-on-load
 * helper did — this is a one-time, load-triggered visual effect, not state.
 * Checks `.complete` on mount in case the image was served from cache.
 */
export function useArtworkReveal() {
  const imgRef = useRef<HTMLImageElement>(null)
  const scrimRef = useRef<HTMLDivElement>(null)

  const reveal = () => {
    if (imgRef.current) imgRef.current.style.opacity = '1'
    if (scrimRef.current) scrimRef.current.style.opacity = '0'
  }

  useEffect(() => {
    if (imgRef.current?.complete) reveal()
  }, [])

  return { imgRef, scrimRef, onLoad: reveal }
}
