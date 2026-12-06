import type { CevapSayfasi } from '../types';
import { G, olustur } from './i11k-ortak';

export const sayfalar: CevapSayfasi[] = [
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
  ];
