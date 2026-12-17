'use client'

import { cn } from '@/lib/utils'
import { CATEGORIES, PRODUCTS } from '@/lib/store'
import { setCategory, useCategory } from '@/lib/category-store'
import { ProductCard } from '@/components/product-card'

export function FeaturedProducts() {
  const category = useCategory()
  const visible = category === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === category)

  return (
    <section id="koleksiyon" aria-labelledby="koleksiyon-baslik" className="scroll-mt-28 border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 md:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 id="koleksiyon-baslik" className="font-display text-5xl uppercase leading-none text-foreground md:text-7xl">
            Öne Çıkanlar
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Her parça sınırlı sayıda üretilir. Bedenini seç, güvenli ödeme için Shopier&apos;e yönlen.
          </p>
        </div>

        <div className="flex flex-col gap-4 border-y border-border py-4 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Kategoriye göre filtrele" className="-mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            {CATEGORIES.map((c) => {
              const active = c.id === category
              const total = c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === c.id).length
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(c.id)}
                  className={cn(
                    'inline-flex h-10 shrink-0 items-center gap-2 border px-4 text-xs font-semibold uppercase tracking-widest transition-colors',
                    active
                      ? 'border-foreground bg-foreground text-background'
                      : 'border-input bg-background text-foreground hover:border-foreground',
                  )}
                >
                  {c.label}
                  <span className={cn('tabular-nums', active ? 'text-background/60' : 'text-muted-foreground')}>
                    {total}
                  </span>
                </button>
              )
            })}
          </div>
          <p aria-live="polite" className="text-xs uppercase tracking-widest text-muted-foreground">
            {`${visible.length} ürün listeleniyor`}
          </p>
        </div>

        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
