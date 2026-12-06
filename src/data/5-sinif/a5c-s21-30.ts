import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-06';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 2 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Arbeitsbuch', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca5CalismaLektion2: CevapSayfasi[] = [
  kayit('sayfa-21-22', [21, 22], 'Das Alter und die Zahlen', [
    { no: '1-5', soru: 'Sayıları Almanca yazıyla yazınız ve numaraları öğrenci kodlarıyla eşleştiriniz.', cevap: '<p>0–20: <em>null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf, dreizehn, vierzehn, fünfzehn, sechzehn, siebzehn, achtzehn, neunzehn, zwanzig</em>. Kodlar: <strong>Ezgi—E, Ege—D, Florian—A, Duygu—C, Niko—B.</strong></p>' },
    { no: '6-9', soru: 'Sayıları birleştirerek resmi tamamlayınız ve örnekteki sayılarla cümleleri doldurunuz.', cevap: '<p>Örnek yaş cümlesi: <em>Ich bin zwölf Jahre alt.</em> Sayı etkinlikleri kitaptaki resim ve verilen sayılara göre tamamlanır.</p>', ornekCevap: true },
  ]),
  kayit('sayfa-23-24', [23, 24], 'Die Länder und die Sprachen', [
    { no: '1-6', soru: 'Ülke ve dil adlarını harflerden oluşturup kişilerin konuştukları dillerle eşleştiriniz.', cevap: '<p>Ülkeler: <em>Deutschland, Österreich, die Schweiz, Frankreich, Türkiye, Italien, Spanien, England, Russland, Japan, China, Aserbaidschan</em>. Diller: <em>Deutsch, Türkisch, Französisch, Italienisch, Spanisch, Englisch, Russisch, Japanisch, Chinesisch, Aserbaidschanisch</em>.</p><p>Örnek: <em>Ich komme aus Deutschland. Ich spreche Deutsch.</em></p>' },
  ]),
  kayit('sayfa-25-30', [25, 26, 27, 28, 29, 30], 'Die Herkunft und der Wohnort', [
    { no: '1-7', soru: 'Ülke, dil, köken ve yaşanılan yer bildiren cümleleri tamamlayınız.', cevap: '<p>Köken <em>kommen aus</em>, yaşanılan şehir <em>wohnen in</em> ile belirtilir. Örnek: <em>Ich komme aus Spanien. Ich wohne in Ankara. Ich spreche Spanisch.</em> Şehir ve ülke adları, soru ve görsellerde verilen kişilere göre yazılır.</p>', ornekCevap: true },
    { no: '8-10', soru: 'Kendi yaşınızı, geldiğiniz yeri, yaşadığınız şehri ve konuştuğunuz dili tanıtınız.', cevap: '<p><em>Ich heiße Ece. Ich bin elf Jahre alt. Ich komme aus Türkiye. Ich wohne in İzmir. Ich spreche Türkisch.</em> Bilgileri kendinize göre değiştiriniz.</p>', ornekCevap: true },
  ]),
];
