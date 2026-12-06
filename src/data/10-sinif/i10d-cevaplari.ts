import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (
  sayfalar: number[],
  konu: string,
  cevap: string,
  ornekCevap = false,
): CevapSayfasi => ({
  slug: `sayfa-${sayfalar[0]}-${sayfalar[sayfalar.length - 1]}`,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `10. sınıf İngilizce ders kitabı ${konu} cevapları ve örnek çalışmaları.`,
  konuOzeti: [konu],
  etkinlikler: [{
    tur: 'Ders kitabı çalışmaları',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Etkinlikler',
      soru: `${konu} bölümündeki okuma, dil bilgisi ve üretim çalışmaları`,
      cevap,
      ornekCevap,
    }],
  }],
});

export const ingilizce10DersTemalari: CevapSayfasi[][] = [
  [
    olustur(
      [17, 18, 19, 20],
      'Revision 1 - Kişiler, ülkeler ve günlük yaşam',
      '<strong>Priya metni:</strong> Priya Hindistanlıdır ve Yeni Delhi’de yaşar. Hindistan’ın başkentindeki ünlü yerler India Gate ve Lotus Temple’dır. İngilizce ve tarih derslerini sever; annesi biyoloji öğretmeni, babası yazılım mühendisidir. Luis İspanya’dan gelir, İspanyolca konuşur ve Barselona’da yaşar. Priya ve Luis Tokyo’daki Hanami kiraz çiçeği festivaline katılmıştır. ' +
        '<strong>Eşleştirme:</strong> 1-b, 2-d, 3-a, 4-e, 5-c. ' +
        '<strong>Doğru/yanlış:</strong> 1-T, 2-F (Priya’nın ana dili Hintçedir; okulda İngilizce öğrenir), 3-T, 4-T, 5-T, 6-F (Luis Barselona’da yaşar), 7-T. ' +
        '<strong>Kısa cevaplar:</strong> Priya Yeni Delhi’de yaşar ve Hindistanlıdır; India Gate ve Lotus Temple ünlüdür; İngilizce ile tarihi başarılı olduğu için sever; Hanami renkli ve keyiflidir. Ses kaydına bağlı dinleme soruları ilgili sesle kontrol edilmelidir.',
      true,
    ),
    olustur(
      [21, 22, 23, 24],
      'Revision 2 - Akıllı evler ve bağlaçlar',
      '<strong>Metindeki ev türleri:</strong> blocks of flats, detached houses, villas ve penthouses. İsveç’te renk değiştiren cam duvarlar iç sıcaklığını kontrol etmeye yardımcı olur. Sesli asistanlar ışıkları, ısıtmayı ve kapıları kontrol eder. ' +
        '<strong>Çıkarımlar:</strong> 1, 3, 4 ve 5 doğru; 2 metinde desteklenmiyor; 6 yanlıştır. ' +
        '<strong>Bağlaçlar:</strong> 1-b (Moreover), 2-a (However), 3-b (On the other hand), 4-b (Moreover), 5-a (However). ' +
        '<strong>Avantaj örnekleri:</strong> enerji tasarrufu, kolay uzaktan kontrol, güvenlik. <strong>Dezavantaj örnekleri:</strong> kurulum maliyeti, internet gereksinimi ve bazı cihazların güvenlik riski.',
      true,
    ),
  ],
  [
    olustur(
      [28, 29, 30, 31, 32, 33],
      'School Life & Education - Okul yaşamı ve dil bilgisi',
      '<strong>Kelime tamamlama:</strong> 1-educational systems, 2-upper secondary, 3-extracurricular activities, 4-anxiety, 5-boarding school, 6-perfectionists, 7-presentation, 8-courtyard, 9-badminton. <strong>Metinde geçmeyen konu:</strong> 2 (school meals and canteen). <strong>Kelime tanımları:</strong> 1-qualification, 2-nursery, 3-quiz, 4-secondary school. ' +
        '<strong>Dil bilgisi:</strong> 1-Simple Present, 2-Present Progressive. Maria usually <em>wakes up</em> and <em>goes</em>; she <em>is staying</em> home because it <em>is raining</em>; her brother usually <em>plays</em>, but today he <em>is helping</em>. Sıklık zarfları: always, usually, often, sometimes, rarely, never. Belirsiz zamir örnekleri: something/anything/nothing. ' +
        '<strong>Question tags:</strong> Our school often organises spelling bees, <em>doesn’t it?</em> The pupils aren’t using the computers, <em>are they?</em> ' +
        '<strong>Örnek çıkarım:</strong> The prayer room <em>must be empty</em>; the basketball court <em>must be busy</em>. Ses kayıtlı etkinlikler sesle kontrol edilir.',
      true,
    ),
    olustur(
      [34, 35, 36, 37, 38],
      'School Life & Education - Okul türleri ve tema değerlendirmesi',
      '<strong>Okul türleri:</strong> Forest School, Vocational School, Fine Arts School ve STEM School. Eşleştirme: 1-b, 2-d, 3-a, 4-e; c (Agricultural School) fazladır. ' +
        '<strong>Doğru/yanlış:</strong> 1-T, 2-T, 3-NM, 4-T, 5-F. STEM öğrencileri spor da yapabilir. ' +
        '<strong>Global citizen metni:</strong> En uygun başlık global awareness at school’dur; metinde geçmeyen konu yerel derslerin müfredattaki önemidir. Global vatandaşlık, dünyayı anlayıp yerelde sorumlu davranmayı; iş birliği, empati ve kültürel farkındalık geliştirmeyi içerir. Erasmus+ ve eTwinning öğrenci ve öğretmenlere uluslararası proje fırsatları sunar. ' +
        '<strong>Örnek yazma:</strong> <em>My dream school is a STEM school. We study science and work on projects every week. After lessons, I join the robotics club. The school has a modern laboratory and a quiet library. I feel supported and confident there.</em> Ses kaydına bağlı konsolidasyon soruları kayıttan yanıtlanmalıdır.',
      true,
    ),
  ],
  [
    olustur(
      [42, 43, 44, 45, 46, 47, 48, 49],
      'Classroom Life & Learning - Öğrenme biçimleri',
      'Görsel öğrenenler renkli, düzenli notlar ve şemalardan; işitsel öğrenenler sesli tekrar ve tartışmalardan; kinestetik öğrenenler uygulama, hareket ve nesnelerle çalışmaktan yararlanır. Öğrenme biçimi testi kişisel tercihlere göre cevaplanır; birden fazla biçim baskın olabilir. ' +
        '<strong>Örnek düzeltmeler:</strong> <em>I must listen</em> (must to listen değil), <em>I can see</em> (can sees değil), <em>close my eyes</em> (me eyes değil), <em>I will try</em> (will trying değil), <em>What is my problem?</em> (mine problem değil). ' +
        '<strong>Örnek öneri:</strong> <em>You should use colourful mind maps and label the pictures. You could also use educational videos and review your notes regularly.</em>',
      true,
    ),
    olustur(
      [50, 51, 52],
      'Classroom Life & Learning - Diyalekt ve dijital öğrenme',
      '<strong>En uygun başlık:</strong> 3 (A Digital Platform for English Learning). Paragraf eşleştirme: A-3, B-1, C-4, D-2. Diyalekt, Türkiye Millî Eğitim Bakanlığının sağladığı dijital İngilizce öğrenme platformudur; dinleme, okuma, konuşma ve yazmayı geliştirir. Öğrenenlerin ilerlemesini takip eder ve öğretmenlerin ders hazırlamasına yardımcı olur. ' +
        '<strong>Çıkarımlar:</strong> 1-T, 2-F, 3-T, 4-T, 5-T, 6-F. ' +
        '<strong>Örnek gelecek planı:</strong> <em>We are going to create a video about our future classroom. We will include interactive boards and flexible study areas. We may also add a quiet room for individual learning.</em> Ses kaydı gerektiren konsolidasyon cevapları kayıttan kontrol edilmelidir.',
      true,
    ),
  ],
  [
    olustur(
      [56, 57, 58, 59, 60, 61, 62, 63],
      'Personal Life & Well-Being - Sağlık ve kişisel tercihler',
      'Sağlıkla ilgili önerilerde <em>should/shouldn’t</em>; olasılık ve yeteneklerde bağlama uygun <em>can/could/might</em> kullanılır. Karşılaştırma örnekleri: <em>Walking is healthier than sitting for a long time.</em> / <em>Both routines help me feel better.</em> Yakın gelecek planlarında takvime bağlı etkinlikler için Present Continuous, niyet ve planlar için <em>be going to</em> kullanılabilir. ' +
        '<strong>Mete Gazoz metni:</strong> Uymayan başlık 3 (Archery Training); metinde uluslararası başarılar, giyim tarzı, rahatlama yöntemleri ve beden-zihin dengesi yer alır. 1, 3, 4 ve 6. konular belirtilmiştir; okçuluk kuralları ile beslenme anlatılmaz. Fiziksel egzersiz ve sanat dersleri beden-zihin dengesine katkı sağlar. Yorulduğunda telefonunu kapatır, müzik dinler veya resim çizer. Çıkarım: 2, 3 ve 4 doğrudur.',
      true,
    ),
    olustur(
      [64, 65, 66],
      'Personal Life & Well-Being - Tema değerlendirmesi',
      '<strong>Örnek dijital iyi oluş önerileri:</strong> <em>I should take regular breaks from my phone. I can go for a walk or draw when I feel stressed. Getting enough sleep and talking to a friend may also improve my well-being.</em> Kıyafet tercihlerine ilişkin açık uçlu sorular kişiseldir; cevap, tercih ve gerekçe içermelidir. Ses kayıtlı etkinlikler dinleme kaydıyla kontrol edilir.',
      true,
    ),
  ],
  [
    olustur(
      [70, 71, 72, 73, 74, 75, 76, 77],
      'Family Life & Home - Aile, geçmiş alışkanlıklar ve evler',
      'Geçmişte tamamlanan olaylarda Simple Past; geçmişte olup artık sürmeyen alışkanlıklarda <em>used to</em>; geçmiş yeteneklerde <em>could</em> kullanılır. ' +
        '<strong>Alev Alatlı metni:</strong> En uygun başlık 2 (Alev Alatlı: A Life in Writing). Yaşam sırası: b-1, c-2, a-3, e-4, d-5. 1944’te Menemen, İzmir’de doğdu. Annesi Fransız şiiri ve sinemayı severdi. 46 kitap yazdı; roman ve denemelerinde toplum, kültür ve ulusal kimliği işledi. Değer eşleştirme: 1-b (Diligence), 2-c (Aesthetics), 3-d (Independence), 4-a (Respect). ' +
        '<strong>Örnek:</strong> <em>My grandparents used to live in a farmhouse. They could grow vegetables in the garden, but they couldn’t travel easily.</em>',
      true,
    ),
    olustur(
      [78, 79, 80],
      'Family Life & Home - Tema değerlendirmesi',
      '<strong>Örnek karşılaştırma:</strong> <em>My parents used to help their families with daily chores. Today, we share the housework and use modern appliances. We still enjoy having dinner together.</em> Ev, aile üyesi, rutin ve hobi üzerine yazma sorularında öğrenci kendi bilgilerine göre tutarlı bir örnek oluşturmalıdır. Ses kayıtlı etkinlikler sesle kontrol edilir.',
      true,
    ),
  ],
  [
    olustur(
      [84, 85, 86, 87, 88, 89, 90, 91],
      'Life in the Neighbourhood, City & Social Life - Eskişehir',
      '<strong>Eskişehir metninin ana fikri:</strong> 2 (öğrencilere kolay ulaşım, sosyal etkinlikler ve akademik imkânlar sunması). Metinde geçmeyen konu 5 (öğrenciler için yarı zamanlı iş fırsatları). İstanbul’dan taşınan öğrenci başlangıçta şehri tanımadığı için kaygı duyar. Makul fiyatlı yemekler bütçeyi yönetmeye yardımcı olur; tramvay, otobüs, bisiklet yolları ve hızlı tren günlük ulaşımı kolaylaştırır. Bisiklet sağlıklı ve kullanışlıdır. ' +
        '<strong>Past Continuous:</strong> Geçmişte belirli bir anda sürmekte olan eylem <em>was/were + V-ing</em>; bu eylemi kesen kısa olay Simple Past ile kurulur: <em>I was walking home when it started to rain.</em> ' +
        '<strong>Örnek mahalle:</strong> <em>My neighbourhood is quiet and friendly. There is a pharmacy near my home and a park where people can relax. Buses are affordable, but they can be crowded at rush hour.</em>',
      true,
    ),
    olustur(
      [92, 93, 94],
      'Life in the Neighbourhood, City & Social Life - Tema değerlendirmesi',
      'Ulaşım karşılaştırmasında her seçeneğin maliyet, süre, erişilebilirlik ve çevresel etkisi belirtilir. Örnek: <em>The tram is more reliable than a car in rush hour, while cycling is cheaper and more eco-friendly for short trips.</em> Semt tanıtımında konum, atmosfer, hizmetler, dinlenme alanları ve ulaşım seçenekleri yer almalıdır. Ses kayıtlı sorular ilgili dinleme kaydıyla yanıtlanır.',
      true,
    ),
  ],
  [
    olustur(
      [98, 99, 100, 101, 102, 103, 104, 105],
      'Life in the World & Culture - Kültür ve yiyecekler',
      'Present Perfect geçmişte başlayıp şimdi süren durumlarda veya sonucu günümüzde görülen yakın geçmiş olaylarında kullanılır: <em>She has lived here for five years.</em> / <em>They have just finished dinner.</em> Sayılabilen ve sayılamayan isimlere miktar belirteçleri uygun seçilir; <em>need/needn’t</em> gereklilik ve gereksizliği bildirir. ' +
        '<strong>Eid al-Fitr metni:</strong> Metinde geçmeyen değerler 1 (thriftiness), 4 (justice), 6 (diligence). Çıkarımlar: 1, 4 ve 5 doğrudur; 2, 3 ve 6 metinden çıkarılamaz veya aşırı genellemedir. Bayram Ramazan’ın sonunda kutlanır; aileler misafirlere geleneksel yemekler, şekerleme ve kolonya sunar. Yardımlaşma, saygı ve paylaşma öne çıkar. ' +
        '<strong>Question tag örneği:</strong> <em>They have visited the festival, haven’t they?</em>',
      true,
    ),
    olustur(
      [106, 107, 108],
      'Life in the World & Culture - Tema değerlendirmesi',
      '<strong>Örnek kültür karşılaştırması:</strong> <em>People in many countries share special meals with their families. In Türkiye, guests may be offered baklava, sweets, and cologne during Eid. Food traditions can be different, but hospitality brings people together.</em> Ülkeler, milliyetler ve yemek tercihleriyle ilgili açık uçlu cevaplarda örnek ve gerekçe kullanılır. Ses kayıtlı çalışmalar kayıttan yanıtlanmalıdır.',
      true,
    ),
  ],
  [
    olustur(
      [112, 113, 114, 115, 116, 117, 118, 119],
      'Life in Nature & Global Problems - Gelecekten mektup',
      '<strong>Ruby’nin mektubu:</strong> 1-my time = 2060 yılı; 2-your time = 2020’ler; 3-them = dünyanın doğal kaynakları; 4-they = fabrikalarda üretilen laboratuvar yiyecekleri; 5-something = değişim yapma gücü. ' +
        '<strong>Sorun-neden-sonuç:</strong> Kaynakların aşırı ve hızlı tüketilmesi su kıtlığına; kötü atık yönetimi toprak kirliliğine ve tarımın zorlaşmasına; ormanların yok olması hayvanların yaşam alanlarının kaybına ve türlerin tükenmesine yol açar. 3 ve 4, Ruby’nin metninde desteklenmeyen ifadeler olarak elenir; 2, 5 ve 6 metinle uyumludur. ' +
        '<strong>Örnek yanıt:</strong> <em>I will save water by taking shorter showers. I will reuse bags and recycle paper. I will also use less energy at home because small actions can protect natural resources.</em>',
      true,
    ),
    olustur(
      [120, 121, 122],
      'Life in Nature & Global Problems - Tema değerlendirmesi',
      'İlgi cümleleri bir kişi veya şeyi tanımlar: <em>People who save water help the planet.</em> Neden-sonuç bağları: <em>We should reuse materials because it reduces waste.</em> / <em>People waste water, so rivers may dry up.</em> Geleceğe mektupta hitap, sorunlara yanıt, somut vaatler ve umutlu kapanış bulunmalıdır.',
      true,
    ),
  ],
  [
    olustur(
      [126, 127, 128, 129, 130, 131, 132, 133],
      'Life in the Universe & the Future - Space Junk',
      'Zero Conditional genel gerçekleri, First Conditional olası gelecek sonuçlarını anlatır: <em>If water freezes, it becomes ice.</em> / <em>If we reduce space junk, future missions will be safer.</em> ' +
        '<strong>Space Junk:</strong> 1-B, 2-C, 3-A, 4-C. Roket parçaları uzayda kalabilir; çalışmayan uydular yörüngede sürüklenir. Uzay çöpleri uydulara zarar vererek GPS, iletişim ve hava tahminlerini etkileyebilir; kirlilik sürerse gelecekteki görevler güvensizleşir. ' +
        '<strong>Örnek önlem:</strong> <em>If space agencies track old satellites, they will avoid collisions. If engineers design reusable spacecraft, they will leave less rubbish in orbit.</em>',
      true,
    ),
    olustur(
      [134, 135, 136],
      'Life in the Universe & the Future - İMECE ve tema değerlendirmesi',
      '<strong>İMECE metni:</strong> En uygun başlık 3 (The Eye of Türkiye in Space). Çıkarımlar: 1, 2, 4, 5 ve 6 doğru; 3, 7 ve 8 yanlıştır. İMECE, TÜBİTAK UZAY ve Türkiye Uzay Ajansı ekiplerinin geliştirdiği yüksek çözünürlüklü yer gözlem uydusudur. 15 Nisan 2023’te fırlatılmış, ilk test görüntüsünü 29 Nisan’da göndermiştir. Görüntüler çevre koruma, tarım, afet yönetimi, şehir planlama ve güvenlikte kullanılabilir. ' +
        '<strong>Örnek:</strong> <em>If a planet has liquid water, scientists will study whether life can exist there.</em> Uzay araştırmalarına yönelik açık uçlu sunum ve posterlerde bilimsel gerçek ile kişisel tahminler ayrılmalıdır. Ses kayıtlı konsolidasyon cevapları sesle kontrol edilmelidir.',
      true,
    ),
  ],
];
