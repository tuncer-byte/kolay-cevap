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

export const almanca8Calisma43_50: CevapSayfasi[] = [
  kayit(43, 'Lektion 4: Alte und neue Medien',
    'Eski iletişim araçlarını ayırt ediyor ve medya sözcüklerindeki eksik harfleri tamamlıyoruz.',
    [
      { no: '1', soru: 'Metne göre eski medya araçlarını işaretleyiniz.',
        cevap: '<strong>Rauchzeichen, Steintablett, alter Fernseher und Radio.</strong>' },
      { no: '2', soru: 'Medya sözcüklerindeki eksik harfleri tamamlayınız.',
        cevap: '<ol><li>das Handy</li><li>der Fernseher</li><li>der Kopfhörer</li><li>das E-Book</li><li>der Computer</li><li>das Radio</li><li>der Drucker</li><li>das Tablet</li><li>der Brief</li></ol>' },
    ]),
  kayit(44, 'Lektion 4: Medienwortschatz',
    'Medya araçlarının adlarını resimli bulmacada çözüyor ve harf salatında buluyoruz.',
    [
      { no: '3–4', soru: 'Resimli bulmaca ve harf salatındaki medya sözcüklerini yazınız.',
        cevap: '<p><strong>Bulmaca:</strong> 1 Fernseher, 2 Computer, 3 Handy, 4 Drucker, 5 Kopfhörer, 6 Laptop, 7 Radio, 8 Tablet, 9 Brief.</p><p><strong>Harf salatası:</strong> Drucker, Tablet, Kopfhörer, Fernseher, Radio, Handy, Laptop, Computer, E-Book, Brief.</p>' },
    ]),
  kayit(45, 'Lektion 4: Was kann man mit dem Handy machen?',
    'Cep telefonuyla yapılabilecek etkinlikleri görsellerle eşleştiriyor ve cümleleri sıralıyoruz.',
    [
      { no: '5', soru: 'Telefonla yapılabilecek etkinlikleri cümlelere yerleştiriniz.',
        cevap: '<ol><li>fotografieren</li><li>Videos filmen</li><li>chatten</li><li>im Internet surfen</li><li>Fotos liken</li></ol><p>malen kullanılmayan sözcüktür.</p>' },
      { no: '6', soru: 'Sözcükleri doğru sıraya koyunuz.',
        cevap: '<ol><li>Gaye chattet mit Freunden.</li><li>Ece fotografiert die Natur.</li><li>Ich like Katzenfotos.</li><li>Kayra surft im Internet.</li></ol>' },
    ]),
  kayit(46, 'Lektion 4: Digitale Medien und Häufigkeit',
    'Bir ailenin dijital medya alışkanlıklarını doğru/yanlış olarak değerlendiriyor ve sıklık zarflarını kullanıyoruz.',
    [
      { no: '7', soru: 'Metindeki bilgilere göre doğru (R) veya yanlış (F) yazınız.',
        cevap: '<ol><li>F</li><li>R</li><li>F</li><li>R</li><li>R</li></ol>' },
      { no: '8', soru: 'Sıklık zarflarını yıldızlara göre tamamlayınız.',
        cevap: '<ol><li>immer</li><li>selten</li><li>oft</li><li>manchmal</li><li>meistens</li><li>nie</li></ol>' },
    ]),
  kayit(47, 'Lektion 4: Mediengewohnheiten',
    'Çocukların medya tercihlerini profillerle eşleştiriyor ve sıklık zarflarıyla cümle kuruyoruz.',
    [
      { no: '9', soru: 'Metinleri çocuklarla eşleştiriniz.',
        cevap: '<ul><li>a) Thomas (3)</li><li>b) Lena (2)</li><li>c) Alican (1)</li><li>d) Ece (4)</li></ul>' },
      { no: '10', soru: 'Verilen bilgilerle cümleleri tamamlayınız.',
        cevap: '<ol><li>Ayla surft jeden Tag im Internet.</li><li>Meryem spielt manchmal Basketball.</li><li>Alican liest selten E-Books.</li><li>Arda chattet oft am Handy.</li></ol>' },
    ]),
  kayit(48, 'Lektion 4: Freundschaften und Kommunikation',
    'Ayla ve Önder’in konuşmasına göre ifadeleri doğru/yanlış olarak değerlendirip medya eylemlerini sınıflandırıyoruz.',
    [
      { no: '1', soru: 'Diyaloğa göre doğru (R) veya yanlış (F) işaretleyiniz.',
        cevap: '<ol><li>F</li><li>R</li><li>F</li><li>F</li><li>R</li></ol>' },
      { no: '2', soru: 'Sözcükleri uygun medya eylemiyle eşleştiriniz.',
        cevap: '<ul><li>1 Videos: hochladen und herunterladen</li><li>2 Filme: hochladen und herunterladen</li><li>3 Laptop: einschalten und ausschalten</li><li>4 Radio: einschalten und ausschalten</li><li>5 Fotos: hochladen und herunterladen</li><li>6 Computer: einschalten und ausschalten</li></ul>' },
    ]),
  kayit(49, 'Lektion 4: Trennbare Verben',
    'Ayrılabilen fiilleri cümlelerde kullanıyor ve bilgisayar kullanım adımlarını sıralıyoruz.',
    [
      { no: '3', soru: 'Ayrılabilen fiillerle cümle kurunuz.',
        cevap: '<ol><li>Du lädst die Apps hoch.</li><li>Er schaltet den Computer ein.</li><li>Wir laden die Bilder herunter.</li><li>Sie schaltet den Computer aus.</li></ol>' },
      { no: '4', soru: 'Bilgisayarda işlem sırasını numaralandırınız.',
        cevap: '<ol><li>Zuerst schalte ich den Computer ein.</li><li>Dann lade ich die App herunter.</li><li>Danach lade ich die Fotos hoch.</li><li>Zuletzt schalte ich den Computer aus.</li></ol>' },
    ]),
  kayit(50, 'Lektion 4: Weil-Sätze und Medienalltag',
    'weil ile neden bildiren cümleleri tamamlıyor ve kendi medya alışkanlıklarımızı yazıyoruz.',
    [
      { no: '5', soru: 'Cümleleri weil ile tamamlayınız.',
        cevap: '<ol><li>Ich chatte oft am Handy, weil ich gern mit Freunden spreche.</li><li>Gökçen sieht gern fern, weil sie Filme sehr mag.</li><li>Ich spiele jeden Tag Gitarre, weil ich Musik mag.</li><li>Buse spielt immer Computerspiele, weil sie Ferien hat.</li></ol><p>“für meine Projektarbeit Bilder suchen” kullanılmayan ifadedir.</p>' },
      { no: '6', soru: 'Medya alışkanlıkları tablosunu doldurup kendiniz hakkında kısa bir metin yazınız.',
        cevap: 'Bu etkinlik kişisel tercihlere göre değişir. Örnek: <em>Ich mache jeden Tag Sport. Ich surfe oft im Internet. Ich chatte manchmal mit Freunden. Ich fotografiere selten. Ich spiele nie Computerspiele.</em>',
        ornekCevap: true },
    ]),
];
