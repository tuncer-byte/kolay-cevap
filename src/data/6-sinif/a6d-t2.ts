import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 2 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Lektion 2', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca6DersLektion2: CevapSayfasi[] = [
  kayit('sayfa-27-31', [27, 28, 29, 30, 31], 'Die Zahlen', [
    { no: '1-4', soru: 'Sayıları harita ve sözcüklerle eşleştirip eksik sayı adlarını bulunuz.', cevap: '<p>Plaka numaraları: 34—İstanbul; 61—Trabzon; 42—Konya; 35—İzmir; 48—Muğla; 25—Erzurum. Sayılar: 47 siebenundvierzig; 89 neunundachtzig; 28 achtundzwanzig; 35 fünfunddreißig; 51 einundfünfzig; 64 vierundsechzig; 93 dreiundneunzig; 72 zweiundsiebzig.</p><p>Eksik sayılar: 62 zweiundsechzig; 87 siebenundachtzig; 53 dreiundfünfzig. Sayı dizisi: zehn, zwanzig, dreißig, vierzig, fünfzig, sechzig, siebzig, achtzig, neunzig, hundert.</p>' },
    { no: '5-10', soru: 'Sayıları Almanca yazıp işlemleri yapınız.', cevap: '<p>28 achtundzwanzig; 86 sechsundachtzig; 73 dreiundsiebzig; 25 fünfundzwanzig; 51 einundfünfzig; 62 zweiundsechzig; 49 neunundvierzig; 98 achtundneunzig. İşlemler: 21 + 3 = vierundzwanzig; 54 − 4 = fünfzig; 99 + 1 = hundert; 72 + 0 = zweiundsiebzig; 43 − 2 = einundvierzig.</p><p>Yaş örnekleri: Mert ist zwölf Jahre alt. Oma Theresa ist sechsundsechzig Jahre alt.</p>' },
  ]),
  kayit('sayfa-32-35', [32, 33, 34, 35], 'Die Uhrzeiten', [
    { no: '1-5', soru: 'Saat ifadelerini ve saat eşleştirmelerini tamamlayınız.', cevap: '<p>Temel kalıplar: Es ist zehn Uhr; Es ist halb neun; Es ist Viertel nach zehn; Es ist Viertel vor eins. Saat yazımları: 08:30—halb neun; 10:15—Viertel nach zehn; 12:45—Viertel vor eins.</p><p>Örnek saat ifadeleri: 14:30—halb drei; 11:55—fünf vor zwölf; 08:15—Viertel nach acht; 08:45—Viertel vor neun.</p>' },
    { no: '6-8', soru: 'Dinlemeye göre saatleri çizip günlük saatlerle ilgili soruları cevaplayınız.', cevap: '<p>Track 12–13: a) Viertel nach zehn b) Viertel vor neun c) fünf vor zwölf. Günlük sorulara örnek: <em>Wann gehst du ins Bett? — Ich gehe um halb zehn ins Bett. Wann frühstückst du? — Ich frühstücke um halb acht.</em></p>', ornekCevap: true },
  ]),
  kayit('sayfa-36-42', [36, 37, 38, 39, 40, 41, 42], 'Mein Alltag', [
    { no: '1-4', soru: 'Günlük rutinleri, saatleri ve günün bölümlerini tamamlayınız.', cevap: '<p>Kelime eşleştirmeleri: aufstehen, Zähne putzen, zur Schule gehen, schlafen, Hausaufgaben machen, frühstücken. Cümleler: Ich stehe um acht Uhr auf. Ich gehe um halb neun zur Schule. Ich schlafe um zehn Uhr. Ich frühstücke um halb acht. 06:15—Morgen; 00:00—Nacht; 20:00—Abend; 12:30—Mittag.</p><p>Track 15: Ömer steht um sechs Uhr auf; Ezgi frühstückt um halb acht; Florian schläft um zehn Uhr. Günlük rutin sırası: aufstehen → Zähne putzen → frühstücken → zur Schule gehen → in der Pause essen → nach Hause gehen → Hausaufgaben machen → Abendessen essen → schlafen.</p>' },
    { no: '5-10', soru: 'Yemekleri, günlük programı ve günün bölümlerini yazınız.', cevap: '<p>Yemek adları: der Reis, die Suppe, die Spaghetti, der Fisch, das Brot, das Gemüse, der Käse. Öğün tercihleri kişiye göre değişir.</p><p>Metin eşleştirmeleri: Ezgi isst Pizza und Kartoffel zu Mittag. Sabine isst Käsebrot zum Frühstück. Ege isst Spaghetti und Gemüse zu Mittag. İpek isst Fisch und Reis zu Abend. Sabine isst Mantı und Pommes zu Abend. Günün bölümleri: Morgen, Vormittag, Mittag, Nachmittag, Abend, Nacht.</p>', ornekCevap: true },
  ]),
];
