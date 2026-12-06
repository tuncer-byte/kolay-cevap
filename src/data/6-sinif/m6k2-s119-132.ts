import type { CevapSayfasi } from '../types';

/**
 * 6. Sınıf Matematik 2. Kitap, 7. Tema: Üçgenin yüksekliği ve alanı, paralel doğrular arasında yükseklik (sayfa 119-132).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 */
const G = '2026-12-06';

export const sayfalar119_132: CevapSayfasi[] = [
  {
    slug: 'sayfa-119-121', sayfalar: [119, 120, 121], guncelleme: G,
    konu: 'Üçgenin yüksekliği ve alanı: köşegenle ikiye bölünen dikdörtgen ve paralelkenar',
    giris: 'Sayfa 119-121’de 8 m × 12 m’lik oyun alanını köşegenle ikiye bölerek üçgenin alanının dikdörtgenin yarısı olduğunu buluyor, paralelkenardan üçgen alan bağıntısına ulaşıyoruz.',
    konuOzeti: ['Köşegen, paralelkenarı (ve dikdörtgeni) alanları eşit iki üçgene ayırır.', 'Üçgenin alanı = (kenar × o kenara ait yükseklik) ÷ 2.', 'Dik üçgende dik kenarlar birbirinin yüksekliğidir; geniş açılı üçgende yükseklik dışarıda kalabilir.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 6', baslik: 'Üçgenin Yüksekliği ve Alanı', sayfa: 119,
        sorular: [
          { no: 'a', soru: 'Oluşan bölgelerin yüksekliği ile oyun alanının yüksekliğini karşılaştırınız.', cevap: 'Aynıdır. 12 m’lik kenara ait yükseklik hem dikdörtgende hem de iki üçgen bölgede <strong>8 m</strong>dir.' },
          { no: 'b', soru: 'Oyun alanının tamamı kaç m²’dir?', cevap: '12 · 8 = <strong>96 m²</strong>' },
          { no: 'c', soru: '1. ve 2. bölgenin alanlarını nasıl bulursunuz?', cevap: 'Köşegen dikdörtgeni iki eş üçgene ayırır; her bölge 96 ÷ 2 = <strong>48 m²</strong>dir. Yani üçgenin alanı (12 · 8) ÷ 2’dir.' },
        ],
      },
      {
        tur: 'Etkinlik 7', baslik: 'Paralelkenardan Üçgene', sayfa: 120,
        sorular: [
          { no: 'a', soru: 'Çizdiğiniz paralelkenarın alanını yazınız.', cevap: 'Örnek: Tabanı 6 br, yüksekliği 4 br olan paralelkenar → <strong>24 birimkare</strong>.', ornekCevap: true },
          { no: 'b', soru: 'Üçgenlerin yüksekliğini paralelkenarın yüksekliğiyle karşılaştırınız.', cevap: 'Aynı tabana ait yükseklikler <strong>eşittir</strong> (örnekte 4 br).' },
          { no: 'c', soru: 'Oluşan üçgenlerin alanları kaçar birimkaredir?', cevap: 'İki üçgen eştir; her biri 24 ÷ 2 = <strong>12 birimkare</strong>dir.', ornekCevap: true },
          { no: 'ç', soru: 'Üçgenin alan bağıntısını paralelkenardan nasıl elde edersiniz?', cevap: 'Üçgen, paralelkenarın yarısı olduğu için <strong>Alan = (taban × yükseklik) ÷ 2</strong>.' },
        ],
      },
      {
        tur: 'Örnek 9', baslik: 'Köşegen ve Alan', sayfa: 121,
        sorular: [
          { no: 'a', soru: 'A(KLM) = 50 cm² ise KLMN paralelkenarının alanı kaç cm²’dir?', cevap: '2 · 50 = <strong>100 cm²</strong>', aciklama: 'LM köşegeni paralelkenarı iki eş üçgene ayırır.' },
          { no: 'b', soru: 'MN kenarı kaç cm’dir?', cevap: '<strong>10 cm</strong>', aciklama: 'Şekilde MN 5 kare, yükseklik 5 kare; paralelkenar 25 kare = 100 cm² olduğundan bir kare 4 cm², kenarı 2 cm’dir. MN = 5 · 2 = 10 cm.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-122-123', sayfalar: [122, 123], guncelleme: G,
    konu: 'Üçgende yükseklik çizme ve alan hesaplama',
    giris: 'Sayfa 122 ve 123’te kareli zeminde üçgenlerin yüksekliklerini sayıyor, kenar ve yüksekliği verilen üçgenlerin alanını hesaplıyor ve alanı iki yoldan yazarak bilinmeyen yüksekliği buluyoruz.',
    etkinlikler: [
      {
        tur: 'Örnek 10', baslik: 'Kareli Zeminde Üçgenin Yüksekliği', sayfa: 122,
        sorular: [
          { no: 'a', soru: 'Dikey kırmızı kenara ait yükseklik', cevap: '<strong>3 birim</strong>', aciklama: 'Karşı köşeden kırmızı kenara yatay dikme çizilir.' },
          { no: 'b', soru: 'Yatay kırmızı kenara ait yükseklik', cevap: '<strong>4 birim</strong>', aciklama: 'Dik üçgende dikey kenar aynı zamanda yüksekliktir.' },
          { no: 'c', soru: 'Dikey kırmızı kenara ait yükseklik', cevap: '<strong>4 birim</strong>', aciklama: 'Geniş açılı üçgende dikme, kırmızı kenarın uzantısına iner.' },
          { no: 'ç', soru: 'Yatay kırmızı kenara ait yükseklik', cevap: '<strong>3 birim</strong>' },
        ],
      },
      {
        tur: 'Örnek 11', baslik: 'Gönye ile Üçgende Yükseklik', sayfa: 122,
        sorular: [
          { no: 'a-c', soru: 'AB kenarına ait yüksekliği gönyeyle çizip ölçünüz.', cevap: 'Gönyenin bir dik kenarı AB’ye (gerekirse uzantısına) oturtulur, diğer dik kenar C köşesinden geçirilip dikme çizilir ve cetvelle ölçülür. c şıkkındaki dik üçgende yükseklik doğrudan AC kenarıdır; b’deki geniş açılı üçgende dikme dışarıya düşer.', ornekCevap: true },
        ],
      },
      {
        tur: 'Örnek 12', baslik: 'Üçgenin Alanı', sayfa: 123,
        sorular: [
          { no: 'a', soru: 'Taban 6 cm, yükseklik 4 cm', cevap: '(6 · 4) ÷ 2 = <strong>12 cm²</strong>' },
          { no: 'b', soru: 'Taban 4 cm, yükseklik 9 cm', cevap: '(4 · 9) ÷ 2 = <strong>18 cm²</strong>' },
          { no: 'c', soru: 'Taban 7 cm, yükseklik 6 cm', cevap: '(7 · 6) ÷ 2 = <strong>21 cm²</strong>' },
        ],
      },
      {
        tur: 'Örnek 13', baslik: 'Bilinmeyen Yüksekliği Bulma', sayfa: 123,
        sorular: [
          { no: '13', soru: '|AD| = 12 cm, |BC| = 12 cm, |AC| = 20 cm, AD ⊥ BC ve EB ⊥ AC ise |EB| kaç cm’dir?', cevap: '<strong>7,2 cm</strong>', aciklama: 'A(ABC) = (|BC| · |AD|) ÷ 2 = (12 · 12) ÷ 2 = 72 cm². Aynı alan (|AC| · |EB|) ÷ 2 = 10 · |EB| olduğundan |EB| = 72 ÷ 10 = 7,2 cm.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-124-125', sayfalar: [124, 125], guncelleme: G,
    konu: 'İki paralel doğru arasındaki çokgenlerin yüksekliği',
    giris: 'Sayfa 124 ve 125’te iki paralel doğru arasına çizilen bütün çokgenlerin aynı yüksekliğe sahip olduğunu görüyor ve kareli zeminde bu yüksekliği sayıyoruz.',
    konuOzeti: ['İki paralel doğru arasındaki dikme, bu doğrular arasındaki bütün çokgenlerin yüksekliğidir.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 8', baslik: 'Paralel Doğrular Arasında Yükseklik', sayfa: 124,
        sorular: [
          { no: 'a', soru: 'İki doğru arasında hangi çokgenler var?', cevap: '<strong>Yamuk, paralelkenar, dikdörtgen ve iki üçgen</strong> (biri dar açılı, biri geniş açılı).' },
          { no: 'b', soru: 'Her çokgende BD üzerindeki kenara ait yüksekliği çizip ölçünüz.', cevap: 'Her birinde gönyeyle üst doğrudaki köşeden BD’ye dikme inilir; ölçüldüğünde hepsi <strong>aynı uzunlukta</strong> çıkar.', ornekCevap: true },
          { no: 'c', soru: 'Bu yükseklikler ile AB dikmesini karşılaştırınız.', cevap: 'Hepsi AB’ye <strong>eşittir</strong>, çünkü paralel iki doğru arasındaki uzaklık her yerde aynıdır.' },
          { no: 'ç', soru: 'AB dikmesi bu çokgenlerin yüksekliği midir?', cevap: '<strong>Evet.</strong> AB, iki paralel doğru arasındaki dikme olduğu için aralarındaki bütün çokgenlerin yüksekliğidir.' },
        ],
      },
      {
        tur: 'Örnek 14 ve 15', baslik: 'Kareli Zeminde Ortak Yükseklik', sayfa: 125,
        sorular: [
          { no: 'Örnek 14', soru: 'KL ve MN arasındaki çokgenlerin MN üzerindeki kenarlarına ait yükseklikler kaç birimdir?', cevap: 'Dört çokgenin hepsinde <strong>6 birim</strong>.', aciklama: 'KL ile MN arası 6 kare olduğundan şekli ne olursa olsun her çokgenin yüksekliği 6 birimdir.' },
          { no: 'Örnek 15', soru: 'Paralel iki doğru arasına bir dikme ve onu yükseklik kabul eden dörtgen ve üçgenler çiziniz.', cevap: 'Gönyeyle iki doğru arasına dikme çizilir. Sonra köşeleri bu iki doğru üzerinde olan bir dikdörtgen, bir paralelkenar, bir yamuk ve farklı üçgenler çizilir; hepsinin yüksekliği bu dikmeye eşittir.', ornekCevap: true },
        ],
      },
    ],
  },
