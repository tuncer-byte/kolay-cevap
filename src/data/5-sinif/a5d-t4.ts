import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-06';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 4 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Lektion 4', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca5DersLektion4: CevapSayfasi[] = [
  kayit('sayfa-63-68', [63, 64, 65, 66, 67, 68], 'Die Schulsachen', [
    { no: '1-5', soru: 'Okul eşyalarını dinleyip işaretleyiniz, eksik harfleri tamamlayınız ve artikelleriyle yazınız.', cevap: '<p><em>die Schere, das Buch, die Schultasche, der Radiergummi, das Mäppchen, das Heft, der Stift, der Kleber, der Spitzer</em>. Örnek: <em>Was ist das? — Das ist ein Heft.</em></p>' },
    { no: '6-8', soru: 'Okul çantasında bulunan eşyaları seçip okul eşyası olmayan kelimeleri ayıklayınız.', cevap: '<p>Okul eşyaları etkinliğinde yukarıdaki dokuz sözcük kullanılır. Bir nesneyi tanıtırken <em>Das ist ein ...</em>; dişil isimlerde <em>Das ist eine ...</em> denir: <em>Das ist eine Schere.</em></p>' },
  ]),
  kayit('sayfa-69-72', [69, 70, 71, 72], 'Das Klassenzimmer', [
    { no: '1-5', soru: 'Ege’nin sınıfındaki eşyaları dinleyerek seçiniz ve sınıf resmini anlatınız.', cevap: '<p>Sınıf kelimeleri: <em>das Klassenzimmer, die Tafel, die Landkarte, der Tisch, der Stuhl</em>. Metin: <em>In meiner Klasse gibt es eine Tafel, eine Landkarte, Tische und Stühle.</em></p>' },
    { no: '6-8', soru: '“Mein/dein” ve belirsiz artikelleri kullanarak sınıf eşyalarını tanımlayınız.', cevap: '<p>Örnekler: <em>Das ist mein Buch. Ist das dein Stift? In meinem Klassenzimmer gibt es einen Tisch und eine Tafel.</em> İsimlerin artikellerine dikkat ediniz: <em>der/ein, die/eine, das/ein</em>.</p>', ornekCevap: true },
  ]),
  kayit('sayfa-73-78', [73, 74, 75, 76, 77, 78], 'Die Schulräume', [
    { no: '1-6', soru: 'Okul bölümlerini resimlerle eşleştiriniz ve okulda hangi alanların bulunduğunu söyleyiniz.', cevap: '<p>Okul alanları: <em>das Klassenzimmer, die Bibliothek, die Turnhalle, der Schulhof, die Mensa</em>. Örnek: <em>In meiner Schule gibt es eine Bibliothek und eine Turnhalle.</em> Görsel ve dinleme eşleştirmeleri kitaptaki işaretlere göre yapılır.</p>', ornekCevap: true },
  ]),
];
