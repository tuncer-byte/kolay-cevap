import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-06';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 5 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Lektion 5', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca5DersLektion5: CevapSayfasi[] = [
  kayit('sayfa-81-85', [81, 82, 83, 84, 85], 'Die Schulfächer', [
    { no: '1-5', soru: 'Ders adlarını dinleyip işaretleyiniz ve öğrencilerin en sevdikleri dersleri tamamlayınız.', cevap: '<p>Dersler: <em>Sozialkunde, Türkisch, Kunst, Sport, Mathematik/Mathe, Deutsch, Englisch, Musik</em>. Örnek: <em>Mein Lieblingsfach ist Sport. Ich mag Deutsch.</em> Sabine, Florian, Ege ve İpek’in tercihleri dinleme kaydına göre yazılır.</p>', ornekCevap: true },
    { no: '6-8', soru: 'Ders programını ve öğrencilerin okul tercihlerini anlatan cümleleri tamamlayınız.', cevap: '<p>Örnek soru: <em>Was ist dein Lieblingsfach?</em> Cevap: <em>Mein Lieblingsfach ist Deutsch.</em> Ders ve kişisel tercih bilgileri görsel/dinleme metnine göre seçilir.</p>', ornekCevap: true },
  ]),
  kayit('sayfa-86-90', [86, 87, 88, 89, 90], 'Die Wochentage und die Tageszeiten', [
    { no: '1-5', soru: 'Haftanın günlerini doğru sıraya koyunuz ve günün bölümlerini eşleştiriniz.', cevap: '<p>Günler: <em>Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag</em>. Günün bölümleri: <em>der Morgen, der Vormittag, der Mittag, der Nachmittag, der Abend, die Nacht</em>.</p>' },
  ]),
  kayit('sayfa-91-94', [91, 92, 93, 94], 'Mein Stundenplan', [
    { no: '1-6', soru: 'Haftalık ders programını okuyup soruları cevaplayınız ve kendi programınızı anlatınız.', cevap: '<p>Gün ve ders ifadeleri: <em>Am Montag habe ich Deutsch. Am Dienstag habe ich Mathematik. Der Unterricht beginnt um acht Uhr und endet um ... Uhr.</em> Örnek soru: <em>Wann hast du Sport? — Am Freitag.</em> Program kişisel okul çizelgesine göre tamamlanır.</p>', ornekCevap: true },
  ]),
];
