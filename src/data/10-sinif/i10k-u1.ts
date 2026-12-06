import type { CevapSayfasi } from '../types';
import { olustur } from './i10k-ortak';

export const sayfalar: CevapSayfasi[] = [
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
  ];
