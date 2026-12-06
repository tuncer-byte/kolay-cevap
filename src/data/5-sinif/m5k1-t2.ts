import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT2: CevapSayfasi[] = [
  {
    slug: 'sayfa-94-109', sayfalar: Array.from({ length: 16 }, (_, i) => i + 94), guncelleme: G,
    konu: 'Çok basamaklı doğal sayılar',
    giris: 'Doğal sayıları okuma-yazma, bölük ve basamak değerlerini belirleme sorularını çözüyoruz.',
    etkinlikler: [{
      tur: 'Hazır mıyız? ve etkinlikler', baslik: 'Sayıları okuma ve basamak değeri', sayfa: 94,
      sorular: [
        {
          no: '1', soru: 'Verilen beş ve altı basamaklı doğal sayıları yazıyla ifade ediniz.',
          cevap: '<ul><li>12 805: on iki bin sekiz yüz beş</li><li>562 349: beş yüz altmış iki bin üç yüz kırk dokuz</li><li>5 000: beş bin</li><li>70 300: yetmiş bin üç yüz</li><li>630 000: altı yüz otuz bin</li></ul>',
        },
        {
          no: '2', soru: 'Yazıyla verilen doğal sayıları rakamla yazınız.',
          cevap: '<ul><li>Yirmi sekiz bin iki yüz beş: <strong>28 205</strong></li><li>Bin üç yüz: <strong>1 300</strong></li><li>Yedi yüz on üç bin iki: <strong>713 002</strong></li><li>Kırk bin beş yüz otuz iki: <strong>40 532</strong></li><li>Dokuz yüz bin: <strong>900 000</strong></li></ul>',
        },
        {
          no: '3', soru: '97 577 sayısının basamak değerlerini ve okunuşunu yazınız.',
          cevap: 'Basamak değerleri 90 000, 7 000, 500, 70 ve 7’dir. Sayı “doksan yedi bin beş yüz yetmiş yedi” diye okunur.',
        },
        {
          no: '4', soru: 'Turist sayıları tablosundaki en büyük ve en küçük değeri belirleyiniz.',
          cevap: 'En büyük değer Rusya’dan gelen <strong>148 016</strong>, en küçük değer Türkmenistan’dan gelen <strong>9 496</strong> kişidir.',
        },
      ],
    }],
  },
  {
    slug: 'sayfa-110-124', sayfalar: Array.from({ length: 15 }, (_, i) => i + 110), guncelleme: G,
    konu: 'Doğal sayılarla işlemler ve gerçek yaşam problemleri',
    giris: 'Toplama, çıkarma, çarpma ve bölme işlemlerini zihinden yapıyor; işlemleri problem çözümünde kullanıyoruz.',
    etkinlikler: [{
      tur: 'Etkinlikler ve problemler', baslik: 'İşlem stratejileri', sayfa: 110,
      sorular: [
        {
          no: '1', soru: 'Zihinden toplama ve çıkarma işlemlerini yapınız.',
          cevap: '56 + 19 = <strong>75</strong>; 82 + 15 = <strong>97</strong>; 78 − 27 = <strong>51</strong>; 57 − 14 = <strong>43</strong>.',
        },
        {
          no: '2', soru: 'İşlemlerin sonuçlarını bulunuz.',
          cevap: '175 + 88 = <strong>263</strong>; 716 + 374 = <strong>1 090</strong>; 871 − 372 = <strong>499</strong>; 7 643 − 5 312 = <strong>2 331</strong>.',
        },
        {
          no: '3', soru: '10 ve 100 ile çarpma ve bölme işlemlerini tamamlayınız.',
          cevap: '44 × 10 = <strong>440</strong>; 40 × 40 = <strong>1 600</strong>; 28 × 100 = <strong>2 800</strong>; 250 ÷ 10 = <strong>25</strong>; 800 ÷ 100 = <strong>8</strong>; 90 ÷ 30 = <strong>3</strong>.',
        },
        {
          no: '4', soru: 'Kâğıt geri dönüşümüyle kurtarılan ağaç sayısını bulunuz.',
          cevap: '7 000 kg, 1 000 kg’ın 7 katıdır. 7 × 17 = <strong>119 yetişkin ağaç</strong> kesilmekten kurtarılır.',
        },
        {
          no: '5', soru: 'Dört dağın yükseklikleri toplamından beşinci dağın alabileceği en büyük tam sayı yüksekliği bulunuz.',
          cevap: 'İlk dört dağın toplamı 1 411 + 2 185 + 1 319 + 1 277 = 6 192 metredir. Beş dağın toplamı 7 450 metreyi aşmayacağı için beşinci dağ en fazla 7 450 − 6 192 = <strong>1 258 m</strong> olabilir.',
        },
        {
          no: '6', soru: 'Napier çubuklarıyla ilgili performans çalışması için bir çözüm önerisi veriniz.',
          cevap: 'Her çubukta 1’den 9’a kadar sayıların çarpım satırları hazırlanır. Çarpılacak sayının rakamlarına ait çubuklar yan yana getirilir; istenen çarpımın satırındaki hücreler çapraz çizgiler boyunca toplanarak sonuç bulunur. Araştırma ve tasarım bölümü öğrencinin özgün çalışmasıdır.',
          ornekCevap: true,
        },
      ],
    }],
  },
  {
    slug: 'sayfa-125-137', sayfalar: Array.from({ length: 13 }, (_, i) => i + 125), guncelleme: G,
    konu: 'İşlemlerle problem çözme ve değerlendirme',
    giris: 'Doğal sayılarla işlemlerin günlük yaşam problemlerinde seçilmesi ve sonuçların kontrol edilmesi için çözümler.',
    etkinlikler: [{
      tur: 'Ölçme ve değerlendirme', baslik: 'İşlem problemleri', sayfa: 135,
      sorular: [
        {
          no: '1', soru: 'Sekiz basamaklı en büyük sayıyı, verilen rakamları birer kez kullanarak oluşturunuz.',
          cevap: 'Rakamları büyükten küçüğe sıralayınca sayı <strong>87 654 310</strong> olur. Binler bölüğündeki rakamların toplamı 6 + 5 + 4 = <strong>15</strong>; milyonlar basamağının basamak değeri <strong>7 000 000</strong>’dır.',
        },
        {
          no: '2', soru: 'Doğal sayı problemlerinde uygun işlemi nasıl seçersiniz?',
          cevap: 'Birleştirme ve toplam miktarı bulmada toplama; fark veya kalan miktarı bulmada çıkarma; eş grupların toplamında çarpma; eşit paylaştırma ve gruplama durumlarında bölme kullanılır. Sonucu tahmin ederek ve ters işlemle kontrol etmek hataları yakalar.',
        },
        {
          no: '3', soru: 'Açık uçlu problem kurma çalışmasına örnek veriniz.',
          cevap: 'Bir kütüphaneye her biri 125 kitap alan 8 koli kitap gelmiştir. Kitapların 275’i raflara yerleştirilirse kaç kitap kalır? Çözüm: 8 × 125 − 275 = <strong>725 kitap</strong>.',
          ornekCevap: true,
        },
      ],
    }],
  },
];
