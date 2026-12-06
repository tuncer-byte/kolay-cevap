import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-06';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 5 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Arbeitsbuch', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca5CalismaLektion5: CevapSayfasi[] = [
  kayit('sayfa-51-53', [51, 52, 53], 'Die Schulfächer', [
    { no: '1-5', soru: 'Dersleri resimlerle ve kelime bulmacasıyla eşleştiriniz; karışık harfleri düzeltiniz.', cevap: '<p>Dersler: <em>Sozialkunde, Türkisch, Kunst, Sport, Mathematik/Mathe, Deutsch, Englisch, Musik</em>. Karışık harfler: 1) <em>Musik</em>, 2) <em>Sport</em>, 3) <em>Deutsch</em>, 4) <em>Englisch</em>, 5) <em>Mathematik</em>, 6) <em>Kunst</em>, 7) <em>Sozialkunde</em>, 8) <em>Türkisch</em>.</p>' },
    { no: '6-8', soru: 'Öğrencilerin en sevdikleri dersleri resimlere ve dinleme metnine göre yazınız.', cevap: '<p>Örnek: <em>Mein Lieblingsfach ist Sport.</em> Ahmet, Metin, Sevda ve Petra’nın tercihleri görsel/dinleme etkinliğine göre seçilir. Kendi tercihiniz için: <em>Mein Lieblingsfach ist Deutsch.</em></p>', ornekCevap: true },
  ]),
  kayit('sayfa-54-56', [54, 55, 56], 'Die Wochentage und die Tageszeiten', [
    { no: '1-6', soru: 'Haftanın günlerini tamamlayıp günün bölümlerini doğru sıraya yerleştiriniz.', cevap: '<p>Günler: <em>Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag</em>. Günün bölümleri: <em>der Morgen, der Vormittag, der Mittag, der Nachmittag, der Abend, die Nacht</em>.</p>' },
  ]),
  kayit('sayfa-57-60', [57, 58, 59, 60], 'Mein Stundenplan', [
    { no: '1-6', soru: 'Ders programını okuyup ders, gün ve saatlerle ilgili cümleleri tamamlayınız.', cevap: '<p>Örnekler: <em>Am Montag habe ich Deutsch. Am Dienstag habe ich Mathematik. Der Unterricht beginnt um acht Uhr. Mein Lieblingsfach ist Sport.</em> Ders/gün eşleştirmeleri kitaptaki program görseline göre yapılır.</p>', ornekCevap: true },
  ]),
];
