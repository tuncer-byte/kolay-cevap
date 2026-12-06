import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarU1: CevapSayfasi[] = [
  {
    slug: 'sayfa-20-54', sayfalar: Array.from({ length: 35 }, (_, i) => i + 20), guncelleme: G,
    konu: 'Güneş, Dünya ve Ay',
    giris: 'Güneş ve Ay’ın özellikleri, Ay’ın evreleri ve üç gök cisminin hareketleri için örnek çözümler.',
    etkinlikler: [{
      tur: 'Ünite etkinlikleri', baslik: 'Gökyüzündeki komşularımız', sayfa: 20,
      sorular: [
        {
          no: '1', soru: 'Güneş’in bir yıldız olduğunu gösteren özellikleri yazınız.',
          cevap: 'Güneş kendi ışık ve ısısını üretir; çok sıcak gazlardan oluşur. Dünya’ya en yakın yıldız olduğu için gökyüzünde diğer yıldızlardan daha büyük ve parlak görünür.',
        },
        {
          no: '2', soru: 'Ay’ın kendi ışığı olup olmadığını açıklayınız.',
          cevap: 'Ay kendi ışığını üretmez; Güneş’ten gelen ışığı yansıtır. Dünya’dan görülen aydınlık kısmı, Ay’ın Güneş’e ve Dünya’ya göre konumuna bağlı olarak değişir.',
        },
        {
          no: '3', soru: 'Ay’ın ana evrelerini sıralayınız.',
          cevap: '<strong>Yeni ay → ilk dördün → dolunay → son dördün.</strong> Evreler yaklaşık 29,5 günlük döngüde tekrar eder.',
        },
        {
          no: '4', soru: 'Gece ve gündüzün oluşumunu Dünya’nın hareketiyle ilişkilendiriniz.',
          cevap: 'Dünya kendi ekseni çevresinde döner. Güneş’e dönük bölüm gündüzü, diğer bölüm geceyi yaşar. Dünya batıdan doğuya döndüğü için Güneş doğudan doğuyor gibi görünür.',
        },
        {
          no: '5', soru: 'Dünya, Güneş ve Ay’ın hareketlerini karşılaştırınız.',
          cevap: 'Dünya kendi ekseninde döner ve Güneş’in çevresinde dolanır. Ay kendi ekseninde dönerken Dünya’nın çevresinde dolanır. Güneş de kendi ekseninde dönme hareketi yapar.',
        },
        {
          no: '6', soru: 'Gök cisimleri modelinde ölçek kullanırken nelere dikkat edilir?',
          cevap: 'Modelin büyüklükleri ve aralarındaki uzaklıklar gerçek oranları tam yansıtmayabilir. Ölçeğin sınırlı olduğu belirtilmeli; modelin hangi özellikleri gösterdiği açıklanmalıdır.',
        },
      ],
    }],
  },
];
