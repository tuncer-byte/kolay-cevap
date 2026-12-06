import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (sayfalar: number[], konu: string, cevap: string): CevapSayfasi => ({
  slug: `sayfa-${sayfalar[0]}-${sayfalar[sayfalar.length - 1]}`,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `9. sınıf Tarih ders kitabı ${konu} konu özeti ve değerlendirme çalışmaları.`,
  konuOzeti: [konu],
  etkinlikler: [{
    tur: 'Ünite çalışmaları',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Etkinlikler',
      soru: `${konu} ile ilgili kaynak inceleme, tarihsel analiz ve ölçme soruları`,
      cevap,
      ornekCevap: true,
    }],
  }],
});

export const tarih9Temalari: CevapSayfasi[][] = [
  [
    olustur([12, 13, 14, 15, 16, 17, 18, 19], 'Geçmişin İnşa Sürecinde Tarih - Tarih Öğrenmenin Faydaları', 'Tarih öğrenmek geçmişi anlamamızı, kimlik ve aidiyetimizi, toplumsal değişimi ve gelecekteki olası gelişmeleri kavramamızı sağlar. Tarih tek tek olayların kronolojisi değil; neden-sonuç ilişkileri, bağlam, değişkenlik ve çoklu bakış açılarının incelenmesidir. Birincil kaynaklar dönemin tanıklarıyla, ikincil kaynaklar ise bu kaynaklara dayanan yorumlarla ilişkilidir.'),
    olustur([20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36], 'Tarihin Doğası', 'Tarihsel bilgi zaman, mekân ve insan hareketlerini birlikte inceler. Tarihçi farklı kaynakları tenkit eder; kaynağın amacı, türü, üretim koşulu ve güvenilirliği değerlendirilir. Benzer olaylar bağlam ve aktörlere göre farklı anlamlar taşıyabilir. Kronoloji olayların sırasını, dönemlendirme ise benzer özelliklere göre sınırlandırmayı sağlar.'),
    olustur([37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49], 'Tarihsel Bilginin Üretim Süreci', 'Tarihsel araştırma soruyu tanımlama, literatür tarama, uygun kaynakları belirleme, kaynakları sınıflama ve eleştirel inceleme, kanıtları karşılaştırma, yorumlama ve yazıma adımlarını izler. Kaynakların iç ve dış tenkidi metnin içeriğini, yazarı, tarihi, güvenilirliğini ve niyetini sorgular. Sağlam yorum kanıtla desteklenir ve diğer olası açıklamalar gözetilir.'),
    olustur([50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61], 'Tarih Araştırma ve Yazımında Dijital Dönüşüm', 'Dijital arşivler, veri tabanları, coğrafi bilgi sistemleri ve dijital haritalar araştırmaya erişimi artırır; ancak dijital ortamda da kaynak eleştirisi, telif, kişisel veri, yanlış bilgi ve bilgi doğruluğu önemlidir. Dijital kaynakta yazarlık, yayıncı, tarih, erişim, URL ve erişim tarihi belirtilir. 1. Ünite ölçme soruları geçmişin inşası, tarihin doğası, araştırma yöntemi ve dijital dönüşümü birlikte değerlendirir.'),
  ],
  [
    olustur([68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84], 'Tarım Devrimi’nin Eski Çağ’a Etkileri', 'Tarım devrimi avcı-toplayıcı toplumlardan yerleşik tarım toplumlarına geçişe neden oldu. Yerleşik hayat nüfus artışı, artı ürün, uzmanlaşma, mülkiyet, sosyal sınıflar, teknik gelişmeler ve şehirleşmeyi destekledi. Ekonomik artı ürün devlet oluşumuna ve idari yapıya katkı verdi.'),
    olustur([85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106], 'Eski Çağ’da Yönetenler ve Savaşanlar', 'Eski Çağ medeniyetlerinde siyasi güç tanrısal meşruiyet, askerî üstünlük, toprak ve kaynak kontrolü üzerine kurulurdu. Yöneticiler yasalar, vergiler, ordular ve inşa projeleriyle iktidarı kurumsallaştırdı. Sümer, Mısır, Hint, Çin, Mezopotamya ve Akdeniz uygarlıklarında yönetenlerin rollerinde benzerlikler ve siyasal farklılıklar bulunur.'),
    olustur([107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121], 'Eski Çağ’da Hukuk', 'Yazılı hukuk kurallarının eşit uygulanması, mülkiyet, aile, ceza ve ticaret ilişkilerini düzenlediği ölçüde toplumsal düzen sağladı. Hammurabi Kanunları “göze göz” ve kast-ceza ayrımı gibi erken hukuk ilkelerini içerir. Eski Mısır, Mezopotamya ve Anadolu örneklerinde hukuk ile dini-siyasi otorite sıkı biçimde ilişkilidir.'),
    olustur([122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143], 'Eski Çağ’da İnanç, Bilim ve Sanat', 'Eski Çağ toplumlarında din doğa olayları, ölüm ve toplumsal düzenle ilişkilendirildi. Gözlem ve ölçme; astronomi, matematik, tıp ve yazıyı geliştirdi. Mimari, heykel, resim ve müzik toplumsal statü, din ve hükümdar ideolojisini yansıtmakla birlikte estetik ve kültürel miras taşıdı.'),
    olustur([144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155], 'Türklerde Konargöçer Yaşam ve 2. Ünite Değerlendirme', 'Eski Türk topluluklarında konargöçer yaşam bozkır ekosistemine, hayvan yetiştiriciliğine, mevsimsel göçe, kabile ve boy dayanışmasına uygundu. Aile, ordu, töre ve kam/şaman inançları toplumsal düzeni etkiledi. Türk kültüründe at, yayı, otağ, koçbaşlı sanatsal motifler ve ortak yaşam gibi unsurlar ön plana çıktı. 2. Ünite soruları tarım devrimi, savaş, hukuk, bilim-sanat ve konargöçer yaşamı bağlam içinde ölçer.'),
  ],
  [
    olustur([164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183], 'Orta Çağ’daki Kitlesel Göçler', 'Orta Çağ kitlesel göçleri iklim, savaş, güvenlik, kaynak ve siyasi baskılar nedeniyle gerçekleşti. Göçler dil, din, kurallar, ticaret, şehirler ve savaşla şekillenen medeniyet etkileşimlerine yol açtı. Göçmen grupların ve karşılaştıkları toplumların bakış açılarının birlikte incelenmesi gerekir.'),
    olustur([184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213], 'Orta Çağ’daki Siyasi ve Askerî Gelişmeler', 'Orta Çağ’da merkezî ve feodal yönetimler, imparatorluklar, hanedanlar, dini otoriteler ve askerî örgütler güç mücadelesine girdi. İdari teşkilatlar, vergiler, ordu, ittifaklar ve diplomasi sınırları değiştirdi. Türk-İslam devletleri şehir, ticaret, hukuk, kültür ve askerî organizasyon alanında etkiliydi.'),
    olustur([214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227], 'Orta Çağ’da Ticaret Yolları', 'İpek Yolu, deniz yolları ve diğer ticaret ağları yalnızca mal değil; insan, bilgi, din, sanat, teknoloji ve hastalıkları da taşıdı. Şehirler, limanlar, pazarlar, kervansaraylar ve ticaret hukukları ağın işleyişini destekledi. Ticaretin dağılımı siyasi güç ve kültürel etkileşimle yakından ilişkilidir.'),
    olustur([228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244], 'Orta Çağ’da Bilim, Kültür ve Sanat; Ünite Değerlendirme', 'Orta Çağ’da medreseler, kütüphaneler, rasathaneler, akademik tercüme hareketleri ve seyahatler bilgi üretimini destekledi. Astronomi, matematik, tıp, coğrafya, mimari, el sanatları ve edebiyat bilgi aktarımında önemliydi. 3. Ünite soruları kitlesel göçler, siyasi-askerî gelişmeler, ticaret yolları ve kültür-sanatın karşılıklı etkileşimini ölçer.'),
  ],
];
