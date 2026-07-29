import AboutArtistSection from '../components/AboutArtistSection'
import { usePageMeta } from '../hooks/usePageMeta'

export default function AboutPage() {
  usePageMeta({
    title: 'About the Artist | NK Art Gallery',
    description:
      'Meet Nithish Kumar, a Chennai-based portrait artist specializing in realistic hand-drawn graphite portraits.',
    path: '/about',
  })
  return <AboutArtistSection />
}
