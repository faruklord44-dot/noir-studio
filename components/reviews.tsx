import { Star } from 'lucide-react'
import { STORE } from '@/lib/store'

const reviews = [
  {
    name: 'Ece K.',
    city: 'İstanbul',
    rating: 5,
    product: 'Shadow Back Print',
    size: 'M beden aldım · 1.68 m, 58 kg',
    text: 'Kumaş gerçekten ağır ve kaliteli, yıkamadan sonra hiç çekmedi. Sırt baskısı birebir fotoğraftaki gibi. Ertesi gün kapımdaydı.',
  },
  {
    name: 'Mert A.',
    city: 'Ankara',
    rating: 5,
    product: 'Heavyweight Tracksuit Set',
    size: 'L beden aldım · 1.82 m, 80 kg',
    text: 'Takımın duruşu çok iyi, paçalar tam istediğim gibi geniş. Shopier ile ödeme sorunsuzdu, WhatsApp’tan beden konusunda da hızlı dönüş aldım.',
  },
  {
    name: 'Selin T.',
    city: 'İzmir',
    rating: 4,
    product: 'Noir Knit Cardigan',
    size: 'S beden aldım · 1.63 m, 52 kg',
    text: 'Hırka çok sıcak ve oversize kalıbı tam ayarında. Bir beden küçük alabilirdim ama yine de çok şık duruyor, kombinlemesi kolay.',
  },
]

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`5 üzerinden ${rating} yıldız`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={i < rating ? 'size-4 fill-foreground text-foreground' : 'size-4 text-foreground/25'}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

export function Reviews() {
  return (
    <section aria-labelledby="yorumlar-baslik" className="border-b border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-16 md:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Topluluk</p>
            <h2 id="yorumlar-baslik" className="font-display text-5xl uppercase leading-none text-foreground md:text-7xl">
              Sokaktan Yorumlar
            </h2>
          </div>
          <a
            href={STORE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium uppercase tracking-widest text-foreground underline underline-offset-4 hover:no-underline"
          >
            {`${STORE.instagramHandle} ile kombinini paylaş`}
          </a>
        </div>

        <ul className="grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.name} className="flex flex-col gap-6 border border-foreground p-6 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <Stars rating={review.rating} />
                <span className="text-xs uppercase tracking-widest text-muted-foreground">Doğrulanmış Alıcı</span>
              </div>
              <blockquote className="flex-1 text-base leading-relaxed text-pretty text-foreground">
                {`“${review.text}”`}
              </blockquote>
              <div className="flex flex-col gap-1 border-t border-border pt-4">
                <p className="text-sm font-semibold text-foreground">
                  {review.name} <span className="font-normal text-muted-foreground">· {review.city}</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  {review.product} — {review.size}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
