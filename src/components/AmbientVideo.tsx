import { useEffect, useRef, useState } from 'react'

/**
 * A muted, looping ambient background video that:
 * - never loads or plays if the visitor prefers reduced motion (falls back to
 *   the poster image permanently in that case)
 * - only fetches the video payload once the section is close to the viewport
 *   (the poster image loads lazily in its place until then)
 * - plays inline on mobile Safari rather than triggering fullscreen
 */
export default function AmbientVideo({
  posterJpg,
  posterWebp,
  videoWebm,
  videoMp4,
  alt,
}: {
  posterJpg: string
  posterWebp: string
  videoWebm: string
  videoMp4: string
  alt: string
}) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    if (reducedMotion || !wrapperRef.current) return
    const el = wrapperRef.current
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShouldLoadVideo(true)
          observer.disconnect()
        }
      },
      { rootMargin: '400px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [reducedMotion])

  useEffect(() => {
    if (shouldLoadVideo) videoRef.current?.play().catch(() => {})
  }, [shouldLoadVideo])

  return (
    <div ref={wrapperRef} className="absolute inset-0">
      {shouldLoadVideo ? (
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          poster={posterJpg}
          aria-label={alt}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
        >
          <source src={videoWebm} type="video/webm" />
          <source src={videoMp4} type="video/mp4" />
        </video>
      ) : (
        <picture>
          <source type="image/webp" srcSet={posterWebp} />
          <img src={posterJpg} alt={alt} className="h-full w-full object-cover" loading="lazy" decoding="async" />
        </picture>
      )}
    </div>
  )
}
