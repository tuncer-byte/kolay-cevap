import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-06';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 2 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Lektion 2', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca5DersLektion2: CevapSayfasi[] = [
  kayit('sayfa-27-33', [27, 28, 29, 30, 31, 32, 33], 'Das Alter und die Zahlen', [
    { no: '1-9', soru: '0’dan 20’ye kadar sayıları dinleyip yazınız; resimdeki nesneleri sayıp sayılarla eşleştiriniz.', cevap: '<p>0–12: <em>null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf</em>. 13–20: <em>dreizehn, vierzehn, fünfzehn, sechzehn, siebzehn, achtzehn, neunzehn, zwanzig</em>. Örnek: <em>Ich bin elf Jahre alt.</em></p>' },
    { no: '10-14', soru: 'Yaşları ve kişisel bilgileri dinleyerek tamamlayınız; “er/sie” sütunlarına isimleri yerleştiriniz.', cevap: '<p>Yaş sormak: <em>Wie alt bist du?</em> Cevap: <em>Ich bin zwölf Jahre alt.</em> Erkek isimleri <em>er</em>, kadın isimleri <em>sie</em> sütununa yazılır. Yaş ve isim bilgileri dinleme metnine göre tamamlanır.</p>', ornekCevap: true },
  ]),
  kayit('sayfa-34-37', [34, 35, 36, 37], 'Die Länder und die Sprachen', [
    { no: '1-6', soru: 'Ülke adlarını bulunuz ve ülkeleri konuşulan dillerle eşleştiriniz.', cevap: '<p>Ülkeler: <em>die Schweiz, Aserbaidschan, Österreich, Deutschland, Türkiye, Japan, Spanien, England, Russland, Frankreich, Italien, China</em>. Diller: <em>Deutsch, Aserbaidschanisch, Türkisch, Japanisch, Spanisch, Englisch, Russisch, Französisch, Italienisch, Chinesisch</em>.</p><p>Örnek: <em>Ich komme aus Deutschland. Ich spreche Deutsch.</em></p>' },
  ]),
  kayit('sayfa-38-44', [38, 39, 40, 41, 42, 43, 44], 'Die Herkunft und der Wohnort', [
    { no: '1-6', soru: 'Ülkeler, diller, kişilerin geldikleri yerler ve yaşadıkları şehirlerle ilgili cümleleri tamamlayınız.', cevap: '<p>Ülke kökeni <em>kommen aus</em>, yaşadığı yer <em>wohnen in</em> ile anlatılır: <em>Ich komme aus Türkiye. Ich wohne in Ankara. Ich spreche Türkisch.</em> Örnekler: <em>Anja kommt aus Deutschland und spricht Deutsch. Rosa kommt aus Spanien und spricht Spanisch.</em></p>', ornekCevap: true },
    { no: '7-10', soru: 'Kişilerin milliyet, dil ve yaş bilgilerini dinleme metinlerine göre tabloya yazınız.', cevap: '<p>Tablodaki ülke, dil, isim ve yaş bilgileri duyulan metne göre eşleştirilir. Kendi bilgilerinizi yazarken: <em>Ich heiße ... Ich bin ... Jahre alt. Ich komme aus ... Ich wohne in ...</em></p>', ornekCevap: true },
  ]),
];
