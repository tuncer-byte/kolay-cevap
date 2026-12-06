import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (sayfalar: number[], konu: string, cevap: string): CevapSayfasi => ({
  slug: `sayfa-${sayfalar[0]}-${sayfalar[sayfalar.length - 1]}`,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `10. sınıf Tarih ders kitabı ${konu} konu özeti ve etkinlik cevapları.`,
  konuOzeti: [konu],
  etkinlikler: [{
    tur: 'Ders kitabı çalışmaları',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Etkinlikler',
      soru: `${konu} ile ilgili tarihsel düşünme ve değerlendirme soruları`,
      cevap,
      ornekCevap: true,
    }],
  }],
});

export const tarih10Temalari: CevapSayfasi[][] = [
  [
    olustur(
      [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33],
      'Türkistan’dan Türkiye’ye - Askerî Mücadeleler',
      '1040 Dandanakan Savaşı, Büyük Selçuklu Devleti’nin kuruluş sürecini güçlendirdi. 1071 Malazgirt Savaşı sonrasında Anadolu’da Türk yerleşimi hızlandı. 1176 Miryokefalon, Bizans’ın Anadolu’yu geri alma umudunu zayıflattı; 1243 Kösedağ yenilgisi Türkiye Selçuklularının Moğol etkisine girmesine ve siyasi parçalanmanın artmasına yol açtı. Savaşların neden ve sonuçları değerlendirilirken tarafların amaçları, sonuçların kısa/uzun vadeli etkileri ve Anadolu’daki siyasi değişim birlikte ele alınır.',
    ),
    olustur(
      [34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65],
      'Türkistan’dan Türkiye’ye - Devlet, Ordu, Toplum ve Ekonomi',
      'Türk devletlerinde hükümdarlık, merkez-taşra yönetimi ve ordu teşkilatı zaman içinde değişip gelişti. Türkmen göçleri Anadolu’daki nüfus ve yerleşim yapısını etkiledi; tarım, hayvancılık, zanaat ve ticaret ekonomik yaşamın temel alanlarıydı. Kervansaraylar, yollar ve pazarlar ticareti destekledi. İkta ve vakıf gibi kurumlar askerî-idari düzen ile sosyal hizmetlerin sürdürülmesine katkı sağladı. Bu değişimler açıklanırken devlet yapısı, üretim ve toplumsal yaşam arasındaki bağ kurulur.',
    ),
    olustur(
      [66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107],
      'Türk-İslam Medeniyeti ve 1. Ünite Değerlendirmesi',
      'Medreseler eğitim ve bilim hayatını, kütüphaneler bilgi aktarımını, darüşşifalar sağlık hizmetlerini destekledi. Cami, medrese, kümbet, kervansaray ve köprüler dönemin mimari anlayışını ve toplumsal ihtiyaçlarını yansıtır. Türk-İslam medeniyetinin etkileri bilim, kültür, eğitim ve sanat örnekleriyle açıklanırken eserlerin işlevi ile yapıldıkları tarihî çevre ilişkilendirilir. Ünite değerlendirmesinde tarihsel kanıt, neden-sonuç, değişim-süreklilik ve mekânsal dağılış ölçütleri kullanılır.',
    ),
  ],
  [
    olustur(
      [110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139],
      'Beylikten Devlete Osmanlı - Kuruluş ve Siyasi Gelişmeler',
      'Osmanlı’nın kuruluşu tek bir nedene bağlanamaz: Bizans sınırındaki konum, siyasi otorite boşluğu, gaza ve iskân faaliyetleri, uygun yönetim tercihleri ve çevredeki beyliklerle ilişkiler birlikte değerlendirilir. 1299–1453 döneminde Bursa ve Edirne’nin alınması, Balkanlara geçiş ve önemli savaşlar devletin büyümesini etkiledi. Ankara Savaşı sonrasında yaşanan Fetret Devri, merkezî otoriteyi zayıflattı; yeniden birlik sağlanması devleti güçlendirdi. Farklı kuruluş görüşleri, dayandıkları kaynak ve kanıtlar bakımından karşılaştırılır.',
    ),
    olustur(
      [140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171],
      'Osmanlı’da Ordu, Hukuk, Toprak, İskân ve İstimâlet',
      'Osmanlı ordusu merkezî kuvvetler ve eyalet askerlerinden oluşuyordu; tımar sistemi taşrada üretim ve askerî hizmeti ilişkilendirdi. Hukuk ve toprak düzeni devlet otoritesini ve vergi-toprak ilişkilerini biçimlendirdi. İskân politikası yeni alınan bölgelere nüfus yerleştirmeyi; istimâlet politikası ise farklı toplulukların devlete bağlılığını kazanmayı amaçladı. Bu uygulamalar güvenlik, üretim ve idari süreklilik sağlarken farklı bölgelerde değişik sonuçlar doğurabilir.',
    ),
    olustur(
      [172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205],
      'Osmanlı İlim ve İrfan Geleneği - 2. Ünite Değerlendirmesi',
      'Osmanlı ilim ve irfan geleneği medrese, cami, tekke ve vakıf çevresinde gelişti; eğitim, dinî düşünce, bilim ve sanat alanlarında farklı kurumlar görev aldı. Kuruluş dönemindeki kurumlar siyasi büyüme, toplumsal düzen ve kültürel üretimle birlikte ele alınır. Değerlendirme sorularında kronoloji, kanıt kullanımı ve siyasi-askerî gelişmelerin idari ve toplumsal sonuçları ilişkilendirilir.',
    ),
  ],
  [
    olustur(
      [208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234],
      'Cihan Devleti Osmanlı - Genişleme ve Merkezî Yapı',
      '1453’te İstanbul’un fethi Osmanlı’nın siyasi, ekonomik ve kültürel konumunu değiştirdi; şehir imparatorluğun yönetim ve ticaret merkezlerinden biri hâline geldi. Fetihler, diplomasi, deniz gücü ve stratejik konum devletin genişlemesini etkiledi. Yönetim ve ordu yapısındaki değişimler merkezî otoriteyi güçlendirme, geniş toprakları yönetme ve askerî ihtiyaçları karşılama amacı taşıdı. Gelişmeler, farklı kaynaklardan edinilen kanıtlarla tarih sırasına konur.',
    ),
    olustur(
      [235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255, 256, 257, 258, 259, 260, 261, 262, 263, 264, 265, 266, 267, 268, 269, 270, 271, 272, 273, 274, 275, 276, 277, 278, 279, 280, 281, 282, 283],
      'Osmanlı’da Değişim, Sömürgecilik ve İsyanlar',
      'Osmanlı yönetim ve ordu yapısı değişen sınırlar, savaş teknolojisi ve mali ihtiyaçlara göre dönüştü. Avrupalı devletlerin coğrafi keşiflerle güçlenen sömürgeci politikaları yeni ticaret yolları ve kaynak rekabeti yarattı; bu gelişmeler Osmanlı ekonomisini de etkiledi. İsyanların nedenleri arasında ekonomik sıkıntılar, merkez-taşra sorunları ve idari uygulamalar bulunabilir; tek bir neden bütün isyanları açıklamaz. Celali isyanları gibi örneklerde nedenler ve sonuçlar dönem koşulları içinde değerlendirilir.',
    ),
    olustur(
      [284, 285, 286, 287, 288, 289, 290, 291, 292, 293, 294, 295, 296, 297, 298, 299, 300, 301, 302, 303, 304, 305, 306, 307, 308, 309],
      'Osmanlı’da Bilim, Kültür, Eğitim ve Sanat',
      'Osmanlı bilim ve sanat yaşamı eğitim kurumları, saray çevresi, vakıflar ve şehir kültürüyle gelişti. Mimari eserler, bilimsel çalışmalar, edebî üretim ve zanaatlar dönemin ihtiyaçları ve estetik anlayışı hakkında bilgi verir. 3. ünite ölçme sorularında imparatorluk yönetimi, ordu, sömürgecilik, isyanlar ve kültürel üretim arasında neden-sonuç ve değişim-süreklilik bağları kurulur.',
    ),
  ],
];
