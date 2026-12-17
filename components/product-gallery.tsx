'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ProductImage } from '@/lib/store'

type Props = {
  images: ProductImage[]
  productName: string
  tag?: string
}

export function ProductGallery({ images, productName, tag }: Props) {
  const [index, setIndex] = useState(0)
  const touchStartX = useRef<number | null>(null)
  const count = images.length

  const go = (next: number) => setIndex((next + count) % count)

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${productName} fotoğrafları`}
      className="group/gallery relative aspect-square overflow-hidden bg-card"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(index - 1)
        if (e.key === 'ArrowRight') go(index + 1)
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return
        const delta = e.changedTouches[0].clientX - touchStartX.current
        if (Math.abs(delta) > 40) go(delta < 0 ? index + 1 : index - 1)
        touchStartX.current = null
      }}
    >
      <div
        className="flex h-full transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((image, i) => (
          <div
            key={image.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${count}`}
            aria-hidden={i !== index}
            className="relative h-full w-full shrink-0"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {tag && (
        <span className="absolute top-3 left-3 bg-ink px-2.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-ink-foreground">
          {tag}
        </span>
      )}

      <span className="absolute top-3 right-3 bg-background/85 px-2 py-1 text-[11px] font-semibold tabular-nums tracking-widest text-foreground">
        {`${index + 1}/${count}`}
      </span>

      <button
        type="button"
        onClick={() => go(index - 1)}
        aria-label="Önceki fotoğraf"
        className="absolute top-1/2 left-3 flex size-10 -translate-y-1/2 items-center justify-center bg-background/90 text-foreground transition-opacity hover:bg-background md:opacity-0 md:group-hover/gallery:opacity-100 md:focus-visible:opacity-100"
      >
        <ChevronLeft className="size-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => go(index + 1)}
        aria-label="Sonraki fotoğraf"
        className="absolute top-1/2 right-3 flex size-10 -translate-y-1/2 items-center justify-center bg-background/90 text-foreground transition-opacity hover:bg-background md:opacity-0 md:group-hover/gallery:opacity-100 md:focus-visible:opacity-100"
      >
        <ChevronRight className="size-5" aria-hidden="true" />
      </button>

      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 bg-ink/70 px-2.5 py-2">
        {images.map((image, i) => (
          <button
            key={image.src}
            type="button"
            onClick={() => go(i)}
            aria-label={`${i + 1}. fotoğrafa git`}
            aria-current={i === index}
            className={cn(
              'h-1.5 transition-all duration-300',
              i === index ? 'w-5 bg-ink-foreground' : 'w-1.5 bg-ink-foreground/45 hover:bg-ink-foreground/80',
            )}
          />
        ))}
      </div>
    </div>
  )
}
