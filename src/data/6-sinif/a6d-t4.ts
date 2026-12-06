import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 4 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Lektion 4', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca6DersLektion4: CevapSayfasi[] = [
  kayit('sayfa-65-72', [65, 66, 67, 68, 69, 70, 71, 72], 'Die Wohnräume', [
    { no: '1-7', soru: 'Ev ve oda adlarını, etkinlikleri ve okuma sorularını cevaplayınız.', cevap: '<p>Oda adları: das Wohnzimmer, die Küche, das Schlafzimmer, das Kinderzimmer, das Badezimmer, die Toilette, der Flur. Etkinlikler: kochen—Küche; schlafen—Schlafzimmer; fernsehen/sitzen—Wohnzimmer; baden—Badezimmer; spielen—Kinderzimmer/Garten.</p><p>Okuma: 1) Das Haus ist schön und gemütlich. 2) Es hat viele Zimmer. 3) Die Mutter kocht in der Küche. 4) Der Bruder spielt im Kinderzimmer.</p>' },
    { no: '8-10', soru: 'Ev ve odalar hakkında örnek cümleler yazınız.', cevap: '<em>Mein Haus ist groß. Es hat ein Wohnzimmer, eine Küche, ein Schlafzimmer, ein Badezimmer und ein Kinderzimmer. Ich mag mein Haus sehr.</em>', ornekCevap: true },
  ]),
  kayit('sayfa-73-80', [73, 74, 75, 76, 77, 78, 79, 80], 'Die Möbel und die Gegenstände', [
    { no: '1-7', soru: 'Mobilyaları adlandırıp cümleleri ve yer bildiren edatları tamamlayınız.', cevap: '<p>Mobilyalar: der Schreibtisch, der Schrank, der Kühlschrank, der Stuhl, die Stühle, das Sofa, das Bett. Eşyalar: der Teppich, die Lampe, der Computer, der Ball, das Kissen. Track 30: 1) Das Sofa ist gemütlich. 2) Der Schreibtisch ist klein. 3) Der Kühlschrank ist neu. 4) Die Stühle sind groß.</p><p>Edatlar: in, auf, unter, neben, zwischen, vor, hinter. Örnek: <em>Der Stuhl ist neben dem Schreibtisch.</em></p>' },
    { no: '8-12', soru: '“Wo ist …?” sorularını cevaplayıp odaları tarif ediniz.', cevap: '<p>Örnek cevaplar: <em>Der Ball ist auf dem Teppich. Die Bücher sind im Regal. Der Stuhl steht neben dem Tisch.</em> Kendi odanızı anlatma örneği: <em>Mein Zimmer ist hell. Das Bett steht neben dem Schrank. Der Schreibtisch ist vor dem Fenster.</em></p>', ornekCevap: true },
  ]),
];
