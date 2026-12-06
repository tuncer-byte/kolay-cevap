import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 3 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Lektion 3', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca6DersLektion3: CevapSayfasi[] = [
  kayit('sayfa-45-49', [45, 46, 47, 48, 49], 'Die Jahreszeiten und die Monate', [
    { no: '1-6', soru: 'Mevsimleri, günleri ve ayları sıralayıp hava durumu ifadelerini yazınız.', cevap: '<p>Mevsimler: der Frühling, der Sommer, der Herbst, der Winter. Günler: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag. Aylar: Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember.</p><p>Track 16 mevsim sesleri: Sommer, Herbst, Winter, Frühling. Track 17: Winter, Frühling, Sommer, Herbst. Track 18 şarkısı: Herbst, Winter, Frühling, Sommer.</p>' },
    { no: '7-10', soru: 'Mevsim, ay ve hava durumu tercihleriyle ilgili cümleleri tamamlayınız.', cevap: '<p>Örnek: <em>Meine Lieblingsjahreszeit ist der Frühling. Mein Lieblingsmonat ist September. Mein Geburtstag ist im Mai. Im Sommer ist das Wetter heiß.</em> Track 22: Wir sind im Winter. Das Wetter ist kalt. Es ist windig und es schneit.</p>', ornekCevap: true },
  ]),
  kayit('sayfa-50-62', [50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62], 'Das Wetter und die Kleidung', [
    { no: '1-8', soru: 'Hava durumu görsellerini, mevsimleri ve uygun giysileri eşleştiriniz.', cevap: '<p>Hava durumu: Es ist sonnig, wolkig, neblig, windig; Es regnet; Es schneit. Giysiler: der Schal, der Regenschirm, die Jacke, die Stiefel, der Pulli, die Mütze, der Hut, die Sonnenbrille, die Sandalen, das T-Shirt, der Rock, das Kleid, die Hose, der Anorak, die Schuhe, die Handschuhe.</p><p>Track 24 giysi kelimeleri: eine Mütze, ein T-Shirt, ein Kleid, ein Rock, eine Hose, Schuhe, ein Anorak, Handschuhe. Artikel renkleri: der mavi, das yeşil, die tekil kırmızı, çoğul die sarı.</p>' },
    { no: '9-13', soru: 'Hava durumuna göre hangi giysilerin gerektiğini cümlelerle yazınız.', cevap: '<p>Örnek: <em>Es schneit. Ich brauche eine Mütze und einen Anorak. Es regnet. Ich brauche einen Regenschirm. Es ist sonnig. Ich trage ein T-Shirt und eine Sonnenbrille.</em></p><p>Track 24: Ömer braucht eine Jacke; Ezgi braucht ein Kleid; İpek braucht einen Regenschirm; Ege braucht einen Pulli; Sabine braucht einen Schal. Kişisel cevap örneği: <em>Im Winter trage ich einen Schal, eine Mütze und Handschuhe.</em></p>', ornekCevap: true },
  ]),
];
