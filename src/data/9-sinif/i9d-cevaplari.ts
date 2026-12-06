import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (
  slug: string,
  sayfalar: number[],
  konu: string,
  cevap: string,
  ornekCevap = false,
): CevapSayfasi => ({
  slug,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `9. sınıf İngilizce ders kitabının ${sayfalar[0]}-${sayfalar[sayfalar.length - 1]}. sayfalarındaki seçili etkinliklerin cevapları.`,
  etkinlikler: [{
    tur: 'Cevap anahtarı',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Cevaplar',
      soru: konu,
      cevap,
      ...(ornekCevap ? { ornekCevap: true } : {}),
    }],
  }],
});

export const ingilizce9DersTekrar1 = [
  olustur(
    'sayfa-17-24',
    [17, 18, 19, 20, 21, 22, 23, 24],
    'Revision 1: Okul ve seyahat',
    '<strong>17. sayfa, 3.</strong> 1-assembly, 2-punctual, 3-participate, 4-student council, 5-library. ' +
      '<strong>18. sayfa, 6.</strong> 1-c, 2-e, 3-b, 4-a, 5-d. ' +
      '<strong>21. sayfa, 2.</strong> 1-b (the Tube), 2-c (Beijing), 3-d (İstanbul), 4-c (494 metres), 5-a (Italy). ' +
      '<strong>22. sayfa, okuma tablosu.</strong> Gamze: Barcelona; sınıf arkadaşlarıyla kültür projesi, Las Ramblas ve Park Güell gezisi, metro ve yürüyüş; paella ve Cacaolat. Faris: Tokyo; ablasıyla Shibuya ve Harajuku gezisi, tren ve yürüyüş; sushi ve matcha dondurması. ' +
      '<strong>24. sayfa, eşleştirme.</strong> 1-b, 2-c, 3-a. Oliver sırasıyla Buzul Çağı’na, volkanik patlamaların olduğu döneme ve Mars’taki geleceğe gider.',
    true,
  ),
  olustur(
    'sayfa-25-32',
    [25, 26, 27, 28, 29, 30, 31, 32],
    'Revision 2: Okul, kültür ve gelecek',
    '<strong>26. sayfa, 7.</strong> 1-VR başlıkları kullanılır. 2-Platformlar dosya paylaşmayı ve birlikte çalışmayı kolaylaştırır. 3-Robotik, münazara ve çevre kulüpleri. 4-Danışmanlar ve sınav öncesi atölyeler destek sağlar. 5-“It’s a marathon, not a sprint!” ve “One step at a time.” ' +
      '<strong>28. sayfa.</strong> 13-b. 14: 1-sağlıklı yaşam tarzı sayesinde; 2-doktor; 3-mimarlık projeleri tasarlamak için; 4-dinlenip enerjisini toplamasını. ' +
      '<strong>29. sayfa, 3.</strong> 1-g, 2-d, 3-f, 4-a, 5-e, 6-b. ' +
      '<strong>30. sayfa.</strong> Özet-c. Doğru/yanlış: T, F, F, F, T. ' +
      '<strong>32. sayfa, 15.</strong> T, F, T, F, T, T. ' +
      '<strong>32. sayfa, 17.</strong> Paragraf eşleştirmesi: 1-b, 2-c, 3-a.',
    true,
  ),
];

export const ingilizce9DersTema1 = [
  olustur(
    'sayfa-33-46',
    [33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46],
    'Revision ve Theme 1: School Life & Education',
    '<strong>45. sayfa, 2.</strong> 1-a, 2-b, 3-c, 4-d. ' +
      '<strong>46. sayfa, fiil biçimleri.</strong> a) starts / is beginning; b) am joining / take; c) study / are preparing. ' +
      '<strong>46. sayfa, uygun modal örnekleri.</strong> a) must; b) May; c) should. ' +
      '<strong>Örnek sunum:</strong> <em>At my school, we celebrate Republic Day with a ceremony. Students usually prepare songs and folk dances. This year, we are also organising a photo exhibition. Everyone can take part, and students must respect each other during the event.</em>',
    true,
  ),
];

export const ingilizce9DersTema2 = [
  olustur(
    'sayfa-47-60',
    [47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60],
    'Theme 2: Classroom Life & Learning',
    '<strong>59. sayfa, 2.</strong> 1-a, 2-b, 3-d, 4-c. ' +
      '<strong>60. sayfa, fiil biçimleri.</strong> a) starts / begins; b) am working / am meeting; c) always forgets / always makes. ' +
      '<strong>Örnek ideal sınıf:</strong> <em>My ideal classroom has flexible desks, a smart board and a quiet reading corner. We work in groups and use digital tools for projects. Our lessons start at nine, but tomorrow’s presentation begins earlier. I am meeting my project group after school.</em> ' +
      '<strong>Not:</strong> “always” ile kurulan cümle, tekrarlanan davranıştan duyulan rahatsızlığı da anlatabilir.',
    true,
  ),
];

export const ingilizce9DersTema3 = [
  olustur(
    'sayfa-61-74',
    [61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74],
    'Theme 3: Personal Life & Well-Being',
    '<strong>73. sayfa, 2.</strong> 1-d, 2-c, 3-a, 4-b. ' +
      '<strong>74. sayfa, used to / would / could.</strong> a) could; b) would; c) used to. ' +
      '<strong>Örnek günlük:</strong> <em>I used to study for hours without taking a break. Now I go for a short walk and talk to my friends when I feel stressed. Yesterday, I was feeling tired, so I stopped studying and rested. Taking care of my mind helps me feel balanced.</em> ' +
      '<strong>Etiket sorusu örneği:</strong> You talked to your therapist, didn’t you?',
    true,
  ),
];

export const ingilizce9DersTema4 = [
  olustur(
    'sayfa-75-88',
    [75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88],
    'Theme 4: Family Life & Home',
    '<strong>87. sayfa, 2.</strong> 1-b, 2-a, 3-c, 4-d. <strong>87. sayfa, olay sırası.</strong> b, d, c, a. ' +
      '<strong>88. sayfa, fiil biçimleri.</strong> a) have lived / have been living; b) have known; c) finished; d) have been helping. ' +
      '<strong>88. sayfa, dönüşlü zamirler.</strong> a) himself; b) themselves. ' +
      '<strong>Örnek uzlaşma:</strong> <em>We have been arguing about the chores lately, haven’t we? Let’s make a weekly schedule. We can share the work and spend more time together.</em>',
    true,
  ),
];

export const ingilizce9DersTema5 = [
  olustur(
    'sayfa-89-102',
    [89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102],
    'Theme 5: Life in the Neighbourhood, City & Social Life',
    '<strong>101. sayfa, 2.</strong> 1-a, 2-d, 3-b, 4-c. ' +
      '<strong>102. sayfa, will / be going to.</strong> a) is going to create; b) will become; c) are going to visit; d) will introduce. ' +
      '<strong>Bağlaç örnekleri:</strong> <em>Although the flat is small, it is comfortable. The city has added bike lanes because traffic is heavy, so more people can cycle safely.</em> ' +
      '<strong>Örnek görüş:</strong> <em>Our neighbourhood will become greener if the council plants more trees. We are going to use public transport this weekend.</em>',
    true,
  ),
];

export const ingilizce9DersTema6 = [
  olustur(
    'sayfa-103-116',
    [103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116],
    'Theme 6: Life in the World & Culture',
    '<strong>115. sayfa, 2.</strong> 1-a, 2-c, 3-b, 4-d. ' +
      '<strong>116. sayfa, modals.</strong> a) might; b) don’t have to; c) need to; d) can’t. ' +
      '<strong>Örnek kültür portfolyosu:</strong> <em>Türkiye connects with the world through food, music and sport. People enjoy dishes such as kebabs and baklava, while Turkish athletes and artists meet international audiences. Globalisation makes cultural exchange easier, but traditions should also be respected.</em>',
    true,
  ),
];

export const ingilizce9DersTema7 = [
  olustur(
    'sayfa-117-130',
    [117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130],
    'Theme 7: Life in Nature & Global Problems',
    '<strong>129. sayfa, 2.</strong> 1-d, 2-a, 3-b, 4-c. ' +
      '<strong>130. sayfa, kelimeler.</strong> a) device; b) forecast. ' +
      '<strong>Relative clause örnekleri.</strong> <em>An early-warning device that detects ground movement can save lives. Researchers, who analyse satellite data, can forecast some natural disasters.</em> ' +
      '<strong>Örnek çözüm önerisi:</strong> <em>During floods, warning systems can send alerts to residents. Rescue teams can use drones to find people, while communities prepare safe routes and emergency supplies.</em>',
    true,
  ),
];

export const ingilizce9DersTema8 = [
  olustur(
    'sayfa-131-144',
    [131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144],
    'Theme 8: Life in the Universe & The Future',
    '<strong>143. sayfa, 2.</strong> 1-c, 2-d. ' +
      '<strong>144. sayfa, örnek koşul cümleleri.</strong> a) If people protect the Earth, the world becomes safer. b) If scientists find water on Mars, humans will consider living there. c) If I had the chance, I would work on space technology. ' +
      '<strong>Koşul türleri.</strong> Zero: present simple + present simple; First: present simple + will + fiil; Second: past simple + would/could + fiil. ' +
      '<strong>Wish örnekleri.</strong> Şimdiki dilek: <em>I wish I were an astronaut.</em> Gelecekle ilgili istek: <em>I wish scientists would share their discoveries.</em> Geçmiş pişmanlığı: <em>I wish we had protected the planet earlier.</em>',
    true,
  ),
];
