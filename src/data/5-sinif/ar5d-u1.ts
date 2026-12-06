import type { CevapSayfasi } from '../types';

const G = '2026-12-06';
const sayfalar = (ilk: number, son: number) => Array.from({ length: son - ilk + 1 }, (_, i) => ilk + i);
const kayit = (ilk: number, son: number, konu: string, cevap: string, ornekCevap = false): CevapSayfasi => ({
  slug: `sayfa-${ilk}-${son}`,
  sayfalar: sayfalar(ilk, son),
  guncelleme: G,
  konu,
  giris: `الوحدة الأولى: مرحباً — ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{
    tur: 'تدريبات اللغة العربية',
    baslik: konu,
    sayfa: ilk,
    sorular: [{ no: '1-8', soru: 'Kelime, dinleme, okuma ve konuşma etkinliklerini tamamlayınız.', cevap, ...(ornekCevap ? { ornekCevap: true } : {}) }],
  }],
});

export const unite1: CevapSayfasi[] = [
  kayit(10, 25, 'التحية والتعارف — Selamlaşma ve tanışma',
    '<p>Selamlaşma: <strong>السَّلَامُ عَلَيْكُمْ</strong> — Selamün aleyküm; <strong>وَعَلَيْكُمُ السَّلَامُ</strong> — Aleyküm selam; <strong>مَرْحَبًا</strong> — Merhaba; <strong>صَبَاحُ الْخَيْرِ</strong> — Günaydın; <strong>مَسَاءُ الْخَيْرِ</strong> — İyi akşamlar.</p><p>Tanışma: <strong>مَا اسْمُكَ؟</strong> Adın ne? <strong>اِسْمِي ...</strong> Benim adım ... <strong>كَيْفَ حَالُكَ؟</strong> Nasılsın? <strong>أَنَا بِخَيْرٍ، اَلْحَمْدُ لِلَّهِ</strong> İyiyim, Allah’a şükür.</p>'),
  kayit(26, 42, 'الحروف والكلمات — Harfler ve temel kelimeler',
    '<p>Arapça harfleri sağdan sola okuyup kelimelerdeki harf biçimlerini (başta, ortada ve sonda) karşılaştırınız. Hece ve kelime çalışmalarında örnekler: <strong>كِتَابٌ</strong> kitap, <strong>بَابٌ</strong> kapı, <strong>بَيْتٌ</strong> ev.</p><p>Okuma ve dinleme sorularında harfin sesini ve kelimenin resimdeki karşılığını eşleştiriniz.</p>'),
  kayit(43, 55, 'الاسم والجنسية — İsim ve memleket',
    '<p>Örnek tanışma: <strong>مَا اسْمُكَ؟ — اِسْمِي أَحْمَدُ. مِنْ أَيْنَ أَنْتَ؟ — أَنَا مِنْ تُرْكِيَا.</strong> (Adın ne? — Adım Ahmet. Nerelisin? — Türkiye’denim.)</p><p>Erkek öğrenci için <strong>أَنَا طَالِبٌ</strong>, kız öğrenci için <strong>أَنَا طَالِبَةٌ</strong> kullanılır. İsim ve ülke bilgileri kişiye göre değiştirilir.</p>', true),
  kayit(56, 73, 'مراجعة الوحدة — Ünite tekrarı',
    '<p>Selamlaşma ve tanışma ifadelerini eşleştiriniz; isim, ülke ve sınıf bilgilerini kısa cümlelerle yazınız. Örnek: <strong>مَرْحَبًا! اِسْمِي سَلْمَى. أَنَا طَالِبَةٌ. أَنَا مِنْ تُرْكِيَا.</strong> (Merhaba! Adım Selma. Öğrenciyim. Türkiye’denim.)</p><p>Yazma ve kendini tanıtma etkinlikleri öğrenciye göre değişir.</p>', true),
];
