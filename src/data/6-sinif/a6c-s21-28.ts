import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 2 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Arbeitsbuch', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca6CalismaLektion2: CevapSayfasi[] = [
  kayit('sayfa-21-23', [21, 22, 23], 'Mein Tag: Zahlen', [
    { no: '1-3', soru: 'Sayıları kelimelerle eşleştirip eksik sayı adlarını bulunuz.', cevap: '47—<strong>siebenundvierzig</strong>; 89—<strong>neunundachtzig</strong>; 28—<strong>achtundzwanzig</strong>; 35—<strong>fünfunddreißig</strong>; 51—<strong>einundfünfzig</strong>; 64—<strong>vierundsechzig</strong>; 72—<strong>zweiundsiebzig</strong>; 93—<strong>dreiundneunzig</strong>. b) zweiundsechzig c) siebenundachtzig d) dreiundfünfzig. Sayı dizisi: zehn, zwanzig, dreißig, vierzig, fünfzig, sechzig, siebzig, achtzig, neunzig, hundert.' },
    { no: '4-7', soru: 'Yaşları, ardışık sayıları, işlemleri ve mavi sayıları tamamlayınız.', cevap: '<p>4) Mert ist zwölf Jahre alt; Oma Theresa ist zweiundneunzig Jahre alt; meine Mutter ist fünfundvierzig Jahre alt. 5) a) dreiundzwanzig b) zweiundfünfzig c) siebenundsechzig d) achtundneunzig e) siebenundzwanzig.</p><p>6) b) fünfzig c) hundert d) zweiundsiebzig e) einundvierzig. 7) Örnek a) fünfzehn; b–d renkli görseldeki mavi sayılara göre yazılır.</p>' },
  ]),
  kayit('sayfa-24-25', [24, 25], 'Mein Tag: Uhrzeiten', [
    { no: '1-6', soru: 'Saat ifadelerini tamamlayıp saatleri cümleyle yazınız.', cevap: '<p>1) a) Uhr b) vor c) fünf d) nach e) halb f) drei. 2) a) Es ist fünf Uhr b) Es ist zehn vor zehn c) Es ist zehn nach acht. 4) 06:45—<em>Es ist Viertel vor sieben</em>; 21:15—<em>Es ist Viertel nach neun</em>; 10:07—<em>Es ist sieben nach zehn</em>; 15:30—<em>Es ist halb vier</em>.</p><p>5) Ege—22.00 Uhr; Florian—07.00 Uhr; Ezgi—07.45 Uhr; Abendessen—19.00 Uhr; Mittagspause—12.00 Uhr. 6) Okula gitme ve uyuma saatleri kişiye göre değişir.</p>' },
    { no: 'Partnerarbeit', soru: 'Kahvaltı, okula gitme ve uyuma saatlerini sorup cevaplayınız.', cevap: 'Örnek: <em>Wann gehst du zur Schule? — Ich gehe um halb neun zur Schule. Wann gehst du schlafen? — Ich gehe um zehn Uhr schlafen.</em>', ornekCevap: true },
  ]),
  kayit('sayfa-26-28', [26, 27, 28], 'Mein Tag: Tagesablauf und Mahlzeiten', [
    { no: '1-4', soru: 'Günün bölümlerini eşleştirip cümleleri sıralayınız.', cevap: '<p>a) 10–12 Uhr—Vormittag; b) 14–18 Uhr—Nachmittag; c) 12–14 Uhr—Mittag; d) 23–05 Uhr—Nacht; e) 05–10 Uhr—Morgen; f) 18–23 Uhr—Abend; g) 04–05 Uhr—Nacht. Cümleler: b) Ich gehe in der Nacht schlafen. c) Ich lese am Abend ein Buch. d) Ich habe am Mittag Pause. 3) Ich gehe in die Schule. Ich lese ein Buch.</p><p>Günlük akış: aufstehen → Zähne putzen → frühstücken → zur Schule gehen → in der Pause essen → nach Hause gehen → Hausaufgaben machen → Abendessen essen → schlafen.</p>' },
    { no: '5-7', soru: 'Yemekleri eşleştirip günlük rutin cümlelerini sıralayınız.', cevap: '<p>Yemek-görsel eşleştirmesi: Käse—peynir; Brot—ekmek; Reis—pirinç; Gemüse—sebze; Fisch—balık; Spaghetti—spagetti (Suppe kullanılmıyor). 6) a) Käse und Brot b) Fisch c) am Morgen.</p><p>7) Günlük sıra: 1) Ich stehe auf. 2) Ich putze meine Zähne. 3) Ich frühstücke. 4) Ich gehe zur Schule. 5) Ich habe Pause. 6) Ich gehe nach Hause. 7) Ich esse das Abendessen. 8) Ich schlafe.</p>' },
  ]),
];
