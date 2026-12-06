import type { CevapSayfasi } from '../types';
import { olustur } from './i11k-ortak';

export const sayfalar: CevapSayfasi[] = [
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
  ];
