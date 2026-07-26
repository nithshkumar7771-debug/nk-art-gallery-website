import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import logo from '../assets/nk-logo-gold.png'
import { Icon, type IconName } from './icons'
import { EASE_LUXE } from './motion'

const NAV_ITEMS: { label: string; id: string; icon: IconName }[] = [
  { label: 'Living Room', id: 'living-room', icon: 'sofa' },
  { label: 'Studio', id: 'studio', icon: 'easel' },
  { label: 'Family Room', id: 'family-room', icon: 'family' },
  { label: 'Couple Room', id: 'couple-room', icon: 'couple' },
  { label: 'Pet Corner', id: 'pet-corner', icon: 'paw' },
  { label: 'Reviews', id: 'reviews', icon: 'star' },
  { label: 'Order Desk', id: 'order-desk', icon: 'bag' },
  { label: 'About the Artist', id: 'about-artist', icon: 'person' },
  { label: 'Contact', id: 'contact', icon: 'mail' },
]

const SOCIAL_ICONS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/nithishkumar_arts?igsh=MThyenVzZHFsdHV3cQ==',
    path: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="5" />
        <circle cx="12" cy="12" r="3.5" />
        <circle cx="16.2" cy="7.8" r="0.9" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/919551461004?text=Hello%20NK%20Art%20Gallery,%20I%20would%20like%20to%20enquire%20about%20a%20custom%20portrait.',
    path: <path d="M12 3a8 8 0 0 0-7 12l-1 4 4-1a8 8 0 1 0 4-15Z" />,
  },
] as const

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 focus-visible:rounded-sm'

/** Highlights whichever room section currently owns the most viewport space. */
function useActiveSection(ids: string[]) {
  const [activeId, setActiveId] = useState(ids[0])

  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null)
    if (sections.length === 0) return

    const ratios = new Map<string, number>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }
        let best = ids[0]
        let bestRatio = 0
        for (const [id, ratio] of ratios) {
          if (ratio > bestRatio) {
            best = id
            bestRatio = ratio
          }
        }
        if (bestRatio > 0) setActiveId(best)
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    )

    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids])

  return activeId
}

function NavList({
  activeId,
  onNavigate,
  indicatorLayoutId,
}: {
  activeId: string
  onNavigate?: () => void
  indicatorLayoutId: string
}) {
  return (
    <ul className="flex flex-col gap-0.5">
      {NAV_ITEMS.map((item) => {
        const isActive = item.id === activeId
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={onNavigate}
              aria-current={isActive ? 'true' : undefined}
              className={`group relative flex items-center gap-3 rounded-sm px-3 py-2.5 font-sans text-[13px] uppercase tracking-[0.14em] transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:bg-gold-500/10 ${FOCUS_RING} ${
                isActive ? 'text-gold-300' : 'text-cream-300/80 hover:bg-cream-100/5 hover:text-cream-100'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={indicatorLayoutId}
                  transition={{ duration: 0.3, ease: EASE_LUXE }}
                  className="absolute inset-0 -z-10 rounded-sm bg-gold-500/10"
                  aria-hidden="true"
                />
              )}
              <span
                className={`relative transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive ? 'text-gold-400' : 'text-cream-300/50 group-hover:text-gold-400/80'
                }`}
              >
                <Icon name={item.icon} />
              </span>
              <span className="relative">{item.label}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

function SidebarFooter({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="shrink-0 border-t border-cream-100/10 px-3 pb-6 pt-4">
      <a
        href="#contact"
        onClick={onNavigate}
        className={`flex items-center justify-center gap-2 rounded-sm bg-gold-500 px-4 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-ink-950 transition-[background-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-gold-400 hover:shadow-[0_0_30px_-5px_rgba(201,162,39,0.6)] active:translate-y-0 active:scale-[0.98] active:duration-150 ${FOCUS_RING}`}
      >
        Enquire Now
      </a>
      <div className="mt-4 flex items-center justify-center gap-4">
        {SOCIAL_ICONS.map((s) => {
          const isExternal = s.href.startsWith('http')
          return (
            <a
              key={s.label}
              href={s.href}
              onClick={onNavigate}
              aria-label={s.label}
              {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={`text-cream-300/50 transition-[color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-gold-400 active:scale-90 ${FOCUS_RING}`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-[18px] w-[18px]"
                aria-hidden="true"
              >
                {s.path}
              </svg>
            </a>
          )
        })}
      </div>
      <p className="mt-4 text-center font-sans text-[10px] uppercase tracking-[0.14em] text-cream-300/35">
        © {new Date().getFullYear()} NK Art Gallery
      </p>
    </div>
  )
}

const SECTION_IDS = NAV_ITEMS.map((item) => item.id)

export default function Sidebar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useActiveSection(SECTION_IDS)

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] flex-col border-r border-cream-100/10 bg-ink-950 lg:flex">
        <a href="#living-room" className={`flex shrink-0 items-center gap-3 px-5 py-6 ${FOCUS_RING}`}>
          <img src={logo} alt="NK Art Gallery" className="h-10 w-auto" />
          <span className="font-display text-[15px] tracking-[0.18em] text-cream-100">
            NK <span className="text-gold-500">ART GALLERY</span>
          </span>
        </a>
        <nav aria-label="Primary" className="flex-1 overflow-y-auto px-3 py-2">
          <NavList activeId={activeId} indicatorLayoutId="desktop-active-nav-indicator" />
        </nav>
        <SidebarFooter />
      </aside>

      {/* Mobile top bar */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-cream-100/10 bg-ink-950 px-5 lg:hidden">
        <a href="#living-room" className={`flex items-center gap-2.5 ${FOCUS_RING}`}>
          <img src={logo} alt="NK Art Gallery" className="h-8 w-auto" />
          <span className="font-display text-sm tracking-[0.18em] text-cream-100">
            NK <span className="text-gold-500">ART GALLERY</span>
          </span>
        </a>
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className={`flex h-9 w-9 flex-col items-center justify-center gap-[5px] transition-transform duration-150 active:scale-90 ${FOCUS_RING}`}
        >
          <span className={`h-px w-5 bg-gold-400 transition-transform duration-300 ${menuOpen ? 'translate-y-[6px] rotate-45' : ''}`} />
          <span className={`h-px w-5 bg-gold-400 transition-opacity duration-300 ${menuOpen ? 'opacity-0' : 'opacity-100'}`} />
          <span className={`h-px w-5 bg-gold-400 transition-transform duration-300 ${menuOpen ? '-translate-y-[6px] -rotate-45' : ''}`} />
        </button>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-30 flex flex-col bg-ink-950/98 backdrop-blur-sm transition-opacity duration-500 lg:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="h-16 shrink-0" />
        <nav aria-label="Primary" className="flex-1 overflow-y-auto px-5 py-4">
          <NavList activeId={activeId} onNavigate={() => setMenuOpen(false)} indicatorLayoutId="mobile-active-nav-indicator" />
        </nav>
        <SidebarFooter onNavigate={() => setMenuOpen(false)} />
      </div>
    </>
  )
}
