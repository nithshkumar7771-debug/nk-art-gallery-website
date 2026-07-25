import type { ReactNode } from 'react'

export type IconName =
  | 'home'
  | 'sofa'
  | 'easel'
  | 'family'
  | 'couple'
  | 'paw'
  | 'star'
  | 'bag'
  | 'person'
  | 'mail'
  | 'pencil'
  | 'shield'
  | 'clock'
  | 'heart'
  | 'lock'

const ICON_PATHS: Record<IconName, ReactNode> = {
  home: (
    <>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6 10v9a1 1 0 0 0 1 1h4v-6h2v6h4a1 1 0 0 0 1-1v-9" />
    </>
  ),
  sofa: (
    <>
      <rect x="5" y="12" width="14" height="5" rx="1.5" />
      <path d="M6 12V9a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v3" />
      <line x1="4" y1="14" x2="4" y2="18" />
      <line x1="20" y1="14" x2="20" y2="18" />
    </>
  ),
  easel: (
    <>
      <path d="M12 2v12" />
      <path d="M6 21 12 14l6 7" />
      <path d="M4 9h16" />
    </>
  ),
  family: (
    <>
      <circle cx="7" cy="8.5" r="2" />
      <circle cx="17" cy="8.5" r="2" />
      <circle cx="12" cy="10" r="1.6" />
      <path d="M3.3 19a3.7 3.7 0 0 1 7.4 0" />
      <path d="M13.3 19a3.7 3.7 0 0 1 7.4 0" />
      <path d="M9.2 19.5a2.8 2.8 0 0 1 5.6 0" />
    </>
  ),
  couple: (
    <>
      <circle cx="9" cy="8" r="2" />
      <circle cx="15" cy="8" r="2" />
      <path d="M5.2 19a3.8 3.8 0 0 1 7.6 0" />
      <path d="M11.2 19a3.8 3.8 0 0 1 7.6 0" />
    </>
  ),
  paw: (
    <>
      <ellipse cx="12" cy="16" rx="3.4" ry="2.6" />
      <circle cx="7" cy="10.5" r="1.6" />
      <circle cx="11" cy="8.3" r="1.7" />
      <circle cx="15" cy="8.7" r="1.6" />
      <circle cx="17.5" cy="11.5" r="1.5" />
    </>
  ),
  star: <path d="M12 3.5 14.4 9 20 9.6 15.8 13.4 17 19 12 15.8 7 19 8.2 13.4 4 9.6 9.6 9Z" />,
  bag: (
    <>
      <path d="M6 8h12l-1 12H7L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8" r="2.3" />
      <path d="M8 19a4 4 0 0 1 8 0" />
    </>
  ),
  mail: (
    <>
      <rect x="4" y="6" width="16" height="12" rx="1.5" />
      <path d="M5 7.5 12 13 19 7.5" />
    </>
  ),
  pencil: (
    <>
      <path d="M4 20l1-4L16 5l3 3L8 19l-4 1Z" />
      <path d="M14 7l3 3" />
    </>
  ),
  shield: <path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6l7-3Z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4l3 2" />
    </>
  ),
  heart: (
    <path d="M12 20s-7-4.5-9.5-9C1 7.5 3 4 6.5 4c2 0 3.5 1.2 4.5 2.8C12 5.2 13.5 4 15.5 4 19 4 21 7.5 19.5 11c-2.5 4.5-9.5 9-9.5 9Z" />
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="1.5" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
}

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className ?? 'h-[18px] w-[18px] shrink-0'}
      aria-hidden="true"
    >
      {ICON_PATHS[name]}
    </svg>
  )
}
