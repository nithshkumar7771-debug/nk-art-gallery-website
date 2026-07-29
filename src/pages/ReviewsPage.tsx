import ReviewsLoungeSection from '../components/ReviewsLoungeSection'
import { usePageMeta } from '../hooks/usePageMeta'

export default function ReviewsPage() {
  usePageMeta({
    title: 'Reviews Lounge | NK Art Gallery',
    description: 'Genuine client experiences and reviews from NK Art Gallery portrait commissions.',
    path: '/reviews',
  })
  return <ReviewsLoungeSection />
}
