import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-06';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 3 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Arbeitsbuch', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca5CalismaLektion3: CevapSayfasi[] = [
  kayit('sayfa-31-34', [31, 32, 33, 34], 'Die Familienmitglieder', [
    { no: '1-5', soru: 'Aile üyelerini resim ve isimlerle eşleştirip aile ağacındaki cümleleri tamamlayınız.', cevap: '<p>İpek’in ailesi: <em>der Großvater Hamdi, die Großmutter Huriye, die Mutter Beyhan, der Vater Okan, die Schwester Sevda, der Bruder Ayhan, die Tante Lara, der Onkel Metin.</em> Lara’nın aile ağacı: <em>Ihr Vater heißt Ayhan. Ihre Mutter heißt Ayşin. Ihr Opa heißt Aydın. Ihre Oma heißt Beyhan.</em></p>' },
    { no: '6-8', soru: 'Aile üyelerini harf zincirinde bulunuz ve “mein/meine” seçimini yapınız.', cevap: '<p>Aile sözcükleri: <em>Vater, Mutter, Bruder, Schwester, Opa, Oma, Onkel, Tante</em>. <em>Mein</em>: der Vater, der Bruder; <em>meine</em>: die Familie, die Mutter, die Geschwister, die Schwester. Örnek: <em>Mein Vater heißt Ahmet. Meine Mutter heißt Nurten.</em></p>' },
  ]),
  kayit('sayfa-35-40', [35, 36, 37, 38, 39, 40], 'Die Berufe von Familienmitgliedern', [
    { no: '1-5', soru: 'Meslekleri resimlerle ve cümlelerle eşleştiriniz; meslek adlarının eksik harflerini tamamlayınız.', cevap: '<p>Meslekler: <em>der Lehrer/die Lehrerin, der Ingenieur/die Ingenieurin, der Architekt/die Architektin, der Koch/die Köchin, der Polizist/die Polizistin, der Arzt/die Ärztin</em>.</p>' },
    { no: '6-9', soru: 'Florian’ın ailesindeki kişilerin mesleklerini okuma metnine göre boşluklara yazınız.', cevap: '<p><em>Florians Vater arbeitet als Lehrer. Seine Mutter ist Polizistin. Sein Onkel ist Arzt und seine Tante ist Architektin. Seine Schwester ist Köchin und sein Bruder ist Ingenieur.</em></p>' },
    { no: '10-11', soru: 'Aile üyelerinizin meslekleri hakkında Almanca cümleler yazınız.', cevap: '<p>Örnek: <em>Mein Vater ist Ingenieur. Meine Mutter ist Lehrerin.</em> Aile üyelerinin meslekleri kişisel yanıtlardır.</p>', ornekCevap: true },
  ]),
];
