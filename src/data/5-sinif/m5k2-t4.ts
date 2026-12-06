import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT4: CevapSayfasi[] = [
  {
    slug: 'sayfa-14-33', sayfalar: Array.from({ length: 20 }, (_, i) => i + 14), guncelleme: G,
    konu: 'Kesirleri farklı biçimlerde gösterme',
    giris: 'Birim kesirleri karşılaştırıyor; tam sayılı, bileşik, denk ve ondalık kesir gösterimlerini örnekliyoruz.',
    etkinlikler: [{
      tur: 'Hazır mıyız? ve etkinlikler', baslik: 'Kesir modelleri ve gösterimleri', sayfa: 14,
      sorular: [
        {
          no: '1', soru: 'Birim kesirleri karşılaştırınız.',
          cevap: 'Birim kesirlerde pay 1’dir. Paydası küçük olan kesir daha büyüktür; bu nedenle <strong>1/4 &gt; 1/12</strong>.',
        },
        {
          no: '2', soru: 'Bileşik kesri tam sayılı kesre nasıl dönüştürürsünüz?',
          cevap: 'Payı paydaya bölerim. Bölüm tam kısmı, kalan payı, bölen paydayı verir. Örneğin <strong>11/7 = 1 4/7</strong>.',
        },
        {
          no: '3', soru: 'Tam sayılı kesri bileşik kesre nasıl dönüştürürsünüz?',
          cevap: 'Tam kısmı paydayla çarpıp payı ekler, sonucu paya yazarım: <strong>2 2/3 = (2 × 3 + 2)/3 = 8/3</strong>.',
        },
        {
          no: '4', soru: 'Paydası 10 olan kesirleri ondalık gösterime çeviriniz.',
          cevap: '<strong>3/10 = 0,3</strong> ve <strong>18/10 = 1,8</strong>. Payda 10 olduğunda virgülden sonra bir basamak yazılır.',
        },
        {
          no: '5', soru: 'Yüzde ve kesir gösterimleri arasındaki ilişkiyi açıklayınız.',
          cevap: 'Yüzde, paydası 100 olan kesir anlamına gelir. Örneğin <strong>%40 = 40/100 = 2/5 = 0,4</strong>.',
        },
      ],
    }],
  },
  {
    slug: 'sayfa-34-53', sayfalar: Array.from({ length: 20 }, (_, i) => i + 34), guncelleme: G,
    konu: 'Kesirleri karşılaştırma ve değerlendirme',
    giris: 'Kesirleri sayı doğrusu ve eş değer kesirlerden yararlanarak sıralıyor; araştırma görevlerinde oranları yorumluyoruz.',
    etkinlikler: [{
      tur: 'Etkinlikler ve ölçme-değerlendirme', baslik: 'Kesir karşılaştırma', sayfa: 34,
      sorular: [
        {
          no: '1', soru: 'Payları eşit iki kesri nasıl karşılaştırırsınız?',
          cevap: 'Bütünler eşitse payları aynı olan kesirlerde paydası küçük olan daha büyüktür. Örneğin <strong>3/5 &gt; 3/8</strong>.',
        },
        {
          no: '2', soru: 'Paydaları eşit iki kesri nasıl karşılaştırırsınız?',
          cevap: 'Paydalar eşitse payı büyük olan kesir daha büyüktür. Örneğin <strong>5/9 &gt; 2/9</strong>.',
        },
        {
          no: '3', soru: 'Pay ve paydaları farklı iki kesri karşılaştırmanın güvenilir bir yolunu yazınız.',
          cevap: 'Kesirleri ortak paydada eş değer kesirlere dönüştürür, sonra payları karşılaştırırım. Alternatif olarak paydaları çapraz çarpımla karşılaştırabilirim; örneğin a/b ve c/d için a × d ile c × b karşılaştırılır.',
        },
        {
          no: '4', soru: 'Kesir karşılaştırmalı araştırma veya sunum görevi için örnek bir çalışma planı veriniz.',
          cevap: 'Güvenilir bir kaynaktan iki yılın verilerini toplar, her değeri toplam içindeki kesir veya yüzde olarak yazar, ortak payda ya da yüzde kullanarak karşılaştırır ve kullandığım kaynağı belirtirim.',
          ornekCevap: true,
        },
        {
          no: '5', soru: 'Sayı doğrusunda kesirlerin sıralamasını nasıl kontrol edersiniz?',
          cevap: '0 ile 1 arasını payda kadar eş parçaya bölerim; pay kadar ilerleyip noktayı işaretlerim. Sağda bulunan kesir daha büyüktür. 1’den büyük kesirlerde tam kısımları da karşılaştırırım.',
        },
      ],
    }],
  },
];
