import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 4 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Arbeitsbuch', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca6CalismaLektion4: CevapSayfasi[] = [
  kayit('sayfa-41-43', [41, 42, 43], 'Mein Zuhause: Wohnräume', [
    { no: '1-4', soru: 'Oda adlarını, etkinlikleri ve cümleleri tamamlayınız.', cevap: '<p>Oda adları: das Wohnzimmer, die Küche, das Schlafzimmer, die Toilette, der Flur, das Badezimmer, das Kinderzimmer, der Garten, die Garage. Eksik kelimeler: Schlafzimmer, Kinderzimmer, Badezimmer, Wohnzimmer, Küche. Etkinlik eşleştirmesi: baden—Badezimmer; kochen—Küche; schlafen—Schlafzimmer; spielen—Kinderzimmer/Garten.</p><p>Cümleler: b) In der Küche kochen wir. c) Im Schlafzimmer schlafen wir. d) Im Wohnzimmer lesen wir Bücher.</p>' },
    { no: '5-6', soru: 'Ev hakkındaki metni ve Deniz’in tanıtımını tamamlayınız.', cevap: '5) a) schön b) viele c) in der Küche d) im Kinderzimmer. 6) <em>Hallo, ich bin Deniz. Ich bin zwölf Jahre alt. Ich wohne in Aydın. Mein Haus ist groß. Das Haus hat ein Wohnzimmer, eine Küche, ein Schlafzimmer, ein Badezimmer, ein Kinderzimmer und eine Toilette. Ich mag mein Haus sehr.</em>' },
  ]),
  kayit('sayfa-44-48', [44, 45, 46, 47, 48], 'Möbel, Gegenstände und Positionen', [
    { no: '1-6', soru: 'Mobilya kelimelerini yazıp artikelleri ve uygun olmayan kelimeleri bulunuz.', cevap: '<p>Görsel kelimeleri arasında <strong>der Schrank, das Sofa, die Lampe, das Bett, der Stuhl</strong> bulunur. Karışık harfler: b) Lampe c) Bett d) Stuhl. Farklı kelime: a) Küche b) Garage c) Schlafzimmer d) Badezimmer e) Ball. Artikeller: ein Kühlschrank, ein Bett, eine Lampe, ein Schrank.</p>' },
    { no: '7-11', soru: 'Cümleleri sıraya koyup yer-yön edatlarını tamamlayınız.', cevap: '<p>b) Der Kühlschrank ist in der Küche. c) Das Bett ist im Schlafzimmer. d) Das Auto ist in der Garage. İlişki sözcükleri: <strong>vor, hinter, in, neben, auf, zwischen</strong>. Odadaki konumlar görseldeki çocuk/eşya yerleşimine göre yazılır. Örnek: <em>Lisa ist neben dem Sofa.</em> Oda tasviri örneği: <em>In meinem Zimmer ist ein Schreibtisch. Das Bett ist neben dem Schrank. Der Ball liegt auf dem Teppich.</em></p>', ornekCevap: true },
  ]),
];
