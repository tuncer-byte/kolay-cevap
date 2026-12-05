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

export const almanca8Calisma33_40: CevapSayfasi[] = [
  kayit(33, 'Lektion 3: In der Küche',
    'Mutfak araçlarını görsellerle eşleştiriyor ve sözcük bulmacasını çözüyoruz.',
    [
      { no: '1–2', soru: 'Mutfak araçlarını görsellerle eşleştirip bulmacaya yazınız.',
        cevap: '<ul><li>1 der Löffel: b</li><li>2 der Topf: e</li><li>3 die Pfanne: f</li><li>4 der Ofen: c</li><li>5 das Schneidebrett: d</li><li>6 das Besteck: a</li></ul><p>Bulmaca: Topf, Löffel, Besteck, Ofen, Schneidebrett, Pfanne.</p>' },
    ]),
  kayit(34, 'Lektion 3: Küchengeräte',
    'Mutfak eşyalarının yazımını tamamlıyor ve cümlelerde doğru araçları seçiyoruz.',
    [
      { no: '3', soru: 'Karışık harflerden mutfak eşyalarını yazınız.',
        cevap: '<ol><li>Topf</li><li>Besteck</li><li>Löffel</li><li>Ofen</li><li>Schneidebrett</li><li>Pfanne</li></ol>' },
      { no: '4', soru: 'Cümleleri uygun mutfak eşyasıyla tamamlayınız.',
        cevap: '<ol><li>Topf</li><li>Pfanne</li><li>Schneidebrett</li><li>Ofen</li><li>Löffel</li><li>Besteck</li></ol>' },
    ]),
  kayit(35, 'Lektion 3: Lebensmittel und Zutaten',
    'Yiyecek sözcüklerini buluyor ve görsellerdeki yiyecekleri artikelleriyle adlandırıyoruz.',
    [
      { no: '1', soru: 'Bulmacadaki sekiz yiyecek sözcüğünü bulunuz.',
        cevap: '<strong>Paprika, Olive, Käse, Fisch, Tomate, Obst, Zwiebel, Öl</strong>.' },
      { no: '2', soru: 'Görsellerdeki yiyecekleri artikelleriyle yazınız.',
        cevap: '<ol><li>a) die Zwiebel</li><li>b) der Käse</li><li>c) die Tomate</li><li>d) das Öl</li><li>e) die Paprika</li><li>f) das Obst</li><li>g) die Olive</li><li>h) der Fisch</li></ol>' },
    ]),
  kayit(36, 'Lektion 3: Frische Lebensmittel',
    'Lara ve Leon’un konuşmasına göre yiyeceklerin tazeliği ve sağlıklılığı hakkındaki soruları cevaplıyoruz.',
    [
      { no: '3', soru: 'Metne göre soruları cevaplayınız.',
        cevap: '<ol><li>Ja, sie sind frisch.</li><li>Ja, die Pizza schmeckt lecker.</li><li>Nein, die Paprikas sind nicht frisch. Sie sind braun.</li><li>Ja, Käse ist gesund.</li><li>Nein, Lara findet Zwiebeln nicht lecker.</li></ol>' },
    ]),
  kayit(37, 'Lektion 3: Einkaufen und Mengenangaben',
    'Alışverişte kullanılan miktar sözcüklerini ve weil ile kurulan cümleleri tamamlıyoruz.',
    [
      { no: '1', soru: 'Eksik harfleri tamamlayınız.',
        cevap: '<ol><li>die Flasche</li><li>die Packung</li><li>das Kilogramm</li><li>der Liter</li><li>das Stück</li><li>die Dose</li></ol>' },
      { no: '2', soru: 'Miktarları uygun ölçü birimleriyle tamamlayınız.',
        cevap: '<ol><li>2 Kilo Tomaten</li><li>1 Liter Milch</li><li>500 Gramm Käse</li><li>1 Flasche Wasser</li><li>2 Packungen Nudeln</li></ol>' },
      { no: '3', soru: 'Cümleleri weil ile eşleştiriniz.',
        cevap: '<ol><li>Ich kaufe Tomaten, weil sie frisch sind.</li><li>Lara bleibt zu Hause, weil sie krank ist.</li><li>Wir backen Pizza, weil Pizza Papas Lieblingsessen ist.</li><li>Wir gehen zum Supermarkt, weil wir Milch kaufen sollen.</li><li>Ich esse keine Schokolade, weil sie nicht gesund ist.</li></ol>' },
    ]),
  kayit(38, 'Lektion 3: Ein Rezept kochen',
    'Yemek hazırlama fiillerini buluyor ve fiilleri özneye göre çekimliyoruz.',
    [
      { no: '1', soru: 'Bulmacadaki yemek hazırlama fiillerini yazınız.',
        cevap: '<strong>waschen, kochen, backen, braten, schälen, schneiden, rühren, mischen</strong>.' },
      { no: '2', soru: 'Cümlelerde fiilleri doğru biçimde kullanınız.',
        cevap: '<ol><li>Ich <strong>backe</strong> den Kuchen.</li><li>Wir <strong>braten</strong> die Kartoffeln in der Pfanne.</li><li>Er <strong>wäscht</strong> die Tomaten.</li><li>Sie <strong>kocht</strong> die Nudeln im Topf.</li><li>Du <strong>schneidest</strong> die Zwiebel.</li><li>Ich <strong>schäle</strong> die Kartoffeln.</li><li>Sie <strong>rührt</strong> die Soße.</li><li>Er <strong>mischt</strong> den Teig.</li></ol>' },
    ]),
  kayit(39, 'Lektion 3: Reihenfolge beim Kochen',
    'Tarif yönergelerinde zuerst, dann ve danach bağlaçlarını kullanıyoruz.',
    [
      { no: '3', soru: 'Bağlaçları uygun sıraya yerleştiriniz.',
        cevap: '<p><strong>Zuerst</strong> koche ich Wasser. <strong>Dann</strong> gebe ich die Nudeln ins Wasser. <strong>Danach</strong> mische ich die Soße.</p>' },
    ]),
  kayit(40, 'Lektion 3: Kochen und Imperativ',
    'Yemek yapma cümlelerini sıralıyor, diyalog ve emir kipindeki boşlukları tamamlıyoruz.',
    [
      { no: '4', soru: 'Sözcükleri doğru sıraya koyunuz.',
        cevap: '<ol><li>Ich wasche die Tomaten.</li><li>Du brätst die Kartoffeln.</li><li>Wir backen Kuchen.</li><li>Leon rührt den Teig.</li><li>Lara kocht die Nudeln.</li></ol>' },
      { no: '5', soru: 'Diyaloğu verilen sözcüklerle tamamlayınız.',
        cevap: '<ol><li>kochst</li><li>Pfanne</li><li>Pizza</li><li>Käse</li><li>Tomaten</li></ol>' },
      { no: '6', soru: 'Fiilleri emir kipinde yazınız.',
        cevap: '<ol><li>Schneide die Tomaten!</li><li>Stell die Milch!</li><li>Sei ruhig!</li><li>Schneide die Zwiebeln!</li><li>Back die Pizza!</li><li>Wasch das Gemüse!</li><li>Gib den Käse!</li><li>Rühr die Soße!</li></ol>' },
    ]),
];
