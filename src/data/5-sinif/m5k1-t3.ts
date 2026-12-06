import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT3: CevapSayfasi[] = [
  {
    slug: 'sayfa-140-149', sayfalar: Array.from({ length: 10 }, (_, i) => i + 140), guncelleme: G,
    konu: 'Dikdörtgenin çevresi ve alanı',
    giris: 'Uzunluk ölçü birimlerini dönüştürüyor, dikdörtgen çevresini ve alanını bulma yöntemlerini açıklıyoruz.',
    etkinlikler: [{
      tur: 'Hazır mıyız? ve etkinlikler', baslik: 'Uzunluk, çevre ve alan', sayfa: 140,
      sorular: [
        {
          no: '1', soru: 'Uzunluk ölçü birimlerini uygun nesne ve uzaklıklarla eşleştiriniz.',
          cevap: 'Temel birim metredir. Kitap kenarı için santimetre; sınıf tabanı için metre; ülkeler arası uzaklık için kilometre uygundur. <strong>1 m = 100 cm = 1 000 mm</strong>.',
        },
        {
          no: '2', soru: 'Bir dikdörtgenin çevre uzunluğu nasıl hesaplanır?',
          cevap: 'Karşılıklı kenarlar eşit olduğundan çevre, uzun ve kısa kenarların toplamının iki katıdır: <strong>Ç = 2 × (uzun kenar + kısa kenar)</strong>. Örneğin 5 m ve 3 m kenarlı dikdörtgenin çevresi 16 m’dir.',
        },
        {
          no: '3', soru: 'Dikdörtgenin alanını birim karelerle nasıl açıklarsınız?',
          cevap: 'Dikdörtgeni kaplayan birim kareleri sayarız. Satır ve sütun sayıları kenar uzunluklarını verdiğinde alan <strong>uzun kenar × kısa kenar</strong> olur; birimi kare birimdir.',
        },
        {
          no: '4', soru: 'Alanı ve çevresi aynı olan farklı dikdörtgenlere örnek veriniz.',
          cevap: 'Çevresi 16 birim olan 2 × 6 ve 3 × 5 dikdörtgenlerinin çevreleri eşittir; alanları sırasıyla 12 ve 15 birimkaredir. Bu, aynı çevrenin farklı alanlarla oluşabileceğini gösterir.',
          ornekCevap: true,
        },
      ],
    }],
  },
  {
    slug: 'sayfa-150-163', sayfalar: Array.from({ length: 14 }, (_, i) => i + 150), guncelleme: G,
    konu: 'Dikdörtgende çevre ve alan ilişkisi',
    giris: 'Alanı sabit veya çevresi sabit dikdörtgenleri karşılaştırıyor; birim kare, piksel tasarımı ve ölçme problemlerini çözüyoruz.',
    etkinlikler: [{
      tur: 'Etkinlikler', baslik: 'Alan-çevre problemleri', sayfa: 150,
      sorular: [
        {
          no: '1', soru: 'Alanı 24 m² olan dikdörtgen için doğal sayı kenar uzunluklarını yazınız.',
          cevap: 'Olası kenar çiftleri <strong>1 m × 24 m, 2 m × 12 m, 3 m × 8 m ve 4 m × 6 m</strong>’dir. Kenar çiftlerinin her birinin çarpımı 24 m²’dir.',
        },
        {
          no: '2', soru: 'Aynı alana sahip dikdörtgenlerin çevrelerini nasıl karşılaştırırsınız?',
          cevap: 'Kenar çiftlerini çevre formülünde yerine koyarım. 1 × 24 için çevre 50 m, 2 × 12 için 28 m, 3 × 8 için 22 m, 4 × 6 için 20 m’dir. Bu örnekte kenarlar birbirine yaklaştıkça çevre azalır.',
        },
        {
          no: '3', soru: 'Piksel tasarımında kareli zeminin matematiksel kullanımı nedir?',
          cevap: 'Her kare bir alan birimidir. Dolu kareleri sayarak şeklin alanı; dış sınırdaki birim kenarları sayarak çevresi bulunur. Aynı alan veya çevre koşuluna uyan farklı dikdörtgenler tasarımda kullanılabilir.',
        },
      ],
    }],
  },
  {
    slug: 'sayfa-164-165', sayfalar: [164, 165], guncelleme: G,
    konu: 'Geometrik nicelikler tema değerlendirmesi',
    giris: 'Dikdörtgenlerin alan, çevre ve birim fiyat ilişkilerini kullanarak değerlendirme sorularını çözüyoruz.',
    etkinlikler: [{
      tur: 'Ölçme ve değerlendirme', baslik: 'Alan ve çevre değerlendirmesi', sayfa: 164,
      sorular: [
        {
          no: '1', soru: 'Halıların metrekare fiyatlarını karşılaştırınız.',
          cevap: 'Her halının fiyatını alanına bölerim; alan = kısa kenar × uzun kenardır. Verilen ölçülere göre en düşük birim fiyat <strong>A seçeneğindedir</strong>.',
        },
        {
          no: '2', soru: 'Alanı 32 m² olan doğal sayı kenarlı dikdörtgenlerden çevresi 24 m olanı belirleyiniz.',
          cevap: '32’nin kenar çiftleri 1 × 32, 2 × 16 ve 4 × 8’dir. 4 × 8 dikdörtgeninin çevresi 2 × (4 + 8) = <strong>24 m</strong>; doğru seçenek <strong>B</strong>’dir.',
        },
        {
          no: '3', soru: 'Çevresi 46 m olan dikdörtgenin alabileceği en büyük alanı bulunuz.',
          cevap: 'Kenarların toplamı 23 m olmalıdır. Doğal sayı kenarları birbirine en yakın olan 11 m ve 12 m seçilir. En büyük alan 11 × 12 = <strong>132 m²</strong>’dir (C).',
        },
        {
          no: '4a', soru: 'İlk iki boya kabının hangisi 120 m² duvarı tek başına boyayabilir?',
          cevap: 'Kapların taban alanları sırasıyla 2 × 4 = 8 m², 3 × 3 = 9 m² ve 1 × 5 = 5 m²’dir. Boya miktarı taban alanının 15 katını boyadığı için kapların kaplayacağı alanlar 120, 135 ve 75 m²’dir. Duvarı tek başına tam boyayan <strong>1. kap</strong>tır.',
        },
        {
          no: '4b', soru: 'Üç kaptaki boyayla boyanabilecek toplam alanı bulunuz.',
          cevap: '(8 + 9 + 5) × 15 = 22 × 15 = <strong>330 m²</strong>.',
        },
        {
          no: '4c', soru: 'Üçüncü kaptaki boyayla 75 m² alanı kaplayan doğal sayı kenarlı dikdörtgenin en küçük çevresini bulunuz.',
          cevap: '75’in birbirine en yakın doğal sayı çarpanları 5 ve 15’tir. En küçük çevre 2 × (5 + 15) = <strong>40 m</strong> olur.',
        },
      ],
    }],
  },
];
