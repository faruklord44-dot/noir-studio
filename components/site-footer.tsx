import { MessageCircle } from 'lucide-react'
import { InstagramIcon } from '@/components/instagram-icon'
import { STORE } from '@/lib/store'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 pt-16 pb-8 md:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-[0.3em] text-ink-foreground/60">İletişim</p>
            <ul className="flex flex-col gap-3 sm:flex-row sm:gap-8">
              <li>
                <a
                  href={STORE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-base font-medium hover:underline underline-offset-4"
                >
                  <InstagramIcon className="size-5" />
                  Instagram {STORE.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={STORE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-base font-medium hover:underline underline-offset-4"
                >
                  <MessageCircle className="size-5" aria-hidden="true" />
                  WhatsApp Destek
                </a>
              </li>
            </ul>
          </div>
          <a href="#" className="text-xs uppercase tracking-widest text-ink-foreground/60 hover:text-ink-foreground">
            Başa Dön ↑
          </a>
        </div>

        <p
          aria-hidden="true"
          lang="en"
          className="select-none font-display text-[18vw] uppercase leading-[0.8] tracking-tight md:text-[16vw] xl:text-[14rem]"
        >
          Noir Studio
        </p>

        <div className="flex flex-col justify-between gap-2 border-t border-ink-foreground/15 pt-6 text-xs text-ink-foreground/60 sm:flex-row">
          <p>{`© ${year} NOIR STUDIO. Tüm hakları saklıdır.`}</p>
          <p>Ödemeler Shopier güvencesiyle alınır.</p>
        </div>
      </div>
    </footer>
  )
}
