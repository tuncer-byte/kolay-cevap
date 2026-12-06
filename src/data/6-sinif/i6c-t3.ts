import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const theme3: CevapSayfasi[] = [
  {
    slug: 'sayfa-25-31', sayfalar: Array.from({ length: 7 }, (_, i) => i + 25), guncelleme: G,
    konu: 'Personal Life: Appearance and personality',
    giris: 'Kişisel özellikler, giysiler, sahiplik bildirme ve karşılaştırma etkinliklerinin cevapları.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Descriptions and comparisons', sayfa: 25,
      sorular: [
        { no: '1-7', soru: 'Kişilik ve görünüş kelimelerini, Whose sorularını ve have got cümlelerini tamamlayınız.', cevap: '<p>Kişilik sıfatları: <strong>brilliant, clever, crazy, lazy, rude, social, polite, caring, patient, serious, helpful, tidy</strong>. Whose: b) <em>Whose purse is this?</em> c) <em>Whose tights are these?</em> d) <em>Whose coat is this?</em> e) <em>Whose dress is this?</em> f) <em>Whose scarf is this?</em> g) <em>Whose keys are these?</em> h) <em>Whose phone is that?</em></p><p>Örnek sıralama: <em>My brother has got a black swimsuit. We have got new trainers. My sister has got a lovely necklace. She has got an attractive bracelet.</em></p>' },
        { no: '8-9', soru: 'Sedef’in aile çizelgesine göre karşılaştırma yapınız.', cevap: 'a) shorter than b) taller than c) the tallest d) the shortest e) fatter than f) thinner than g) the thinnest h) the fattest i) older than j) younger than k) the oldest l) the youngest. Adjective forms: tall–taller–the tallest; handsome–more handsome–the most handsome; good–better–the best; bad–worse–the worst; hot–hotter–the hottest; cold–colder–the coldest; young–younger–the youngest; beautiful–more beautiful–the most beautiful; strong–stronger–the strongest; weak–weaker–the weakest.' },
        { no: '10-14', soru: 'Yeşim’in arkadaşları hakkındaki metni ve kişilik sıfatlarını cevaplayınız.', cevap: 'Metin kişilik özelliklerini anlatır. Doğru/yanlış: a) F b) T c) F d) F e) T f) F g) T h) F i) T j) T. Elif matematikte başarılı, düzenli ve yardımseverdir. İbrahim sosyal ve yaratıcıdır, bazen çılgın ya da ödevlerinde tembel olabilir. Zeynep ilgili, sabırlı ve yardımseverdir. Tanımlar: learns quickly–clever; unusual things–crazy; sociable–social; uses “please/thank you”–polite; thinks of others–caring; waits calmly–patient; acts alone–independent; not joking–serious; helps others–helpful; keeps things in order–tidy.' },
      ],
    }],
  },
  {
    slug: 'sayfa-32', sayfalar: [32], guncelleme: G,
    konu: 'Personal Life: Theme review',
    giris: 'Üçüncü temanın sahiplik, Whose ve karşılaştırma sorularının cevapları.',
    etkinlikler: [{
      tur: 'Review', baslik: 'Theme 3 answer key', sayfa: 32,
      sorular: [
        { no: '1-8', soru: 'Doğru seçeneği işaretleyiniz.', cevap: '<strong>1-b, 2-c, 3-b, 4-a, 5-b, 6-a, 7-c, 8-b.</strong>' },
      ],
    }],
  },
];
