import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-06';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 1 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Arbeitsbuch', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca5CalismaLektion1: CevapSayfasi[] = [
  kayit('sayfa-11-12', [11, 12], 'Sich vorstellen', [
    { no: '1-5', soru: 'Tanışma diyaloglarındaki boşlukları tamamlayınız ve kendi adınızı söyleyiniz.', cevap: '<p>1) <em>Ich heiße Ömer. Wie heißt du?</em> — <em>Ich heiße Duygu.</em> 2) <em>Ich heiße Riga. Und wie heißt du?</em> 3) <em>Wie heißt du? — Ich heiße Martin. Und wie heißt du? — Ich heiße Sandra.</em></p><p>Örnek: <em>Hallo! Ich heiße Taylan. Wie heißt du?</em></p>', ornekCevap: true },
    { no: '6-8', soru: 'Verilen kelimelerle iki cümle ve bir soru kurup kısa tanışma diyaloğunu tamamlayınız.', cevap: '<p><em>Ich bin Ahmet. Wie heißt du? Ich heiße Elif.</em> İsimler örnek olarak verilmiştir; kişisel cevapta kendi adınızı kullanınız.</p>', ornekCevap: true },
  ]),
  kayit('sayfa-13-14', [13, 14], 'Das Alphabet', [
    { no: '1-5', soru: 'Alfabe etkinliklerini yapınız ve adınızı Almanca harf adlarıyla heceleyiniz.', cevap: '<p>Örnek: <em>E-Z-G-I</em> — <em>E wie Ente, Z wie Zug, G wie Gitarre, I wie Igel.</em> Almanca özel sesler: <em>Ä, Ö, Ü, ß</em>. İsim heceleme etkinliği kişiye göre değişir.</p>', ornekCevap: true },
  ]),
  kayit('sayfa-15-20', [15, 16, 17, 18, 19, 20], 'Begrüßen, verabschieden und nach dem Befinden fragen', [
    { no: '1-6', soru: 'Selamlaşma ve vedalaşma ifadelerini, kişi ve günün saatine göre eşleştiriniz.', cevap: '<p>Selamlaşma: <em>Hallo! Guten Morgen! Guten Tag! Guten Abend!</em> Vedalaşma: <em>Tschüss! Auf Wiedersehen! Bis bald!</em> Örnek: <em>Guten Morgen, Frau Müller!</em></p>' },
    { no: '7-10', soru: 'Kişilerin nasıl olduğunu dinleyip cümleleri ve uygun hitapları tamamlayınız.', cevap: '<p>Samimi hitap: <em>Wie geht es dir?</em> Resmî hitap: <em>Wie geht es Ihnen?</em> Cevaplar: <em>Es geht mir gut. Es geht mir sehr gut. Es geht mir nicht gut.</em> Örnek diyalog: <em>Wie geht es dir? — Es geht mir super!</em></p>', ornekCevap: true },
  ]),
];
