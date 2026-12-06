import type { CevapSayfasi } from '../types';
import { olustur } from './i10b-ortak';

export const sayfalar: CevapSayfasi[] = [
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
  ];
