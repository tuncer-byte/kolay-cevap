import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-06';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug, sayfalar, guncelleme: G, konu,
  giris: `Lektion 3 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Lektion 3', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca5DersLektion3: CevapSayfasi[] = [
  kayit('sayfa-47-54', [47, 48, 49, 50, 51, 52, 53, 54], 'Die Familienmitglieder', [
    { no: '1-4', soru: 'Aile üyelerini dinleyip numaralandırınız ve İpek’in aile ağacına isimleri yazınız.', cevap: '<p>İpek’in ailesi: <em>die Mutter—Beyhan; der Vater—Okan; der Bruder—Ayhan; die Großmutter—Huriye; der Großvater—Hamdi; die Tante—Lara; der Onkel—Metin; die Schwester—Sevda.</em> Aile üyeleri: <em>die Mutter, der Vater, der Bruder, die Schwester, die Großmutter, der Großvater, die Tante, der Onkel, das Baby.</em></p>' },
    { no: '5-8', soru: 'Aile kelimelerini bulmacada bulunuz ve verilen örneğe göre kendi ailenizi tanıtınız.', cevap: '<p>Örnek: <em>Das ist meine Familie. Meine Mutter heißt Leyla. Mein Vater heißt Celal. Meine Schwester heißt Elif.</em> Aile ağacı kişisel bilgilere göre doldurulur.</p>', ornekCevap: true },
  ]),
  kayit('sayfa-55-60', [55, 56, 57, 58, 59, 60], 'Die Berufe von Familienmitgliedern', [
    { no: '1-4', soru: 'Meslekleri dinleyip resimlerle ve eksik harflerle eşleştiriniz.', cevap: '<p>Meslekler: <em>der Lehrer / die Lehrerin, der Ingenieur / die Ingenieurin, der Architekt / die Architektin, der Koch / die Köchin, der Polizist / die Polizistin, der Arzt / die Ärztin</em>.</p>' },
    { no: '5-7', soru: 'Florian’ın ailesi hakkındaki metni okuyup meslekleri boşluklara yazınız.', cevap: '<p><em>Florians Vater ist Lehrer. Seine Mutter ist Polizistin. Sein Onkel ist Arzt und seine Tante ist Architektin. Seine Schwester ist Köchin und sein Bruder ist Ingenieur.</em></p>' },
    { no: '8-10', soru: 'Aile üyelerinin meslekleri hakkında soru-cevap yapınız.', cevap: '<p>Örnek: <em>Was ist deine Mutter von Beruf? — Meine Mutter ist Ärztin.</em> Meslek ve aile üyesi örnekleri kişiye göre değiştirilir.</p>', ornekCevap: true },
  ]),
];
