'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatPrice, SIZE_CHART, SIZES, type Product } from '@/lib/store'

type Props = {
  product: Product | null
  onClose: () => void
}

export function QuickViewModal({ product, onClose }: Props) {
  const [activeImage, setActiveImage] = useState(0)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!product) return
    setActiveImage(0)
    closeButtonRef.current?.focus()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [product, onClose])

  if (!product) return null

  const sizes = product.sizes ?? SIZES
  const hasRealSizes = sizes.length > 1

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-ink/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${product.name} hızlı inceleme`}
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border border-border bg-background shadow-2xl sm:max-h-[85vh] md:flex-row"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Pencereyi kapat"
          className="absolute top-3 right-3 z-10 flex size-10 items-center justify-center bg-background/90 text-foreground transition-colors hover:bg-foreground hover:text-background"
        >
          <X className="size-5" aria-hidden="true" />
        </button>

        <div className="relative aspect-square w-full shrink-0 bg-card md:aspect-auto md:w-1/2">
          <Image
            src={product.images[activeImage].src}
            alt={product.images[activeImage].alt}
            fill
            unoptimized
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          {product.tag && (
            <span className="absolute top-3 left-3 bg-ink px-2.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-ink-foreground">
              {product.tag}
            </span>
          )}
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 bg-ink/70 px-2.5 py-2">
            {product.images.map((image, i) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setActiveImage(i)}
                aria-label={`${i + 1}. fotoğrafa geç`}
                aria-current={i === activeImage}
                className={cn(
                  'h-1.5 transition-all duration-300',
                  i === activeImage ? 'w-5 bg-ink-foreground' : 'w-1.5 bg-ink-foreground/45 hover:bg-ink-foreground/80',
                )}
              />
            ))}
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto p-6 md:p-8">
          <div className="flex flex-col gap-2">
            <h2 className="font-display text-3xl uppercase leading-none text-foreground">{product.name}</h2>
            <p className="text-sm text-muted-foreground">{product.detail}</p>
            <p className="text-xl font-semibold text-foreground">{formatPrice(product.price)}</p>
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>

          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground">Beden Tablosu</h3>
            {hasRealSizes ? (
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs uppercase tracking-widest text-muted-foreground">
                    <th scope="col" className="py-2 pr-4 font-medium">Beden</th>
                    <th scope="col" className="py-2 pr-4 font-medium">Göğüs (cm)</th>
                    <th scope="col" className="py-2 font-medium">Boy (cm)</th>
                  </tr>
                </thead>
                <tbody>
                  {SIZE_CHART.map((row) => (
                    <tr key={row.size} className="border-b border-border/60 last:border-0">
                      <td className="py-2 pr-4 font-semibold text-foreground">{row.size}</td>
                      <td className="py-2 pr-4 tabular-nums text-muted-foreground">{row.chest}</td>
                      <td className="py-2 tabular-nums text-muted-foreground">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="text-sm text-muted-foreground">Tek beden — her baş formuna uyum sağlar.</p>
            )}
          </div>

          <a
            href={product.shopierUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex h-12 items-center justify-center gap-2 bg-primary text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-85"
          >
            Shopier ile Satın Al
            <ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only">{`— ${product.name} (yeni sekmede açılır)`}</span>
          </a>
        </div>
      </div>
    </div>
  )
}
