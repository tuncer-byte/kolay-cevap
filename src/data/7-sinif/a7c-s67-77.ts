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

export const almanca7Calisma67_77: CevapSayfasi[] = [
  kayit(67, 'Lektion 6: Reiseziele',
    'Bu temada seyahat hazırlıklarını, turistik yerleri ve ulaşım araçlarını Almanca tanıtıp gezi planları yapıyoruz.',
    [
      { no: 'Bilgi Kutusu', soru: 'Seyahat ve ulaşım hakkında temel Almanca ifadeleri yazınız.',
        cevap: '<em>Wohin reist du?</em> · <em>Was nimmst du mit?</em> · <em>Ich packe meinen Koffer.</em> · <em>Wir fahren mit dem Auto.</em> · <em>Mein Lieblingsverkehrsmittel ist das Flugzeug.</em>' },
    ]),
  kayit(69, 'Lektion 6: Reisevorbereitungen',
    'Seyahatte kullanılan giysi ve eşyaları resimlerle eşleştiriyor, karışık harflerden sözcükleri buluyoruz.',
    [
      { no: '1', soru: 'Resimlerdeki seyahat eşyalarını Almanca adlarıyla eşleştiriniz.',
        cevap: 'T-shirt → <strong>das T-Shirt</strong> · sırt çantası → <strong>der Rucksack</strong> · elbise → <strong>das Kleid</strong> · güneş kremi → <strong>die Sonnencreme</strong> · mayo → <strong>der Badeanzug</strong> · pantolon → <strong>die Hose</strong>.' },
      { no: '2', soru: 'Karışık harfleri doğru sıraya koyunuz.',
        cevap: '<strong>das T-Shirt</strong> · <strong>der Rucksack</strong> · <strong>die Sonnencreme</strong> · <strong>der Badeanzug</strong>.' },
    ]),
  kayit(70, 'Lektion 6: Koffer packen',
    'Valizdeki eşyaları adlandırıyor ve Paul’ün Salzburg gezisi hakkındaki soruları cevaplıyoruz.',
    [
      { no: '3', soru: 'Valizde görülen eşyalardan altısını Almanca adlandırınız.',
        cevap: 'die Sonnencreme · der Badeanzug · die Hose · das T-Shirt · das Handtuch · die Sonnenbrille.' ,
        aciklama: 'Resimdeki eşyalar farklı şekilde adlandırılabilir; örneğin deniz gözlüğü için “die Schwimmbrille” de denebilir.' },
      { no: '4', soru: 'Paul’ün seyahati hakkındaki soruları cevaplayınız.',
        cevap: 'Paul reist am Wochenende nach <strong>Salzburg</strong>. · In Salzburg lebt seine Tante <strong>Anke</strong>. · Im Winter ist das Wetter <strong>sehr kalt</strong>. · Er nimmt zwei Pullis, eine Hose, einen Schal, Handschuhe und Winterstiefel mit. · In Salzburg spielt er im Schnee und besucht seine Tante.' },
    ]),
  kayit(71, 'Lektion 6: Reisegepäck und Reiseziele',
    'Seyahat eşyaları bulmacasını çözüyor ve Nina’nın gezi planını diyalogdan çıkarıyoruz.',
    [
      { no: '5', soru: 'Bulmacadaki seyahat eşyalarını yazınız.',
        cevap: 'T-Shirt · Rucksack · Sonnencreme · Badeanzug · Sonnenbrille · Hose · Kleid.' },
      { no: '6', soru: 'Nina’nın seyahati ve yanına aldıkları hakkında cevap veriniz.',
        cevap: 'Nina reist nach <strong>Marmaris</strong>. · Nein, sie fährt <strong>ans Meer</strong>, nicht in die Berge. · Sie nimmt T-Shirts, Kleidung, ihre Kamera, Sonnencreme, ihr Handy, ihr Ladegerät und ihren Badeanzug mit.' },
    ]),
  kayit(72, 'Lektion 6: Sehenswürdigkeiten',
    'Turistik yerleri resimlerden tanıyor ve karışık harfleri doğru sıraya koyuyoruz.',
    [
      { no: '1', soru: 'Resimlerdeki turistik yerleri uygun sözcüklerle eşleştiriniz.',
        cevap: 'Cami → <strong>die Moschee</strong> · saray → <strong>das Schloss</strong> · park → <strong>der Park</strong> · kilise → <strong>die Kirche</strong> · müze → <strong>das Museum</strong>.' },
      { no: '2', soru: 'Karışık harfleri düzenleyip sözcükleri yazınız.',
        cevap: '<strong>Park</strong> · <strong>Moschee</strong> · <strong>Museum</strong> · <strong>Kirche</strong> · <strong>Schloss</strong>.' },
    ]),
  kayit(73, 'Lektion 6: Haben und Sehenswürdigkeiten',
    '“Haben” fiilini geçmiş zamanda çekimliyor ve ziyaret edilen yerleri cümlelerde kullanıyoruz.',
    [
      { no: '3', soru: 'Boşlukları “haben” fiilinin uygun biçimiyle doldurunuz.',
        cevap: 'Ich <strong>habe</strong> am Montag die Cumhuriyet Meclisi besucht. · Die Schüler <strong>haben</strong> am Wochenende die Ayasofya-Moschee besucht. · Nurten <strong>hat</strong> die Cumhurbaşkanlığı Külliyesi besucht. · Du <strong>hast</strong> das Museum besucht.' },
    ]),
  kayit(74, 'Lektion 6: Akif in Baku',
    'Bakü’deki gezilecek yerleri ve Akif’in ziyaret zamanını kısa metinden buluyoruz.',
    [
      { no: '4', soru: 'Metne göre Bakü ve Akif’in gezisi hakkındaki soruları cevaplayınız.',
        cevap: 'Baku liegt in <strong>Aserbaidschan</strong>. · Akif hat Baku am <strong>Sonntag</strong> besucht. · Er hat das <strong>Nationalmuseum</strong> und den <strong>Nizami-Park</strong> besucht. · Der Nizami-Park ist <strong>sehr groß und wunderschön</strong>.' },
    ]),
  kayit(75, 'Lektion 6: Verkehrsmittel',
    'Ulaşım araçlarını adlarıyla eşleştiriyor ve karışık harfleri düzenliyoruz.',
    [
      { no: '1-2', soru: 'Resimlerdeki ulaşım araçlarını yazıp karışık sözcükleri düzeltiniz.',
        cevap: 'das Fahrrad · das Auto · das Flugzeug · der Bus · das Schiff · der Zug. <strong>Karışık harfler:</strong> das Schiff · der Zug · der Bus · das Flugzeug · das Auto.' },
    ]),
  kayit(76, 'Lektion 6: Verkehrsmittel im Bild',
    'Büyük resimdeki ulaşım araçlarını bulup Almanca isimlerini yazıyoruz.',
    [
      { no: '3', soru: 'Resimde gösterilen ulaşım araçlarını adlandırınız.',
        cevap: 'das Auto · das Flugzeug · das Schiff · das Fahrrad · der Bus · der Zug.' },
    ]),
  kayit(77, 'Lektion 6: Reisen und Verkehrsmittel',
    'Ulaşım aracı bulmacasını çözüyor ve resimlerdeki seyahat fiillerini doğru çekimliyoruz.',
    [
      { no: '4', soru: 'Bulmacada gizlenen altı ulaşım aracını yazınız.',
        cevap: 'Bus · Flugzeug · Fahrrad · Schiff · Auto · Zug.' },
      { no: '5', soru: 'Resimlere göre cümleleri uygun seyahat fiilleriyle tamamlayınız.',
        cevap: 'Ich <strong>fliege</strong> nach Istanbul. · Wir <strong>fahren</strong> nach Italien. · Mustafa <strong>fährt</strong> nach Sinop. · Die Kinder <strong>gehen</strong> in den Park.',
        aciklama: 'Verilen “reiten” fiili bu dört cümlede kullanılmayan fazladan sözcüktür.' },
    ]),
];
