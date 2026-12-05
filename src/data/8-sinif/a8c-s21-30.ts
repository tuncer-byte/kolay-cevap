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

export const almanca8Calisma21_30: CevapSayfasi[] = [
  kayit(21, 'Lektion 2: Monate und Geburtstage',
    'Ay adlarını sıralıyor ve kişilerin doğum aylarını cümlelerle belirtiyoruz.',
    [
      { no: '1–3', soru: 'Ay adlarını bulunuz, sıralayınız ve doğum günü cümlelerini tamamlayınız.',
        cevap: '<p>Aylar: Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember.</p><ul><li>Aycan hat im September Geburtstag.</li><li>Mert hat im August Geburtstag.</li><li>Sude hat im Dezember Geburtstag.</li><li>Taner hat im November Geburtstag.</li><li>Umut hat im Mai Geburtstag.</li><li>Sedat hat im April Geburtstag.</li></ul>' },
    ]),
  kayit(22, 'Lektion 2: Ordinalzahlen und Geburtstage',
    'Sıra sayılarını rakamla yazıyor ve doğum günü tarihlerini kişilerle eşleştiriyoruz.',
    [
      { no: '4', soru: 'Sıra sayılarını rakamla yazınız.',
        cevap: '<ol><li>a 5.</li><li>b 19.</li><li>c 11.</li><li>d 10.</li><li>e 9.</li><li>f 8.</li><li>g 1.</li><li>h 12.</li><li>i 13.</li><li>j 6.</li><li>k 17.</li><li>l 15.</li><li>m 4.</li><li>n 2.</li><li>o 23.</li><li>p 3.</li><li>q 14.</li><li>r 7.</li><li>s 20.</li><li>t 16.</li><li>u 18.</li><li>v 21.</li><li>w 22.</li></ol>' },
      { no: '5', soru: 'Doğum günü ifadelerini kişilerle eşleştiriniz.',
        cevap: '<ul><li>1 Selim: e — Er hat am ersten Oktober Geburtstag.</li><li>2 Sude: b — Sie hat am fünfzehnten Januar Geburtstag.</li><li>3 Nuray: d — Sie hat am dreißigsten April Geburtstag.</li><li>4 Efe: f — Er hat am dritten Dezember Geburtstag.</li></ul><p>a ve c kullanılmayan ifadelerdir.</p>' },
    ]),
  kayit(23, 'Lektion 2: Possessivartikel',
    'Eril ve dişil kişiler için sein/seine ve ihr/ihre iyelik sözcüklerini tamamlıyoruz.',
    [
      { no: '6', soru: 'Nesneleri sein/seine veya ihr/ihre ile cümlede kullanınız.',
        cevap: '<p><strong>Er:</strong> sein Geburtstag, sein Laptop, sein Heft, seine Brille, seine Pizza, sein Garten, sein Auto.</p><p><strong>Sie:</strong> ihre Tasche, ihr Klassenzimmer, ihr Computer, ihr Buch.</p>' },
    ]),
  kayit(24, 'Lektion 2: Einladungskarte',
    'Verilen bilgilerle Leo için Almanca doğum günü davetiyesi yazıyoruz.',
    [
      { no: '7', soru: 'Leo’nun doğum günü için davetiye hazırlayınız.',
        cevap: '<strong>Wir feiern meinen Geburtstag am siebten April im Café Linden. Komm bitte zu meiner Geburtstagsparty und feiere mit. Viele Grüße, Leo.</strong>',
        ornekCevap: true },
    ]),
  kayit(25, 'Lektion 2: Feste und Daten',
    'Bayram sözcüklerini doğru sıraya koyup millî bayramların tarihlerini yazıyoruz.',
    [
      { no: '1', soru: 'Sözcükleri doğru sıraya koyarak cümleleri oluşturunuz.',
        cevap: '<ol><li>Wir feiern das Kinderfest im April.</li><li>Wir besuchen im Opferfest die Familie.</li><li>Man feiert das Republikfest am neunundzwanzigsten Oktober.</li><li>Die Kinder bekommen im Zuckerfest Süßigkeiten.</li><li>Anna hat im Juli Geburtstag.</li></ol>' },
      { no: '2', soru: 'Bayramların tarihlerini yazınız.',
        cevap: '<ul><li>Kinderfest: am dreiundzwanzigsten April.</li><li>Jugendfest: am neunzehnten Mai.</li><li>Siegesfest: am dreißigsten August.</li><li>Republikfest: am neunundzwanzigsten Oktober.</li></ul><p>Am dreizehnten April kullanılmayan tarihtir.</p>' },
    ]),
  kayit(26, 'Lektion 2: Feste mit man',
    'man öznesiyle kurulan bayram cümlelerini yeniden yazıyoruz.',
    [
      { no: '3', soru: 'Cümleleri bayramı özne yaparak yeniden yazınız.',
        cevap: '<ol><li>Das Kinderfest feiert man am 23. April.</li><li>Das Jugendfest feiert man am 19. Mai.</li><li>Das Siegesfest feiert man am 30. August.</li><li>Das Republikfest feiert man am 29. Oktober.</li><li>Den Muttertag feiert man im Mai.</li><li>Den Vatertag feiert man im Juni.</li></ol>' },
    ]),
  kayit(27, 'Lektion 2: Feiertage im Kalender',
    'Arkadaşlarınızın ve aile üyelerinizin doğum günlerini takvime yerleştiriniz.',
    [
      { no: '4', soru: 'Doğum günlerini ve bayramları takvime yazınız.',
        cevap: 'Bu etkinlik kişisel bilgilere göre değişir. Örnek: <strong>Yavuz hat am zehnten Mai Geburtstag. Meine Mutter hat am fünften Januar Geburtstag. Das Kinderfest ist am dreiundzwanzigsten April.</strong>',
        ornekCevap: true },
    ]),
  kayit(28, 'Lektion 2: Traditionen zum Fest',
    'Bayram geleneklerini gösteren görselleri uygun ifadelerle eşleştiriyoruz.',
    [
      { no: '5', soru: 'Gelenek sözcüklerini görsellerle eşleştiriniz.',
        cevap: '<ul><li>a) zusammen essen: 6</li><li>b) Taschengeld geben: 5</li><li>c) Baklava essen: 3</li><li>d) in die Moschee gehen: 1</li><li>e) Süßigkeiten geben: 2</li><li>f) Hände küssen: 4</li></ul><p>g) Opferfest feiern için eşleşen görsel yoktur.</p>' },
    ]),
  kayit(29, 'Lektion 2: Glückwünsche',
    'Özel günlerle uygun kutlama mesajlarını eşleştiriyoruz.',
    [
      { no: '6', soru: 'Kutlama ifadelerini durumlarla eşleştiriniz.',
        cevap: '<ul><li>1 Ezgi und Alp heiraten: b — Alles Gute zur Hochzeit!</li><li>2 Ramadanfest: e — Frohes Ramadanfest!</li><li>3 Eylül hat Geburtstag: a — Alles Gute zum Geburtstag!</li><li>4 Schulabschluss: d — Viel Spaß beim Feiern!</li></ul><p>c — Frohes Opferfest! burada kullanılmaz.</p>' },
    ]),
  kayit(30, 'Lektion 2: Traditionen in Türkiye',
    'Aydın, Rize ve Mardin’e ait gelenekleri şehir özellikleriyle tabloya aktarıyoruz.',
    [
      { no: '1', soru: 'Metinlerdeki bilgileri tabloya yerleştiriniz.',
        cevap: '<ul><li><strong>Aydın:</strong> İçecekler: türkischer Kaffee; dans: Zeybek; müzik: Saz; yiyecekler: Lokum; özellikler: klein, schön, freundlich.</li><li><strong>Rize:</strong> içecek: Tee; dans: Horon; müzik/çalgı: laute, fröhliche Musik mit Kemençe; özellikler: grün, schön.</li><li><strong>Mardin:</strong> içecekler: Tee, Mırra; dans: Halay; çalgılar: Trommel, Zurna; yiyecekler: Zerde, Künefe; özellikler: alt, schön, vielfältig.</li></ul>' },
    ]),
];
