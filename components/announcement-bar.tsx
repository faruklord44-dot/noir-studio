import { Sparkles } from 'lucide-react'

export function AnnouncementBar() {
  return (
    <div className="bg-ink text-ink-foreground" role="region" aria-label="Duyuru">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-2.5 md:px-8">
        <Sparkles className="size-3.5 shrink-0" aria-hidden="true" />
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] sm:text-xs">
          Sezon 04 Drop Yayında — 1.500 TL üzeri ücretsiz kargo
        </p>
        <Sparkles className="size-3.5 shrink-0" aria-hidden="true" />
      </div>
    </div>
  )
}
