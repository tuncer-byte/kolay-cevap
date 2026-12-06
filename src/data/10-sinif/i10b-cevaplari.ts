import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (sayfalar: number[], konu: string, cevap: string): CevapSayfasi => ({
  slug: `sayfa-${sayfalar[0]}-${sayfalar[sayfalar.length - 1]}`,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `10. sınıf Biyoloji ders kitabı ${konu} konu özeti ve etkinlik cevapları.`,
  konuOzeti: [konu],
  etkinlikler: [{
    tur: 'Ders kitabı çalışmaları',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Etkinlikler',
      soru: `${konu} ile ilgili kavram ve değerlendirme soruları`,
      cevap,
      ornekCevap: true,
    }],
  }],
});

export const biyoloji10Temalari: CevapSayfasi[][] = [
  [
    olustur(
      [16, 17, 18, 19, 20],
      'Canlılık İçin Enerji ve ATP',
      'Canlılar enerjiye sentez, hareket, aktif taşıma, büyüme ve hücresel düzenin sürdürülmesi için ihtiyaç duyar. ATP; adenin, riboz ve üç fosfat grubundan oluşur. Son fosfat bağının hidrolizi ATP’yi ADP ve inorganik fosfata dönüştürürken kullanılabilir enerji açığa çıkar. Hücreler ADP’ye fosfat ekleyerek ATP’yi yeniden üretir; ATP enerji depolama değil, enerji aktarımında kısa süreli taşıyıcıdır.',
    ),
    olustur(
      [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39],
      'Fotosentez ve Kemosentez',
      'Fotosentezde ışık enerjisi kullanılarak karbondioksit ve sudan organik besin üretilir, oksijen açığa çıkar. Işığa bağımlı tepkimeler tilakoit zarlarında; karbonun organik moleküllere bağlandığı Calvin döngüsü stromada gerçekleşir. Fotosentez hızı ışık şiddeti ve dalga boyu, CO₂, sıcaklık, su, mineral ve pH gibi etkenlere bağlıdır; bir etken sınırlayıcı olduğunda diğerlerinin artırılması hızı sınırsız yükseltmez. Kemosentez yapan canlılar ışık yerine inorganik maddelerin oksidasyonundan elde edilen kimyasal enerjiyi kullanır.',
    ),
    olustur(
      [40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55],
      'Sindirim, Emilim ve Besinlerden Enerji',
      'Mekanik sindirim besinleri fiziksel olarak küçültür; kimyasal sindirim enzimlerle büyük molekülleri yapı taşlarına ayırır. İnsanda sindirim ağızda başlar; mide ve ince bağırsakta devam eder. Besin monomerleri ince bağırsak villuslarından kana, yağların önemli bölümü lenf dolaşımına geçer. Karbonhidratlar glikoza, proteinler amino asitlere, yağlar yağ asidi ve gliserole ayrılır. Diş, mide ve bağırsak yapıları canlının beslenme biçimine uyum gösterebilir.',
    ),
    olustur(
      [56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95],
      'Hücresel Solunum, Fermantasyon ve Enerji Dengesi',
      'Glikoliz sitoplazmada gerçekleşir. Oksijenli solunumda Krebs döngüsü mitokondri matriksinde, elektron taşıma sistemi iç zarda çalışır ve organik besinlerden yüksek miktarda ATP elde edilir. Oksijensiz koşullarda fermantasyon, glikoliz için gerekli NAD⁺ yenilenmesini sağlar; laktik asit fermantasyonu laktat, etil alkol fermantasyonu etanol ve CO₂ oluşturur. Karbonhidrat, yağ ve proteinlerin solunuma katılım yolları farklıdır. ATP, metabolik tepkimeleri, madde taşınmasını ve hücresel faaliyetleri destekler.',
    ),
  ],
  [
    olustur(
      [98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111],
      'Ekosistem Bileşenleri, Popülasyon ve Komünite',
      'Ekosistem, canlı toplulukları ile cansız çevrenin etkileşiminden oluşur. Işık, sıcaklık, su ve toprak abiyotik; üretici, tüketici ve ayrıştırıcılar biyotik bileşenlerdir. Aynı türün belirli yerde ve zamanda oluşturduğu topluluk popülasyon; farklı popülasyonların tümü komünitedir. Popülasyon büyüklüğü doğum, ölüm, göç ve çevre koşullarından etkilenir. Taşıma kapasitesi, ortamın uzun süre destekleyebileceği en yüksek popülasyon büyüklüğüdür; kaynak kısıtı ve çevre direnci büyümeyi sınırlar.',
    ),
    olustur(
      [112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130],
      'Ekolojik İlişkiler, Enerji Akışı ve Biyolojik Birikim',
      'Tür içi ve türler arası rekabet, av-avcı ilişkisi ve simbiyotik etkileşimler komünite yapısını değiştirir. Mutualizmde iki tür yarar sağlar; kommensalizmde biri yarar görürken diğeri belirgin etkilenmez; parazitlikte parazit yarar, konak zarar görür. Süksesyon, bir alandaki komünitenin zamanla değişmesidir. Ekosistemde enerji üreticilerden tüketicilere tek yönlü aktarılır ve her basamakta kullanılabilir enerji azalır; madde ise döngüler hâlinde dolaşır. Besin zincirinde üst basamaklara çıkıldıkça bazı kalıcı kirleticilerin yoğunluğu artabilir.',
    ),
    olustur(
      [131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173],
      'Madde Döngüleri ve Ekolojik Sürdürülebilirlik',
      'Su, karbon ve azot döngüleri maddelerin canlı ve cansız çevre arasında yeniden kullanılmasını sağlar. Ekolojik sürdürülebilirlik; biyoçeşitliliği, habitatları ve doğal kaynakları gelecek kuşakların gereksinimlerini gözeterek korumayı gerektirir. Habitat kaybı, kirlilik, iklim değişikliği, erozyon, yangın ve aşırı tüketim ekosistemleri zayıflatır. Ekolojik ayak izini küçültmek için enerji ve su tasarrufu, yeniden kullanım, geri dönüşüm, atık azaltma ve doğal alanları koruma uygulanabilir. Atık yönetiminde öncelik atığı oluşmadan azaltmaktır.',
    ),
    olustur(
      [174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186],
      'Ekoloji - Tema Ölçme ve Değerlendirme',
      'Değerlendirme sorularında ekosistem bileşeni, popülasyon ve komünite kavramları doğru sınıflandırılmalı; besin zinciri ve enerji piramidi ilişkileri yön oklarıyla açıklanmalıdır. Madde döngülerinde fotosentez, solunum, ayrıştırma ve yanma gibi süreçlerin rolü belirtilir. Sürdürülebilirlik sorularında öneri, ilgili çevre sorununa bağlanmalı ve beklenen etkisi gerekçelendirilmelidir.',
    ),
  ],
];
