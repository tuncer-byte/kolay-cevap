import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';

const kayit = (n: number, konu: string, giris: string, sorular: Soru[]): CevapSayfasi => ({
  slug: `sayfa-${n}`,
  sayfalar: [n],
  guncelleme: G,
  konu,
  giris,
  etkinlikler: [{ tur: 'Arbeitsbuch', baslik: konu, sayfa: n, sorular }],
});

export const almanca7Calisma11_19: CevapSayfasi[] = [
  kayit(10, 'Lektion 1: Die Freundschaft',
    'Bu temanın başlangıcında arkadaşlık, dış görünüş ve karakter özellikleriyle ilgili Almanca ifadeleri tanıyoruz.',
    [
      { no: 'Bilgi Kutusu', soru: 'Arkadaş tanıtırken kullanılabilecek temel ifadeleri yazınız.',
        cevap: '<em>Das ist mein bester Freund.</em> · <em>Sie ist nett und freundlich.</em> · <em>Er hat kurze Haare.</em> · <em>Sie ist zwölf Jahre alt.</em>' },
    ]),
  kayit(11, 'Lektion 1: Freundschaft und persönliche Angaben',
    'Bu sayfada arkadaş tanıtımıyla ilgili soruları eşleştiriyor ve verilen sözcüklerle Almanca cümle kuruyoruz.',
    [
      { no: '1', soru: 'Eren ve Mustafa hakkındaki soruları uygun cevaplarla eşleştiriniz.',
        cevap: '<strong>Wie alt ist Mustafa?</strong> → Mustafa ist 12 Jahre alt. · <strong>Wer ist Erens bester Freund?</strong> → Erens bester Freund ist Mustafa. · <strong>Kommt Mustafa aus Deutschland?</strong> → Ja, er kommt aus Deutschland. · <strong>Was machen Eren und Mustafa zusammen?</strong> → Sie gehen zusammen ins Kino. · <strong>Ist Mustafa interessant und freundlich?</strong> → Nein, er ist sehr lustig und nett.',
        aciklama: '“Wer ist Erens beste Freundin?” sorusu verilen cevaplar arasında karşılıksız kalır.' },
      { no: '2', soru: 'Begüm hakkında verilen sözcüklerle cümleler kurunuz.',
        cevap: 'Meine beste Freundin ist Begüm. · Sie ist 12 Jahre alt. · Sie kommt aus Ankara. · Wir gehen zusammen ins Kino. · Begüm ist nett und freundlich.' },
      { no: '3-4', soru: 'En iyi arkadaşınızı kısa cümlelerle tanıtınız.',
        cevap: 'Örnek: <em>Mein bester Freund heißt Ali. Er ist zwölf Jahre alt. Er ist nett und hilfsbereit.</em>',
        ornekCevap: true },
    ]),
  kayit(12, 'Lektion 1: Äußeres Erscheinungsbild',
    'Saç, göz ve vücut özelliklerini anlatan sıfatları kişi tanımlarıyla eşleştiriyoruz.',
    [
      { no: '1', soru: 'Kişilerin saç özelliklerini verilen bilgilere göre eşleştiriniz.',
        cevap: 'Serkan: lange Haare · Melis: lockige Haare · Paul: kurze Haare · Lina: glatte, blonde Haare.' },
      { no: '2', soru: 'Kişileri dış görünüşlerini anlatan ifadelerle eşleştiriniz.',
        cevap: 'Peter: blond · Maria: brünett · Tim: sportlich · Pelin: schlank · Begüm: vollschlank.' },
    ]),
  kayit(13, 'Lektion 1: Adjektive und Satzbau',
    'Dış görünüş sıfatlarını cümlelerde kullanıyor ve sözcükleri doğru sıraya koyuyoruz.',
    [
      { no: '3', soru: 'Boşlukları uygun dış görünüş sıfatlarıyla tamamlayınız.',
        cevap: '<strong>klein</strong> · <strong>sportlich</strong> · <strong>kurze</strong> · <strong>dick</strong> · <strong>glatt</strong> · <strong>blau</strong> · <strong>schwarz</strong>.' },
      { no: '4', soru: 'Verilen sözcüklerle doğru cümleler oluşturunuz.',
        cevap: 'Ihre Haare sind kurz und blond. · Sie hat blaue Augen. · Mein Vater ist groß und schlank. · Er hat lockige, braune Haare. · Sie ist klein und brünett.' },
      { no: '5', soru: 'Kendinizi tanıtınız.',
        cevap: 'Örnek: <em>Hallo, ich heiße Deniz. Ich bin zwölf Jahre alt. Meine Haare sind braun. Meine Augen sind braun. Ich bin sportlich. Meine Hobbys sind lesen und Fußball spielen. Mein Lieblingsfach ist Deutsch.</em>',
        ornekCevap: true },
    ]),
  kayit(14, 'Lektion 1: Fragen und Antworten',
    'Yaş, görünüş ve kişilik hakkındaki soruları uygun cevaplarla eşleştiriyoruz.',
    [
      { no: '6', soru: 'Soruları cevaplarıyla eşleştiriniz.',
        cevap: '<strong>1 → b</strong> · <strong>2 → a</strong> · <strong>3 → d</strong> · <strong>4 → e</strong> · <strong>5 → c</strong>.' ,
        aciklama: 'Yanıtlar sırasıyla Semra’nın yaşı; erkek arkadaşın görünüşü; kız arkadaşın görünüşü; Semra’nın saç uzunluğu; kız arkadaşın neşeli olup olmadığı hakkındadır.' },
      { no: '7', soru: 'Kendinizi ve arkadaşınızı çizimle tanıtınız.',
        cevap: 'Örnek: <em>Das bin ich. Ich heiße Ece. Das ist meine beste Freundin Elif.</em>',
        ornekCevap: true },
    ]),
  kayit(15, 'Lektion 1: Charaktereigenschaften',
    'Karakter özelliklerini oluşturan harfleri sıralıyor ve bu sıfatlarla cümle kuruyoruz.',
    [
      { no: '1', soru: 'Karışık harflerden kişilik sıfatlarını bulunuz.',
        cevap: '<strong>freundlich</strong> · <strong>hilfsbereit</strong> · <strong>ehrlich</strong> · <strong>schüchtern</strong> · <strong>lustig</strong> · <strong>nett</strong>.',
        aciklama: 'Örnek cümle: <em>Meine Mutter ist immer freundlich.</em> Diğer sıfatlarla da kişi ve aile üyeleri hakkında benzer cümleler yazılabilir.' },
    ]),
  kayit(16, 'Lektion 1: Ein neuer Freund',
    'Diyalogdaki boşlukları arkadaşlık ve kişilik sıfatlarıyla tamamlıyoruz.',
    [
      { no: '2', soru: 'Diyalogda verilen sıfatları uygun boşluklara yerleştiriniz.',
        cevap: 'Du bist sehr <strong>hilfsbereit</strong> und <strong>freundlich</strong>. · Deine Hausaufgabe ist <strong>interessant</strong>. · Du bist <strong>lustig</strong>, oder? · Ja, du bist sehr <strong>nett</strong>.' },
    ]),
  kayit(17, 'Lektion 1: Dialog und Kreuzworträtsel',
    'Diyalogdan kişilik bilgilerini çıkarıyor ve bulmacadaki sıfatları listeliyoruz.',
    [
      { no: '3', soru: 'Diyalog hakkındaki soruları cevaplayınız.',
        cevap: 'Thomas ist nett und freundlich. · Die Hausaufgabe ist interessant. · Sandra ist sehr lustig. · Ja, Thomas und Sandra sind jetzt Freunde.' },
      { no: '4', soru: 'Bulmacada aranan karakter sıfatlarını yazınız.',
        cevap: 'Bulmacada bulunan sözcükler arasında <strong>schüchtern, geduldig, sympathisch, sportlich, lustig, hilfsbereit, freundlich, ehrlich, nett</strong> ve <strong>aktiv</strong> yer alır.' },
    ]),
  kayit(18, 'Lektion 1: Adjektive einsetzen',
    'Kısa durumları uygun karakter sıfatlarıyla eşleştiriyoruz.',
    [
      { no: '5', soru: 'Cümlelerdeki kişileri uygun sıfatlarla tanımlayınız.',
        cevap: 'İpek şaka yaptığı için <strong>lustig</strong>; Peter her gün spor yaptığı için <strong>sportlich</strong>; Herr Müller doğruyu söylediği için <strong>ehrlich</strong>; teyze sabırla açıkladığı için <strong>geduldig</strong>; Ezgi sevildiği için <strong>sympathisch</strong>; Kemal nazik olduğu için <strong>freundlich</strong>; “Bitte” ve “Danke” diyen kişiler <strong>respektvoll</strong>.' },
    ]),
  kayit(19, 'Lektion 1: Beste Freundin / bester Freund',
    'En iyi arkadaşınızı görünüşü ve karakteriyle anlatan kısa bir metin yazıyoruz.',
    [
      { no: '6', soru: 'Arkadaşınızı birkaç cümleyle tanıtınız.',
        cevap: 'Örnek: <em>Meine beste Freundin heißt Elif. Sie ist zwölf Jahre alt. Sie hat lange braune Haare und braune Augen. Sie ist freundlich, lustig und hilfsbereit. Wir hören gern Musik und gehen zusammen spazieren.</em>',
        ornekCevap: true },
    ]),
];
