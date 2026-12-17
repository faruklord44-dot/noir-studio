'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatPrice, SIZES, type Product } from '@/lib/store'
import { ProductGallery } from '@/components/product-gallery'

export function ProductCard({ product }: { product: Product }) {
  const sizes = product.sizes ?? SIZES
  const [size, setSize] = useState<string>(sizes.includes('M') ? 'M' : sizes[0])
  const groupLabelId = `${product.id}-size-label`

  return (
    <article className="flex flex-col gap-4">
      <ProductGallery images={product.images} productName={product.name} tag={product.tag} />

      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="text-base font-semibold tracking-wide text-foreground">{product.name}</h3>
          <p className="text-sm text-muted-foreground">{product.detail}</p>
        </div>
        <p className="shrink-0 text-base font-semibold text-foreground">{formatPrice(product.price)}</p>
      </div>

      <div className="flex flex-col gap-2">
        <span id={groupLabelId} className="text-xs uppercase tracking-widest text-muted-foreground">
          Beden: <span className="font-semibold text-foreground">{size}</span>
        </span>
        <div role="radiogroup" aria-labelledby={groupLabelId} className={cn('grid gap-2', sizes.length > 1 ? 'grid-cols-4' : 'grid-cols-1')}>
          {sizes.map((s) => {
            const selected = s === size
            return (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setSize(s)}
                className={cn(
                  'h-10 border text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2',
                  selected
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-input bg-background text-foreground hover:border-foreground',
                )}
              >
                {s}
              </button>
            )
          })}
        </div>
      </div>

      <a
        href={product.shopierUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-12 items-center justify-center gap-2 bg-primary text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-85"
      >
        Shopier ile Satın Al
        <ArrowUpRight className="size-4" aria-hidden="true" />
        <span className="sr-only">{`— ${product.name}, beden ${size} (yeni sekmede açılır)`}</span>
      </a>
    </article>
  )
}
