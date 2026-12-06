import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-06';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 1 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Lektion 1', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca5DersLektion1: CevapSayfasi[] = [
  kayit('sayfa-11-13', [11, 12, 13], 'Sich vorstellen', [
    { no: '1-4', soru: 'Kendini tanıtma diyaloglarını dinleyip cümleleri tamamlayınız.', cevap: '<p>İsim söyleme: <em>Ich heiße İpek. Ich bin Ege.</em> Sınıftaki çocukların isimleri: Ege, İpek, Ömer, Ezgi. Kendi adınızla: <em>Ich heiße ...</em></p><p>Diyalog örneği: <em>Hallo! Wie heißt du? — Ich heiße İpek. Und wie heißt du? — Ich bin Ege.</em></p>', ornekCevap: true },
    { no: '5-8', soru: 'Eşli tanışma konuşmalarını ve isimleri dinleyerek numaralandırma etkinliğini tamamlayınız.', cevap: '<p>Örnek: <em>Hallo, wer bist du? — Ich heiße Ömer. Wer bist du? — Ich bin Ezgi.</em> İsim yazma ve kendi adını söyleme etkinlikleri öğrenciye göre değişir.</p>', ornekCevap: true },
  ]),
  kayit('sayfa-14-16', [14, 15, 16], 'Das Alphabet', [
    { no: '1-5', soru: 'Alfabeyi dinleyip söyleyiniz, adınızı harf harf yazınız ve ses gruplarını kelimelerle eşleştiriniz.', cevap: '<p>Örnek harfler: <em>A wie Apfel, B wie Ball, C wie Computer, D wie Doktor, E wie Ente, F wie Fisch, G wie Gitarre</em>. İsim yazımı: <em>E-Z-G-I</em>. Ses grupları ve örnekleri: <em>Ä—Bär/Käse; AU—Haus/Maus; EI—eins/zwei/Ei; EU—Eule/Beule; SCH—Fisch/frisch; SP—Spinnen/ spielen/springen; ST—Stern; ß—Fuß/groß.</em></p>', ornekCevap: true },
  ]),
  kayit('sayfa-17-25', [17, 18, 19, 20, 21, 22, 23, 24, 25], 'Begrüßen, verabschieden und nach dem Befinden fragen', [
    { no: '1-6', soru: 'Selamlaşma ve vedalaşma ifadelerini günün saatleriyle eşleştiriniz.', cevap: '<p>Selamlaşma: <em>Hallo! Guten Morgen! Guten Tag! Guten Abend!</em> Vedalaşma: <em>Tschüss! Auf Wiedersehen! Bis bald!</em> Günün saatine göre uygun selamlaşmayı seçiniz.</p>' },
    { no: '7-10', soru: 'Kişilerin nasıl olduğunu dinleyip eşleştiriniz ve “dir/Ihnen” kullanımını tamamlayınız.', cevap: '<p>Samimi hitap: <em>Wie geht es dir?</em> Resmî hitap: <em>Wie geht es Ihnen?</em> Cevaplar: <em>Es geht mir gut. Es geht mir sehr gut. Es geht mir nicht gut.</em> Boşluklarda konuşmanın resmî veya samimi olmasına göre <em>dir</em> ya da <em>Ihnen</em> kullanılır.</p>' },
    { no: 'Projekt', soru: 'Kendinizi tanıtan kısa bir Steckbrief hazırlayınız.', cevap: '<p><em>Hallo! Ich heiße Ece. Ich bin elf Jahre alt. Wie geht es dir? Mir geht es gut. Tschüss!</em> İsim ve yaş kişiye göre değiştirilir.</p>', ornekCevap: true },
  ]),
];
