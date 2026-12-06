import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (sayfalar: number[], konu: string, cevap: string): CevapSayfasi => ({
  slug: `sayfa-${sayfalar[0]}-${sayfalar[sayfalar.length - 1]}`,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `11. sınıf Türk Dili ve Edebiyatı ders kitabı ${konu} konu özeti ve etkinlik cevapları.`,
  konuOzeti: [konu],
  etkinlikler: [{
    tur: 'Ders kitabı çalışmaları',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Etkinlikler',
      soru: `${konu} ile ilgili okuma, inceleme ve anlatma çalışmaları`,
      cevap,
      ornekCevap: true,
    }],
  }],
});

export const turkDiliEdebiyati11Temalari: CevapSayfasi[][] = [
  [
    olustur(
      [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35],
      'Bir Diyeceğim Var! - Karagöz Oyunu',
      'Karagöz, tasvirlerin perde arkasından ışıkla yansıtıldığı geleneksel gölge oyunudur. Oyun; mukaddime (giriş), muhavere (söyleşme), fasıl (asıl olay) ve bitiş bölümlerinden oluşur. Hacivat’ın ölçülü, kalıplaşmış söyleyişi ile Karagöz’ün gündelik ve doğrudan dili arasındaki karşıtlık; yanlış anlama, kelime oyunları ve toplumsal tiplerin karşılaşması üzerinden mizah doğurur. “Yazıcı” bölümünde olaylar ve kişilerin davranışları bu tür özellikleriyle değerlendirilir; yorumlar oyundaki örneklerle gerekçelendirilir.',
    ),
    olustur(
      [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58],
      'Mektup ve Dilekçe',
      '“Âli’ye Mektuplar”da yazar, bir arkadaşına seslenerek günlük hayatından, yalnızlık ve dostluk duygularından, okuma-yazma düşüncelerinden söz eder. Birinci kişi anlatımı ve doğrudan hitap, mektuba samimi bir ses kazandırır. Özel mektupta kişisel duygu ve düşünceler öne çıkarken dilekçe, belirli bir makamdan açık ve ölçülü bir taleple bulunmak için yazılır. Dilekçede makam, tarih, kısa ve anlaşılır talep, ad-soyad, imza ve adres bulunur; gereksiz ayrıntı ve duygusal ifadeler kullanılmaz.',
    ),
    olustur(
      [59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83],
      'İletişim Engelleri ve E-Posta',
      'Etkili iletişimde konuşanı dinlemek, söz kesmemek, açık ve saygılı dil kullanmak, beden dili ile sözlerin uyumuna dikkat etmek gerekir. Gürültü, önyargı, dikkatsizlik, yanlış varsayım ve belirsiz ifadeler iletişimi aksatabilir; drama çalışmasında bir engel ve onu azaltan çözüm görünür kılınır. Dijital iletişim hızlı erişim sağlasa da yüz yüze iletişimin tonlama ve beden dili ipuçlarını her zaman taşımaz. E-posta; konu başlığı, uygun hitap, amacını belirten kısa metin, nazik kapanış ve gönderen bilgisiyle düzenlenir. Kişisel veriler ve alıntılar paylaşılırken izin ve güvenlik gözetilir.',
    ),
  ],
  [
    olustur(
      [88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112],
      'Kültür Yolculuğu - Hikâye ve Anı',
      '“Oğulla Buluşma”da yaşlı Çordon, savaşta öldüğü bilinen oğlunun yaşadığına inanır ve onu aramak üzere yola çıkmaya karar verir. Bu karar, kayıp karşısındaki özlemini ve umudunu gösterir; eşinin yaklaşımı ise onun kırılganlığını gözeten bir anlayış örneğidir. Hikâye, olay örgüsü, kişi, çatışma ve anlatıcı yönlerinden incelenirken çıkarımlar metindeki kanıtlarla desteklenir. “Eski İstanbul’dan Çizgiler” anısında esnaf ilişkileri, mahalle hayatı, gelenekler ve gündelik alışkanlıklar geçmişin kültürünü görünür kılar; anlatıcının nostaljik bakışıyla bugünkü değişim karşılaştırılır.',
    ),
    olustur(
      [113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128],
      'Orhun Abideleri ve Dîvânu Lugâti’t-Türk',
      'Orhun Abideleri, Türklerin dili, devlet anlayışı ve tarihî hafızası hakkında bilgi veren yazılı kaynaklardır. Kül Tigin ve Bilge Kağan yazıtlarında yöneticinin halka seslenişi, geçmişteki başarı ve hatalardan ders çıkarma, birlik ve bağımsızlığı koruma düşünceleri öne çıkar. Bu yönüyle metinler hitabet ve anı özelliklerini birlikte taşır. Kâşgarlı Mahmud’un Dîvânu Lugâti’t-Türk’ü Türkçenin söz varlığını ve kültürel yaşamını tanıtan sözlük niteliğinde bir eserdir. İki kaynak karşılaştırılırken yazılış amacı, dönem, dil, anlatım ve sundukları tarihî bilgiler dikkate alınır.',
    ),
    olustur(
      [129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159],
      'Kültür Konuşması, Âşık Atışması ve Müze Gezisi',
      'Türk kültürünü tanıtan bir konuşmada seçilen gelenek, sanat veya tarihî unsur güvenilir kaynaklarla açıklanır; giriş, örneklerle geliştirilen ana bölüm ve sonuç arasında bağ kurulur. Âşık atışmasında saz, ölçü, uyak, doğaçlama söyleyiş ve karşılıklı hazırcevaplık dinleyiciyle etkileşim yaratır; değerlendirme yalnızca sözcüklere değil ses ve ezgiye de dayanır. Çevrim içi müze gezisi izleniminde eser ya da bölüm tanıtılır, kültürel önemi belirtilir ve kişisel yorum gözlenen ayrıntılarla ilişkilendirilir. Kaynak gösterilir, kişisel izlenim ile doğrulanabilir bilgi birbirinden ayrılır.',
    ),
  ],
  [
    olustur(
      [164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193],
      'Yaşamın İzinde - Huzur Romanı',
      'Ahmet Hamdi Tanpınar’ın Huzur romanından alınan bölümde Mümtaz’ın İstanbul ve Boğaz çevresine bakışı, geçmişe ait hatıralarla şimdiki zamanı iç içe geçirir. Nuran’la kurduğu ilişki ve çevresindeki şehir, musiki ve tarih unsurları karakterin duygu dünyasını yansıtır. Manzara yalnızca bir arka plan değildir; kişinin kendini ve geçmişini anlamasına aracılık eder. Roman incelemesinde kişi, zaman, mekân, anlatıcı, iç çözümleme ve çağrışımlı dil birlikte ele alınır; yorumlar alıntı çoğaltmadan metindeki ayrıntılarla temellendirilir.',
    ),
    olustur(
      [194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214],
      'Mehmet Akif Ersoy Biyografisi ve Usûlî Tezkiresi',
      'Biyografi, bir kişinin yaşamını güvenilir bilgilere dayanarak tanıtır; eğitim, çalışma hayatı, eserler ve dönüm noktaları kronolojik bir düzen içinde verilir. Mehmet Akif Ersoy’un yaşamı anlatılırken edebî çalışmalarıyla toplumsal sorumlulukları ve Millî Mücadele dönemindeki katkıları ilişkilendirilir. Tezkire ise şairlerin hayatı ve eserleri hakkında bilgi veren, çoğu zaman değerlendirme ve örneklerle ilerleyen edebî bir türdür. Biyografi ile tezkire karşılaştırmasında amaç, bilgi kaynakları, anlatım tutumu ve edebî değerlendirmelerin yeri dikkate alınır.',
    ),
    olustur(
      [215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235],
      'Radyo Tiyatrosu - Direnişin Ustaları',
      'Radyo tiyatrosunda görüntünün yerini ses, konuşma, müzik, efekt, durak ve tonlama alır. Dinleyici olay ve kişileri bu ipuçlarından kurduğu için her ses öğesi anlaşılır ve amaca uygun seçilmelidir. “Direnişin Ustaları” dinlenirken olayın konusu ve ana düşüncesi, karakterlerin söz ve davranışları ile dönemin izleri belirlenir; direniş ve dayanışma gibi temalar metindeki kanıtlara göre açıklanır. Diyaloğu başka bir türe dönüştürürken temel çatışma ve karakter amacı korunur; anlatım biçimi yeni türe uygun biçimde değiştirilir.',
    ),
  ],
  [
    olustur(
      [240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255, 256, 257, 258, 259, 260, 261, 262],
      'Hayatın Aynası - Ben, Mimar Sinan',
      '“Ben, Mimar Sinan” biyografik özellikler taşıyan bir tiyatro metnidir. Sinan’ın kendi yaşamını sahnede anlatması, sahne yönergeleri, ışık, müzik ve farklı seslerin kullanılması tarihî bilgiyi dramatik bir sunuma dönüştürür. Çocukluk ve eğitim deneyimlerinden başlayarak mimarlık bilgisini gözlem ve çalışmayla geliştirmesi; karşılaştığı görevleri sabır ve üretkenlikle aşması öne çıkar. Metin, mimari eserleri ve tarihî dönemi tanıtırken sanat, emek ve ustalık ilişkisini de düşündürür. Olaylar, kişiler ve çatışmalar tiyatro türünün özellikleriyle değerlendirilir.',
    ),
    olustur(
      [263, 264, 265, 266, 267, 268, 269, 270, 271, 272, 273, 274, 275, 276, 277, 278, 279],
      'Küçürek Hikâye - Merdiven',
      '“Merdiven” az sayıda kişi ve kısa bir olay üzerinden geniş bir düşünce alanı kurar. Anlatıcı, merdivende kendisinden yaşlı birine yol verir; yaşlı kişinin acele etmemesi yönündeki sözü, anlatıcının başarı ve yükselme telaşını sorgulamasına yol açar. Yukarı çıkmayı bırakıp aşağı yönelmesi, yalnızca fiziksel bir hareket değil, öncelikleri yeniden düşünmenin simgesi olarak yorumlanabilir. Küçürek hikâyede eksiltili anlatım, çağrışım ve semboller önemlidir; okur, metnin açık ve örtük iletilerini kısa ayrıntılardan çıkarır.',
    ),
    olustur(
      [280, 281, 282, 283, 284, 285, 286, 287, 288, 289, 290, 291, 292, 293, 294, 295, 296, 297, 298, 299, 300, 301, 302, 303, 304, 305, 306, 307],
      'Tiyatro Çalışması ve Anadolu İnsanı / Fedakârlık Belgeseli',
      'Tiyatro metnini canlandırırken rolün amacı ve duygu tonu belirlenir; vurgu, beden dili, sahne düzeni ve diğer oyuncularla uyum gözetilir. “Anadolu İnsanı / Fedakârlık” belgeseli değerlendirilirken görüntü, anlatıcı, ses ve örneklerin ana düşünceyi nasıl desteklediği açıklanır. Belgesel için hazırlanan özgün afişte kısa ve doğru bir başlık, konuyla ilişkili görsel, okunaklı bilgi ve izleyiciyi düşünmeye çağıran bir mesaj bulunmalıdır. Örnek mesaj: “Dayanışma, zor zamanlarda toplumu ayakta tutar.” Açık uçlu değerlendirmelerde kişisel görüş, metin veya belgeselden alınan kanıtla gerekçelendirilir.',
    ),
  ],
];
