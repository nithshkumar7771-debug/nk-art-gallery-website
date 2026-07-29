import FamilyRoomSection from '../components/FamilyRoomSection'
import { usePageMeta } from '../hooks/usePageMeta'

export default function FamilyPage() {
  usePageMeta({
    title: 'Family Room | NK Art Gallery',
    description:
      'Multi-subject family portraits that bring generations together on one wall — siblings, parents, and grandparents, hand-drawn in graphite.',
    path: '/family',
  })
  return <FamilyRoomSection />
}
