import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-06';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 6 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Lektion 6', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca5DersLektion6: CevapSayfasi[] = [
  kayit('sayfa-97-100', [97, 98, 99, 100], 'Die Sportarten', [
    { no: '1-6', soru: 'Spor adlarını dinleyip görsellerle eşleştiriniz ve kelime bulmacasını çözünüz.', cevap: '<p>Sporlar: <em>Rad fahren, tanzen, Fußball, Handball, Basketball, schwimmen, Gymnastik, Karate, Tischtennis, Volleyball, Tennis, reiten</em>. Fiil kullanımı: <em>Fußball spielen, Basketball spielen, Rad fahren, Gymnastik machen, schwimmen, tanzen.</em></p>' },
  ]),
  kayit('sayfa-101-104', [101, 102, 103, 104], 'Einzel- und Mannschaftssportarten', [
    { no: '1-6', soru: 'Sporları tekli ve takım sporları olarak sınıflandırınız; İpek, Ege ve Ezgi hakkındaki diyalogları cevaplayınız.', cevap: '<p><strong>Tekli sporlar:</strong> Schwimmen, Rad fahren, Tanzen, Gymnastik, Karate. <strong>Takım sporları:</strong> Fußball, Handball, Basketball, Volleyball. Örnek: <em>Basketball ist ein Mannschaftssport. Wir spielen zusammen mit Freunden.</em> <em>Schwimmen ist ein Einzelsport.</em></p>' },
  ]),
  kayit('sayfa-105-109', [105, 106, 107, 108, 109], 'Mein Lieblingssport', [
    { no: '1-6', soru: 'En sevdiğiniz spor, spor tercihleri ve eşli etkinlikler hakkında cümleler kurunuz.', cevap: '<p>Örnekler: <em>Mein Lieblingssport ist Fußball. Ich spiele gern Basketball. Ich schwimme am Mittwoch im Schwimmbad. Ich fahre gern Rad.</em> Takım sporlarında <em>zusammen</em>, bireysel sporlarda <em>allein</em> kullanılır.</p>', ornekCevap: true },
    { no: 'Projekt', soru: 'En sevdiğiniz spor hakkında kısa bir poster hazırlayınız.', cevap: '<p><em>Mein Lieblingssport ist Basketball. Basketball ist ein Mannschaftssport. Ich spiele gern mit meinen Freunden.</em></p>', ornekCevap: true },
  ]),
];
