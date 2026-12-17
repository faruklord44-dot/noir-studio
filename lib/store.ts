export const STORE = {
  shopierUrl: 'https://www.shopier.com/noirstudio',
  instagramUrl: 'https://instagram.com/noirstudio',
  whatsappUrl: 'https://wa.me/905000000000',
  instagramHandle: '@noirstudio',
}

export const SIZES = ['S', 'M', 'L', 'XL'] as const

export const CATEGORIES = [
  { id: 'all', label: 'Tümü' },
  { id: 'tisort', label: 'Tişört' },
  { id: 'hoodie', label: 'Hoodie & Hırka' },
  { id: 'kombin', label: 'Eşofman & Kombin' },
  { id: 'aksesuar', label: 'Aksesuar' },
] as const

export const CLOTHING_MENU: { label: string; category: Exclude<CategoryId, 'all'> }[] = [
  { label: 'Üst Giyim', category: 'tisort' },
  { label: 'Alt Giyim', category: 'kombin' },
  { label: 'Dış Giyim & Hırka', category: 'hoodie' },
  { label: 'Aksesuar', category: 'aksesuar' },
]

export const ONE_SIZE = ['Standart'] as const

export type CategoryId = (typeof CATEGORIES)[number]['id']

export type ProductImage = { src: string; alt: string }

export type Product = {
  id: string
  name: string
  detail: string
  price: number
  category: Exclude<CategoryId, 'all'>
  images: ProductImage[]
  shopierUrl: string
  tag?: string
  sizes?: readonly string[]
}

const img = (file: string, alt: string): ProductImage => ({ src: `/images/products/${file}.png`, alt })

export const PRODUCTS: Product[] = [
  {
    id: 'noir-essential',
    name: 'NOIR ESSENTIAL TEE',
    detail: 'Siyah · 240 GSM · Oversize',
    price: 799,
    category: 'tisort',
    images: [
      img('essential-1', 'Göğsü NOIR STUDIO baskılı siyah oversize tişört giyen model, ön görünüm'),
      img('essential-2', 'Siyah oversize tişörtün ense baskısı, sırt görünümü'),
      img('essential-3', 'Siyah tişörtün göğüs baskısı, sokak stili detay çekimi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/noir-essential',
    tag: 'Çok Satan',
  },
  {
    id: 'shadow-print',
    name: 'SHADOW BACK PRINT',
    detail: 'Kırık Beyaz · 260 GSM · Boxy',
    price: 949,
    category: 'tisort',
    images: [
      img('shadow-1', 'Sırtında büyük NOIR STUDIO baskısı olan kırık beyaz tişört giyen model'),
      img('shadow-2', 'Kırık beyaz boxy tişört, ön görünüm'),
      img('shadow-3', 'Fırça darbeli sırt baskısının yakın detay çekimi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/shadow-print',
    tag: 'Yeni',
  },
  {
    id: 'washed-ash',
    name: 'WASHED ASH TEE',
    detail: 'Antrasit · Yıkamalı · Oversize',
    price: 849,
    category: 'tisort',
    images: [
      img('ash-1', 'Antrasit yıkamalı tişört giyen model, kepenk önünde'),
      img('ash-2', 'Yıkamalı tişörtün sırt baskısı, İstanbul sokağında'),
      img('ash-3', 'Çatlak vintage göğüs baskısının detay çekimi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/washed-ash',
  },
  {
    id: 'studio-hoodie',
    name: 'STUDIO HOODIE',
    detail: 'Siyah · 420 GSM · Nakışlı',
    price: 1499,
    category: 'hoodie',
    images: [
      img('hoodie-1', 'Sırtında büyük NOIR STUDIO yazısı olan siyah hoodie'),
      img('hoodie-2', 'Siyah hoodie, nakışlı göğüs logosu ile ön görünüm'),
      img('hoodie-3', 'Siyah hoodie giyen model, metro istasyonunda'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/studio-hoodie',
  },
  {
    id: 'istanbul-type',
    name: 'İSTANBUL TYPE TEE',
    detail: 'Beyaz · 240 GSM · Baskılı',
    price: 899,
    category: 'tisort',
    images: [
      img('istanbul-1', 'NOIR STUDIO İstanbul baskılı beyaz tişört giyen model, yaya geçidinde'),
      img('istanbul-2', 'Beyaz tişörtün sırt baskısı, Galata Köprüsü üzerinde'),
      img('istanbul-3', 'Beyaz baskılı tişört, stüdyo çekimi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/istanbul-type',
    tag: 'Sınırlı',
  },
  {
    id: 'night-longsleeve',
    name: 'NIGHT LONGSLEEVE',
    detail: 'Siyah · 220 GSM · Uzun Kol',
    price: 999,
    category: 'tisort',
    images: [
      img('longsleeve-1', 'Siyah uzun kollu tişört giyen model, ön görünüm'),
      img('longsleeve-2', 'Uzun kollu tişörtün büyük sırt baskısı'),
      img('longsleeve-3', 'Uzun kollu tişört giyen model, gece çatıda'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/night-longsleeve',
  },
  {
    id: 'heavyweight-tracksuit',
    name: 'HEAVYWEIGHT TRACKSUIT SET',
    detail: 'Siyah / Antrasit · Alt-Üst Takım',
    price: 2499,
    category: 'kombin',
    images: [
      img('tracksuit-1', 'Oversize hoodie ve geniş paça eşofman takımı giyen model, ön görünüm'),
      img('tracksuit-2', 'Eşofman takımının sırt baskısı, otoparkta yürüyen model'),
      img('tracksuit-3', 'Siyah eşofman takımı giyen model, rampada otururken'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/heavyweight-tracksuit',
    tag: 'Kombin',
  },
  {
    id: 'baggy-cargo',
    name: 'BAGGY CARGO SWEATPANTS',
    detail: 'Siyah · Geniş Paça · Kargo Cep',
    price: 1299,
    category: 'kombin',
    images: [
      img('cargo-1', 'Geniş paça siyah kargo eşofman altı, stüdyo çekimi'),
      img('cargo-2', 'Kargo eşofman altı ve beyaz tişört kombini, sokak çekimi'),
      img('cargo-3', 'Kargo cebi ve metal çıtçıt detayının yakın çekimi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/baggy-cargo',
  },
  {
    id: 'retro-archive',
    name: '90s RETRO ARCHIVE TEE',
    detail: 'Soluk Siyah · Boxy · Arka Baskı',
    price: 999,
    category: 'tisort',
    images: [
      img('retro-1', 'Sırtında 90lar anime estetiğinde illüstrasyon olan boxy tişört'),
      img('retro-2', 'Retro archive tişört, ön görünüm, elinde film kamerası olan model'),
      img('retro-3', 'Sinema afişi düzenindeki vintage sırt baskısının detay çekimi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/retro-archive',
    tag: 'Yeni',
  },
  {
    id: 'cyber-zip-hoodie',
    name: 'CYBER / Y2K ZIP HOODIE',
    detail: 'Yıkamalı Gri · Fermuarlı · Metal Detay',
    price: 1699,
    category: 'hoodie',
    images: [
      img('zip-1', 'Metal fermuarlı yıkamalı Y2K hoodie giyen model, ön görünüm'),
      img('zip-2', 'Y2K hoodie sırt baskısı, köprü altında'),
      img('zip-3', 'Metal fermuar ve kuşgözü detaylarının yakın çekimi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/cyber-zip-hoodie',
    tag: 'Trend',
  },
  {
    id: 'noir-knit-cardigan',
    name: 'NOIR KNIT CARDIGAN',
    detail: 'Siyah · Kalın Örgü · Fermuarlı',
    price: 1899,
    category: 'hoodie',
    images: [
      img('knit-1', 'Oversize siyah örgü fermuarlı hırka giyen model, ön görünüm'),
      img('knit-2', 'Örgü hırkanın sırtındaki jakarlı NOIR STUDIO yazısı, tramvay durağında'),
      img('knit-3', 'Kalın örgü dokusu ve metal fermuarın yakın çekimi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/noir-knit-cardigan',
    tag: 'Yeni',
  },
  {
    id: 'streetwear-zip-cardigan',
    name: 'STREETWEAR ZIP CARDIGAN',
    detail: 'Krem / Antrasit · Dokulu · Oversize',
    price: 1999,
    category: 'hoodie',
    images: [
      img('cardigan-1', 'Krem ve antrasit dokulu fermuarlı hırka giyen model, ön görünüm'),
      img('cardigan-2', 'Dokulu hırka giyen model, Balat’ta eski bir kapının önünde'),
      img('cardigan-3', 'Hırkanın omuzlarındaki örgü NOIR STUDIO yazısı, sırt görünümü'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/streetwear-zip-cardigan',
  },
  {
    id: 'noir-ribbed-beanie',
    name: 'NOIR RIBBED BEANIE',
    detail: 'Siyah / Gri · Fitilli Örgü · Nakışlı',
    price: 449,
    category: 'aksesuar',
    sizes: ONE_SIZE,
    images: [
      img('beanie-1', 'Nakışlı NOIR STUDIO etiketli siyah fitilli bere takan model'),
      img('beanie-2', 'Gri fitilli bere takan model, vapurda'),
      img('beanie-3', 'Bere üzerindeki nakış etiketinin yakın çekimi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/noir-ribbed-beanie',
  },
  {
    id: 'distressed-dad-cap',
    name: 'DISTRESSED DAD CAP',
    detail: 'Yıkamalı Siyah · Nakışlı · Ayarlanabilir',
    price: 549,
    category: 'aksesuar',
    sizes: ONE_SIZE,
    images: [
      img('cap-1', 'Nakışlı NOIR STUDIO logolu yıkamalı siyah şapka takan model'),
      img('cap-2', 'Yıkamalı şapka takan model, motosiklet üzerinde'),
      img('cap-3', 'Yıpratılmış siperlik ve nakış detayının yakın çekimi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/distressed-dad-cap',
  },
]

export const formatPrice = (value: number) => `${new Intl.NumberFormat('tr-TR').format(value)} TL`
