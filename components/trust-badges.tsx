import { RotateCcw, ShieldCheck, Truck } from 'lucide-react'

const badges = [
  { icon: Truck, title: 'Aynı Gün Kargo', text: "14:00'e kadar verilen siparişler aynı gün kargoda." },
  { icon: ShieldCheck, title: 'Güvenli Ödeme (Shopier)', text: '256-bit SSL ile kredi kartı ve taksit seçenekleri.' },
  { icon: RotateCcw, title: '14 Gün İade Garantisi', text: 'Beğenmezsen 14 gün içinde koşulsuz iade.' },
]

export function TrustBadges() {
  return (
    <section aria-label="Alışveriş güvenceleri" className="bg-ink text-ink-foreground">
      <ul className="mx-auto grid max-w-7xl divide-y divide-ink-foreground/15 px-4 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-8">
        {badges.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-start gap-4 py-8 md:px-8 md:first:pl-0 md:last:pr-0">
            <Icon className="mt-0.5 size-6 shrink-0" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <p className="text-sm font-semibold uppercase tracking-widest">{title}</p>
              <p className="text-sm leading-relaxed text-ink-foreground/65">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
