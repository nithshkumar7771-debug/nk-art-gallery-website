import Hero from '../components/Hero'
import { usePageMeta } from '../hooks/usePageMeta'

export default function HomePage() {
  usePageMeta({
    title: 'NK Art Gallery | Handcrafted Graphite Portraits',
    description:
      'NK Art Gallery — handcrafted graphite pencil portraits. Step into a living gallery of hand-drawn portraiture, commissions, and more.',
    path: '/',
  })
  return <Hero />
}
