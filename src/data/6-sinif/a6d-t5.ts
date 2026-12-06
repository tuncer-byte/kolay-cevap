import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 5 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Lektion 5', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca6DersLektion5: CevapSayfasi[] = [
  kayit('sayfa-81-87', [81, 82, 83, 84, 85, 86, 87], 'Die Geschäfte in der Stadt', [
    { no: '1-5', soru: 'Şehirdeki yerleri, ürünleri ve metin sorularını tamamlayınız.', cevap: '<p>Track 31 sırası: 1) die Apotheke 2) die Post 3) der Supermarkt 4) die Bäckerei 5) die Bibliothek 6) die Moschee 7) die Metzgerei 8) das Restaurant 9) das Krankenhaus 10) der Bahnhof 11) der Marktplatz 12) die Kirche. Ürünler: Brot—Bäckerei; Medikamente—Apotheke; Bücher—Buchhandlung; Fleisch—Metzgerei; Kaffee/Tee—Café; Eis/Schokolade—Supermarkt.</p><p>Monika wohnt in Paderborn; dort gibt es eine Bäckerei, eine Metzgerei und viele Apotheken. Selimiye ist klein; dort gibt es kein Museum.</p>' },
    { no: '6-13', soru: 'Şehirdeki mağazalar ve ürün alışverişi hakkında cümle kurunuz.', cevap: '<p>Örnek: <em>In meiner Stadt gibt es ein Café. Fleisch kauft man in der Metzgerei. Medikamente kauft man in der Apotheke. Ich bin in der Bäckerei. Ich kaufe Brot.</em></p> Konumlar: in der Apotheke, im Supermarkt, im Café. Ürün-yer eşleşmeleri yukarıdaki listedeki gibidir.', ornekCevap: true },
  ]),
  kayit('sayfa-88-92', [88, 89, 90, 91, 92], 'Die Orientierung in der Stadt', [
    { no: '1-7', soru: 'Şehirdeki yönleri, hareket fiillerini ve edatları tamamlayınız.', cevap: '<p>Yer-yön kelimeleri: laufen, gehen, fahren, suchen, sehen; rechts, links, geradeaus, rückwärts. Edatlar: in, neben, vor, auf, hinter, zwischen. Wo? in der Bäckerei; im Kino; im Supermarkt; in der Moschee. Wohin? in den Park; zur Post; ins Kino; in die Schule.</p><p>Metin: Nihal fährt nach İstanbul; sie besucht die Sultanahmet-Moschee und das Kariye-Museum. Eren fährt nach Antalya; er geht mit Freunden ins Kino und ins Café. Track 36: Yasemin geht nach Hause; Ayhan geht in die Moschee; Emir geht in den Park; Frau Sözer geht zur Post; Eylül und Meryem gehen ins Kino.</p>' },
    { no: '8-11', soru: 'Okuduğunu anlama ve ikili konuşma sorularını cevaplayınız.', cevap: '<p>a) Nihal fährt nach İstanbul. b) Sie gehen in die Moschee. c) Eren fährt nach Antalya. d) Er geht ins Café. e) Eren geht im Sommer ins Kino.</p><p>Örnek: <em>Wohin gehst du? — Ich gehe in den Park.</em></p>', ornekCevap: true },
  ]),
  kayit('sayfa-93-98', [93, 94, 95, 96, 97, 98], 'Die Wegbeschreibung', [
    { no: '1-7', soru: 'Yön tabelalarını, dönüşleri ve sıra sayılarını tamamlayınız.', cevap: '<p>Richtungen: rechts, links, geradeaus. Cümleler: Ich biege nach rechts ab. Ich biege nach links ab. Ich gehe geradeaus. Sözcükler: die Straße, die Ampel, die Brücke, die Landkarte. Sıra sayıları: erste, zweite, dritte. Lara ist in der dritten Straße rechts; diğer kişilerin konumu plandaki ilk/ikinci/üçüncü sokak ve sağ/sola göre işaretlenir.</p>' },
    { no: '8-11', soru: 'Diyalogları şehir planlarıyla eşleştirip yol tariflerini tamamlayınız.', cevap: '<p>Bank: Gehen Sie zuerst nach rechts, dann geradeaus und danach nach links. Post: Gehen Sie geradeaus; biegen Sie dann die zweite Straße links ab; gehen Sie geradeaus und dann nach rechts. Park: Geh bis zur Ampel, biege nach rechts ab und danach nach links.</p><p>Yunus Apotheke: Gehen Sie geradeaus, dann links. Die Apotheke ist gegenüber der Schule. Haritadaki eczane, okulun karşısındaki yerdir.</p>', ornekCevap: true },
  ]),
];
