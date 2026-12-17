import Image from 'next/image'

const looks = [
  {
    src: '/images/lookbook/look-1.png',
    alt: 'Siyah oversize kıyafetler giyen üç model, Galata merdivenlerinde',
    caption: 'Galata Merdivenleri',
    className: 'md:col-span-5 md:row-span-2 aspect-[4/5] md:aspect-auto',
  },
  {
    src: '/images/lookbook/look-2.png',
    alt: 'Hoodie ve eşofman giyen model, Boğaz vapurunda İstanbul silüeti önünde',
    caption: 'Boğaz Hattı',
    className: 'md:col-span-7 aspect-[3/2]',
  },
  {
    src: '/images/lookbook/look-3.png',
    alt: 'Grafik tişört ve kargo pantolon giyen model, kapalı çarşı pasajında yürürken',
    caption: 'Kapalı Çarşı',
    className: 'md:col-span-4 aspect-[4/5]',
  },
  {
    src: '/images/lookbook/look-4.png',
    alt: 'Örgü hırka ve bere giyen model, gece Karaköy sokağında',
    caption: 'Karaköy, 02:00',
    className: 'md:col-span-3 aspect-[4/5]',
  },
]

export function Lookbook() {
  return (
    <section id="lookbook" aria-labelledby="lookbook-baslik" className="scroll-mt-28 bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-16 md:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink-foreground/60">Sezon Hikayesi</p>
            <h2 id="lookbook-baslik" className="font-display text-5xl uppercase leading-[0.95] text-balance md:text-7xl">
              Sezon 04 Lookbook — İstanbul Sokakları
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-foreground/70">
            Galata&apos;dan Karaköy&apos;e, vapurdan çarşıya. Bu sezonu şehrin en gerçek köşelerinde, gece ve gündüz
            arasında çektik. Her kare, parçaların sokakta nasıl yaşadığını gösteriyor.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-12">
          {looks.map((look) => (
            <figure key={look.src} className={`group relative overflow-hidden bg-ink ${look.className}`}>
              <Image
                src={look.src}
                alt={look.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover grayscale transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute bottom-0 left-0 bg-ink px-3 py-2 text-xs font-semibold uppercase tracking-widest">
                {look.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
