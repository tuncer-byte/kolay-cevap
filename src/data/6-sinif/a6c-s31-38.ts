import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 3 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Arbeitsbuch', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca6CalismaLektion3: CevapSayfasi[] = [
  kayit('sayfa-31-32', [31, 32], 'Die Jahreszeiten und die Monate', [
    { no: '1-5', soru: 'Mevsimleri, haftanın günlerini ve ayları tamamlayınız.', cevap: '<p>Mevsimler: <strong>der Frühling, der Sommer, der Herbst, der Winter</strong>. Günler: a) Samstag b) Dienstag c) Donnerstag d) Sonntag e) Montag f) Mittwoch g) Freitag. Sıra: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag.</p><p>Aylar: Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember.</p>' },
  ]),
  kayit('sayfa-33-35', [33, 34, 35], 'Das Wetter und die Kleidung', [
    { no: '1-5', soru: 'Hava durumu görsellerini ve soru-cevapları eşleştiriniz.', cevap: '<p>Hava kelimeleri: die Sonne, die Wolke, der Nebel, der Wind, der Schnee. Cümleler: Es ist sonnig. Es ist neblig. Es ist windig. Es regnet. Es ist wolkig. Es schneit. Soru-cevap: 1-c, 2-d, 3-a, 4-b, 5-g, 6-e; kullanılmayan cevap f.</p><p>Giysiler: der Schal, der Regenschirm, die Jacke, die Stiefel, der Pulli, die Mütze, der Hut, die Sonnenbrille, die Sandalen, das T-Shirt, der Rock, das Kleid, die Hose, der Anorak, die Schuhe.</p>' },
  ]),
  kayit('sayfa-36-38', [36, 37, 38], 'Kleidung und Artikel', [
    { no: '6-9', soru: 'Giysi adlarını tamamlayıp artikel renklerini ve “ein/eine/einen” biçimlerini seçiniz.', cevap: '<p>Regenschirm, Schal, Jacke, Stiefel, Pulli, Mütze, Hut, Sonnenbrille, Sandalen, T-Shirt, Rock, Kleid, Hose, Anorak, Schuhe, Handschuhe. Artikel renkleri: der mavi, das yeşil, die tekil kırmızı, çoğul die sarı.</p><p>7) a) eine Mütze b) einen Regenschirm c) ein Kleid. 8) einen Hut, einen Rock, eine Brille, Schuhe, ein Kleid, ein T-Shirt. 9) einen Schal, Handschuhe, Stiefel, einen Anorak, eine Mütze, einen Pulli.</p>' },
  ]),
];
