import { Icon, type IconName } from './icons'

const VALUES: { title: string; description: string; icon: IconName }[] = [
  {
    title: '100% Hand-Drawn',
    description: 'Every portrait is sketched and shaded entirely by hand, graphite on paper.',
    icon: 'pencil',
  },
  {
    title: 'Premium Materials',
    description: 'Archival-quality paper and pencils, chosen for lasting depth and detail.',
    icon: 'shield',
  },
  {
    title: 'Made to Order',
    description: 'Each piece begins only after your commission is confirmed with you.',
    icon: 'clock',
  },
  {
    title: 'Personal Attention',
    description: 'Every commission is drawn personally, start to finish — nothing outsourced.',
    icon: 'heart',
  },
  {
    title: 'Secure & Private',
    description: 'Your photos and personal details are always handled with care.',
    icon: 'lock',
  },
]

export default function TrustStrip() {
  return (
    <section className="relative border-t border-cream-100/10 px-6 py-14 sm:px-10 lg:px-16">
      <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
        {VALUES.map((v) => (
          <div key={v.title} className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-500/10 text-gold-400">
              <Icon name={v.icon} className="h-[18px] w-[18px]" />
            </div>
            <div>
              <h3 className="font-display text-[15px] text-cream-100">{v.title}</h3>
              <p className="mt-1 font-accent text-[13.5px] leading-snug text-cream-300/65">{v.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
