import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 5 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Arbeitsbuch', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca6CalismaLektion5: CevapSayfasi[] = [
  kayit('sayfa-51-53', [51, 52, 53], 'Meine Umgebung: Geschäfte', [
    { no: '1-3', soru: 'Şehirdeki yerleri resimlerle eşleştirip bulmacada bulunuz.', cevap: 'Yer adları: der Bahnhof, die Bibliothek, das Krankenhaus, die Post, die Metzgerei, die Apotheke, der Supermarkt, die Moschee, der Marktplatz, die Bäckerei, das Restaurant, die Kirche, das Kino, das Café, das Museum.' },
    { no: '4-5', soru: 'Mağazaları ürünlerle eşleştirip soruları cevaplayınız.', cevap: '<p>In dem Café—Tee und Kaffee; in der Bäckerei—Brot und Simit; in der Buchhandlung—Bücher; in der Apotheke—Medikamente; in der Metzgerei—Fleisch; in dem Supermarkt—Eis und Schokolade.</p><p>Medikamente kauft man in der Apotheke. Bücher liest man in der Bibliothek/Buchhandlung. Fleisch kauft man in der Metzgerei.</p>' },
  ]),
  kayit('sayfa-54-57', [54, 55, 56, 57], 'Orientierung in der Stadt', [
    { no: '1-9', soru: 'Yön fiillerini ve edatları yazıp görselleri cümlelerle eşleştiriniz.', cevap: '<p>Fiiller: laufen, gehen, suchen, fahren, sehen. Karışık kelimeler: a) links b) rechts c) geradeaus d) gehen e) nach. Yönler: nach links, nach rechts, geradeaus, rückwärts. Edatlar: vor, hinter, zwischen, neben, auf, in, unten. Boşluklar: b) in dem Mäppchen c) neben dem Hund d) hinter dem Auto. Wo? zu Hause, in der Schule, im Supermarkt, in der Moschee. Wohin? in den Park, zur Post, ins Kino, in die Schule.</p>' },
  ]),
  kayit('sayfa-58-60', [58, 59, 60], 'Wegbeschreibung', [
    { no: '10-13', soru: 'Mürvet’in günü, artikel ve “wo/wohin” cümlelerini cevaplayınız.', cevap: '<p>Mürvet lebt in Bursa. 2) Am Morgen geht sie zur Schule. 3) Am Mittag geht sie zur Bäckerei, zur Metzgerei und zur Apotheke. 4) Am Nachmittag fährt sie zur Bank. 5) Am Abend ist sie im Supermarkt.</p><p>Artikel: der Supermarkt, die Post, das Theater, die Schule, die Apotheke, die Bäckerei, das Kino, der Park. Wo? in der Apotheke, im Kino, in der Schule, im Supermarkt, im Park. Wohin? in die Bäckerei, ins Theater, in die Schule, zur Post, ins Museum.</p>' },
    { no: '1-4', soru: 'Yol tarifi diyaloglarını ve sıra sayılarını tamamlayınız.', cevap: '<p>1) <em>Entschuldigung, wie komme ich zur Bank?</em> 2) Gehen Sie zuerst <strong>geradeaus</strong>, dann <strong>biegen</strong> Sie nach rechts. 3) <strong>Danke!</strong> 4) Bitte!</p><p>İkinci diyalog: Können Sie mir <strong>helfen</strong>? <strong>Wo</strong> ist die Post? Gehen Sie bis zur <strong>Ampel</strong>, biegen Sie nach <strong>links</strong>. <strong>Bitte!</strong> Ordinals: Deniz ist der <strong>dritte</strong>, Ezgi die <strong>zweite</strong>, Ömer der <strong>erste</strong>. Harita yönleri görsele göre takip edilir.</p>' },
  ]),
];
