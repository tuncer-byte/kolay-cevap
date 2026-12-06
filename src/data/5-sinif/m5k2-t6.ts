import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT6: CevapSayfasi[] = [
  {
    slug: 'sayfa-116-137', sayfalar: Array.from({ length: 22 }, (_, i) => i + 116), guncelleme: G,
    konu: 'Eşitliğin korunumu ve işlem önceliği',
    giris: 'Eşitlikte bilinmeyenleri bulma, işlem özellikleri, kare-küp gösterimi ve işlem önceliğini örnekliyoruz.',
    etkinlikler: [{
      tur: 'Hazır mıyız? ve etkinlikler', baslik: 'Eşitlik ve işlem özellikleri', sayfa: 116,
      sorular: [
        {
          no: '1', soru: 'Eksik işlem sonuçlarını ve bileşenlerini bulunuz.',
          cevap: '<ul><li>742 + 469 = <strong>1 211</strong></li><li>256 + 233 = <strong>489</strong></li><li>827 + 521 = <strong>1 348</strong></li><li>125 × 6 = <strong>750</strong></li><li>278 × 4 = <strong>1 112</strong></li><li>111 × 52 = <strong>5 772</strong></li></ul>',
        },
        {
          no: '2', soru: 'Toplamı 24 olan farklı doğal sayı çiftleri için örnek veriniz.',
          cevap: '<strong>1 + 23, 2 + 22, 3 + 21, 4 + 20, 5 + 19</strong>. Bir toplanan her 1 arttığında diğer toplanan 1 azalır; toplam değişmez.',
        },
        {
          no: '3', soru: 'Toplama ve çarpmanın değişme özelliğini örnekleyiniz.',
          cevap: 'Toplamada <strong>a + b = b + a</strong>, çarpmada <strong>a × b = b × a</strong>. Örneğin 13 + 8 = 8 + 13 ve 9 × 7 = 7 × 9.',
        },
        {
          no: '4', soru: '49 × 12 işlemini farklı bir yolla hesaplayınız.',
          cevap: 'Dağılma özelliğiyle 49 × (10 + 2) = 490 + 98 = <strong>588</strong>.',
        },
        {
          no: '5', soru: 'Bir sayının karesi ve küpü neyi ifade eder?',
          cevap: 'n² = n × n, n³ = n × n × n’dir. Örneğin 5² = <strong>25</strong>, 3³ = <strong>27</strong>. Kareli veya küplü dizilimlerde toplam nesne sayısı bu çarpımlarla bulunur.',
        },
        {
          no: '6', soru: 'İşlem önceliğini hangi sırayla uygularsınız?',
          cevap: 'Önce parantez içini, sonra çarpma ve bölmeyi soldan sağa, en son toplama ve çıkarmayı soldan sağa yaparım. Örneğin 8 + 3 × 4 = 8 + 12 = <strong>20</strong>.',
        },
      ],
    }],
  },
  {
    slug: 'sayfa-138-163', sayfalar: Array.from({ length: 26 }, (_, i) => i + 138), guncelleme: G,
    konu: 'Sayı ve şekil örüntüleri',
    giris: 'Sabit artış ve azalış kurallarıyla sayı örüntülerinin terimlerini buluyor, işlem özelliklerini problem çözmede kullanıyoruz.',
    etkinlikler: [{
      tur: 'Hazır mıyız? ve ölçme-değerlendirme', baslik: 'Örüntüler ve işlemler', sayfa: 138,
      sorular: [
        {
          no: '1', soru: 'Sayı örüntülerini tamamlayıp ardışık terimler arasındaki farkı bulunuz.',
          cevap: '<strong>7, 11, 15, 19, 23, 27</strong> örüntüsünde artış 4’tür. <strong>100, 95, 90, 85, 80, 75, 70</strong> örüntüsünde azalış 5’tir.',
        },
        {
          no: '2', soru: 'Her gün 15 TL biriktiren kişinin 1-5 gün sonundaki toplamını yazınız.',
          cevap: 'Günlere göre toplamlar <strong>15, 30, 45, 60, 75 TL</strong> olur. n. gündeki toplam 15 × n TL’dir.',
        },
        {
          no: '3', soru: '3, 7, 11 çubukla ilerleyen örüntünün sonraki adımını ve 25. adımını bulunuz.',
          cevap: 'Her adımda 4 çubuk eklenir. 4. adımda <strong>15</strong> çubuk; 25. adımda 3 + 24 × 4 = <strong>99</strong> çubuk kullanılır.',
        },
        {
          no: '4', soru: '35 × 7 işlemini iki farklı dağılım yoluyla doğrulayınız.',
          cevap: '(30 + 5) × 7 = 210 + 35 = <strong>245</strong>. Ayrıca 35 × (10 − 3) = 350 − 105 = <strong>245</strong>.',
        },
        {
          no: '5', soru: 'Gram fiyatlarından kilogram fiyatını bularak peynirleri karşılaştırınız.',
          cevap: 'A markası: 140 TL ÷ 400 g × 1 000 g = <strong>350 TL/kg</strong>. B markası: 210 TL ÷ 700 g × 1 000 g = <strong>300 TL/kg</strong>. Kilogram fiyatı daha düşük olduğu için B markası daha ekonomiktir.',
        },
        {
          no: '6', soru: 'Terazide 42 ve 10 bilye arasındaki farkı, soldan sağa aktarılan 1, 3 ve 5 bilyeden sonra bulunuz.',
          cevap: 'Toplam 1 + 3 + 5 = 9 bilye aktarılır. Her aktarım sol-sağ farkını iki azaltır; başlangıç farkı 42 − 10 = 32 olduğundan son fark 32 − 2 × 9 = <strong>14 bilye</strong> olur.',
        },
      ],
    }],
  },
];
