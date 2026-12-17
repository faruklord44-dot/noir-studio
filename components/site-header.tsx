'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CLOTHING_MENU, STORE } from '@/lib/store'
import { showCategory } from '@/lib/category-store'

const links = [
  { href: '#koleksiyon', label: 'Koleksiyon' },
  { href: '#lookbook', label: 'Lookbook' },
  { href: '#hakkimizda', label: 'Hakkımızda' },
  { href: '#sss', label: 'SSS' },
]

const linkClass =
  'text-sm font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground'

function ClothingMenu({ mobile = false }: { mobile?: boolean }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const menuId = mobile ? 'giyim-menu-mobil' : 'giyim-menu'

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={mobile ? undefined : () => setOpen(true)}
      onMouseLeave={mobile ? undefined : () => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'inline-flex items-center gap-1',
          mobile ? 'text-xs font-medium uppercase tracking-widest text-muted-foreground' : linkClass,
          open && 'text-foreground',
        )}
      >
        Giyim
        <ChevronDown className={cn('size-4 transition-transform', open && 'rotate-180')} aria-hidden="true" />
      </button>
      <div
        id={menuId}
        hidden={!open}
        className={cn('absolute top-full z-50 pt-3', mobile ? 'left-1/2 -translate-x-1/2' : '-left-4')}
      >
        <ul className="flex w-56 flex-col border border-foreground bg-background py-2 shadow-lg">
          {CLOTHING_MENU.map((item) => (
            <li key={item.label}>
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  showCategory(item.category)
                }}
                className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
              >
                {item.label}
                <ArrowUpRight className="size-4 rotate-45" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-8">
        <a href="#" className="font-display text-xl tracking-wide text-foreground md:text-2xl">
          NOIR STUDIO
        </a>
        <nav aria-label="Ana menü" className="hidden md:block">
          <ul className="flex items-center gap-8 lg:gap-10">
            <li>
              <ClothingMenu />
            </li>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={STORE.shopierUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-primary px-4 py-2.5 text-xs font-semibold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-85 md:px-5"
        >
          Mağazaya Git
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
      <nav aria-label="Mobil menü" className="border-t border-border md:hidden">
        <ul className="flex items-center justify-center gap-5 py-2.5">
          <li>
            <ClothingMenu mobile />
          </li>
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs font-medium uppercase tracking-widest text-muted-foreground hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
