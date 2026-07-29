import OrderDeskSection from '../components/OrderDeskSection'
import { usePageMeta } from '../hooks/usePageMeta'

export default function OrderPage() {
  usePageMeta({
    title: 'Order Your Custom Portrait | NK Art Gallery',
    description:
      'Commission a handcrafted graphite portrait — upload your photo, choose your size, and share your ideas.',
    path: '/order',
  })
  return <OrderDeskSection />
}
