import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 6 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Lektion 6', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca6DersLektion6: CevapSayfasi[] = [
  kayit('sayfa-101-109', [101, 102, 103, 104, 105, 106, 107, 108, 109], 'Die Tiere und ihre Eigenschaften', [
    { no: '1-8', soru: 'Hayvan adlarını, renklerini ve özelliklerini tamamlayınız.', cevap: '<p>Hayvanlar: das Pferd, das Kaninchen, die Katze, der Vogel, der Hund, der Löwe, der Elefant, der Affe. Örnek: Das ist ein Pferd/ein Kaninchen/ein Vogel/ein Hund/ein Löwe/ein Elefant/ein Affe; Das ist eine Katze. Adjektive: groß, klein, schnell, stark, gefährlich, klug, süß, lieb.</p><p>Ezgi’nin sözlüğü: Der Löwe ist stark und gefährlich. Der Schäferhund ist schnell und klug. Das Kaninchen ist klein und süß. Die Giraffe ist groß und wunderschön.</p>' },
    { no: '9-18', soru: 'Evcil hayvanlar, sahiplik ve “können” cümlelerini tamamlayınız.', cevap: '<p>Ege hat ein Kaninchen. Ezgi hat eine Katze und einen Hund. İpek hat drei Fische. 17) Mert hat eine Katze namens Prenses; Theo hat einen Hund; Soner hat ein Pferd; der letzte Sprecher hat einen Vogel. Riga kann Ball spielen, laufen, tanzen und schwimmen.</p><p>Alexa: Die Mutter kann Klavier spielen; der Vater kann kochen; Rex kann schnell laufen und Ball spielen; Dodo kann singen und fliegen; Alexa kann schwimmen, aber nicht gut malen.</p>' },
    { no: '19-24', soru: 'Diyalogları ve yetenek cümlelerini tamamlayınız.', cevap: '<p>Örnekler: <em>Der Hund kann Gitarre spielen. Der Affe kann lesen. Der Vogel kann fliegen.</em> Bireysel yetenek sorularında özneye göre kann/kannst/können kullanılır.</p>', ornekCevap: true },
  ]),
  kayit('sayfa-110-111', [110, 111], 'Die Bauernhoftiere', [
    { no: '1-6', soru: 'Çiftlik hayvanlarını, hayvan seslerini ve fiilleri tamamlayınız.', cevap: '<p>Hayvanlar: das Schaf, die Kuh, der Esel, das Huhn, das Pferd. Track 45: 1) Esel—IAH 2) Kuh—MUH 3) Huhn—GACK 4) Schaf—BÄÄH 5) Pferd—Hiiiiih. Track 47 sesleri: Hund—WAU WAU; Kuh—MUH MUH; Schaf—BÄÄH; Huhn—GA GA; Esel—IAH; Katze—MIAU. Cümlelerde “sagt” biçimi kullanılır: Der Hund sagt „WAU WAU“; die Kuh sagt „MUH MUH“; das Schaf sagt „BÄÄH“; das Huhn sagt „GA GA“; der Esel sagt „IAH“; die Katze sagt „MIAU“.</p>' },
  ]),
  kayit('sayfa-112-115', [112, 113, 114, 115], 'Die Wildtiere', [
    { no: '1-4', soru: 'Vahşi hayvanları ve yaşam alanlarını belirleyip doğru/yanlış cümleleri cevaplayınız.', cevap: '<p>Vahşi hayvanlar: der Löwe, das Krokodil, der Affe, die Giraffe, der Elefant, die Schlange, das Zebra. Metin: 1) Falsch — Die Katze ist ein Haustier. 2) Richtig. 3) Richtig — Das Zebra lebt im Wald. 4) Falsch — Der Elefant ist ein Wildtier.</p><p>Yaşam alanları: Kuh/Schaf—im Stall; Katze—im Haus; Elefant/Zebra—im Wald; Fisch—im Meer.</p>' },
    { no: '5-6', soru: 'Hayvanları soru-cevapla tarif edip kısa metinleri resimlerle eşleştiriniz.', cevap: '<p>Örnek tarif: <em>Mein Tier ist klein und blau. Es kann singen und fliegen. Es lebt im Haus. Ist dein Tier ein Vogel?</em></p><p>Metinler: 1) Hund—klein, schön, schnell, spielt gern Ball. 2) Krokodil—lebt im Wasser/Dschungel, groß und gefährlich. 3) Vogel—lebt im Haus oder Wald, singt und fliegt. 4) Kuh—lebt im Stall, schwarz und weiß, gibt Milch.</p>', ornekCevap: true },
    { no: 'Projekt', soru: '“Gesucht!” hayvan posteri hazırlayınız.', cevap: '<strong>Gesucht! Name: Havuç. Alter: 2 Jahre. Sie kann schnell laufen und Ball spielen. Sie ist gelb und süß. Sie lebt im Haus.</strong>', ornekCevap: true },
  ]),
];
