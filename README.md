# Sayfa Cevap (çalışma adı)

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
   - `SITE_URL` = `https://alanadiniz.com` (kanonik adresler ve sitemap için)
   - `PUBLIC_ILETISIM_EPOSTA` = iletişim e-postası
   - AdSense onayından sonra: `PUBLIC_ADSENSE_CLIENT` (ca-pub-…), `PUBLIC_ADSENSE_SLOT_UST`, `PUBLIC_ADSENSE_SLOT_ORTA`, `PUBLIC_ADSENSE_SLOT_ALT`
4. Google Search Console'a alan adını ekleyip `sitemap-index.xml` gönderin.

Reklam değişkenleri tanımlı değilken canlı sitede reklam alanı hiç basılmaz.

## URL yapısı (yılsız, kalıcı)

`/7-sinif/` → `/7-sinif/matematik/` → `/7-sinif/matematik/ders-kitabi-1/` → `/7-sinif/matematik/ders-kitabi-1/sayfa-17-19/#sayfa-18`

## İçerik ekleme

- Her kitap bir dosya: `src/data/<sinif>/<ders>-<kitap>.ts` (şema: `src/data/types.ts`).
- Kitabı `src/data/katalog.ts` içinde ilgili sınıf/derse ekleyin.
- Bir cevap sayfası bir etkinlik grubudur (1-3 kitap sayfası); tek cevaplık ince sayfa açmayın.
- **Kurallar:** Kitap metni, görseli veya PDF'i siteye konmaz. Soru kendi cümlelerimizle kısa özetlenir; cevap ve "neden" açıklaması özgündür. Açık uçlu sorularda `ornekCevap: true`. `kontrol` alanı yalnızca bir öğretmen gerçekten kontrol ettiyse doldurulur.
- Kaynak PDF'ler `kaynak-pdf/` klasöründe yalnızca yerelde tutulur (`.gitignore`).
- Düzeltmeler `src/pages/duzeltmeler.astro` içindeki listeye eklenir.
