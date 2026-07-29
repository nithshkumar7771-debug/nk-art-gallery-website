import CoupleRoomSection from '../components/CoupleRoomSection'
import { usePageMeta } from '../hooks/usePageMeta'

export default function CouplePage() {
  usePageMeta({
    title: 'Couple Room | NK Art Gallery',
    description:
      'Custom graphite portraits made to celebrate the two of you — from your wedding day to everyday moments, treasured for a lifetime.',
    path: '/couple',
  })
  return <CoupleRoomSection />
}
