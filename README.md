# Kolay Cevap (www.kolay-cevap.com)

1-8. sınıf ders kitabı cevaplarını sayfa numarasıyla ve açıklamalı sunan statik site (Astro).

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ klasörüne statik site
```

## Vercel'e yayınlama

1. Bu klasörü GitHub'da bir depoya gönderin.
2. Vercel'de "Add New Project" ile depoyu seçin. Framework otomatik "Astro" algılanır; ayar gerekmez.
3. Alan adı alınınca Vercel > Settings > Environment Variables:
   - `SITE_URL` = `https://www.kolay-cevap.com` (isteğe bağlı; varsayılan zaten bu)
   - `PUBLIC_GOOGLE_SITE_VERIFICATION`, `PUBLIC_BING_SITE_VERIFICATION`, `PUBLIC_YANDEX_VERIFICATION` (arama konsolu doğrulama kodları; meta etiketi olarak basılır)
   - `PUBLIC_ILETISIM_EPOSTA` = iletişim e-postası
   - AdSense onayından sonra: `PUBLIC_ADSENSE_CLIENT` (ca-pub-…), `PUBLIC_ADSENSE_SLOT_UST`, `PUBLIC_ADSENSE_SLOT_ORTA`, `PUBLIC_ADSENSE_SLOT_ALT`
4. Google Search Console'a alan adını ekleyip `sitemap-index.xml` gönderin.

Reklam değişkenleri tanımlı değilken canlı sitede reklam alanı hiç basılmaz. Cevap sayfasında üç alan vardır: girişin altı (UST), etkinliklerin ortası (ORTA, 2+ etkinlikte) ve sayfa sonu (ALT). `PUBLIC_ILETISIM_EPOSTA` tanımlı değilse iletişim sayfası "yakında" notu gösterir.

**Yayından önce:** `src/pages/gizlilik.astro` metnini bir hukukçuya kontrol ettirin (taslak uyarısı yalnızca `npm run dev` sırasında görünür).

## URL yapısı (yılsız, kalıcı)

`/7-sinif/` → `/7-sinif/matematik/` → `/7-sinif/matematik/ders-kitabi-1/` → `/7-sinif/matematik/ders-kitabi-1/sayfa-18/`

Her kitap sayfası ayrı bir adrestir (`sayfa-N`). Kapak/boş sayfalar için kayıt açılmaz.

## İçerik ekleme

- Her kitabın ana dosyası: `src/data/<sinif>/<ders>-<kitap>.ts` (şema: `src/data/types.ts`). Sayfalar parça dosyalara bölünür (ör. `src/data/7-sinif/m7k1-s99-116.ts`) ve ana dosyada ilgili temaya eklenir.
- Kitabı `src/data/katalog.ts` içinde ilgili sınıf/derse ekleyin. Çok ciltli kitaplarda `no` alanını (1, 2) doldurun.
- Her kayıt bir kitap sayfasıdır; sayfadaki bütün etkinlik ve sorular cevaplanır. Sayfa yalnızca bilgi içeriyorsa kendi pekiştirme sorularımız "Bilgi Kutusu" etkinliği olarak eklenir ve girişte bu açıkça söylenir.
- **Kurallar:** Kitap metni, görseli veya PDF'i siteye konmaz. Soru kendi cümlelerimizle kısa özetlenir; cevap ve "neden" açıklaması özgündür. Açık uçlu sorularda `ornekCevap: true`. `kontrol` alanı yalnızca bir öğretmen gerçekten kontrol ettiyse doldurulur.
- Kaynak PDF'ler `kaynak-pdf/` klasöründe yalnızca yerelde tutulur (`.gitignore`).
- Düzeltmeler `src/pages/duzeltmeler.astro` içindeki listeye eklenir.
