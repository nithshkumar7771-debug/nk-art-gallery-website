import StudioSection from '../components/StudioSection'
import { usePageMeta } from '../hooks/usePageMeta'

export default function StudioPage() {
  usePageMeta({
    title: 'The Studio | NK Art Gallery',
    description:
      'Behind every portrait — graphite, paper, and patience. A look inside the NK Art Gallery studio where each piece begins.',
    path: '/studio',
  })
  return <StudioSection />
}
