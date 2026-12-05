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

export const almanca7Calisma21_32: CevapSayfasi[] = [
  kayit(21, 'Lektion 2: Essen und Trinken',
    'Bu temada yiyecek ve içecek adlarını, beğeni bildirmeyi ve nazikçe sipariş vermeyi çalışıyoruz.',
    [
      { no: 'Bilgi Kutusu', soru: 'Yiyecek ve içecek tercihleri Almanca nasıl ifade edilir?',
        cevap: '<em>Was isst/trinkst du gern?</em> (Ne yemeyi/içmeyi seversin?) · <em>Ich mag keinen Kaffee.</em> (Kahve sevmem.) · <em>Was möchtest du essen?</em> (Ne yemek istersin?) · <em>Ich möchte eine Suppe.</em> (Bir çorba istiyorum.) · <em>Guten Appetit!</em> (Afiyet olsun!)' },
    ]),
  kayit(23, 'Lektion 2: Lebensmittel',
    'Yiyecek bulmacasındaki sözcükleri buluyor ve meyve-sebzeleri adlarıyla eşleştiriyoruz.',
    [
      { no: '1-2', soru: 'Bulmacadaki yiyecekleri ve resimlerdeki ürünlerin Almanca adlarını yazınız.',
        cevap: '<strong>Wortsuche:</strong> Kartoffel, Ananas, Banane, Orange, Tomate, Gurke, Apfel, Erdbeere, Brokkoli, Paprika. <strong>Resim sırası:</strong> Paprika, Brokkoli, Kartoffel, Tomate, Gurke, Erdbeere, Ananas, Orange, Apfel, Banane.' },
    ]),
  kayit(24, 'Lektion 2: Singular und Plural',
    'Resimlerdeki yiyeceklerin tekil ve çoğul adlarını, artikelleriyle birlikte tamamlıyoruz.',
    [
      { no: '3', soru: 'Resimlerde görülen yiyecekleri tekil ve çoğul hâle getiriniz.',
        cevap: 'Äpfel: <em>einen Apfel</em> / <em>Äpfel</em> · Erdbeeren: <em>eine Erdbeere</em> / <em>Erdbeeren</em> · Orangen: <em>eine Orange</em> / <em>Orangen</em> · Ananas: <em>eine Ananas</em> / <em>Ananas</em> · Kartoffeln: <em>eine Kartoffel</em> / <em>Kartoffeln</em> · Brokkoli: <em>Brokkoli</em> / <em>Brokkoli</em> · Paprika: <em>eine Paprika</em> / <em>Paprika</em> · Tomaten: <em>eine Tomate</em> / <em>Tomaten</em> · Gurken: <em>eine Gurke</em> / <em>Gurken</em>.' },
    ]),
  kayit(25, 'Lektion 2: Möchten, essen und mögen',
    '“Möchten” ve “essen” fiillerini özneye göre çekimliyoruz.',
    [
      { no: '4', soru: 'Cümlelerde doğru fiil biçimini seçiniz.',
        cevap: '<strong>a)</strong> Ich möchte Obst. · <strong>b)</strong> Möchtest du Brokkoli? · <strong>c)</strong> Wir möchten Banane essen. · <strong>d)</strong> Isst du gern Tomate? · <strong>e)</strong> Wir essen Kartoffeln gern. · <strong>f)</strong> Ich esse Gemüse gern. · <strong>g)</strong> Was möchtest du essen? · <strong>h)</strong> Mein Bruder isst gern Apfel und Orange.' },
    ]),
  kayit(26, 'Lektion 2: Gemüse und Obst',
    'Sebze ve meyve adlarını resimlerden seçip Almanca yazıyoruz.',
    [
      { no: '5-6', soru: 'Beş sebze ve beş meyve adı yazınız.',
        cevap: '<strong>Gemüse:</strong> Tomate, Gurke, Paprika, Kartoffel, Brokkoli. <strong>Obst:</strong> Apfel, Banane, Orange, Erdbeere, Ananas.',
        ornekCevap: true },
    ]),
  kayit(27, 'Lektion 2: Getränke und Verben',
    'İçecekleri artikelleriyle tanıyor, “essen” ve “trinken” fiillerini yiyecek-içeceklerle kullanıyoruz.',
    [
      { no: '1', soru: 'Resimlerdeki içecekleri artikelleriyle adlandırınız.',
        cevap: 'die Milch · das Wasser · das Mineralwasser · der Orangensaft · der Apfelsaft · der Ananassaft · der Kakao · der Tee · der Kaffee.' },
      { no: '2', soru: 'Tablodaki boşlukları doğru fiil ve yiyecek-içecek sözcükleriyle doldurunuz.',
        cevap: '<strong>Essen:</strong> Ich esse eine Banane. · Du isst einen Apfel. · Er isst eine Paprika. · Wir essen vier Orangen. · Ihr esst eine Tomate. · Sie essen gern Kartoffeln. <strong>Trinken:</strong> Ich trinke ein Glas Wasser. · Du trinkst ein Glas Orangensaft. · Sie trinkt eine Tasse Tee. · Wir trinken eine Flasche Apfelsaft. · Ihr trinkt zwei Tassen Kaffee. · Sie trinken gern Milch.' },
    ]),
  kayit(28, 'Lektion 2: Frühstück und Einkaufsliste',
    'Kahvaltı yiyeceklerini buluyor ve resimli miktarlara göre alışveriş listesi hazırlıyoruz.',
    [
      { no: '1', soru: 'Kahvaltıyla ilgili bulmacadaki sözcükleri yazınız.',
        cevap: 'Marmelade · Kaffee · Simit · Käse · Butter · Brot · Ei · Milch · Tee · Orangensaft.' },
      { no: '2', soru: 'Resimlerdeki miktar ve ürünleri bir alışveriş listesine dönüştürünüz.',
        cevap: 'Örnek liste: ½ Kilo Käse · 10 Eier · 5 Äpfel · eine Flasche Wasser · 2 Gurken · ein Stück Butter · ein Stück Brot · eine Flasche Saft · ein Glas Marmelade · 4 Donuts.',
        ornekCevap: true },
    ]),
  kayit(29, 'Lektion 2: Was möchtest du essen?',
    'Yemek resimlerini kullanarak kişilerin ne yemek ve içmek istediklerini cümlelerle yazıyoruz.',
    [
      { no: '3', soru: 'Resimlere göre Ömer, grup arkadaşları ve diğer kişilerin siparişlerini yazınız.',
        cevap: 'Ömer möchte Suppe und Brot essen. Er möchte Wasser trinken. · Wir möchten Spaghetti und Salat essen. Wir möchten Milch trinken. · İpek und Sabine möchten Pizza und Pommes essen. Sie möchten Kakao trinken. · Ihr möchtet Pommes und Salat essen. Ihr möchtet Ananassaft trinken. · Ich möchte Salat und Fisch essen. Ich möchte Orangensaft trinken.' },
    ]),
  kayit(30, 'Lektion 2: Lieblingsgetränk',
    'Sevdiğimiz ve sevmediğimiz içecekleri, kişisel tercihlere uygun cümlelerle ifade ediyoruz.',
    [
      { no: '1-2', soru: 'Sevdiğiniz içecekleri yazıp en sevdiğiniz içeceği belirtiniz.',
        cevap: 'Örnek: <em>Ich trinke gern Wasser und Orangensaft. Ich trinke nicht gern Kaffee. Mein Lieblingsgetränk ist Tee.</em>',
        ornekCevap: true },
    ]),
  kayit(31, 'Lektion 2: Lieblingsessen',
    'Yemek tercihleriyle ilgili olumlu ve olumsuz cümleler kuruyoruz.',
    [
      { no: '3-4', soru: 'Sevdiğiniz ve sevmediğiniz yemekleri yazınız.',
        cevap: 'Örnek: <em>Ich esse gern Pizza und Nudeln. Ich esse nicht gern Suppe. Mein Lieblingsessen ist Mantı.</em>',
        ornekCevap: true },
    ]),
  kayit(32, 'Lektion 2: Mögen und Lebensmittel',
    '“Mögen” fiilini öznelere göre çekimliyor ve yiyecek gruplarından örnekler veriyoruz.',
    [
      { no: '5', soru: '“Mögen” fiilini verilen öznelere göre tamamlayınız.',
        cevap: 'Martina <strong>mag</strong> Pommes. · Du <strong>magst</strong> … · Wir <strong>mögen</strong> … · Kinder <strong>mögen</strong> … · Antonio und Marita <strong>mögen</strong> … · Ich <strong>mag</strong> … .',
        aciklama: 'Nesneler/yiyecekler öğrencinin tercihine göre değişebilir.' },
      { no: '6', soru: 'Her yiyecek grubuna beş örnek yazınız.',
        cevap: '<strong>Obst:</strong> Apfel, Banane, Orange, Ananas, Erdbeere. <strong>Gemüse:</strong> Tomate, Gurke, Paprika, Kartoffel, Brokkoli. <strong>Getränke:</strong> Wasser, Tee, Kaffee, Milch, Orangensaft. <strong>Essen/Speise:</strong> Pizza, Suppe, Salat, Spaghetti, Pommes.',
        ornekCevap: true },
    ]),
];
