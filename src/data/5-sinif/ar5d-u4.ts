import type { CevapSayfasi } from '../types';

const G = '2026-12-06';
const sayfalar = (ilk: number, son: number) => Array.from({ length: son - ilk + 1 }, (_, i) => ilk + i);
const kayit = (ilk: number, son: number, konu: string, cevap: string, ornekCevap = false): CevapSayfasi => ({
  slug: `sayfa-${ilk}-${son}`,
  sayfalar: sayfalar(ilk, son),
  guncelleme: G,
  konu,
  giris: `الوحدة الرابعة: بيتي الجميل — ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{
    tur: 'تدريبات اللغة العربية',
    baslik: konu,
    sayfa: ilk,
    sorular: [{ no: '1-8', soru: 'Ev ve odalarla ilgili kelime, resim ve cümle etkinliklerini tamamlayınız.', cevap, ...(ornekCevap ? { ornekCevap: true } : {}) }],
  }],
});

export const unite4: CevapSayfasi[] = [
  kayit(178, 200, 'البيت والغرف — Ev ve odalar',
    '<p>Ev kelimeleri: <strong>بَيْتٌ</strong> ev, <strong>غُرْفَةٌ</strong> oda, <strong>غُرْفَةُ النَّوْمِ</strong> yatak odası, <strong>غُرْفَةُ الْجُلُوسِ</strong> oturma odası, <strong>مَطْبَخٌ</strong> mutfak, <strong>حَمَّامٌ</strong> banyo, <strong>بَابٌ</strong> kapı, <strong>نَافِذَةٌ</strong> pencere.</p><p>Resimlerdeki odaları ve ev eşyalarını ilgili kelimelerle eşleştiriniz.</p>'),
  kayit(201, 223, 'بَيْتِي الْجَمِيل — Güzel evim',
    '<p>Örnek tanıtım: <strong>بَيْتِي جَمِيلٌ. فِي بَيْتِي غُرْفَةُ جُلُوسٍ وَمَطْبَخٌ وَغُرْفَةُ نَوْمٍ.</strong> (Evim güzeldir. Evimde bir oturma odası, mutfak ve yatak odası vardır.)</p><p>Oda ve eşya sayısı/konumu sorularını görsele göre cevaplayınız; kendi evinizi tanıtırken cümleleri kişisel bilgilerinize göre tamamlayınız.</p>', true),
];
