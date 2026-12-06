import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 1 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Lektion 1', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca6DersLektion1: CevapSayfasi[] = [
  kayit('sayfa-11-15', [11, 12, 13, 14, 15], 'Die Freizeitaktivitäten', [
    { no: '1-2', soru: 'Dinleme, görsel ve kelime etkinliklerini tamamlayınız.', cevap: '<p>Hobiler: <strong>fotografieren, gehen, fahren, schwimmen, singen, malen, tanzen, spielen, lesen, Schach spielen, Klavier spielen, Computer spielen, Mangala spielen</strong>.</p><p>Kelime bulmacaları: spielen, gehen, fahren, malen, lesen, singen, tanzen, schwimmen, fotografieren. Eksik harfler: spielen, tanzen, gehen, malen, lesen, fotografieren, fahren, singen, schwimmen.</p>' },
    { no: '3-8', soru: 'Hobileri fiillerle eşleştirip cümleleri tamamlayınız.', cevap: '<p>3) Fußball spielen; ins Theater gehen; ins Kino gehen; Bücher lesen; Fahrrad fahren; Basketball spielen. 7) Sie fotografieren. Er malt. Er tanzt. Sie singt. Sie schwimmt.</p><p>8) Lukas spielt am Montag Fußball; am Dienstag spielt er nicht Tennis; am Mittwoch geht er ins Kino; am Donnerstag geht er ins Theater; am Freitag spielt er Gitarre; am Samstag tanzt er; am Sonntag malt er ein Bild.</p>' },
    { no: '9-11', soru: 'Dinleme metnindeki boşlukları ve kişisel hobi sorusunu cevaplayınız.', cevap: '<p>Track 4: Lena fährt Fahrrad; Lisa schwimmt; Lara tanzt gut; Paul fotografiert; Nora liest; Jenny tanzt gut.</p><p>Örnek kişisel cevap: <em>Ich spiele Klavier und Gitarre in meiner Freizeit.</em></p>', ornekCevap: true },
  ]),
  kayit('sayfa-16-19', [16, 17, 18, 19], 'Die Hobbys und können', [
    { no: '1-5', soru: 'Hobileri ve yetenekleri tamamlayıp “können” fiilini çekimleyiniz.', cevap: '<p>Örnek hobiler: <em>Mein Hobby ist singen/tanzen/Fußball spielen.</em> Cümleler: 1) Ich kann Mangala spielen. 2) Du kannst Klavier spielen. 3) Max kann nicht Klavier spielen. 4) Soner kann ein Bild malen. 5) Lara kann nicht Gitarre spielen.</p><p>Fiil biçimleri: du kannst, ich kann, er/sie/es kann. 8) Du kannst Tennis spielen; ich kann zeichnen; mein Bruder kann nicht ins Theater gehen; meine Schwester kann nicht Fahrrad fahren; ich kann heute ins Kino gehen.</p>' },
    { no: '6-10', soru: 'Yeteneklerle ilgili cümleleri ve eşli konuşmayı tamamlayınız.', cevap: '<p>Örnek cümleler: Ich spiele Gitarre. Ich fahre Fahrrad. Ich gehe ins Theater. Ich spiele Klavier. Ich gehe ins Museum. Ich spiele Schach.</p><p>7) Alexa kann schwimmen. Das Baby kann nicht schwimmen. Leyla kann Basketball spielen. 8) Yetenek sorularına kişisel cevap verilir. Örnek: <em>Ich kann malen. Ich kann nicht Gitarre spielen.</em></p>', ornekCevap: true },
  ]),
  kayit('sayfa-20-24', [20, 21, 22, 23, 24], 'Mein Lieblingshobby', [
    { no: '1-3', soru: 'Konuşma balonlarını eşleştirip cümleleri doğru sıraya koyunuz.', cevap: '<p>Track 6 sırası: 1) Ich spiele gern Mangala. 2) Ich mag Gitarre spielen. 3) Ich finde Computer spielen toll. 4) Ich spiele nicht gern Klavier. 5) Ich spiele Schach. 2) Ich spiele gern am Computer. Was sind deine Hobbys? Du fotografierst gern. Ich male nicht gern. Leo spielt Gitarre. 3) İlk cümle: Meine Mutter fotografiert gern; diğerleri gülen/üzgün simgelere göre gern veya nicht gern alır.</p>' },
    { no: '4-8', soru: 'Sevilen hobileri, Lukas’ın metnini ve Ayhan’ın dinlemesini tamamlayınız.', cevap: '<p>Lukas mag Fußball spielen. Tim mag Basketball spielen, aber er mag nicht singen. Lisa mag tanzen, aber sie mag nicht schwimmen. Ayhan: Ich spiele gern Basketball. Ich mag malen. Ich mag singen. Ich spiele nicht gern Fußball. Ich mag nicht tanzen. Ich mag nicht Schach spielen. Ich spiele keine Gitarre.</p><p>Ege ve resimli kişiler için gern/nicht gern cevapları görseldeki gülen/üzgün yüzlere göre seçilir. Örnek: <em>Mein Lieblingshobby ist Fußball spielen.</em></p>', ornekCevap: true },
    { no: 'Projekt', soru: 'En sevdiğiniz hobilerle ilgili poster hazırlayınız.', cevap: '<em>Meine Lieblingshobbys sind Musik hören und Fußball spielen. Ich spiele gern Fußball und lese gern Bücher.</em>', ornekCevap: true },
  ]),
];
