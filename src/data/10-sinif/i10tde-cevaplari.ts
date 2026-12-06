import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (sayfalar: number[], konu: string, cevap: string): CevapSayfasi => ({
  slug: `sayfa-${sayfalar[0]}-${sayfalar[sayfalar.length - 1]}`,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `10. sınıf Türk Dili ve Edebiyatı ders kitabı ${konu} sayfa cevapları ve konu özeti.`,
  konuOzeti: [konu],
  etkinlikler: [{
    tur: 'Ders kitabı çalışmaları',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Etkinlikler',
      soru: `${konu} bölümündeki okuma, inceleme ve anlatma çalışmaları`,
      cevap,
      ornekCevap: true,
    }],
  }],
});

export const turkDiliEdebiyati10Temalari: CevapSayfasi[][] = [
  [
    olustur(
      [17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38],
      'Sözün Ezgisi - Koşuk',
      'Koşuk, İslamiyet öncesi Türk sözlü edebiyatında kopuz eşliğinde söylenen şiir türlerindendir. Genellikle dörtlüklerle, hece ölçüsüyle ve doğa, yiğitlik, aşk gibi konularla ilişkilendirilir. Metinde doğa ve insan arasındaki bağ, dönem yaşamına ilişkin ipuçları ve ahenk unsurları birlikte incelenir. Kafiye, tekrar, ölçü ve ses yinelemeleri şiirin ritmini oluşturur. Koşuk ile koşma karşılaştırılırken dönem, söyleyiş, ölçü, nazım birimi ve içerik ölçütleri kullanılır.',
    ),
    olustur(
      [42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62],
      'Sözün Ezgisi - Turnalar Türküsü',
      'Turnalar türküsünde ayrılık ve özlem duyguları, turna imgesi ve ezgiyle birlikte değerlendirilir. Turna; haber taşıma, uzaklara ulaşma ve kavuşma isteğiyle ilişkilendirilebilir. Türkü ile koşuk karşılaştırmasında sözlü gelenek, nazım birimi, ölçü, tekrarlar, ezgi ve dönemin özellikleri ele alınır. Şiir dinletisi hazırlanırken metnin duygu tonu, vurgu, durak ve ses uyumu gözetilir.',
    ),
    olustur(
      [63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83],
      'Sözün Ezgisi - Mercan Kız Masalı',
      'Mercan Kız, olağanüstü olay ve dönüşümlerin yer aldığı bir halk masalıdır. Testi, selvi ağacı, güvercin, saray ve kırk gün kırk gece gibi motifler masal atmosferi kurar. Masalın yapı bölümleri döşeme, serim, düğüm, çözüm ve dilek olarak sıralanır. Deyimler anlatımı canlılaştırır; örneğin “bir dediğini iki etmemek” her isteğini yerine getirmek, “düşmek peşine” izlemek anlamındadır. Film şeridi ya da yeniden yazma çalışmalarında olayların sırası ve karakterlerin amaçları korunur; alternatif sonlar örnek cevaptır.',
    ),
  ],
  [
    olustur(
      [92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111],
      'Kelimelerin Ritmi - Gazel',
      'Gazel, divan şiirinde çoğunlukla aşk, güzellik ve ayrılık konularını işleyen nazım biçimidir. Beyitlerle kurulur; ilk beyitte dizeler kendi arasında, sonraki beyitlerde ikinci dizeler ilk beyitle uyaklanır. “Döne döne” redifi şiire ses ve anlam sürekliliği kazandırır. Gazelde mazmunlar, söyleyici ile sevgili arasındaki ilişki, aruz ritmi ve imge dünyası metin içi örneklerle açıklanır.',
    ),
    olustur(
      [114, 115, 116, 117, 118, 119, 120, 121, 122, 123],
      'Kelimelerin Ritmi - Kaldırımlar',
      '“Kaldırımlar” şiirinde gece, yalnızlık ve tedirginlik duyguları öne çıkar. Kaldırımların kişileştirilmesi, söyleyicinin yalnızlığını ve şehirle kurduğu bağı görünür kılar. Tekrarlar ve ahenk, şiirin karanlık atmosferini güçlendirir. Gazelle karşılaştırmada nazım biçimi, dönem, dil, imge, ölçü ve duygu yönleri ayrıştırılır; yorumlar şiirden seçilen kanıtlarla desteklenir.',
    ),
    olustur(
      [124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153],
      'Kelimelerin Ritmi - Yazma, Söyleşi ve Podcast',
      'Öğretici metni edebî metne dönüştürürken bilgi korunur; anlatım, imge, duygu ve söz sanatlarıyla zenginleştirilir. Söyleşi hazırlığında konu ve amaç belirlenir, açık uçlu sorular hazırlanır, cevaplar dikkatle dinlenir ve konuşmacının sözleri bağlamı bozulmadan aktarılır. Podcast için kısa bir giriş, ana bölüm ve sonuç planlanır; ses düzeyi, akıcılık ve kaynak güvenilirliği kontrol edilir. Ölçme soruları gazel, saf şiir, söyleşi ve anlatım özelliklerini kapsar.',
    ),
  ],
  [
    olustur(
      [160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183],
      'Dünden Bugüne - Oğuz Kağan Destanı',
      'Oğuz Kağan Destanı’nda kahramanın doğumu, gergedanla mücadelesi, seferleri ve ülkeyi oğulları arasında paylaştırması anlatılır. Oğuz’un halkını koruması cesaret, sorumluluk ve liderlik; beylerin yardımlaşması dayanışma değerlerini gösterir. Gök, güneş, bozkurt, yay ve kalkan gibi unsurlar dönemin inanç ve kültür dünyasını yansıtır. Beylere ad verilirken yaptıkları iş veya belirgin özellikleri dikkate alınır. Destanlarda olağanüstülük, millî hafıza ve sözlü anlatım geleneği önemlidir.',
    ),
    olustur(
      [187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209],
      'Dünden Bugüne - Harnâme',
      'Harnâme, Şeyhî’nin hiciv yönü güçlü mesnevisidir. Eşeğin daha güçlü öküzlere özenmesi ve kendi durumunu gerçekçi değerlendirmeden değişim istemesi, hırsın ve düşüncesizliğin sonuçlarını eleştirir. Eşeğin boynuz sahibi olma isteği sonunda kulaklarının kesilmesiyle sonuçlanır. Eşek, bilge eşek ve öküzler üzerinden farklı tutum ve değerler karşılaştırılır. Mesnevinin olay akışı, mizahı, eleştirel amacı ve dönem dili birlikte incelenir.',
    ),
    olustur(
      [210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233],
      'Dünden Bugüne - Aslan ve Av Hayvanları Fablı',
      'Fablda hayvan kahramanlar insan davranışlarını temsil eder; olay kısa ve öğretici bir iletiye bağlanır. Kahramanların güç, korku, akıl ve dayanışma bakımından özellikleri metinden kanıtlarla belirlenir. Destan, mesnevi ve fabl; olay örgüsü, kahraman, olağanüstülük, anlatım amacı ve tür özellikleri bakımından karşılaştırılır. Açık uçlu yazma ve sunumlarda ana düşünceyi destekleyen örnekler seçilir.',
    ),
  ],
  [
    olustur(
      [242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255, 256, 257, 258, 259, 260, 261, 262, 263],
      'Nesillerin Mirası - Salur Kazan’ın Yedi Başlı Ejderhayı Öldürdüğü Boy',
      'Dede Korkut anlatısında Salur Kazan’ın ejderhayla mücadelesi, topluluğu koruma sorumluluğu ve kahramanlık değerleri etrafında değerlendirilir. Olay örgüsü, anlatıcı, olağanüstü unsurlar, kişiler ve tarihî-kültürel izler metne dayanarak açıklanır. Dede Korkut anlatıları sözlü kültürün, aile ve toplum değerlerinin kuşaklar arasında aktarılmasına katkı sağlar.',
    ),
    olustur(
      [266, 267, 268, 269, 270, 271, 272, 273, 274, 275, 276, 277, 278, 279, 280, 281, 282, 283, 284, 285],
      'Nesillerin Mirası - Hürriyet Kasîdesi',
      'Namık Kemal’in “Hürriyet Kasîdesi” Tanzimat döneminin özgürlük, vatan ve mücadele düşüncelerini yansıtır. Şiirdeki söyleyici, seslenişler, karşıtlıklar ve güçlü söyleyiş bu düşünceleri vurgular. Kaside biçiminin özellikleri ile şiirin toplumsal mesajı birlikte ele alınır; yorumlar metindeki sözcük ve imgelerle gerekçelendirilir.',
    ),
    olustur(
      [286, 287, 288, 289, 290, 291, 292, 293, 294, 295, 296, 297, 298, 299, 300, 301, 302, 303, 304, 305, 306, 307, 308, 309, 310],
      'Nesillerin Mirası - Kaç Yerinden',
      '“Kaç Yerinden” hikâyesinde kişi, olay, zaman, mekân, anlatıcı ve bakış açısı metinden hareketle belirlenir. Hikâyenin duygu ve düşünce dünyası, dönemin koşulları ve karakterlerin seçimleriyle ilişkilendirilir. Hikâyeyi şiire dönüştürürken olayın temel anlamı korunur; imge, ses, ritim ve dize düzeniyle yeni bir anlatım kurulur. Tema değerlendirmesinde destan, Dede Korkut anlatısı, Tanzimat şiiri ve hikâye türleri karşılaştırılır.',
    ),
  ],
];
