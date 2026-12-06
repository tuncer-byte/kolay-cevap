import type { CevapSayfasi } from '../types';

const G = '2026-12-06';
const sayfalar = (ilk: number, son: number) => Array.from({ length: son - ilk + 1 }, (_, i) => ilk + i);
const kayit = (ilk: number, son: number, konu: string, cevap: string, ornekCevap = false): CevapSayfasi => ({
  slug: `sayfa-${ilk}-${son}`,
  sayfalar: sayfalar(ilk, son),
  guncelleme: G,
  konu,
  giris: `الوحدة الثانية: صفي — ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{
    tur: 'تدريبات اللغة العربية',
    baslik: konu,
    sayfa: ilk,
    sorular: [{ no: '1-8', soru: 'Sınıf eşyaları, sözcükler ve yönergelerle ilgili alıştırmaları tamamlayınız.', cevap, ...(ornekCevap ? { ornekCevap: true } : {}) }],
  }],
});

export const unite2: CevapSayfasi[] = [
  kayit(74, 90, 'أدوات الصف — Sınıf eşyaları',
    '<p>Temel kelimeler: <strong>كِتَابٌ</strong> kitap, <strong>دَفْتَرٌ</strong> defter, <strong>قَلَمٌ</strong> kalem, <strong>مِمْحَاةٌ</strong> silgi, <strong>مِسْطَرَةٌ</strong> cetvel, <strong>سَبُّورَةٌ</strong> tahta, <strong>طَالِبٌ</strong> öğrenci, <strong>مُعَلِّمٌ</strong> öğretmen.</p><p>İşaret etme: <strong>هَذَا كِتَابٌ</strong> — Bu bir kitaptır. <strong>هَذِهِ مِمْحَاةٌ</strong> — Bu bir silgidir.</p>'),
  kayit(91, 107, 'في الصف — Sınıfta',
    '<p>Sınıfı tanıtırken: <strong>هَذَا صَفِّي</strong> — Bu benim sınıfım. <strong>فِي الصَّفِّ سَبُّورَةٌ وَكُرْسِيٌّ</strong> — Sınıfta bir tahta ve sandalye var. Resimli etkinliklerde eşyanın Arapça adı, görseliyle eşleştirilir.</p>', true),
  kayit(108, 122, 'التعليمات والأعداد — Yönergeler ve sayılar',
    '<p>Sınıf yönergelerinde fiili dinleyip doğru resimle eşleştiriniz; örnek: <strong>اِسْمَعْ</strong> dinle, <strong>اُكْتُبْ</strong> yaz, <strong>اِقْرَأْ</strong> oku. Sayı etkinliklerinde söylenen sayı, yazılışı ve resimdeki nesne sayısı eşleştirilir.</p>'),
  kayit(123, 139, 'مراجعة الوحدة — Ünite tekrarı',
    '<p>Sınıf eşyalarını ve öğretmen yönergelerini tekrar ediniz. Örnek soru-cevap: <strong>مَا هَذَا؟ — هَذَا قَلَمٌ.</strong> (Bu nedir? — Bu bir kalemdir.) <strong>مَا هَذِهِ؟ — هَذِهِ مِسْطَرَةٌ.</strong> (Bu nedir? — Bu bir cetveldir.)</p>', true),
];
