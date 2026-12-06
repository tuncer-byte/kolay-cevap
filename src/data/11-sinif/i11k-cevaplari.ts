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
    giris: `11. sınıf Kimya ders kitabı ${konu} konu özeti ve etkinlik cevapları.`,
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

export const kimya11Temalari: CevapSayfasi[][] = [
  [
    olustur(
      15,
      47,
      'Etkileşim - Tepkimelerde Enerji Değişimi',
      'Kimyasal tepkimelerde enerji, bağların kırılması ve yeni bağların oluşması sırasında aktarılır. Bağ kırmak enerji gerektirir, bağ oluşumu enerji açığa çıkarır. Ürünlerin enerjisi girenlerden düşükse tepkime ekzotermiktir ve ΔH negatiftir; yüksekse endotermiktir ve ΔH pozitiftir. Bağ enerjileriyle yaklaşık tepkime entalpisi kırılan bağların enerjileri toplamından oluşan bağların enerjileri toplamı çıkarılarak bulunur. Standart tepkime entalpisi, ürün ve girenlerin standart oluşum entalpilerinin stokiyometrik katsayılarla çarpılmış toplamlarının farkıdır; elementlerin standart hâllerindeki oluşum entalpisi sıfır alınır.',
    ),
    olustur(
      48,
      59,
      'Kimyasal Tepkimelerde Hız - Çarpışma Teorisi',
      'Tepkimenin gerçekleşmesi için taneciklerin uygun yönelimle çarpışması ve çarpışma enerjisinin aktivasyon enerjisine ulaşması gerekir. Etkin çarpışma sayısı arttıkça tepkime hızı artabilir. Sıcaklık artışı daha çok taneciğin yeterli enerjiyle çarpışmasını sağlar. Katalizör, daha düşük aktivasyon enerjili alternatif yol sunar; tepkime sonunda harcanmaz ve tepkimenin entalpi değişimini ya da denge konumunu değiştirmez. Tepkime hızı değerlendirmesinde tanecik sayısı, enerji ve yönelim birlikte düşünülür.',
    ),
    olustur(
      60,
      88,
      'Ortalama Tepkime Hızı ve Hıza Etki Eden Faktörler',
      'Ortalama hız, belirli zaman aralığında giren veya ürün derişimindeki değişimden hesaplanır; tepkime denklemindeki katsayılar kullanıldığında maddelere göre hesaplanan hızlar ortak bir tepkime hızıyla ilişkilendirilir. Madde cinsi, fiziksel hâl, derişim, sıcaklık ve temas yüzeyi çarpışma sıklığını ya da etkin çarpışma oranını değiştirebilir. Toz hâlindeki katının temas yüzeyi daha geniş olduğundan uygun koşullarda tepkime hızlanır. Faktör karşılaştırmalarında diğer değişkenler sabit tutularak tek etkenin etkisi incelenir.',
    ),
    olustur(
      89,
      99,
      'Hız Denklemi ve Çok Basamaklı Tepkimeler',
      'Tepkime hız denklemi, hızın giren maddelerin derişimlerine nasıl bağlı olduğunu gösterir; üsler deneysel verilerle belirlenir ve genel durumda denklem katsayılarından doğrudan alınmaz. Hız sabiti sıcaklıkla ve katalizör koşuluyla değişebilir; hız yasasının derecesi üslerin toplamıdır. Çok basamaklı tepkimelerde yavaş basamak toplam hızı sınırlayabilir. Önerilen hız denklemi deney sonuçları ve varsa tepkime mekanizmasıyla tutarlı olmalı; derişim değişimleri kontrollü karşılaştırılmalıdır.',
    ),
    olustur(
      100,
      117,
      'Etkileşim Teması Ölçme ve Değerlendirme',
      'Tema sorularında entalpi işareti enerji alışverişinin yönüyle, bağ enerjileri atomik düzeydeki değişimle ilişkilendirilir. Hız hesaplarında derişim-zaman değişimi ve tepkime katsayıları doğru uygulanır; hız yasası deneysel veriden çıkarılır. Sıcaklık, derişim ve yüzey alanı gibi etkenlerin karşılaştırılmasında değişkenler ayrıştırılır. Katalizörün hıza etkisi ile dengeye etkisi karıştırılmamalıdır. Sayısal sonuçlarda birimler, anlamlı basamaklar ve işlemin fiziksel anlamı kontrol edilir.',
    ),
  ],
  [
    olustur(
      121,
      138,
      'Çeşitlilik - Tersinir Tepkimeler ve Denge',
      'Tersinir tepkimelerde girenlerden ürünlere ve ürünlerden girenlere dönüşüm aynı ortamda gerçekleşebilir. Dinamik denge, ileri ve geri tepkime hızlarının eşit olduğu; derişimlerin zamanla sabit kaldığı durumdur. Dengeye ulaşılması tepkimenin durduğu veya giren ve ürün derişimlerinin eşit olduğu anlamına gelmez. Fiziksel dengeye buharlaşma-yoğuşma, kimyasal dengeye tersinir tepkimeler örnek verilebilir. Dengeye ulaşma süreci hızların değişimi üzerinden, denge durumu ise tanecik miktarları üzerinden açıklanır.',
    ),
    olustur(
      139,
      178,
      'Denge Sabiti, Tepkime Oranı ve Dengeye Etki Eden Faktörler',
      'Denge sabiti K ifadesi dengedeki ürün ve giren derişimlerinden, tepkime katsayıları üs olarak kullanılarak yazılır; saf katı ve sıvılar ifadeye alınmaz. Tepkime oranı Q aynı biçimde anlık derişimlerden hesaplanır: Q<K ise sistem ürün, Q>K ise giren yönünde ilerler; Q=K olduğunda sistem dengededir. Derişim veya gaz basıncı/hacmi değiştiğinde sistem değişimi azaltacak yönde tepki verir. Sıcaklık değişimi denge sabitini değiştirebilir; katalizör ise denge konumunu değiştirmeden dengeye ulaşma süresini kısaltır.',
    ),
    olustur(
      179,
      206,
      'Asit-Baz Dengesi, Suyun Otoiyonizasyonu ve Asit/Baz Kuvveti',
      'Suyun otoiyonizasyonunda H₃O⁺ ve OH⁻ iyonları oluşur; 25 °C’de bu iyon derişimlerinin çarpımı Kw=1,0×10⁻¹⁴’tür. Arrhenius yaklaşımında asit suda H₃O⁺, baz OH⁻ derişimini artırır; Brønsted-Lowry yaklaşımında asit proton verir, baz proton alır; Lewis yaklaşımında asit elektron çifti alır, baz elektron çifti verir. Kuvvetli asit ve bazlar suda büyük oranda iyonlaşırken zayıf olanlar kısmen iyonlaşır. Kuvvet ile derişim aynı kavram değildir; eşit derişimde kuvvetli ve zayıf çözeltiler farklı pH gösterebilir.',
    ),
    olustur(
      207,
      245,
      'pH Hesaplamaları, Nötralleşme ve Titrasyon',
      'pH, hidronyum iyonu derişiminin negatif onluk logaritmasıdır; 25 °C’de pH+pOH=14 bağıntısı kullanılır. Kuvvetli asit ve baz sorularında iyonlaşma oranı ve stokiyometri dikkate alınır; zayıf türlerde denge kurulmadan doğrudan tam iyonlaşma varsayılmaz. Nötralleşmede asit ve baz eşdeğer miktarlarda tepkimeye girer; titrasyonda bilinen derişimli çözeltiyle bilinmeyen derişim, tepkime oranı ve eşdeğerlik noktası kullanılarak bulunur. Göstergenin renk değiştirme aralığı eşdeğerlik çevresine uygun seçilir. Günlük ürün seçimi etiket bilgisi ve güvenli kullanım önerileriyle yapılır.',
    ),
    olustur(
      246,
      261,
      'Çözünürlük Dengesi ve Ortak İyon Etkisi',
      'Az çözünen iyonik katı, çözeltideki iyonlarıyla dinamik denge kurabilir. Çözünürlük çarpımı Kçç, dengedeki iyon derişimlerinin katsayılarına göre üs alınarak çarpılmasıyla yazılır; saf katı ifadeye eklenmez. Molar çözünürlükten iyon derişimleri tepkime denklemindeki oranlarla bulunur. Ortak iyon eklemek genellikle dengeyi katı oluşumu yönüne kaydırıp çözünürlüğü azaltır. Sıcaklığın etkisi çözünme olayının endotermik veya ekzotermik oluşuna bağlıdır; farklı koşullarda Kçç değerleri doğrudan aynı kabul edilmez.',
    ),
    olustur(
      262,
      281,
      'Çeşitlilik Teması Ölçme ve Değerlendirme',
      'Denge sorularında K ve Q ifadeleri doğru türlerle yazılır; katsayılar üs, saf katı ve sıvılar ise ifade dışında tutulur. Dengeye etki eden değişimlerde Le Chatelier ilkesi uygulanırken sıcaklığın denge sabitini değiştirdiği, katalizörün değiştirmediği belirtilir. Asit-baz hesaplamalarında kuvvet-derişim ayrımı korunur; pH ve titrasyon işlemlerinde mol oranları ve birimler gösterilir. Çözünürlük sorularında Kçç, molar çözünürlük ve ortak iyon etkisi ilişkilendirilir.',
    ),
  ],
  [
    olustur(
      285,
      295,
      'Sürdürülebilirlik - Yeşil Hidrojen Enerjisi',
      'Yeşil hidrojen, üretiminde yenilenebilir enerji kullanılan düşük karbonlu hidrojen üretim yollarını ifade eder. Suyun yenilenebilir elektrikle elektrolizi ve organik atıkların fermantasyonla değerlendirilmesi olası yöntemlerdir. Fermantasyonda hidrojen miktarı; mikroorganizma türü, atık içeriği, sıcaklık, pH ve süreç koşullarından etkilenebilir. Üretim miktarı karşılaştırılırken deney değişkenleri kontrol edilir. Hidrojenin enerji taşıyıcısı olduğu, üretim ve depolama süreçlerinin de enerji ve güvenlik gerektirdiği unutulmamalıdır.',
    ),
    olustur(
      296,
      303,
      'Nanoteknolojik Ürünlerin Faydaları ve Olası Zararları',
      'Nanoteknolojik ürünlerde boyut küçüldükçe yüzey alanı ve bazı fiziksel-kimyasal özellikler değişebilir; bu durum kaplama, algılama, tıp ve enerji uygulamalarında yarar sağlayabilir. Aynı özellikler nanoparçacıkların canlılarla ve çevreyle etkileşimini de değiştirebilir. Olası riskler parçacığın türü, boyutu, biçimi, dozu, maruz kalma yolu ve ortam koşullarına bağlıdır. Ürün değerlendirmesinde kullanım yararı, çalışan ve tüketici güvenliği, yaşam döngüsü ve atık yönetimi birlikte incelenir; kanıtlanmamış kesin yargılardan kaçınılır.',
    ),
    olustur(
      304,
      325,
      'Mikroplastikler, Nanoplastikler ve Tema Değerlendirmesi',
      'Mikroplastikler büyük plastiklerin güneş ışığı, aşınma ve çevresel etkilerle parçalanmasıyla veya küçük boyutlu plastiklerin doğrudan kullanımıyla oluşabilir; nanoplastikler daha küçük parçacıklardır. Su, hava ve besin ağları yoluyla taşınmaları canlıların maruz kalma olasılığını artırır; çevresel etkiler parçacık özellikleri ve maruz kalma düzeyine göre değişir. Plastik atığını azaltma, yeniden kullanım, uygun toplama ve arıtma önleyici yaklaşımlardır. Tema değerlendirmesinde oluşum kaynağı, taşınma yolu, olası etki ve çözüm önerisi kanıtlarla ilişkilendirilir.',
    ),
  ],
];
