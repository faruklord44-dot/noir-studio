export const STORE = {
  shopierUrl: 'https://www.shopier.com/noirstudio',
  instagramUrl: 'https://instagram.com/noirstudio',
  whatsappUrl: 'https://wa.me/905000000000',
  instagramHandle: '@noirstudio',
}

export const SIZES = ['S', 'M', 'L', 'XL'] as const

export const SIZE_CHART = [
  { size: 'S', chest: '50 – 52', length: '68' },
  { size: 'M', chest: '53 – 55', length: '70' },
  { size: 'L', chest: '56 – 58', length: '72' },
  { size: 'XL', chest: '59 – 62', length: '74' },
] as const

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
  description: string
  price: number
  category: Exclude<CategoryId, 'all'>
  images: ProductImage[]
  shopierUrl: string
  tag?: string
  sizes?: readonly string[]
}

const img = (id: number, alt: string): ProductImage => ({
  src: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`,
  alt,
})

export const PRODUCTS: Product[] = [
  {
    id: 'noir-essential',
    name: 'NOIR ESSENTIAL TEE',
    detail: 'Siyah · 240 GSM · Oversize',
    description:
      'Koleksiyonun temel taşı. 240 gram ağır örgü pamuk, düşük omuz kesimli oversize kalıp ve çift iğne dikişlerle gün boyu formunu korur. Göğüste minimal NOIR STUDIO nakışı, ensede dokuma etiket. Yıkamada formunu ve rengini kaybetmeyen kumaş yapısı sayesinde sezon sezon giyilir.',
    price: 799,
    category: 'tisort',
    images: [
      img(2585828, 'Siyah oversize tişört giyen dövmeli model, kentsel sokakta öne görünüm'),
      img(12973099, 'Siyah tişört giyen model, bina önünde sokak stili'),
      img(9066660, 'Siyah tişörtün göğüs detayının yakın çekimi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/noir-essential',
    tag: 'Çok Satan',
  },
  {
    id: 'shadow-print',
    name: 'SHADOW BACK PRINT',
    detail: 'Kırık Beyaz · 260 GSM · Boxy',
    description:
      'Boxy kesimli, kısa gövdeli kırık beyaz tişört. 260 gram tket tedvisiz pamuk üzerine fırça darbesi dokulu sırt baskısı uygulanır; baskı yıkamada çatlayarak vintage bir doku kazanır. Omuzlar düşük, gövde geniş: sokak görünümünün tamamlayıcısı.',
    price: 949,
    category: 'tisort',
    images: [
      img(3662357, 'Beyaz tişört giyen model, beyaz duvar önünde'),
      img(3399995, 'Kırık beyaz boxy tişörtün sokakta ön görünümü'),
      img(8706237, 'Tişörtün sırt ve doku detayı, merdivende oturan model'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/shadow-print',
    tag: 'Yeni',
  },
  {
    id: 'washed-ash',
    name: 'WASHED ASH TEE',
    detail: 'Antrasit · Yıkamalı · Oversize',
    description:
      'Antrasit rengine özel stone-wash işlemi uygulanmış, yumuşatılmış dokulu oversize tişört. Çatlak efektli vintage göğüs baskısı ve soluk sırt grafisiyle her yıkamada daha da güzelleşir. Gece ve gündüz kombinlerinin arada kalan tonu.',
    price: 849,
    category: 'tisort',
    images: [
      img(14835673, 'Antrasit tişört giyen model, cam cephe önünde kolları bağlı'),
      img(13424781, 'Yıkamalı tişörtün sokakta tam boy görünümü'),
      img(14437344, 'Antrasit tişört giyen model, kentsel yolda yürürken'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/washed-ash',
  },
  {
    id: 'studio-hoodie',
    name: 'STUDIO HOODIE',
    detail: 'Siyah · 420 GSM · Nakışlı',
    description:
      'Sezonun en ağır parçası: 420 gram şardonlu penye. İç yüzeyi tüylenmeyen kadife dokusu, çift katmanlı kapüşonu ve geniş kanguru cebiyle üst düzey sıcaklık sunar. Göğüste iğne işi NOIR STUDIO nakışı, sırtta büyük serigrafi baskı.',
    price: 1499,
    category: 'hoodie',
    images: [
      img(28701960, 'Siyah hoodie giyen genç model, gri fon önünde'),
      img(15127546, 'Siyah hoodie ve güneş gözlüğü ile endüstriyel fon önünde model'),
      img(3894527, 'Siyah hoodie giyen modelin karanlık fon önünde moody çekimi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/studio-hoodie',
  },
  {
    id: 'istanbul-type',
    name: 'İSTANBUL TYPE TEE',
    detail: 'Beyaz · 240 GSM · Baskılı',
    description:
      'Şehre yazılmış bir mektup. 240 gram taranmış pamuk üzerine yüksek yoğunluklu tipografi baskısı; İstanbul silüeti ve şehir kodları sırt grafisinde buluşur. Beyaz zemin, baskının kontrastını sokakta da stüdyoda da korur.',
    price: 899,
    category: 'tisort',
    images: [
      img(8217533, 'Beyaz tişört giyen model, göğüs bölgesini göstererek'),
      img(8217299, 'Beyaz baskılı tişörtlerin çiftli stüdyo çekimi'),
      img(9775824, 'Beyaz tişörtün yan görünümü, stüdyo çekimi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/istanbul-type',
    tag: 'Sınırlı',
  },
  {
    id: 'night-longsleeve',
    name: 'NIGHT LONGSLEEVE',
    detail: 'Siyah · 220 GSM · Uzun Kol',
    description:
      'Gece kombinlerinin ince silahı. 220 gram esnek örgü, uzatılmış kol ve balıkçı olmayan yüksek yaka. Katmanların altına ya da tek başına; mevsim geçişlerinin tamamında kullanılır. Kol içi mini grafik detayı yakın çekimde ortaya çıkar.',
    price: 999,
    category: 'tisort',
    images: [
      img(12922543, 'Siyah uzun kollu tişört giyen model, beton merdivende oturuyor'),
      img(17720828, 'Uzun kollu tişörtün şehir merkezinde yaz sokak stili görünümü'),
      img(24287021, 'Uzun kollu siyah üst ve denim ile kentsel sokak çekimi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/night-longsleeve',
  },
  {
    id: 'heavyweight-tracksuit',
    name: 'HEAVYWEIGHT TRACKSUIT SET',
    detail: 'Siyah / Antrasit · Alt-Üst Takım',
    description:
      'Alt ve üstten oluşan ağır gramajlı eşofman takımı. Üst parça kapüşonlu ve geniş kesimli; alt parça yüksek bel, geniş paça ve iç yüzü şardonlu. Bel lastiği ve bağcık sistemi gün boyu konfor sağlar. Takım halinde ya da ayrı parçalar halinde kombinlenir.',
    price: 2499,
    category: 'kombin',
    images: [
      img(18078160, 'Eşofman takımı giyen model, tuğla duvar önünde'),
      img(37124601, 'Siyah takımın monokrom stüdyo çekimi'),
      img(18078164, 'Eşofman takımı giyen model, bankta dinlenirken'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/heavyweight-tracksuit',
    tag: 'Kombin',
  },
  {
    id: 'baggy-cargo',
    name: 'BAGGY CARGO SWEATPANTS',
    detail: 'Siyah · Geniş Paça · Kargo Cep',
    description:
      'Geniş paçalı, düşük oturumlu kargo eşofman altı. Yanlarda kapaklı kargo cepleri, metal çıtçıt detayları ve paça ucu ayar sistemi. 380 gram şardonlu kumaş dört mevsim kullanıma uygun; paça dikişi sneaker üstünde doğru düşüş için ayarlandı.',
    price: 1299,
    category: 'kombin',
    images: [
      img(17037283, 'Siyah kargo pantolon ve gözlüklü model, cam binada'),
      img(5365647, 'Kargo pantolonun içeride poz verilmiş görünümü'),
      img(41270895, 'Kargo pantolon kombininin stüdyoda tam boy çekimi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/baggy-cargo',
  },
  {
    id: 'retro-archive',
    name: '90s RETRO ARCHIVE TEE',
    detail: 'Soluk Siyah · Boxy · Arka Baskı',
    description:
      'Arşivden çıkmış gibi: soluk siyah, boxy kesim ve 90’lar anime estetiğinde sinema afişi düzeninde sırt baskısı. Garment-dye işlemiyle verilmiş soluk ton, baskının retro karakterini tamamlar. Koleksiyonun en sınırlı parçası.',
    price: 999,
    category: 'tisort',
    images: [
      img(36986582, 'Grafik baskılı siyah tişört giyen model, beyaz fon önünde'),
      img(16337545, 'Anime baskılı tişörtün stüdyo ön çekimi'),
      img(16155503, 'Retro baskılı tişörtün yakın stüdyo çekimi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/retro-archive',
    tag: 'Yeni',
  },
  {
    id: 'cyber-zip-hoodie',
    name: 'CYBER / Y2K ZIP HOODIE',
    detail: 'Yıkamalı Gri · Fermuarlı · Metal Detay',
    description:
      'Y2K ruhunun yıkamalı yorumu. Metal fermuar, kuşgözü detaylı kapüşon ve geniş gövde kesimi. Gri tonuna stone-wash işlemi uygulanmış; fermuar pulları ve gümüş uçlar parçanın endüstriyel karakterini tamamlıyor. Katman kombinlerinin anahtarı.',
    price: 1699,
    category: 'hoodie',
    images: [
      img(19232926, 'Yıkamalı gri fermuarlı hoodie giyen model, gece kaldırımında'),
      img(19392460, 'Fermuarlı hoodie giyen model, balkonda'),
      img(18914156, 'Fermuarı çeken modelin altın saat ışığında çekimi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/cyber-zip-hoodie',
    tag: 'Trend',
  },
  {
    id: 'noir-knit-cardigan',
    name: 'NOIR KNIT CARDIGAN',
    detail: 'Siyah · Kalın Örgü · Fermuarlı',
    description:
      'Kalın kaburga örgü, tam boy metal fermuar ve oversize kalıp. Sırtta jakar örgüyle işlenmiş NOIR STUDIO yazısı; göğüste gizli cep. Yün karışımlı iplik yapısı sıcak tutarken ağır düşüşü oversize silueti korur.',
    price: 1899,
    category: 'hoodie',
    images: [
      img(9999455, 'Örgü hırka giyen model, kentsel sokakta'),
      img(5058903, 'Bere ve örgü hırka kombinli modelin sokak stili çekimi'),
      img(19553328, 'Örgü hırkanın günlük kullanım görünümü, parkta'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/noir-knit-cardigan',
    tag: 'Yeni',
  },
  {
    id: 'streetwear-zip-cardigan',
    name: 'STREETWEAR ZIP CARDIGAN',
    detail: 'Krem / Antrasit · Dokulu · Oversize',
    description:
      'İki tonlu dokulu kumaş: krem gövde, antrasit omuz ve kol panelleri. Geniş kesimli, tam boy fermuarlı ve cepli. Balat’ta çekilen kampanya görsellerindeki doku, yakından bakınca kanaviçe gibi işlenmiş desenini gösterir.',
    price: 1999,
    category: 'hoodie',
    images: [
      img(26845351, 'Açık renk hırka giyen model, kentsel alanda yürürken'),
      img(8408671, 'Hırka ve bere kombinli model, mavi kapı önünde'),
      img(14341912, 'Hırkayı düzelten modelin yakın çekimi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/streetwear-zip-cardigan',
  },
  {
    id: 'noir-ribbed-beanie',
    name: 'NOIR RIBBED BEANIE',
    detail: 'Siyah / Gri · Fitilli Örgü · Nakışlı',
    description:
      'İki katmanlı fitilli örgü bere. Esnek yapısı her baş formuna uyum sağlar; kısa katlanmış manşeti kaşları bastırmadan oturur. Ön yüzde küçük NOIR STUDIO nakış etiketi. Siyah ve gri renk seçenekleri.',
    price: 449,
    category: 'aksesuar',
    sizes: ONE_SIZE,
    images: [
      img(41733116, 'Siyah bere takan modelin dramatik stüdyo portresi'),
      img(5496471, 'Siyah bere takan gülümseyen model, loş ışıkta'),
      img(36050423, 'Bere takan modelin siyah beyaz portresi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/noir-ribbed-beanie',
  },
  {
    id: 'distressed-dad-cap',
    name: 'DISTRESSED DAD CAP',
    detail: 'Yıkamalı Siyah · Nakışlı · Ayarlanabilir',
    description:
      'Yıkamalı pamuk denim dokulu, yıpratılmış siperlikli dad cap. Arkada metal tokalı ayarlanabilir kemer; alında iğne işi NOIR STUDIO nakışı. Altı panelli klasik form, gün batımı ışığında bile solmayan siyah ton.',
    price: 549,
    category: 'aksesuar',
    sizes: ONE_SIZE,
    images: [
      img(12100396, 'Siyah şapka takan modelin gökdelen önünde sokak çekimi'),
      img(12100365, 'Siyah şapka ve sakallı modelin finans bölgesindeki görünümü'),
      img(13837353, 'Şapka takan modelin gri tonlu yakın portresi'),
    ],
    shopierUrl: 'https://www.shopier.com/noirstudio/distressed-dad-cap',
  },
]

export const formatPrice = (value: number) => `${new Intl.NumberFormat('tr-TR').format(value)} TL`
