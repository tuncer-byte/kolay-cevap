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

export const almanca8Calisma11_18: CevapSayfasi[] = [
  kayit(11, 'Lektion 1: Klassenregeln und Adjektive',
    'Sınıf kurallarını piktogramlarla eşleştiriyor ve bulmacadaki kişilik sıfatlarını buluyoruz.',
    [
      { no: '1', soru: '8-A sınıfı kurallarını uygun piktogramlarla eşleştiriniz.',
        cevap: '<ul><li>Nicht rennen: sağ üstteki koşma yasağı (3).</li><li>Leise sprechen: alt ortadaki sessiz ol işareti (5).</li><li>Den Müll in den Mülleimer werfen: üst ortadaki çöp kutusu işareti (2).</li><li>Nicht laut sprechen: üst soldaki konuşma yasağı (1).</li><li>Handys verboten: alt sağdaki telefon yasağı (6).</li></ul><p>Alt soldaki telefon piktogramı kullanılmaz.</p>' },
      { no: '2', soru: 'Kare bulmacadaki yedi sıfatı yazınız.',
        cevap: '<strong>freundlich, ordentlich, hilfsbereit, respektvoll, laut, sauber, aktiv</strong>.' },
    ]),
  kayit(12, 'Lektion 1: Adjektive und sollen',
    'Öğrencilerin özelliklerini anlatıyor ve sollen fiilini öznelere göre çekimliyoruz.',
    [
      { no: '3', soru: 'Öğrencileri metne göre sıfatlarla tamamlayınız.',
        cevap: '<ul><li>Alper ist <strong>ordentlich</strong> und <strong>sauber</strong>.</li><li>Ayşegül ist <strong>hilfsbereit</strong> und <strong>freundlich</strong>.</li><li>Metin ist <strong>respektvoll</strong> und <strong>höflich</strong>.</li><li>Emel ist <strong>laut</strong> und <strong>aktiv</strong>.</li></ul>' },
      { no: '4', soru: 'Sollen fiilinin doğru biçimini yazınız.',
        cevap: '<ul><li>Kubilay <strong>soll</strong> im Unterricht leise sein.</li><li>Wir <strong>sollen</strong> pünktlich sein.</li><li>Ich <strong>soll</strong> meine Hausaufgaben machen.</li><li>Du <strong>sollst</strong> im Unterricht kein Handy benutzen.</li><li>Die Schüler <strong>sollen</strong> eine Schuluniform tragen.</li></ul>' },
    ]),
  kayit(13, 'Lektion 1: Satzbau und Klassenregeln',
    'Sözcükleri doğru sıraya koyuyor ve sınıf kuralları metnindeki boşlukları dolduruyoruz.',
    [
      { no: '5', soru: 'Sözcükleri doğru sıraya koyarak cümleleri yazınız.',
        cevap: '<ol><li>Die Schüler sollen im Unterricht leise sein.</li><li>Ayten soll in der Klasse nicht essen.</li><li>Matthias soll im Unterricht kein Handy benutzen.</li><li>Wir sollen hilfsbereit sein.</li></ol>' },
      { no: '6', soru: '8-C sınıfı metnini verilen sözcüklerle tamamlayınız.',
        cevap: '<ol><li>Klassenregeln</li><li>laut</li><li>Handy</li><li>essen</li><li>rennen</li></ol>' },
    ]),
  kayit(14, 'Lektion 1: Erlaubnis im Unterricht',
    'Dürfen fiiliyle izin ve yasakları resimlere, sınıf kurallarına eşleştiriyoruz.',
    [
      { no: '1', soru: 'Cümleleri uygun görsellerle eşleştiriniz; bir görsel kullanılmaz.',
        cevap: '<ul><li>1 Wir dürfen das Handy nicht benutzen: c</li><li>2 Wir dürfen leise sprechen: a</li><li>3 Wir dürfen Wasser trinken: e</li><li>4 Wir dürfen antworten, wenn wir uns melden: d</li><li>5 Wir dürfen im Unterricht nicht essen: b</li><li>6 Wir dürfen nicht laut sprechen: f</li></ul><p>g görseli eşleşmez.</p>' },
    ]),
  kayit(15, 'Lektion 1: Fragen und Unterrichtsregeln',
    'İzin isteme sorularını cevaplarla eşleştiriyor ve izin/yasakları sınıflandırıyoruz.',
    [
      { no: '2', soru: 'Soruları uygun cevaplarla eşleştiriniz.',
        cevap: '<ol><li>a — Nein, es ist kalt!</li><li>e — Ja, du darfst!</li><li>b — Bring deine Hausaufgaben morgen!</li><li>d — Ja, komm herein!</li></ol><p>“Nein, du darfst nicht essen!” kullanılmayan cevaptır.</p>' },
      { no: '3', soru: 'İzin verilen ve yasak olan davranışları ayırınız.',
        cevap: '<p><strong>Wir dürfen:</strong> Wasser trinken, leise sprechen, fragen, wenn wir uns melden.</p><p><strong>Wir dürfen nicht:</strong> rennen, essen, laut sprechen, mit dem Handy sprechen.</p>' },
    ]),
  kayit(16, 'Lektion 1: Schulregeln und müssen',
    'Aile üyelerinin sorumluluklarını ve müssen fiilinin çekimini çalışıyoruz.',
    [
      { no: '1', soru: 'Düşünce balonlarını aile bireyleriyle eşleştiriniz.',
        cevap: '<ul><li>a — bebek: Milch trinken</li><li>b — baba: das Auto waschen</li><li>c — anne: für die Familie kochen (örnekte verilmiş)</li><li>d — kız öğrenci: Hausaufgaben machen</li><li>f — köpek: im Garten laufen</li></ul><p>e “Computer spielen” bu görselde kullanılmıyor.</p>' },
      { no: '2', soru: 'Müssen fiilini uygun biçimde çekimleyiniz.',
        cevap: '<ul><li>Kaan <strong>muss</strong> pünktlich zur Schule kommen.</li><li>Die Schüler <strong>müssen</strong> Bücher und Hefte mitbringen.</li><li>Ich <strong>muss</strong> meine Hausaufgaben machen.</li><li>Mario und ich <strong>müssen</strong> eine Schuluniform tragen.</li><li>Du <strong>musst</strong> dein Handy abgeben.</li></ul>' },
    ]),
  kayit(17, 'Lektion 1: Pflichten und Schulregeln',
    'Müssen ile cümle kuruyor ve Türkiye’de uygulanan okul kurallarını seçiyoruz.',
    [
      { no: '3', soru: 'Sözcükleri doğru sıraya koyunuz.',
        cevap: '<ol><li>Martina muss Mathe lernen.</li><li>Kamil muss pünktlich sein.</li><li>Herr Öztürk muss arbeiten.</li><li>Ich muss nach Hause gehen.</li></ol>' },
      { no: '4', soru: 'Türkiye’deki okul kurallarını işaretleyiniz.',
        cevap: 'İşaretlenecekler: <strong>Handy abgeben</strong>, <strong>Bücher und Hefte mitbringen</strong>, <strong>eine Schuluniform tragen</strong>, <strong>Hausaufgaben machen</strong>.' },
    ]),
  kayit(18, 'Lektion 1: Schulregeln in verschiedenen Ländern',
    'Japonya, Avusturya, Çin ve Danimarka’daki okul kurallarını metinlere göre yazıyoruz.',
    [
      { no: '5', soru: 'Ülkelerdeki okul kurallarını tamamlayınız.',
        cevap: '<ul><li>Japan: Die Schüler müssen jeden Tag die Schule putzen.</li><li>Österreich: Die Schüler müssen das Handy in der Tasche lassen.</li><li>China: Die Schüler müssen Sport machen.</li><li>Dänemark: Die Schüler müssen Fahrrad fahren.</li></ul>' },
    ]),
];
