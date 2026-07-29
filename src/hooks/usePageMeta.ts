import { useEffect } from 'react'

const SITE_URL = 'https://nkartgallery.in'

interface PageMeta {
  title: string
  description: string
  path: string
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

/** Sets page title, description, canonical/OG/Twitter tags, and fires a GA4
 * virtual pageview — the SPA equivalent of what a full page load already did
 * on the old single-page site. */
export function usePageMeta({ title, description, path }: PageMeta) {
  useEffect(() => {
    const url = `${SITE_URL}${path}`

    document.title = title
    setMetaTag('name', 'description', description)
    setMetaTag('property', 'og:title', title)
    setMetaTag('property', 'og:description', description)
    setMetaTag('property', 'og:url', url)
    setMetaTag('name', 'twitter:title', title)
    setMetaTag('name', 'twitter:description', description)

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', url)

    window.gtag?.('event', 'page_view', {
      page_title: title,
      page_path: path,
      page_location: url,
    })
  }, [title, description, path])
}
