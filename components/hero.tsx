import Image from 'next/image'
import { ArrowDown } from 'lucide-react'

const HERO_IMAGE =
  'https://images.pexels.com/photos/15127546/pexels-photo-15127546.jpeg?auto=compress&cs=tinysrgb&w=1600'

export function Hero() {
  return (
    <section id="hakkimizda" className="mx-auto max-w-7xl px-4 pt-10 pb-16 md:px-8 md:pt-16 md:pb-24">
      <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <p className="animate-rise text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Sezon 04 — İstanbul
          </p>
          <h1
            className="animate-rise font-display text-6xl uppercase leading-[0.9] text-balance text-foreground sm:text-7xl md:text-8xl xl:text-9xl"
            style={{ animationDelay: '80ms' }}
          >
            Tarzını Sokağa Yansıt
          </h1>
          <p
            className="animate-rise max-w-md text-base leading-relaxed text-pretty text-muted-foreground md:text-lg"
            style={{ animationDelay: '160ms' }}
          >
            Ağır gramajlı pamuk, kusursuz oversize kesim ve sade tasarım. NOIR STUDIO, şehrin ritmine
            uyan premium tişörtleri sınırlı sayıda üretir.
          </p>
          <div className="animate-rise flex flex-wrap items-center gap-6" style={{ animationDelay: '240ms' }}>
            <a
              href="#koleksiyon"
              className="inline-flex items-center gap-3 bg-primary px-7 py-4 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-85"
            >
              Ürünleri İncele
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <span className="text-sm text-muted-foreground">%100 Pamuk · Türkiye&apos;de Üretim</span>
          </div>
        </div>
        <div className="animate-rise lg:col-span-5" style={{ animationDelay: '200ms' }}>
          <div className="relative aspect-[4/5] overflow-hidden bg-card">
            <Image
              src={HERO_IMAGE}
              alt="Siyah oversize NOIR STUDIO hoodie giyen model, endüstriyel fon önünde"
              fill
              priority
              unoptimized
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover grayscale"
            />
            <div className="absolute bottom-0 left-0 flex w-full items-center justify-between bg-ink px-4 py-3 text-ink-foreground">
              <span lang="en" className="text-xs font-semibold uppercase tracking-widest">
                Studio Hoodie
              </span>
              <span className="text-xs tracking-widest">1.499 TL</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
