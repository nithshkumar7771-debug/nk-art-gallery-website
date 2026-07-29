import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Jumps to the top of the page on every route change, instantly — bypassing
 * the site's global `scroll-behavior: smooth` so it doesn't visibly animate
 * underneath the page transition. */
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    const previous = document.documentElement.style.scrollBehavior
    document.documentElement.style.scrollBehavior = 'auto'
    window.scrollTo(0, 0)
    document.documentElement.style.scrollBehavior = previous
  }, [pathname])

  return null
}
