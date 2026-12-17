import { Plus } from 'lucide-react'

const faqs = [
  {
    q: 'Kargom ne zaman elime ulaşır?',
    a: "Saat 14:00'e kadar verilen siparişler aynı gün kargoya teslim edilir. Teslimat, bulunduğun şehre göre genellikle 1-3 iş günü sürer. Kargo takip numarası SMS ve e-posta ile iletilir.",
  },
  {
    q: 'Hangi bedeni seçmeliyim?',
    a: 'Tişörtlerimiz oversize kesimdir. Rahat ve bol bir duruş için normal bedenini, daha oturan bir görünüm için bir küçük bedeni öneririz. Kararsız kalırsan WhatsApp üzerinden boy-kilo bilgini paylaş, sana uygun bedeni önerelim.',
  },
  {
    q: 'İade ve değişim nasıl yapılır?',
    a: 'Ürünü teslim aldığın tarihten itibaren 14 gün içinde, etiketi sökülmemiş ve kullanılmamış olması şartıyla iade veya değişim yapabilirsin. WhatsApp hattımıza yazman yeterli; iade kodunu sana iletiyoruz.',
  },
  {
    q: 'Ödeme güvenli mi?',
    a: "Tüm ödemeler Türkiye'nin güvenilir ödeme altyapılarından Shopier üzerinden alınır. Kart bilgilerin bizimle paylaşılmaz; kredi kartı, banka kartı ve taksit seçeneklerini kullanabilirsin.",
  },
]

export function Faq() {
  return (
    <section id="sss" aria-labelledby="sss-baslik" className="scroll-mt-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-4">
          <h2 id="sss-baslik" className="font-display text-5xl uppercase leading-none text-foreground md:text-7xl">
            SSS
          </h2>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Aklına takılan başka bir şey mi var? WhatsApp üzerinden bize her zaman ulaşabilirsin.
          </p>
        </div>
        <div className="border-t border-foreground lg:col-span-8">
          {faqs.map((item) => (
            <details key={item.q} className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-base font-semibold text-foreground md:text-lg [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-6 text-base leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
