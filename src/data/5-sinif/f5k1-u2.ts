import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarU2: CevapSayfasi[] = [
  {
    slug: 'sayfa-59-94', sayfalar: Array.from({ length: 36 }, (_, i) => i + 59), guncelleme: G,
    konu: 'Kuvvet, kütle-ağırlık ilişkisi ve sürtünme',
    giris: 'Kuvvetin yön ve büyüklüğü, dinamometre, kütle ve ağırlık ayrımı ile sürtünmenin etkileri için çözümler.',
    etkinlikler: [{
      tur: 'Ünite etkinlikleri', baslik: 'Kuvveti tanıyalım', sayfa: 59,
      sorular: [
        {
          no: '1', soru: 'Kuvvetin cisimler üzerindeki etkilerine örnek veriniz.',
          cevap: 'Kuvvet cismi hızlandırabilir, yavaşlatabilir, durdurabilir, yönünü değiştirebilir veya şeklini değiştirebilir. Etkinin yönü ve büyüklüğü uygulanan kuvvete bağlıdır.',
        },
        {
          no: '2', soru: 'Kuvveti ölçmek için kullanılan aracı ve birimi yazınız.',
          cevap: 'Kuvvet dinamometreyle ölçülür; ölçü birimi <strong>Newton (N)</strong>’dır. Dinamometrenin ölçebileceği en büyük değeri aşmamak gerekir.',
        },
        {
          no: '3', soru: 'Kütle ile ağırlık arasındaki farkı açıklayınız.',
          cevap: 'Kütle, madde miktarıdır ve kilogramla ölçülür. Ağırlık, cisme etki eden yer çekimi kuvvetidir ve Newton ile ölçülür. Kütle değişmez; ağırlık bulunulan gök cisminin çekimine göre değişebilir.',
        },
        {
          no: '4', soru: 'Sürtünme kuvvetinin hareket üzerindeki etkisini açıklayınız.',
          cevap: 'Sürtünme, temas eden yüzeyler arasında harekete karşı koyar. Pürüzlü yüzeylerde genellikle artar, düzgün yüzeylerde azalır. Yürümeyi ve fren yapmayı kolaylaştırırken hareketli parçalarda aşınmaya ve ısınmaya yol açabilir.',
        },
        {
          no: '5', soru: 'Sürtünmeyi artırma ve azaltmaya yönelik örnekler yazınız.',
          cevap: 'Kaymayı önlemek için ayakkabı tabanlarının desenli yapılması sürtünmeyi artırır. Makine parçalarının yağlanması ise sürtünmeyi azaltır.',
          ornekCevap: true,
        },
        {
          no: '6', soru: 'Sürtünme kuvvetini araştırırken adil bir deney nasıl kurulur?',
          cevap: 'Yüzey türü dışındaki değişkenleri aynı tutarım; aynı cismi aynı biçimde çeker, dinamometre değerini kaydeder ve farklı yüzeylerde deneyi tekrarlarım. Sonuçları tabloyla karşılaştırırım.',
        },
      ],
    }],
  },
];
