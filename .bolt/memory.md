# Project memory

## Product intent & audience

- Next.js sokak modası (streetwear) e-ticaret sitesi; hero, ürün kartları ve lookbook bölümleri var.
- Hedef kitle: çevrimiçi alışveriş yapan son kullanıcılar; site örnek/portföy sunumu için de kullanılıyor.

## Brand personality & voice

- Genç, iddialı sokak modası estetiği; "drop" temelli sezon dili (ör. "SEZON 04 DROP").
- Duyuru bandı metni: "SEZON 04 DROP YAYINDA — 1.500 TL ÜZERİ ÜCRETSİZ KARGO".

## Visual design & UX direction

- Görseller: yerel `/images/...` yolları yerine doğrulanmış gerçek Unsplash URL'leri kullanılıyor (oversize hoodie, tişört, eşofman, bere, şapka; ürün stiline/rengine göre seçim).
- Siyah zeminli ince duyuru bandı sayfanın en üstünde.
- Ürün kartı deseni: karta/fotoğrafa tıklayınca "Hızlı İncele" modalı açılıyor — büyük fotoğraflar + gezinme noktaları, beden tablosu (göğüs/boy ölçüleri), ürün bazlı detaylı açıklama, satın alma butonu.
- Modal etkileşimi: ESC veya dış tıklamayla kapanır, arka plan scroll'u kilitlenir.
- Dikkat: fotoğraf alanındaki iç içe buton yapısı geçersiz HTML üretiyor; tıklama alanı düz ürün kapsayıcısı olarak yapılandırılmalı.

## Decisions, constraints & rationale

- Kırık görsellerin çözümü olarak remote Unsplash URL'leri benimsendi (46 görsel doğrulandı).
- Bağımlılık kurulumu + derleme doğrulaması yapılıyor; derleme hatasız. Geliştirme sunucusu asistandan başlatılamıyor; önizleme otomatik çalışıyor.
- Önizlemede boş ekran görülürse sayfa yenilemesi öneriliyor (bilinen geçici sorun).

## Open questions & assumptions

- Ürün verilerinin kaynağı (statik/mock vs. API/CMS) net değil.
- Ödeme/sepet akışı ve kimlik doğrulama ihtiyacı henüz gündeme gelmedi.