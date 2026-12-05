import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-06';

const kayit = (n: number, konu: string, giris: string, sorular: Soru[]): CevapSayfasi => ({
  slug: `sayfa-${n}`,
  sayfalar: [n],
  guncelleme: G,
  konu,
  giris,
  etkinlikler: [{ tur: 'Arbeitsbuch', baslik: konu, sayfa: n, sorular }],
});

export const almanca8Calisma63_71: CevapSayfasi[] = [
  kayit(63, 'Lektion 6: Wünsche äußern',
    'Gizli nesneleri buluyor ve Almanca adlarını doğru görsellerle eşleştiriyoruz.',
    [
      { no: '1–2', soru: 'Resimde saklanan nesneleri bulup sözcüklerle eşleştiriniz.',
        cevap: '<ul><li>der Globus / die Welt</li><li>das Geld</li><li>das Haus</li><li>der Computer</li><li>die Gitarre</li><li>das Handy</li></ul><p>Der Ball listede eşleşmeyen sözcüktür.</p>' },
    ]),
  kayit(64, 'Lektion 6: Möchten',
    'Dilekleri anlatan sözcükleri buluyor ve möchten fiilinin çekimini doğru özneyle kullanıyoruz.',
    [
      { no: '3', soru: 'Harf bulmacasında bulunan sözcükleri yazınız.',
        cevap: '<strong>Computer, Gitarre, Handy, Haus, Geld, Welt</strong>.' },
      { no: '4', soru: 'Möchten fiilinin doğru biçimini seçiniz.',
        cevap: '<ol><li>Eren <strong>möchte</strong> eine Sporttasche.</li><li>Wir <strong>möchten</strong> Pizza und Cola.</li><li>Ihr <strong>möchtet</strong> Zeit für Hobbys.</li><li>Was <strong>möchten</strong> Ahsen und Alina?</li><li>Ich <strong>möchte</strong> ein Haus mit Terrasse.</li><li>Was <strong>möchtest</strong> du zum Geburtstag?</li></ol>' },
      { no: '5', soru: 'Sözcükleri doğru sıraya koyunuz.',
        cevap: '<ol><li>Ich möchte eine Gitarre.</li><li>Nalan möchte einen Computer.</li><li>Die Familie möchte ein Haus mit Terrasse.</li><li>Du möchtest ein Handy.</li></ol>' },
    ]),
  kayit(65, 'Lektion 6: Wünsche und dass-Sätze',
    'Doğum günü diyaloğunu sıraya koyuyor ve dass yan cümlelerinde fiili sona alıyoruz.',
    [
      { no: '6', soru: 'Diyalog parçalarını doğru sıraya koyunuz.',
        cevap: '<ol><li>e</li><li>d</li><li>g</li><li>h</li><li>c</li><li>b</li><li>a</li><li>f</li></ol>' },
      { no: '7', soru: 'Cümleleri dass ile tamamlayınız.',
        cevap: '<ol><li>Herr Bozkır wünscht, dass die Schüler ordentlich sind.</li><li>Frau Çelik wünscht, dass die Schüler freundlich sind.</li><li>Herr Bilir wünscht, dass die Schüler hilfsbereit sind.</li><li>Frau Solmaz wünscht, dass die Schüler respektvoll sind.</li></ol>' },
    ]),
  kayit(66, 'Lektion 6: Träume und Wünsche',
    'Meslek ve eşya hayallerini tamamlıyor, aile bireylerinin hayalleriyle ilgili ifadeleri değerlendiriyoruz.',
    [
      { no: '8', soru: 'Hayalleri uygun sözcüklerle tamamlayınız.',
        cevap: '<ol><li>Ertan träumt davon, Gitarre zu spielen.</li><li>Eymen träumt davon, ein Haus zu bauen.</li><li>Aytekin träumt davon, Fußballspieler zu werden.</li></ol>' },
      { no: '9', soru: 'Metne göre doğru (R) veya yanlış (F) işaretleyiniz.',
        cevap: '<ol><li>R</li><li>F</li><li>F</li><li>R</li></ol>' },
    ]),
  kayit(67, 'Lektion 6: Mein Traumberuf',
    'Meslek adlarını buluyor, kadın/erkek meslek biçimlerini tamamlıyor ve resimlerdeki meslekleri yazıyoruz.',
    [
      { no: '1', soru: 'Harf bulmacasındaki on meslek adını yazınız.',
        cevap: '<strong>Feuerwehrfrau, Polizist, Programmierer, Programmiererin, Feuerwehrmann, Polizistin, Künstler, Künstlerin, Lehrer, Lehrerin.</strong>' },
      { no: '2', soru: 'Meslek adlarının dişil veya eril biçimlerini tamamlayınız.',
        cevap: '<ul><li>der Künstler — die Künstlerin</li><li>der Feuerwehrmann — die Feuerwehrfrau</li><li>der Ingenieur — die Ingenieurin</li><li>der Programmierer — die Programmiererin</li><li>der Polizist — die Polizistin</li><li>der Arzt — die Ärztin</li><li>der Pilot — die Pilotin</li><li>der Rettungswagenfahrer — die Rettungswagenfahrerin</li></ul>' },
      { no: '3', soru: 'Kişilerin mesleklerini yazınız.',
        cevap: '<ul><li>Sabine ist Pilotin von Beruf.</li><li>Enis ist Künstler von Beruf.</li><li>Anja ist Programmiererin von Beruf.</li></ul>' },
    ]),
  kayit(68, 'Lektion 6: Traumberufe und Adjektive',
    'Kişileri hayallerindeki mesleklerle eşleştiriyor, meslek cümleleri kuruyor ve sıfatları düzeltiyoruz.',
    [
      { no: '4', soru: 'Kişileri hayallerindeki mesleklerle eşleştiriniz.',
        cevap: '<ul><li>Alex: Feuerwehrmann</li><li>Sabine: Ärztin</li><li>Ayten: Rettungswagenfahrerin</li></ul>' },
      { no: '5', soru: 'Verilen sözcüklerle cümleler kurunuz.',
        cevap: '<ol><li>Er will Feuerwehrmann werden.</li><li>Sie will Pilotin werden.</li><li>Er will Arzt werden.</li><li>Sie will Künstlerin werden.</li></ol>' },
      { no: '6', soru: 'Karışık harflerden sıfatları bulunuz.',
        cevap: '<ol><li>bequem</li><li>intelligent</li><li>wichtig</li><li>erfolgreich</li><li>sicher</li></ol>' },
    ]),
  kayit(69, 'Lektion 6: Adjektive und Artikel',
    'Meslekleri görsellere uygun sıfatlarla anlatıyor ve belirsiz artikel ile sıfat eklerini tamamlıyoruz.',
    [
      { no: '7', soru: 'Görsellere uygun sıfatları yazınız.',
        cevap: '<ul><li>Selçuk ist mutig. (örnek)</li><li>Oma ist liebevoll.</li><li>Sabine ist technisch.</li><li>Asya ist kreativ.</li></ul>' },
      { no: '8', soru: 'Artikelleri ve sıfat eklerini tamamlayınız.',
        cevap: '<ol><li>Belma ist <strong>eine kreative Künstlerin</strong>.</li><li>Erhan ist <strong>ein wichtiger Arzt</strong>.</li><li>Baki ist <strong>ein fleißiger Programmierer</strong>.</li><li>Frau Çınar ist <strong>eine erfolgreiche Rettungswagenfahrerin</strong>.</li></ol>' },
    ]),
  kayit(70, 'Lektion 6: Berufe und Gründe',
    'Meslek bilmecelerini resimlerle eşleştiriyor ve meslek seçme nedenlerini weil ile ifade ediyoruz.',
    [
      { no: '9', soru: 'Bilmecelerde anlatılan meslekleri bulunuz.',
        cevap: '<ul><li>a) 5 — Programmiererin</li><li>b) 1 — Lehrerin</li><li>c) 2 — Feuerwehrmann</li></ul>' },
      { no: '10', soru: 'Meslekleri uygun nedenlerle weil kullanarak tamamlayınız.',
        cevap: '<ol><li>Ich will Rettungswagenfahrer werden, weil ich Menschen helfen will.</li><li>Ich will Ärztin werden, weil ich kranke Menschen retten will.</li><li>Ich will Lehrer werden, weil ich Kinder mag.</li><li>Ich will Pilotin werden, weil ich die Welt sehen will.</li></ol><p>“Ich Farben mag und kreativ bin” kullanılmayan ifadedir.</p>' },
    ]),
  kayit(71, 'Lektion 6: Arbeitsplätze',
    'Meslekleri çalıştıkları yerlerle eşleştiriyor ve seçtiğiniz meslek hakkında kısa bir paragraf hazırlıyoruz.',
    [
      { no: '11', soru: 'Meslekleri uygun çalışma yerleriyle eşleştiriniz.',
        cevap: '<ul><li>Arzt: im Krankenhaus</li><li>Ingenieur: auf der Baustelle</li><li>Feuerwehrmann: bei der Feuerwehr</li><li>Lehrerin: an der Schule</li><li>Programmierer: bei der Firma Techno</li></ul><p>Bei der Post kullanılmayan yerdir.</p>' },
      { no: '12', soru: 'Seçtiğiniz mesleği 4–5 cümleyle tanıtınız.',
        cevap: 'Örnek: <em>Ich bin Programmiererin. Ich arbeite bei einer Firma in Ankara. Meine Arbeit ist interessant und technisch. Ich arbeite gern am Computer. Ich möchte viele neue Programme entwickeln.</em>',
        ornekCevap: true },
    ]),
];
