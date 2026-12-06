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
    giris: `11. sınıf Biyoloji ders kitabı ${konu} konu özeti ve etkinlik cevapları.`,
    konuOzeti: [konu],
    etkinlikler: [{
      tur: 'Ders kitabı çalışmaları',
      baslik: konu,
      sayfa: ilk,
      sorular: [{
        no: 'Etkinlikler',
        soru: `${konu} ile ilgili kavram ve değerlendirme soruları`,
        cevap,
        ornekCevap: true,
      }],
    }],
  };
};

export const biyoloji11Temalari: CevapSayfasi[][] = [
  [
    olustur(
      14,
      41,
      'Canlıların Uyaranlara Tepkisi ve Bitkisel Hormonlar',
      'Canlılar çevresel ve içsel uyaranları algılar, bunlara yapı ve yaşam biçimlerine uygun tepkiler verir. Bitkilerde oksin, giberellin, sitokinin, absisik asit ve etilen gibi hormonlar büyüme, gelişme, dormansi ve olgunlaşmayı düzenler. Tropizma, uyaranın yönüne bağlı büyüme hareketidir; yönelme uyarana doğru ya da ondan uzağa olabilir. Nasti hareketi ise uyaranın yönünden bağımsızdır. Örneğin gövdenin ışığa yönelmesi fototropizma, bazı yaprakların dokunmayla kapanması nastik harekettir. Tepki türü açıklanırken uyaran, tepki ve hareketin yön ilişkisi belirtilir.',
    ),
    olustur(
      42,
      61,
      'Duyu Reseptörleri, Nöronlar ve Duyu Organları',
      'Duyu reseptörleri ışık, basınç, sıcaklık veya kimyasal maddeler gibi uyaranları algılayıp sinirsel sinyale dönüştürür. Nöronda dendritler uyarıyı alır, hücre gövdesi düzenler ve akson sinyali başka hücrelere iletir. Nöronlar arasında sinaps bulunur; kimyasal iletimde nörotransmitterler görev alır. Duyu organlarındaki özelleşmiş reseptörler, uyaranı sinir sistemi tarafından değerlendirilebilecek hâle getirir. Bir duyu olayını açıklarken uyaranın reseptöre ulaşmasından oluşan algıya kadar olan basamaklar sıralanır.',
    ),
    olustur(
      64,
      87,
      'Hayvanlarda Sinir Sistemi ve Refleksler',
      'Hayvanlarda sinir sisteminin örgütlenmesi canlı gruplarına göre değişir; bazı gruplarda sinir ağı, bazılarında merkezîleşmiş beyin ve sinir kordonları görülür. İnsanda merkezî sinir sistemi beyin ve omurilikten, çevresel sinir sistemi ise bunlarla vücut arasındaki sinirlerden oluşur. Refleks, belirli bir uyarana verilen hızlı ve istemsiz tepkidir. Refleks yayında reseptör, duyu nöronu, merkezî sinir sistemindeki bağlantı, motor nöron ve tepki organı görev alır. Tepkinin güvenlik ve yaşamsal işlevlerle ilişkisi örnek üzerinden açıklanabilir.',
    ),
    olustur(
      88,
      105,
      'Harekete Dayalı Tepki ve İskelet Kaslarının Çalışması',
      'Hareket, kemiklerin, eklemlerin ve kasların eş güdümlü çalışmasıyla gerçekleşir. İskelet kasları kemiklere tendonlarla bağlanır; eklem yapısı hareketin yönünü ve genişliğini etkiler. Kaslar çoğunlukla zıt çalışan çiftler hâlindedir: biri kasılırken diğeri gevşer. Kas liflerinde aktin ve miyozin filamentlerinin birbirine göre kayması sarkomerin kısalmasını sağlar; süreçte ATP ve kalsiyum iyonları kullanılır. Kasılma ve gevşeme açıklanırken sinirsel uyarı, enerji kullanımı ve filamentlerin hareketi ilişkilendirilir.',
    ),
    olustur(
      106,
      140,
      'Bağışıklık, Alerjik Tepkiler ve Tema Değerlendirmesi',
      'Doğal bağışıklık hızlı ve özgül olmayan savunma; kazanılmış bağışıklık ise belirli antijenlere karşı gelişen ve bağışıklık belleği oluşturabilen savunmadır. Deri ve mukozalar, fagositik hücreler, B lenfositleri, T lenfositleri ve antikorlar bu savunmada farklı görevler üstlenir. Aşılar bağışıklık sisteminin hedefi tanımasına yardımcı olur. Alerji, normalde zararsız bir maddeye karşı aşırı bağışıklık tepkisidir. Tema değerlendirmesinde bağışıklık türleri ve tepki basamakları sınıflandırılır; açıklamalar uyaran, savunma bileşeni ve sonuç arasında neden-sonuç bağı kurar.',
    ),
  ],
  [
    olustur(
      144,
      167,
      'Homeostazi ve Geri Bildirim',
      'Homeostazi, değişen koşullara rağmen iç ortamın belirli sınırlar içinde tutulmasıdır; sıcaklık, su dengesi ve kan glikozu buna örnektir. Değişken algılandığında düzenleyici sistemler uygun tepkiyi başlatır. Negatif geri bildirim, değişimi azaltarak dengeye yaklaştırır; pozitif geri bildirim ise belirli bir olay tamamlanıncaya kadar değişimi güçlendirir. Sinir sistemi hızlı ve kısa süreli yanıtların, endokrin sistem ise hormonlarla düzenlenen daha uzun süreli yanıtların oluşmasına katkı verir. Bir homeostatik döngü; değişken, algılayıcı, düzenleyici merkez ve tepki organı üzerinden açıklanır.',
    ),
    olustur(
      168,
      189,
      'Endokrin Sistem, Hormonlar ve Dolaşım',
      'Endokrin bezler hormonlarını kana verir; hormonlar hedef hücrelerdeki uygun reseptörlere bağlanarak işlev görür. Hormon düzeyleri çoğunlukla geri bildirim mekanizmalarıyla düzenlenir. İnsülin kan glikozunun hücrelere alınmasını ve depolanmasını desteklerken glukagon kan glikozunu yükselten süreçleri uyarır. Dolaşım sistemi hormonları ve maddeleri taşır; doku ve organların gereksinimlerine göre kan akışının düzenlenmesi homeostaziye katkı sağlar. Hormon etkileri açıklanırken salgılandığı yer, hedef doku ve değiştirilen iç koşul belirtilir.',
    ),
    olustur(
      190,
      209,
      'Solunum, Boşaltım ve Sistemlerin Eşgüdümü',
      'Solunum sistemi oksijenin alınmasına ve karbondioksitin uzaklaştırılmasına; boşaltım sistemi ise metabolik atıkların atılması ve su-tuz dengesinin düzenlenmesine katkı verir. Böbreklerde nefronlar kanı süzer, gerekli maddelerin geri emilmesini ve bazı maddelerin salgılanmasını sağlar. Akciğerler, böbrekler, dolaşım sistemi ve sinir-endokrin düzenleme birlikte çalışarak kanın bileşimini ve iç ortamı dengede tutar. Bir sistemin işlevi değerlendirilirken diğer sistemlerle madde taşınması ve düzenleme ilişkisi göz önünde bulundurulur.',
    ),
    olustur(
      210,
      231,
      'Homeostazinin Bozulması ve Sağlık Durumları',
      'Homeostatik düzenin bozulması sağlık sorunlarına yol açabilir. Diabetes mellitus, insülinin yetersizliği ya da etkisindeki sorunlarla ilişkili kan glikozu düzensizliğidir; diabetes insipidus ise su dengesi ve antidiüretik hormon işleviyle ilişkilidir, glikoz metabolizmasıyla aynı bozukluk değildir. Kan basıncı anormallikleri dolaşım sistemi ve damar sağlığıyla; obezite ise enerji dengesi, biyolojik ve çevresel etkenlerin birlikte değerlendirilmesiyle ele alınır. Koruyucu sağlık, tanı ve tedavi için sağlık uzmanına başvurulmalıdır. Değerlendirme sorularında belirtiler, ilişkili sistem ve homeostatik mekanizma birbirine karıştırılmadan açıklanır.',
    ),
  ],
];
