import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-06';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 6 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Arbeitsbuch', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca5CalismaLektion6: CevapSayfasi[] = [
  kayit('sayfa-61-63', [61, 62, 63], 'Die Sportarten', [
    { no: '1-3', soru: 'Sporları görsellerle eşleştiriniz, kelimeleri doğru sıraya koyup cümle oluşturunuz ve fiilleri sınıflandırınız.', cevap: '<p>Sporlar: <em>Rad fahren, Fußball, schwimmen, Karate, Basketball, Gymnastik, Tischtennis</em>. Cümleler: 1) <em>Maria schwimmt.</em> 2) <em>Wir spielen Fußball.</em> 3) <em>Der Sportlehrer macht Karate.</em> 4) <em>Du spielst Basketball.</em> 5) <em>Ich spiele Tischtennis.</em> Fiiller: <em>spielen—Handball, Basketball, Fußball, Volleyball, Tischtennis; machen—Gymnastik, Karate; fahren—Fahrrad.</em></p>' },
    { no: '4-6', soru: 'Kelimeleri ayırıp Ege’nin spor paragrafını tamamlayınız ve “gern/nicht gern” cümleleri yazınız.', cevap: '<p><em>Hallo, ich heiße Ege. Ich bin elf Jahre alt. Ich mache Sport. Mein Lieblingssport ist Schwimmen. Ich schwimme gern und spiele gern Basketball. Basketball macht Spaß. Ich reite nicht gern.</em> Görsel örnekleri: <em>Mathilda spielt gern Basketball. Derya spielt nicht gern Basketball.</em></p>', ornekCevap: true },
  ]),
  kayit('sayfa-64-65', [64, 65], 'Einzel- und Mannschaftssportarten', [
    { no: '1-5', soru: 'Sporları bireysel veya takım sporu olarak sınıflandırıp “allein/zusammen” ile tamamlayınız.', cevap: '<p><strong>Einzelsport:</strong> Schwimmen, Rad fahren, Tanzen, Gymnastik, Karate. <strong>Mannschaftssport:</strong> Fußball, Handball, Basketball, Volleyball. Örnek: <em>Schwimmen ist ein Einzelsport. Ich schwimme allein. Fußball ist ein Mannschaftssport. Ich spiele zusammen mit Freunden.</em></p>' },
  ]),
  kayit('sayfa-66-68', [66, 67, 68], 'Mein Lieblingssport', [
    { no: '1-5', soru: 'Diyalogları ve spor tercihlerini tamamlayıp en sevdiğiniz sporla ilgili kısa metin yazınız.', cevap: '<p>Örnek: <em>Mein Lieblingssport ist Basketball. Ich spiele gern Basketball mit meinen Freunden. Ich schwimme nicht gern.</em> Tercih cümlelerinde görseldeki gülen yüz için <em>gern</em>, üzgün yüz için <em>nicht gern</em> kullanılır.</p>', ornekCevap: true },
    { no: 'Projekt', soru: 'En sevdiğiniz spor hakkında kısa bir poster hazırlayınız.', cevap: '<p><em>Mein Lieblingssport ist Fußball. Fußball ist ein Mannschaftssport. Ich spiele gern mit meinen Freunden.</em></p>', ornekCevap: true },
  ]),
];
