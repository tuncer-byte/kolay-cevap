import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (sayfalar: number[], konu: string, cevap: string): CevapSayfasi => ({
  slug: `sayfa-${sayfalar[0]}-${sayfalar[sayfalar.length - 1]}`,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `10. sınıf Coğrafya ders kitabı ${konu} konu özeti ve etkinlik cevapları.`,
  konuOzeti: [konu],
  etkinlikler: [{
    tur: 'Ders kitabı çalışmaları',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Etkinlikler',
      soru: `${konu} ile ilgili coğrafi düşünme ve değerlendirme soruları`,
      cevap,
      ornekCevap: true,
    }],
  }],
});

export const cografya10Temalari: CevapSayfasi[][] = [
  [
    olustur(
      [17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27],
      'Coğrafyanın Doğası',
      'Coğrafi bakış; doğal ve beşerî olayları nerede, neden orada ve çevresiyle nasıl etkileşerek gerçekleştiği sorularıyla inceler. Konum, yer, bölge, hareket, ölçek ve sürdürülebilirlik temel kavramlardır. Bir olayın dağılışını açıklarken harita ve diğer kanıtlar kullanılır; insan-çevre etkileşimi, farklı ölçekler ve zaman içindeki değişim birlikte değerlendirilir. Aynı olay farklı yerlerde farklı sonuçlar doğurabilir çünkü doğal koşullar ve beşerî faaliyetler değişir.',
    ),
  ],
  [
    olustur(
      [31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45],
      'Mekânsal Bilgi Teknolojileri',
      'Coğrafi Bilgi Sistemleri (CBS), konuma bağlı verileri toplama, saklama, sorgulama, analiz etme ve harita üzerinde sunmaya yarar. Uzaktan algılama, yeryüzü hakkında uydu veya hava araçlarındaki algılayıcılarla veri toplamaktır. Afet yönetimi, tarım, şehir planlama, çevre izleme ve ulaşım başlıca uygulama alanlarıdır. Mekânsal veriler koordinat, ölçek ve uygun harita katmanlarıyla aktarılır; sonuç haritanın amacı ve veri doğruluğu dikkate alınarak yorumlanır.',
    ),
  ],
  [
    olustur(
      [49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69],
      'Doğal Sistemler - Tektonik Süreçler',
      'Litosfer levhaları manto içindeki hareketlerle yer değiştirir. Yakınlaşan levha sınırlarında dağ oluşumu, dalma-batma ve volkanizma; uzaklaşan sınırda yeni okyanusal kabuk; yanal hareketli sınırda faylanma ve deprem görülebilir. Depremler, volkanizma ve tektonik yükselme yeryüzü şekillerini ve insan yaşamını etkiler. Riskin azaltılması için yapıların yerel jeolojik koşullara uygunluğu, erken uyarı, hazırlık ve doğru arazi kullanımı önemlidir.',
    ),
    olustur(
      [70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96],
      'İklim, Kayaçlar ve Yeryüzünün Şekillenmesi',
      'Sıcaklık ve yağış koşulları fiziksel ve kimyasal ayrışmanın türünü ve hızını etkiler; kayaçların mineral yapısı da çözünmeye karşı direnci belirler. Akarsular, rüzgâr, buzullar, dalga ve yer çekimi ayrışmış malzemeyi aşındırır, taşır ve biriktirir. Akarsu vadileri ve deltalar, rüzgâr şekilleri, buzul vadileri ve kıyı şekilleri süreçlerin farklı koşullarda oluşturduğu yer şekilleridir. Süreç ve şekil eşleştirmesi yapılırken iklim, kayaç ve eğim kanıtları kullanılır.',
    ),
    olustur(
      [97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115],
      'Saha Gözlemi, Yer Şekilleri ve Beşerî Faaliyetler',
      'Saha çalışmasında gözlem yeri ve amacı belirlenir; kroki/harita, fotoğraf, ölçüm ve notlarla veri toplanır, güvenlik kurallarına uyulur ve bulgular kanıtlarla raporlanır. Yer şekilleri yerleşme, tarım, ulaşım, turizm ve tehlike risklerini etkiler; insanlar da yollar, barajlar ve yapılaşma yoluyla çevreyi dönüştürür. 3. ünite değerlendirmesinde doğal süreç, oluşan şekil ve insan faaliyetleri arasındaki neden-sonuç ilişkisi açıklanır.',
    ),
  ],
  [
    olustur(
      [121, 122, 123, 124, 125, 126, 127, 128, 129],
      'Beşerî Sistemler - Yerleşmelerin Kuruluşu ve Gelişimi',
      'Yerleşmelerin kuruluş yeri; su, iklim, yer şekilleri, toprak, ulaşım, güvenlik ve ekonomik olanaklardan etkilenir. Yerleşmenin çevresiyle ilişkisini ve ulaşım bağlantılarını açıklayan göreceli konum, mutlak konumdan farklıdır. Kırsal ve kentsel yerleşmelerin büyüklüğü, yoğunluğu, yapılaşması ve sunduğu hizmetler değişir. Yerleşmenin zaman içindeki gelişimi nüfus, ulaşım, iş alanları ve doğal koşullarla ilişkilendirilir.',
    ),
    olustur(
      [130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141],
      'Yerleşme Fonksiyonları ve 4. Ünite Değerlendirmesi',
      'Yerleşmeler yönetim, sanayi, ticaret, tarım, turizm, eğitim veya ulaşım gibi bir ya da birden çok fonksiyona sahip olabilir. Fonksiyonlar iş olanaklarını, nüfus hareketlerini ve yerleşmenin etki alanını belirler. Bir yerleşmenin işlevi değerlendirilirken istihdam, hizmetler, üretim ve ulaşım verileri kullanılır; nüfus büyüklüğü tek başına yeterli kanıt değildir.',
    ),
  ],
  [
    olustur(
      [145, 146, 147, 148, 149, 150, 151, 152],
      'Ekonomik Faaliyetlerin Özellikleri',
      'Ekonomik faaliyetler doğal kaynaklar, teknoloji, sermaye, iş gücü ve pazar koşullarına göre şekillenir. Birincil sektör doğrudan doğal kaynaklardan üretim; ikincil sektör ham maddelerin işlenmesi; üçüncül sektör hizmet; dördüncül sektör bilgi ve araştırma; beşincil sektör üst düzey karar ve yönetim faaliyetlerini kapsar.',
    ),
    olustur(
      [153, 154, 155, 156, 157, 158, 159, 160, 161, 162],
      'Ekonomik Sektörler ve Türkiye Ekonomisi',
      'Ekonomik gelişmişlik arttıkça istihdam ve üretimde hizmet ve bilgi sektörlerinin payı genellikle yükselir; bu değişim bütün ülkelerde aynı hızla gerçekleşmez. Türkiye’de sektörlerin dağılışı bölgesel doğal koşullar, nüfus, ulaşım, sanayi altyapısı ve pazar erişimiyle ilişkilidir. Tablo ve grafiklerde oranlar karşılaştırılırken toplamın, zaman aralığının ve ölçü biriminin aynı olup olmadığı kontrol edilir.',
    ),
  ],
  [
    olustur(
      [171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184],
      'Afetlerle Mücadele ve Dirençli Yaşam Alanları',
      'Afet, tehlikeli bir olayın toplumun maruz kalması ve zarar görebilirliğiyle birleşerek ciddi kayıp oluşturmasıdır. Risk azaltma çalışmaları afet öncesinde yapılır; hazırlık, müdahale ve iyileştirme afet yönetiminin diğer aşamalarıdır. Dirençli yerleşmelerde güvenli yapılaşma, altyapı sürekliliği, erişilebilir tahliye alanları, erken uyarı ve toplum eğitimi bulunur. İyi uygulamalar yerel tehlike ve nüfus özelliklerine göre uyarlanmalıdır.',
    ),
    olustur(
      [185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196],
      'Afetlerden Korunma, Afet Bilinci ve Değerlendirme',
      'Afet öncesinde aile ve okul afet planı hazırlanmalı, acil durum çantası bulundurulmalı ve güvenli toplanma alanı öğrenilmelidir. Deprem sırasında çök-kapan-tutun uygulanır; sarsıntı geçince güvenli biçimde tahliye edilir ve asansör kullanılmaz. Sel, heyelan, yangın ve fırtına için önlemler tehlikeye göre değişir. Afet bilinci; doğru bilgi, tatbikat ve kişisel sorumlulukla güçlenir.',
    ),
  ],
  [
    olustur(
      [203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222],
      'Bölgeler, Ülkeler ve Küresel Bağlantılar',
      'Türk kültürünün mekânsal özellikleri tarihî göçler, yerleşme alanları, dil, inanç, mimari, üretim ve gündelik yaşam örnekleriyle incelenir. Kültürel benzerlik ve farklılıklar tek bir özelliğe dayanarak genellenmemeli; mekân, tarih ve toplumsal etkileşim birlikte değerlendirilmelidir. Ülkeler arasındaki ulaşım, ticaret, iletişim ve göç bağlantıları karşılıklı bağımlılığı artırır. Harita ve görsellerde kullanılan ölçek, yön, lejant ve kaynak belirtilmelidir.',
    ),
  ],
];
