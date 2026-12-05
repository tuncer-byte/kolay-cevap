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

export const almanca8Calisma53_60: CevapSayfasi[] = [
  kayit(53, 'Lektion 5: Leben in der Stadt und auf dem Land',
    'Şehir ve kırsal yaşamla ilgili sözcükleri çözüyor, karşıt sıfatları ve cümleleri tamamlıyoruz.',
    [
      { no: '1', soru: 'Karışık harflerden sözcükleri bulunuz.',
        cevap: '<ol><li>Bauer</li><li>Miete</li><li>Nachbar</li><li>Sonne</li><li>Verkehr</li><li>Natur</li><li>Luft</li><li>Berg</li><li>Wasser</li></ol>' },
      { no: '2', soru: 'Sıfatların zıt anlamlılarını yazınız.',
        cevap: '<ul><li>ruhig — laut</li><li>schwer — leicht</li><li>sauber — schmutzig</li><li>friedlich — stressig</li><li>langsam — schnell</li><li>einfach — schwierig</li></ul>' },
      { no: '3', soru: 'Cümleleri uygun sözcüklerle tamamlayınız.',
        cevap: '<ol><li>Der <strong>Bauer</strong> muss in der Natur viel arbeiten.</li><li>Das <strong>Dorf</strong> ist ruhig und schön.</li><li>Die <strong>Luft</strong> ist frisch und sauber.</li><li>Ich wohne in einer großen <strong>Stadt</strong>.</li><li>Der <strong>Baum</strong> ist grün und hoch.</li><li>Mein Vater hat eine neue <strong>Arbeit</strong> in Ankara.</li></ol>' },
    ]),
  kayit(54, 'Lektion 5: Stadt- und Landleben',
    'Görsellerdeki durumlara uygun sıfatları seçiyor ve yaşadığınız yer hakkında örnek cümleler kuruyoruz.',
    [
      { no: '4', soru: 'Görsellere göre doğru sıfatı seçiniz.',
        cevap: '<ol><li>stressig</li><li>langsam</li><li>friedlich</li><li>laut</li></ol>' },
      { no: '5', soru: 'Yaşadığınız yer hakkında 4–5 cümle yazınız.',
        cevap: 'Örnek: <em>Ich wohne in Ankara. Es gibt viele Häuser und Autos. Das Leben ist laut, aber interessant. Die Luft ist manchmal schmutzig. Trotzdem mag ich meine Stadt.</em>',
        ornekCevap: true },
    ]),
  kayit(55, 'Lektion 5: Meine Stadt und Komparativ',
    'Şehir veya köyünüzü tanıtıyor, sıfatların karşılaştırma biçimlerini kullanıyoruz.',
    [
      { no: '1–2', soru: 'Şehir/köy bilgilerini kendi yaşadığınız yere göre yazınız.',
        cevap: 'Yanıtlar yaşanılan yere göre değişir. Örnek: <em>Meine Stadt ist Ankara. Sie liegt im Zentrum von Türkiye. Das Wetter ist warm und die Stadt ist groß.</em>',
        ornekCevap: true },
      { no: '3', soru: 'Sıfatları karşılaştırma biçiminde tamamlayınız.',
        cevap: '<ol><li>lauter</li><li>größer</li><li>wärmer</li><li>schmutziger</li><li>teurer</li></ol>' },
    ]),
  kayit(56, 'Lektion 5: Unsere Umwelt schützen',
    'Çevreyle ilgili sözcükleri buluyor, çevre dostu davranışları seçiyor ve ifadeleri değerlendiriyoruz.',
    [
      { no: '1', soru: 'Karışık harflerden çevre sözcüklerini yazınız.',
        cevap: '<ol><li>Müll</li><li>Verschmutzung</li><li>Energie</li><li>Wind</li><li>Plastiktüte</li><li>Papier</li></ol>' },
      { no: '2', soru: 'Sorulara uygun çevre dostu yanıtı seçiniz.',
        cevap: '<ol><li>Wie kannst du Wasser sparen? — Ich dusche kurz.</li><li>Was kannst du in der Schule für die Umwelt machen? — Weniger Papier benutzen.</li><li>Was möchtest du für die Umwelt tun? — Bäume pflanzen.</li></ol>' },
      { no: '3', soru: 'Çevre ifadelerini doğru (R) veya yanlış (F) olarak işaretleyiniz.',
        cevap: '<ol><li>F</li><li>R</li><li>F</li><li>F</li><li>F</li></ol>' },
    ]),
  kayit(57, 'Lektion 5: Wörter zur Umwelt',
    'Şehir, doğa, çevre sorunları, sıfatlar ve fiillerle ilgili sözcükleri uygun sütunlara ayırıyoruz.',
    [
      { no: '4', soru: 'Sözcükleri doğru kategorilere yerleştiriniz.',
        cevap: '<ul><li><strong>Orte und Natur:</strong> Wasser, Stadt, Blume, Dorf, Baum, Sonne, Wald.</li><li><strong>Umweltprobleme und Schutz:</strong> Verschmutzung, Plastik, Müll, Energie.</li><li><strong>Adjektive:</strong> langsam, einfach, schwer, laut, stressig, schmutzig, ruhig, sauber.</li><li><strong>Verben:</strong> leben, helfen, trennen, vorstellen, recyceln, schützen, sparen.</li></ul>' },
    ]),
  kayit(58, 'Lektion 5: Umweltschutz und Wortsuche',
    'Çevreyi koruma davranışlarını başlıklarla eşleştiriyor ve harf bulmacasındaki sözcükleri buluyoruz.',
    [
      { no: '5', soru: 'Cümleleri uygun çevre başlığıyla eşleştiriniz.',
        cevap: '<ol><li>c — Energie sparen</li><li>a — Recycling</li><li>d — Wasser sparen</li><li>b — Umweltschutz</li></ol>' },
      { no: '6', soru: 'Harf bulmacasında bulunan sözcükleri yazınız.',
        cevap: '<strong>einfach, leicht, leise, frisch, schwer, friedlich, ruhig, sauber, schmutzig, laut, pflanzen, recyceln, trennen, schützen</strong>.' },
    ]),
  kayit(59, 'Lektion 5: Stadt und Land beschreiben',
    'Kırsal ve şehir yaşamını anlatan sıfatları seçiyor ve kısa metni doğru/yanlış olarak değerlendiriyoruz.',
    [
      { no: '7', soru: 'Ülke ve şehir yaşamına uygun üçer sıfat yazınız.',
        cevap: '<p><strong>Land:</strong> leise, friedlich, sauber.</p><p><strong>Stadt:</strong> laut, stressig, schmutzig.</p>' },
      { no: '8', soru: 'Başlığı ve metni okuyup doğru seçenekleri işaretleyiniz.',
        cevap: '<p>a) die Stadt und das Land</p><ol><li>F</li><li>R</li><li>R</li></ol>' },
    ]),
  kayit(60, 'Lektion 5: Stadt, Land und Umwelt',
    'Üç bilgilendirici metni uygun başlıklarla eşleştiriyor ve yaşadığınız yer hakkında kısa bir paragraf yazıyoruz.',
    [
      { no: '9', soru: 'Metinleri uygun başlıklarla eşleştiriniz.',
        cevap: '<ol><li>Leben auf dem Land</li><li>Leben in der Stadt</li><li>Unsere Umwelt schützen</li></ol>' },
      { no: '10', soru: 'Yaşadığınız yer, beğendikleriniz ve çevre sorunları hakkında altı cümle yazınız.',
        cevap: 'Örnek: <em>Ich wohne in einer Stadt. Meine Stadt ist groß und modern. Mir gefallen die Geschäfte und die Parks. Die Straßen sind manchmal laut. Es gibt viele Autos und die Luft ist nicht immer sauber. Wir sollen Müll trennen und die Umwelt schützen.</em>',
        ornekCevap: true },
    ]),
];
