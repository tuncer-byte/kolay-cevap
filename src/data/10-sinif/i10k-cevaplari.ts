import type { CevapSayfasi } from '../types';

const G = '2026-12-06';
const aralik = (ilk: number, son: number) => Array.from({ length: son - ilk + 1 }, (_, i) => ilk + i);

const olustur = (ilk: number, son: number, konu: string, cevap: string): CevapSayfasi => {
  const sayfalar = aralik(ilk, son);
  return {
    slug: `sayfa-${ilk}-${son}`,
    sayfalar,
    guncelleme: G,
    konu,
    giris: `10. sınıf Kimya ders kitabı ${konu} konu özeti ve etkinlik cevapları.`,
    konuOzeti: [konu],
    etkinlikler: [{
      tur: 'Ders kitabı çalışmaları',
      baslik: konu,
      sayfa: ilk,
      sorular: [{
        no: 'Etkinlikler',
        soru: `${konu} ile ilgili kavram ve hesaplama soruları`,
        cevap,
        ornekCevap: true,
      }],
    }],
  };
};

export const kimya10Temalari: CevapSayfasi[][] = [
  [
    olustur(
      21,
      34,
      'Etkileşim - Kimyasal Değişim ve Tepkime Modelleme',
      'Kimyasal değişimde atomlar yeniden düzenlenir; yeni maddeler oluşur ve toplam atom türü ile sayısı korunur. Renk veya koku değişimi, gaz çıkışı, çökelti oluşumu ve enerji değişimi kimyasal tepkimeye işaret edebilir; tek bir belirti her durumda kesin kanıt sayılmaz. Tepkime denklemi yazılırken giren ve ürünlerdeki element atomları sayılır, modeller bu korunumu görünür kılar. Denklem denkleştirilirken formüllerin alt indisleri değiştirilmez; yalnızca maddelerin önündeki katsayılar düzenlenir.',
    ),
    olustur(
      35,
      46,
      'Kimyasal Tepkime Türleri',
      'Çökelme tepkimesinde sulu çözeltilerdeki iyonlar birleşerek az çözünen katı oluşturabilir. Asit-baz tepkimelerinde proton aktarımı gerçekleşir; uygun koşullarda tuz ve su oluşur. İndirgenme-yükseltgenme tepkimelerinde elektron alışverişi vardır: elektron veren tür yükseltgenir, elektron alan tür indirgenir. Tepkime türü belirlenirken ürünlerin hâli, iyonların davranışı ve yükseltgenme basamaklarındaki değişim incelenir; denklemler atom ve yük korunumu gözetilerek yazılır.',
    ),
    olustur(
      47,
      60,
      'Mol Kavramı ve Saf Maddelerin Ölçülebilir Özellikleri',
      'Mol, tanecik miktarı birimidir ve 1 mol yaklaşık 6,02 × 10²³ tanecik içerir. Madde miktarı n=m/M bağıntısıyla kütleden, n=N/NA bağıntısıyla tanecik sayısından bulunur. Mol kütlesi bileşiğin formülündeki atomların mol kütleleri toplanarak hesaplanır. Saf maddelerin ölçülebilir özellikleri karşılaştırılırken madde miktarı, birim ve deney koşulları belirtilmelidir. Hesaplamalarda verilen büyüklükler SI birimleriyle yazılır ve sonuç anlamlı basamaklarla kontrol edilir.',
    ),
    olustur(
      61,
      76,
      'Tepkime Denklemlerini Denkleştirme ve Stokiyometri',
      'Denkleştirilmiş tepkime denklemindeki katsayılar maddelerin tanecik ve mol oranlarını verir. Tepkime hesabında önce denklem denkleştirilir, verilen madde mol miktarına çevrilir, katsayı oranı uygulanır ve istenen birime dönüştürülür. Birden fazla giren madde verildiğinde sınırlayıcı madde ürünü belirler; diğer madde artan kalabilir. Yüzde verim, deneysel ürün miktarının kuramsal ürün miktarına oranının yüzdeyle ifade edilmesidir. Her adımda birimler ve atom korunumu kontrol edilir.',
    ),
    olustur(
      77,
      87,
      'Gazların Özellikleri ve Kinetik Moleküler Teori',
      'Gaz tanecikleri kap içinde sürekli, rastgele hareket eder; tanecikler arası uzaklık görece büyük olduğundan gazlar sıkıştırılabilir ve kabın tamamını doldurur. Kinetik moleküler modele göre ideal gaz taneciklerinin hacmi ihmal edilir ve çarpışmalar esnektir. Sıcaklık taneciklerin ortalama kinetik enerjisiyle ilişkilidir. Basınç, taneciklerin kap yüzeyine çarpması sonucu oluşur. Gaz örneklerinde basınç, hacim, sıcaklık ve tanecik miktarından hangilerinin sabit tutulduğu belirtilmelidir.',
    ),
    olustur(
      88,
      95,
      'Gaz Yasaları',
      'Sıcaklık Kelvin cinsinden kullanıldığında Boyle yasası sabit sıcaklık ve mol sayısında basınç ile hacmin ters orantılı olduğunu; Charles yasası sabit basınçta hacmin mutlak sıcaklıkla doğru orantılı olduğunu gösterir. Gay-Lussac yasasında sabit hacimde basınç sıcaklıkla doğru orantılıdır; Avogadro yasasında sabit sıcaklık ve basınçta hacim mol sayısıyla doğru orantılıdır. Birleşik gaz yasası sorularında sabit kalan değişkenler belirlenir ve birimler eşitlenerek uygun bağıntı seçilir.',
    ),
    olustur(
      96,
      111,
      'İdeal Gaz Yasası, Difüzyon ve Efüzyon',
      'İdeal gaz denklemi PV=nRT basınç, hacim, mol miktarı ve mutlak sıcaklık arasındaki ilişkiyi verir; R sabiti seçilen birimlerle uyumlu kullanılmalıdır. Difüzyon gaz taneciklerinin yayılıp karışması, efüzyon ise küçük bir delikten geçerek başka ortama çıkmasıdır. Graham yasasına göre aynı koşullarda gazların yayılma veya efüzyon hızı molar kütlelerinin kareköküyle ters orantılıdır; daha hafif gaz daha hızlı hareket eder. Karşılaştırmada gazların molar kütleleri ve koşulların aynı olup olmadığı kontrol edilir.',
    ),
    olustur(
      112,
      143,
      'Etkileşim Teması Ölçme ve Değerlendirme',
      'Tepkime sorularında atom ve yük korunumu sağlanır; stokiyometrik hesaplamada denklem katsayıları mol oranı olarak kullanılır. Gaz sorularında basınç, hacim ve sıcaklığın değişim yönü doğru belirlenir; sıcaklık Kelvin’e çevrilir ve R birimi verilenlerle tutarlı seçilir. Difüzyon-efüzyon kıyaslamalarında molar kütle bağıntısı uygulanır. Sonuçlar uygun birimle yazılır, yaklaşık değerlerin fiziksel anlamı kontrol edilir ve açık uçlu açıklamalar hesaplama adımlarıyla gerekçelendirilir.',
    ),
  ],
  [
    olustur(
      147,
      166,
      'Çeşitlilik - Çözeltiler ve Çözünme',
      'Çözelti, çözücü ile çözünmüş taneciklerin homojen karışımıdır. Çözünme sırasında çözücü-çözücü ve çözünen-çözünen etkileşimleri zayıflarken yeni çözücü-çözünen etkileşimleri oluşur. Benzer polarite ve etkileşim türleri çözünmeyi kolaylaştırabilir; iyonik maddeler polar çözücülerde iyonlarına ayrılarak çözünebilir. Çözünme iyonik, moleküler, fiziksel veya kimyasal süreçlerle gerçekleşebilir. Çözünme modeli çizilirken tanecik türü, yükü ve çözücüyle etkileşimi doğru gösterilir.',
    ),
    olustur(
      167,
      190,
      'Çözünürlük, Çözelti Türleri ve Çözünürlüğe Etki Eden Faktörler',
      'Çözünürlük belirli sıcaklık ve basınçta çözücü miktarı başına çözünebilen en yüksek madde miktarıdır. Çoğu katının çözünürlüğü sıcaklıkla artabilir; gazların sıvılardaki çözünürlüğü genellikle sıcaklık arttıkça azalır ve basınç arttıkça yükselir. Doymamış çözelti daha fazla madde çözebilir, doymuş çözelti denge miktarına ulaşmıştır, aşırı doymuş çözelti ise kararsız olabilir. Elektrolit çözeltiler hareketli iyon içererek elektrik akımını iletir; elektrolit olmayan çözeltiler iyon oluşturmaz. Çözünen madde cinsi, çözücü ve koşullar birlikte değerlendirilir.',
    ),
    olustur(
      191,
      206,
      'Derişim Birimleri ve Koligatif Özellikler',
      'Molarite, çözünen maddenin mol sayısının çözelti hacmine oranıdır: M=n/V. ppm, çok düşük derişimleri ifade etmekte kullanılır ve hangi kütle ya da hacim oranının esas alındığı belirtilmelidir. Çözelti hazırlanırken son hacim çözücü hacmi değil, çözelti hacmidir. Uçucu olmayan çözünen taneciklerin sayısı arttıkça çözücünün buhar basıncı düşer; kaynama noktası yükselir ve donma noktası düşer. Koligatif özellikler çözünenin kimliğinden çok çözeltideki tanecik sayısına bağlıdır.',
    ),
    olustur(
      207,
      229,
      'Çeşitlilik Teması Ölçme ve Değerlendirme',
      'Çözelti sorularında çözünen ve çözücü belirlenir; çözünme türü tanecik düzeyinde açıklanır. Çözünürlük grafikleri okunurken sıcaklık ve basınç koşulları belirtilir, doymamış-doymuş-aşırı doymuş ayrımı grafikteki sınırla yapılır. Molarite hesaplarında çözelti hacmi litreye çevrilir; seyreltmede çözünen mol miktarının korunduğu dikkate alınır. Kaynama ve donma noktası değişimleri çözünen tanecik sayısıyla ilişkilendirilir. Sonuçlar uygun birim ve işlem adımlarıyla gösterilir.',
    ),
  ],
  [
    olustur(
      233,
      242,
      'Sürdürülebilirlik - Yeşil Kimya ve Mikro Ölçekli Deneyler',
      'Yeşil kimya, zararlı atık oluşmadan önce önlemeyi, daha güvenli kimyasallar seçmeyi ve enerji ile kaynak kullanımını azaltmayı amaçlar. Mikro ölçekli deneylerde daha az madde kullanılması atık miktarını ve maruz kalma riskini azaltabilir; yine de uygun koruyucu ekipman ve güvenli atık yönetimi gerekir. Deney tasarlanırken amaç, değişkenler, kullanılan madde miktarı, güvenlik önlemleri ve atığın nasıl bertaraf edileceği önceden belirlenir. Bir yöntemin çevreci olduğu iddiası, yaşam döngüsü ve olası yan etkiler değerlendirilerek desteklenmelidir.',
    ),
    olustur(
      243,
      251,
      'Atmosferdeki Tepkimeler ve Küresel Sorunlar',
      'Atmosferdeki kimyasal tepkimeler doğal süreçler ve insan kaynaklı salımlar tarafından etkilenir. Fosil yakıt yanması partikül ve gaz kirleticileri artırabilir; azot ve kükürt oksitleri asit çökelmesine katkıda bulunabilir. Sera gazlarının artışı ısı dengesini değiştirerek küresel iklim değişikliğini güçlendirir; bazı gazların stratosferdeki tepkimeleri ozon tabakasını etkileyebilir. Sorunların azaltılmasında emisyonları kaynağında düşürme, temiz enerji, verimli üretim ve bilimsel ölçüm önemlidir. Bir gazın her çevresel soruna aynı biçimde yol açtığı varsayılmamalıdır.',
    ),
    olustur(
      252,
      258,
      'Sürdürülebilirlik Teması Ölçme ve Değerlendirme',
      'Tema sorularında bir kimyasal süreç; kullanılan madde, oluşan ürün, enerji tüketimi ve atık yönünden değerlendirilir. Yeşil kimya önerisi atığı kaynağında önlemeli veya tehlikeli maddeleri daha güvenli seçeneklerle değiştirmelidir. Atmosfer kaynaklı sorunlar ilgili gaz ve tepkimeyle eşleştirilir; çözüm önerileri salım kaynağı ve beklenen etkiyle ilişkilendirilir. Deney ve çevre yorumlarında kanıt kullanılır, güvenlik ve belirsizlikler göz ardı edilmez.',
    ),
  ],
];
