import ContactSection from '../components/ContactSection'
import { usePageMeta } from '../hooks/usePageMeta'

export default function ContactPage() {
  usePageMeta({
    title: 'Contact | NK Art Gallery',
    description:
      'Get in touch with NK Art Gallery to commission a portrait or ask a question — studio address, phone, email, and enquiry form.',
    path: '/contact',
  })
  return <ContactSection />
}
