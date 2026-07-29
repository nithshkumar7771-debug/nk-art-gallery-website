import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { motion } from 'motion/react'
import emailjs from '@emailjs/browser'
import { Icon } from './icons'
import { FADE_UP, STAGGER_CONTAINER } from './motion'
import { EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID } from '../config/emailjs'

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 focus-visible:rounded-sm'

const INPUT_CLASS =
  'w-full rounded-sm border border-gold-500/30 bg-transparent px-4 py-3 font-sans text-sm text-cream-100 placeholder:text-cream-300/40 transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-gold-500/50 focus:border-gold-400 focus:shadow-[0_0_12px_rgba(201,162,39,0.25)] focus:outline-none'

const PORTRAIT_TYPES = ['Single Portrait', 'Couple Portrait', 'Family Portrait', 'Pet Portrait', 'Custom Artwork']
const PORTRAIT_SIZES = ['Small (A4)', 'Medium (A3)', 'Large (A2)', 'Custom Size']

const MESSAGE_MAX_LENGTH = 500

const FIELD_MESSAGES: Record<string, { missing: string; invalid?: string }> = {
  name: { missing: 'Please enter your name.' },
  phone: { missing: 'Please provide your phone number.' },
  email: { missing: 'Please enter your email address.', invalid: 'Please enter a valid email address.' },
  portraitType: { missing: 'Please select a portrait type.' },
  portraitSize: { missing: 'Please select a portrait size.' },
  message: { missing: 'Please enter your message.' },
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6.6 10.8a15.4 15.4 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.36 2.3.56 3.5.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.56 3.5a1 1 0 0 1-.25 1L6.6 10.8Z" />
    </svg>
  )
}

function ChatIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 3a8 8 0 0 0-7 12l-1 4 4-1a8 8 0 1 0 4-15Z" />
    </svg>
  )
}

function UploadIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 15V4M12 4 8 8M12 4l4 4" />
      <path d="M4 15v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
    </svg>
  )
}

function DiscussIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 5h16v11H8l-4 4V5Z" />
    </svg>
  )
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 13l4 4L19 7" />
    </svg>
  )
}

function RemoveIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

const WHATSAPP_NUMBER = '919551461004'
const WHATSAPP_DEFAULT_MESSAGE = 'Hello NK Art Gallery, I would like to enquire about a custom portrait.'

function whatsappHref(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

function StepConnector() {
  return (
    <div
      aria-hidden="true"
      className="h-8 w-px shrink-0 bg-gradient-to-b from-gold-500/10 via-gold-500/45 to-gold-500/10 lg:h-px lg:w-12 lg:bg-gradient-to-r"
    />
  )
}

const PROCESS_STEPS: { icon: ReactNode; title: string; description: string; detail: string }[] = [
  {
    icon: <UploadIcon className="h-6 w-6" />,
    title: 'Share Photo',
    description: 'Send the photo you’d like turned into a portrait.',
    detail: 'Takes a minute — attach it here or over WhatsApp.',
  },
  {
    icon: <DiscussIcon className="h-6 w-6" />,
    title: 'Discuss Details',
    description: 'We talk through size, style, and any special requests.',
    detail: 'Usually confirmed the same day.',
  },
  {
    icon: <Icon name="pencil" className="h-6 w-6" />,
    title: 'Artwork Begins',
    description: 'Your portrait is drawn entirely by hand, start to finish.',
    detail: '7–14 business days, depending on size and detail.',
  },
  {
    icon: <Icon name="bag" className="h-6 w-6" />,
    title: 'Delivery',
    description: 'Your finished piece is carefully packed and delivered.',
    detail: 'Shipped securely across India.',
  },
]

const TRUST_INDICATORS = [
  'Handmade Artwork',
  'Premium Materials',
  'Secure Packaging',
  'India-wide Delivery',
  'Personal Artist Support',
]

const FAQS: { question: string; answer: string }[] = [
  {
    question: 'How long does a portrait take?',
    answer: 'Most portraits are completed within 7–14 business days, depending on the artwork size and level of detail.',
  },
  {
    question: 'Do you deliver across India?',
    answer: 'Yes. We securely deliver handcrafted portraits across Tamil Nadu and all parts of India.',
  },
  {
    question: 'Can I request changes?',
    answer: "Yes. A preview is shared before final completion, and minor revisions can be requested to ensure you're happy with the artwork.",
  },
  {
    question: 'Which photos work best?',
    answer: 'High-resolution, well-lit photos with clear facial details produce the best hand-drawn portraits.',
  },
  {
    question: 'How do payments work?',
    answer: 'Orders are confirmed after an advance payment. The remaining balance can be paid before dispatch of the completed artwork.',
  },
  {
    question: 'Is my photo kept private and secure?',
    answer: 'Yes. Any photo you share — through this form or over WhatsApp — is used only to create your portrait and is handled with the same care and privacy described throughout our site.',
  },
  {
    question: 'Can I get a quick price estimate before filling out the form?',
    answer: 'Yes — use "Attach reference photo" next to our WhatsApp card above to send your photo directly and get personalized guidance before committing to the full enquiry.',
  },
]

function InfoRow({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-4">
      <span className="mt-0.5 text-gold-400">{icon}</span>
      <div>
        <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-cream-300/50">{label}</p>
        <p className="mt-1 whitespace-pre-line font-accent text-base text-cream-100/90">{value}</p>
      </div>
    </div>
  )
}

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className="border-b border-cream-100/10">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-200 active:bg-gold-500/5 ${FOCUS_RING}`}
      >
        <span className="font-accent text-base text-cream-100 sm:text-lg">{question}</span>
        <span
          aria-hidden="true"
          className={`shrink-0 font-sans text-xl leading-none text-gold-400 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'rotate-45' : ''}`}
        >
          +
        </span>
      </button>
      <div className={`grid overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="min-h-0">
          <p className="pb-5 font-accent text-sm text-cream-300/75 sm:text-base">{answer}</p>
        </div>
      </div>
    </div>
  )
}

type SubmitStatus = 'idle' | 'sending' | 'success' | 'error'

export default function ContactSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [openSteps, setOpenSteps] = useState<Set<number>>(new Set())
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [messageLength, setMessageLength] = useState(0)
  const [quickQuoteFile, setQuickQuoteFile] = useState<File | null>(null)
  const [quickQuotePreviewUrl, setQuickQuotePreviewUrl] = useState<string | null>(null)
  const [canShareQuickQuoteFile, setCanShareQuickQuoteFile] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
  }, [status])

  function clearError(name: string) {
    setErrors((prev) => {
      if (!(name in prev)) return prev
      const next = { ...prev }
      delete next[name]
      return next
    })
  }

  function toggleStep(index: number) {
    setOpenSteps((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  useEffect(() => {
    if (!quickQuoteFile) {
      setQuickQuotePreviewUrl(null)
      return
    }
    const url = URL.createObjectURL(quickQuoteFile)
    setQuickQuotePreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [quickQuoteFile])

  function handleQuickQuoteFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null
    setQuickQuoteFile(file)
    setCanShareQuickQuoteFile(
      !!file && typeof navigator !== 'undefined' && 'canShare' in navigator && navigator.canShare({ files: [file] }),
    )
  }

  async function handleQuickQuoteChatClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (quickQuoteFile && canShareQuickQuoteFile) {
      e.preventDefault()
      try {
        await navigator.share({
          files: [quickQuoteFile],
          text: "Hi NK Art Gallery! I'd like a quick quote for a custom portrait — I've attached my reference photo.",
        })
      } catch {
        // User cancelled the share sheet or it failed — no error UI needed.
      }
    }
  }

  const quickQuoteMessage = quickQuoteFile
    ? `Hi NK Art Gallery! I'd like a quick quote for a custom portrait. I have a reference photo (${quickQuoteFile.name}) ready to send in this chat.`
    : WHATSAPP_DEFAULT_MESSAGE
  const quickQuoteHref = whatsappHref(quickQuoteMessage)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = formRef.current
    if (!form) return

    const newErrors: Record<string, string> = {}
    let firstInvalid: HTMLElement | null = null

    for (const el of Array.from(form.elements)) {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement)) continue
      const messages = FIELD_MESSAGES[el.name]
      if (!messages) continue
      if (!el.validity.valid) {
        newErrors[el.name] = el.validity.typeMismatch && messages.invalid ? messages.invalid : messages.missing
        if (!firstInvalid) firstInvalid = el
      }
    }

    if (firstInvalid) {
      setErrors(newErrors)
      firstInvalid.focus()
      return
    }

    setErrors({})
    setStatus('sending')
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form, { publicKey: EMAILJS_PUBLIC_KEY })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const messageRemaining = MESSAGE_MAX_LENGTH - messageLength

  return (
    <section id="contact" className="relative w-full scroll-mt-20 overflow-hidden px-6 py-24 sm:px-10 lg:px-16 lg:py-28">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={STAGGER_CONTAINER}
        className="mx-auto max-w-lg text-center"
      >
        <motion.p variants={FADE_UP} className="font-sans text-[11px] uppercase tracking-[0.35em] text-gold-400">
          Let's Connect
        </motion.p>
        <motion.h2 variants={FADE_UP} className="mt-4 font-display text-[2rem] text-cream-100 sm:text-[2.5rem]">
          Contact
        </motion.h2>
        <motion.p variants={FADE_UP} className="mx-auto mt-4 max-w-lg font-accent text-base text-cream-300/80 sm:text-lg">
          Ready to commission a portrait, or just have a question? We'd love to hear from you.
        </motion.p>
      </motion.div>

      {/* Info + Enquiry form */}
      <div className="mx-auto mt-16 grid max-w-6xl gap-14 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={STAGGER_CONTAINER}
        >
          <motion.h3 variants={FADE_UP} className="font-display text-xl text-cream-100 sm:text-2xl">
            Get in Touch
          </motion.h3>
          <motion.div variants={FADE_UP} className="mt-7 space-y-6">
            <InfoRow icon={<Icon name="home" className="h-5 w-5" />} label="Studio Address" value="Chennai, Tamil Nadu, India" />
            <InfoRow icon={<PhoneIcon className="h-5 w-5" />} label="Phone Number" value="+91 95514 61004" />
            <InfoRow icon={<Icon name="mail" className="h-5 w-5" />} label="Email Address" value="nithishkumar17771@gmail.com" />
            <InfoRow
              icon={<Icon name="clock" className="h-5 w-5" />}
              label="Working Hours"
              value={'Monday – Saturday\n10:00 AM – 7:00 PM\nSunday – By Appointment'}
            />
          </motion.div>
          <motion.div variants={FADE_UP} className="mt-8 rounded-sm border border-gold-500/25 bg-gold-500/5 px-6 py-5">
            <p className="font-accent text-base italic text-cream-100/90">"Every portrait begins with a conversation."</p>
          </motion.div>

          {/* WhatsApp Quick Quote card */}
          <motion.div
            variants={FADE_UP}
            className="mt-8 rounded-sm border border-gold-500/25 px-6 py-5"
          >
            <div className="flex items-center gap-4">
              <ChatIcon className="h-7 w-7 shrink-0 text-gold-400" />
              <div className="flex-1">
                <p className="font-accent text-base text-cream-100">Want a quick quote?</p>
                <p className="font-accent text-sm text-cream-300/70">Attach a reference photo and chat with us on WhatsApp.</p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              {quickQuotePreviewUrl && quickQuoteFile ? (
                <div className="flex items-center gap-2 rounded-sm border border-gold-500/25 bg-ink-950/40 py-1.5 pl-1.5 pr-3">
                  <img src={quickQuotePreviewUrl} alt="" className="h-8 w-8 rounded-sm object-cover" />
                  <span className="max-w-[120px] truncate font-sans text-[11px] text-cream-300/80">{quickQuoteFile.name}</span>
                  <button
                    type="button"
                    onClick={() => setQuickQuoteFile(null)}
                    aria-label="Remove attached photo"
                    className={`text-cream-300/50 transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-gold-400 ${FOCUS_RING}`}
                  >
                    <RemoveIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="quick-quote-photo"
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-sm border border-gold-500/30 px-3 py-2 font-sans text-[10px] uppercase tracking-[0.16em] text-cream-300/80 transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-gold-500/50 hover:text-cream-100 ${FOCUS_RING}`}
                >
                  <UploadIcon className="h-3.5 w-3.5" />
                  Attach reference photo
                </label>
              )}
              <input
                id="quick-quote-photo"
                type="file"
                accept="image/*"
                onChange={handleQuickQuoteFileChange}
                className="sr-only"
              />

              <a
                href={quickQuoteHref}
                onClick={handleQuickQuoteChatClick}
                target="_blank"
                rel="noopener noreferrer"
                className={`ml-auto shrink-0 rounded-sm border border-gold-500/50 px-4 py-2 font-sans text-[10px] uppercase tracking-[0.16em] text-cream-100 transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-gold-500 hover:text-ink-950 active:translate-y-0 active:scale-[0.98] active:duration-150 ${FOCUS_RING}`}
              >
                Chat
              </a>
            </div>

            {quickQuoteFile && !canShareQuickQuoteFile && (
              <p className="mt-3 font-sans text-[11px] text-cream-300/50">
                WhatsApp will open in a new tab — attach this photo there to complete your quick quote.
              </p>
            )}
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={STAGGER_CONTAINER}
        >
          <motion.h3 variants={FADE_UP} className="font-display text-xl text-cream-100 sm:text-2xl">
            Send an Enquiry
          </motion.h3>

          {status === 'success' ? (
            <motion.div
              ref={successRef}
              tabIndex={-1}
              role="status"
              initial="hidden"
              animate="visible"
              variants={STAGGER_CONTAINER}
              className="mt-7 rounded-sm border border-gold-500/30 bg-gold-500/5 px-6 py-8 text-center focus:outline focus:outline-2 focus:outline-offset-4 focus:outline-gold-400 focus:rounded-sm"
            >
              <motion.div
                variants={FADE_UP}
                className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold-500/30 bg-gold-500/5 text-gold-400"
              >
                <CheckIcon className="h-6 w-6" />
              </motion.div>
              <motion.p variants={FADE_UP} className="mt-5 font-display text-2xl text-cream-100">
                Thank you.
              </motion.p>
              <motion.p variants={FADE_UP} className="mt-2 font-accent text-lg italic text-gold-300">
                Your portrait journey begins here.
              </motion.p>
              <motion.p variants={FADE_UP} className="mt-3 font-accent text-sm text-cream-300/75">
                We'll personally contact you soon.
              </motion.p>
              <motion.a
                variants={FADE_UP}
                href={whatsappHref(WHATSAPP_DEFAULT_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 inline-flex items-center justify-center gap-2 rounded-sm border border-gold-500/50 px-5 py-2.5 font-sans text-[10px] uppercase tracking-[0.16em] text-cream-100 transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-gold-500 hover:text-ink-950 active:translate-y-0 active:scale-[0.98] active:duration-150 ${FOCUS_RING}`}
              >
                <ChatIcon className="h-4 w-4" />
                Prefer WhatsApp? Chat now
              </motion.a>
            </motion.div>
          ) : (
            <motion.form ref={formRef} variants={FADE_UP} onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
              <div>
                <input
                  required
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Full Name"
                  className={INPUT_CLASS}
                  disabled={status === 'sending'}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  onChange={() => clearError('name')}
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="mt-1.5 font-accent text-xs text-red-400/90">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <input
                  required
                  type="tel"
                  id="contact-phone"
                  name="phone"
                  placeholder="Phone Number"
                  className={INPUT_CLASS}
                  disabled={status === 'sending'}
                  aria-invalid={errors.phone ? true : undefined}
                  aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                  onChange={() => clearError('phone')}
                />
                {errors.phone && (
                  <p id="contact-phone-error" role="alert" className="mt-1.5 font-accent text-xs text-red-400/90">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <input
                  required
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="Email"
                  className={INPUT_CLASS}
                  disabled={status === 'sending'}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  onChange={() => clearError('email')}
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="mt-1.5 font-accent text-xs text-red-400/90">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <select
                  required
                  id="contact-portrait-type"
                  name="portraitType"
                  defaultValue=""
                  className={INPUT_CLASS}
                  disabled={status === 'sending'}
                  aria-invalid={errors.portraitType ? true : undefined}
                  aria-describedby={errors.portraitType ? 'contact-portrait-type-error' : undefined}
                  onChange={() => clearError('portraitType')}
                >
                  <option value="" disabled>
                    Portrait Type
                  </option>
                  {PORTRAIT_TYPES.map((t) => (
                    <option key={t} value={t} className="bg-ink-950">
                      {t}
                    </option>
                  ))}
                </select>
                {errors.portraitType && (
                  <p id="contact-portrait-type-error" role="alert" className="mt-1.5 font-accent text-xs text-red-400/90">
                    {errors.portraitType}
                  </p>
                )}
              </div>

              <div>
                <select
                  required
                  id="contact-portrait-size"
                  name="portraitSize"
                  defaultValue=""
                  className={INPUT_CLASS}
                  disabled={status === 'sending'}
                  aria-invalid={errors.portraitSize ? true : undefined}
                  aria-describedby={errors.portraitSize ? 'contact-portrait-size-error' : undefined}
                  onChange={() => clearError('portraitSize')}
                >
                  <option value="" disabled>
                    Portrait Size
                  </option>
                  {PORTRAIT_SIZES.map((s) => (
                    <option key={s} value={s} className="bg-ink-950">
                      {s}
                    </option>
                  ))}
                </select>
                {errors.portraitSize && (
                  <p id="contact-portrait-size-error" role="alert" className="mt-1.5 font-accent text-xs text-red-400/90">
                    {errors.portraitSize}
                  </p>
                )}
              </div>

              <div>
                <textarea
                  required
                  id="contact-message"
                  name="message"
                  placeholder="Message"
                  rows={4}
                  maxLength={MESSAGE_MAX_LENGTH}
                  className={`${INPUT_CLASS} resize-none`}
                  disabled={status === 'sending'}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  onChange={(e) => {
                    clearError('message')
                    setMessageLength(e.target.value.length)
                  }}
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1.5 font-accent text-xs text-red-400/90">
                    {errors.message}
                  </p>
                )}
                {messageRemaining < 100 && (
                  <p className="mt-1.5 text-right font-sans text-[11px] text-cream-300/50">
                    {messageRemaining} character{messageRemaining === 1 ? '' : 's'} remaining
                  </p>
                )}
              </div>

              {status === 'error' && (
                <p className="font-accent text-sm text-red-400/90">
                  Something went wrong sending your enquiry. Please try again, or reach out directly via phone or WhatsApp.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className={`w-full rounded-sm bg-gold-500 px-7 py-3 font-sans text-[10.5px] font-medium uppercase tracking-[0.2em] text-ink-950 transition-[background-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-gold-400 hover:shadow-[0_0_30px_-5px_rgba(201,162,39,0.6)] active:translate-y-0 active:scale-[0.98] active:duration-150 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:bg-gold-500 disabled:hover:shadow-none disabled:active:scale-100 ${FOCUS_RING}`}
              >
                {status === 'sending' ? 'Sending…' : 'Begin Your Commission'}
              </button>
            </motion.form>
          )}

          {/* Trust indicators */}
          <motion.ul variants={FADE_UP} className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {TRUST_INDICATORS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.12em] text-cream-300/70"
              >
                <CheckIcon className="h-3.5 w-3.5 shrink-0 text-gold-400" />
                {item}
              </li>
            ))}
          </motion.ul>

          {/* Commission Expectations */}
          <motion.div variants={FADE_UP} className="mt-6 rounded-sm border border-gold-500/25 bg-gold-500/5 px-6 py-5">
            <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-gold-400">Commission Expectations</p>
            <p className="mt-2 font-accent text-sm text-cream-300/80">
              Most portraits are completed within 7–14 business days. We'll personally confirm every detail with
              you before we begin, and keep you updated by phone or WhatsApp as your portrait takes shape — with a
              final note once it's packed and on its way.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Commission Process */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={STAGGER_CONTAINER}
        className="mx-auto mt-24 max-w-5xl text-center"
      >
        <motion.h3 variants={FADE_UP} className="font-display text-xl text-cream-100 sm:text-2xl">
          Commission Process
        </motion.h3>
        <motion.div
          variants={STAGGER_CONTAINER}
          className="mt-10 flex flex-col items-center gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-4"
        >
          {PROCESS_STEPS.map((step, i) => {
            const isStepOpen = openSteps.has(i)
            return (
              <div key={step.title} className="flex flex-col items-center gap-6 lg:flex-row">
                <motion.div variants={FADE_UP} className="flex max-w-[180px] flex-col items-center text-center">
                  <button
                    type="button"
                    onClick={() => toggleStep(i)}
                    aria-expanded={isStepOpen}
                    className={`flex flex-col items-center gap-3 rounded-sm px-2 py-1 transition-colors duration-200 active:bg-gold-500/5 ${FOCUS_RING}`}
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-500/30 bg-gold-500/5 text-gold-400">
                      {step.icon}
                    </div>
                    <p className="font-display text-base text-cream-100">{step.title}</p>
                    <p className="font-accent text-[13px] leading-snug text-cream-300/65">{step.description}</p>
                    <span
                      aria-hidden="true"
                      className={`font-sans text-base leading-none text-gold-400 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${isStepOpen ? 'rotate-45' : ''}`}
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`grid w-full overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${isStepOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  >
                    <div className="min-h-0">
                      <p className="pt-1 font-sans text-[11px] uppercase tracking-[0.1em] text-gold-400/80">{step.detail}</p>
                    </div>
                  </div>
                </motion.div>
                {i < PROCESS_STEPS.length - 1 && <StepConnector />}
              </div>
            )
          })}
        </motion.div>
      </motion.div>

      {/* FAQ */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={STAGGER_CONTAINER}
        className="mx-auto mt-24 max-w-2xl"
      >
        <motion.h3 variants={FADE_UP} className="text-center font-display text-xl text-cream-100 sm:text-2xl">
          Frequently Asked Questions
        </motion.h3>
        <motion.div variants={FADE_UP} className="mt-8">
          {FAQS.map((faq, i) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              isOpen={openFaq === i}
              onToggle={() => setOpenFaq(openFaq === i ? null : i)}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
