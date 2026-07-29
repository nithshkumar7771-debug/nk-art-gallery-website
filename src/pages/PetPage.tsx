import PetCornerSection from '../components/PetCornerSection'
import { usePageMeta } from '../hooks/usePageMeta'

export default function PetPage() {
  usePageMeta({
    title: 'Pet Corner | NK Art Gallery',
    description: 'Hand-drawn graphite portraits of your loyal companions — capturing the personality only they have.',
    path: '/pet',
  })
  return <PetCornerSection />
}
