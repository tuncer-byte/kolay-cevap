import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 6 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Arbeitsbuch', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca6CalismaLektion6: CevapSayfasi[] = [
  kayit('sayfa-63-68', [63, 64, 65, 66, 67, 68], 'Die Tiere und ihre Eigenschaften', [
    { no: '1-5', soru: 'Hayvan adlarını, artikelleri ve “ein/eine” biçimlerini tamamlayınız.', cevap: '<p>Hayvanlar: der Affe, das Pferd, der Hund, die Katze, der Löwe, das Kaninchen, der Vogel, der Elefant. Artikel: das Kaninchen, der Elefant, der Löwe. Cümleler: ein Affe, ein Vogel, ein Pferd, ein Kaninchen, eine Katze, ein Löwe, ein Hund, ein Elefant.</p><p>Örnek favori hayvan: <em>Mein Lieblingstier ist ein Hund. Er ist lieb und klug.</em></p>', ornekCevap: true },
    { no: '6-9', soru: 'Renkleri ve sıfatları tamamlayıp kısa metinleri eşleştiriniz.', cevap: '<p>Renkler: grün, blau, gelb, rot, braun, schwarz, lila. Sıfatlar: <strong>groß, klein, schnell, stark, gefährlich, klug, süß, lieb</strong>. Metinler: Charlie—Affe/klug; Nunu—Katze/klein und süß; Boa—stark und gefährlich; Rex—Hund/schnell.</p>' },
    { no: '10-11', soru: 'Sahiplik cümlelerini “ein/eine/einen” ile tamamlayınız.', cevap: 'Sandra hat <strong>eine Katze</strong>. Talia hat <strong>ein Pferd</strong>. Leo hat <strong>vier Fische</strong>. 11) b) ein Kaninchen c) eine Katze d) einen Vogel.' },
  ]),
  kayit('sayfa-69-72', [69, 70, 71, 72], 'Haustiere, Bauernhoftiere und Wildtiere', [
    { no: '12-17', soru: 'Kayra’nın hayvanlarını, çiftlik hayvanlarını ve seslerini tamamlayınız.', cevap: '<p>Kayra’nın köpeği Kitmir bahçede yaşar; hızlı koşar, yüzer, dans eder ve Rap müziği sever. Nilgün’ün kedisi Nohut evde yaşar; hızlı koşar ve topla oynar. Boncuk mavi bir kuştur; kafeste yaşar, şarkı söyler ve uçar.</p><p>Çiftlik hayvanları: Kuh, Schaf, Pferd, Esel, Huhn. Sesler: Hund—WAU; Kuh—MUH; Schaf—BÄÄH; Huhn—GA; Esel—IAH; Katze—MIAU.</p>' },
    { no: '1-4', soru: 'Hayvanları yaşam alanlarıyla eşleştirip doğru/yanlış cümlelerini cevaplayınız.', cevap: '<p>Kuh—im Stall; Katze—im Haus; Elefant—im Wald; Fisch—im Meer; Zebra—im Wald; Schaf—im Stall. 3) a) Richtig b) Falsch—Der Elefant ist groß. c) Richtig d) Falsch—Das Kaninchen ist klein und süß.</p><p>Elif’in metni: <em>Ich bin Elif. Ich habe einen Elefanten. Mein Elefant heißt Arun. Arun ist zwanzig Jahre alt. Er ist braun, groß und stark. Er kann laufen. Er kann nicht fliegen und nicht singen.</em></p>' },
  ]),
];
