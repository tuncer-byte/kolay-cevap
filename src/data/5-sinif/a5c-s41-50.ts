import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-06';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 4 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Arbeitsbuch', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca5CalismaLektion4: CevapSayfasi[] = [
  kayit('sayfa-41-43', [41, 42, 43], 'Die Schulsachen', [
    { no: '1-6', soru: 'Okul eşyalarını bulmacada bulunuz, karışık harfleri sıralayınız ve renk yönergelerine göre çantayı boyayınız.', cevap: '<p>Okul eşyaları: <em>die Schultasche, das Buch, das Heft, das Mäppchen, die Schere, der Stift, der Spitzer, der Kleber, der Radiergummi</em>. Karışık harfler: 1) <em>Schultasche</em>, 2) <em>Heft</em>, 3) <em>Mäppchen</em>, 4) <em>Schere</em>, 5) <em>Buch</em>, 6) <em>Stift</em>, 7) <em>Spitzer</em>, 8) <em>Kleber</em>.</p>' },
    { no: '7-9', soru: 'Çantadaki eşyaları dinleyerek işaretleyiniz ve artikel kullanarak adlandırınız.', cevap: '<p>Örnek: <em>Das ist eine Schere. Das ist ein Buch. Das ist ein Heft.</em> Dişil isimlerde <em>eine</em>, eril ve nötr isimlerde <em>ein</em> kullanılır.</p>' },
  ]),
  kayit('sayfa-44-45', [44, 45], 'Das Klassenzimmer', [
    { no: '1-5', soru: 'Sınıf eşyalarını dinleyip seçiniz ve sınıf resmini örnekteki gibi tanımlayınız.', cevap: '<p>Sınıf sözcükleri: <em>das Klassenzimmer, die Tafel, die Landkarte, der Tisch, der Stuhl</em>. Örnek: <em>In meinem Klassenzimmer gibt es eine Tafel und eine Landkarte.</em></p>' },
  ]),
  kayit('sayfa-46-50', [46, 47, 48, 49, 50], 'Die Schulräume', [
    { no: '1-6', soru: 'Okul bölümlerini resimlerle eşleştiriniz ve “mein/dein” ile okulunu tanıtınız.', cevap: '<p>Okul alanları: <em>das Klassenzimmer, die Bibliothek, die Turnhalle, die Mensa, der Schulhof</em>. Örnek: <em>Meine Schule ist groß. In meiner Schule gibt es eine Bibliothek und eine Turnhalle.</em> Okul tanıtımı kişisel yanıttır.</p>', ornekCevap: true },
  ]),
];
