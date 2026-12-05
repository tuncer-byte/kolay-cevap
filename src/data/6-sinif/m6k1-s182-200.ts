import type { CevapSayfasi } from '../types';

/**
 * 6. Sınıf Matematik 1. Kitap, 4. Tema: Kök-yaprak gösterimi, merkezî eğilim ölçüleri, sonuçları yorumlama (sayfa 182-200).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 */
const G = '2026-12-06';

export const sayfalar182_200: CevapSayfasi[] = [
  {
    slug: 'sayfa-182-183', sayfalar: [182, 183], guncelleme: G,
    konu: 'Kök-yaprak gösterimi: Kafile yaşları ve müze ziyaretçileri',
    giris: 'Sayfa 182 ve 183’te kök-yaprak gösteriminin nasıl oluşturulduğunu öğreniyor, bir kafiledeki yaşları okuyor ve müzenin aylık ziyaretçi sayılarını kök-yaprak gösterimiyle özetliyoruz.',
    konuOzeti: ['Veriler küçükten büyüğe sıralanır. Birler basamağı yaprak, diğer basamaklar köktür.', 'Kökler bir kez, yapraklar tekrar ettiği kadar yazılır. Tek basamaklı sayıların kökü 0’dır.'],
    etkinlikler: [
      {
        tur: 'Örnek 1', baslik: 'Kafiledeki yaşlar', sayfa: 183,
        sorular: [
          { no: '1', soru: 'Kafiledeki kişilerin yaşlarını yazınız. İki kişinin yaş farkı en fazla kaçtır?',
            cevap: 'Yaşlar: 8, 8, 8, 9, 9, 10, 14, 14, 21, 21, 23, 25, 25, 30, 30, 40, 40, 45, 45, 45, 48, 48. En büyük fark 48 − 8 = <strong>40</strong>.' },
        ],
      },
      {
        tur: 'Etkinlik 3', baslik: 'Ziyaretçi Sayısı', sayfa: 183,
        sorular: [
          { no: 'a', soru: 'Ziyaretçi sayılarını kök-yaprak gösterimiyle ifade ediniz.',
            cevap: '7 | 2 3 5 6 8 8<br>8 | 0 3 5 5 8 8<br>9 | 0 1 2 2 9<br>10 | 5<br>11 | 2<br>12 | 0 0 0 3 5 5<br>13 | 0 0 2 2 5',
            aciklama: 'Üç basamaklı sayılarda kök, yüzler ve onlar basamağından oluşur (132 → kök 13, yaprak 2). Toplam 30 veri vardır.' },
          { no: 'b', soru: 'Bu veri setini hangi değer temsil edebilir?', ornekCevap: true,
            cevap: 'Aritmetik ortalama: 3034 ÷ 30 ≈ <strong>101</strong> ziyaretçi. Ortanca (15. ve 16. veri): <strong>92</strong>. En çok tekrar eden değer: <strong>120</strong>. Veriler 70-99 ve 120-135 arasında iki grupta toplandığı için tek bir değer tam temsil etmez; ortalama iki grubu dengeleyen bir değer verir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-184-185', sayfalar: [184, 185], guncelleme: G,
    konu: 'Aritmetik ortalama ve ortanca: Bilyeler, kitap sayıları',
    giris: 'Sayfa 184 ve 185’te kutulardaki 25 bilyeyi beş arkadaşa eşit paylaştırarak aritmetik ortalamayı keşfediyor, kök-yaprak gösterimindeki verilerin ortalamasını buluyor ve uç değerli veri setinde ortancanın neden daha iyi olduğunu tartışıyoruz.',
    konuOzeti: ['Aritmetik ortalama = Verilerin toplamı ÷ Veri sayısı.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 4', baslik: 'Herkesin Payı Eşit Olsun', sayfa: 184,
        sorular: [
          { no: 'a', soru: 'Bilyeleri eşit paylaşmak için nasıl bir hesap yapılmalı?',
            cevap: 'Kutulardaki bilyeler toplanır, toplam kişi sayısına (5) bölünür.' },
          { no: 'b', soru: 'Her birine kaç bilye düşer?',
            cevap: '(9 + 6 + 4 + 4 + 2) ÷ 5 = 25 ÷ 5 = <strong>5 bilye</strong>' },
        ],
      },
      {
        tur: 'Örnek 2', baslik: 'Aylık okunan kitap', sayfa: 184,
        sorular: [
          { no: '1', soru: '6, 7, 9, 9, 10, 10, 12 verilerinin aritmetik ortalaması kaçtır? Kullanmak uygun mu?',
            cevap: '63 ÷ 7 = <strong>9 kitap</strong>. Veriler birbirine yakın ve dengeli dağıldığı için ortalama bu veri setini iyi temsil eder.' },
        ],
      },
      {
        tur: 'Örnek 3', baslik: 'Kök-yaprak gösteriminden ortalama', sayfa: 185,
        sorular: [
          { no: '1', soru: 'Kök-yaprak gösterimindeki verilerin ortalaması kaçtır? Bir veriye eşit mi?',
            cevap: '255 ÷ 15 = <strong>17</strong>. 17 veri setinde <strong>yoktur</strong>.',
            aciklama: 'Veriler: 4, 5, 8, 8, 9, 10, 11, 14, 21, 22, 22, 25, 28, 30, 38. Toplam 255.' },
        ],
      },
      {
        tur: 'Etkinlik 5', baslik: 'Ortadaki Sayı', sayfa: 185,
        sorular: [
          { no: 'a', soru: 'Ortalamayı bulunuz. Veriyi ne kadar temsil ediyor?',
            cevap: '137 ÷ 11 ≈ <strong>12,45</strong>. İyi temsil etmez; 11 kişiden 10’u 12 veya daha az kitap okumuş. 70 değeri ortalamayı yukarı çekmiştir.' },
          { no: 'b', soru: 'Ali’nin “ortadaki sayı daha iyi temsil eder” düşüncesi doğru mu?',
            cevap: '<strong>Doğrudur.</strong> Uç değer (70) ortadaki sayıyı etkilemez.' },
          { no: 'c', soru: 'Ali ortadaki sayıyı nasıl bulmuş olabilir? Sıra değişirse değişir mi?',
            cevap: 'Verileri sıralayıp (3, 3, 4, 5, 6, <strong>7</strong>, 8, 9, 10, 12, 70) 6. veriyi almıştır: <strong>7</strong>. Sıralama yapılmazsa yazım sırasına göre ortadaki sayı değişir.' },
          { no: 'ç', soru: 'Herkesin aynı sonucu bulması için bir kural konabilir mi?',
            cevap: '<strong>Evet:</strong> Veriler önce küçükten büyüğe (veya büyükten küçüğe) sıralanmalıdır. Bu değere ortanca denir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-186', sayfalar: [186], guncelleme: G,
    konu: 'Ortanca ve açıklık: Sınav puanları ve gol sayıları',
    giris: 'Sayfa 186’da ortanca ve açıklığı öğreniyor, 10 öğrencinin sınav puanlarının açıklığını ve ortancasını, bir takımın 10 haftalık gol sayılarının ortancasını buluyoruz.',
    konuOzeti: ['Ortanca: Sıralı verilerin tam ortasındaki değer. Veri sayısı çiftse ortadaki iki değerin ortalamasıdır.', 'Açıklık = En büyük değer − En küçük değer.'],
    etkinlikler: [{
      tur: 'Örnekler', baslik: 'Örnek 4 ve 5', sayfa: 186,
      sorular: [
        { no: 'Örnek 4', soru: 'Sınav puanlarının açıklığı ve ortancası nedir?',
          cevap: 'Açıklık: 95 − 30 = <strong>65</strong>. Ortanca: (78 + 85) ÷ 2 = <strong>81,5</strong>',
          aciklama: 'Sıralı: 30, 65, 70, 72, <strong>78, 85</strong>, 88, 90, 92, 95. 10 veri olduğu için 5. ve 6. verinin ortalaması alınır.' },
        { no: 'Örnek 5', soru: 'Haftalık gol sayılarının ortancası nedir?',
          cevap: '<strong>2</strong>',
          aciklama: 'Sıralı: 0, 1, 1, 1, 2, 2, 2, 3, 3, 4. Ortadaki iki değer 2 ve 2; ortalaması 2.' },
      ],
    }],
  },
  {
    slug: 'sayfa-187-188', sayfalar: [187, 188], guncelleme: G,
    konu: 'Tepe değer: Yumurta, simit, kardeş ve pul sayıları',
    giris: 'Sayfa 187 ve 188’de en çok tekrar eden değer olan tepe değeri öğreniyor; yumurta verisinin ortalama, ortanca ve tepe değerini karşılaştırıp üç örnekte tepe değeri buluyoruz.',
    konuOzeti: ['Tepe değer, veri setinde en çok tekrar eden değerdir. Birden fazla olabilir; tüm veriler eşit sayıda tekrarlanıyorsa tepe değer yoktur.', 'Kategorik verilerde yalnızca tepe değer kullanılabilir.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 6', baslik: 'En Çok Tekrar', sayfa: 187,
        sorular: [
          { no: 'a', soru: 'Aritmetik ortalama ve ortancayı bulunuz.',
            cevap: 'Ortalama: 450 ÷ 15 = <strong>30</strong>. Ortanca (8. veri): <strong>32</strong>.',
            aciklama: 'Sıralı: 15, 16, 23, 23, 23, 23, 23, <strong>32</strong>, 33, 34, 36, 40, 41, 41, 47.' },
          { no: 'b', soru: 'En çok tekrar eden sayı nedir? Daha iyi temsil eder mi?',
            cevap: '<strong>23</strong> (5 kez). 15 günün üçte birinde 23 yumurta alındığı için “çoğu gün kaç yumurta alınır?” sorusunu en iyi tepe değer cevaplar; ancak diğer günlerde sayılar 32-47 arasında olduğundan genel düzeyi ortalama daha iyi gösterir.' },
          { no: 'c', soru: 'Veri türüne göre merkezi temsil eden değer nasıl seçilir?',
            cevap: 'Kategorik verilerde (renk, tür) toplama yapılamadığı için yalnızca <strong>tepe değer</strong> kullanılır. Nicel verilerde dağılıma göre ortalama, ortanca veya tepe değer seçilebilir.' },
        ],
      },
      {
        tur: 'Örnekler', baslik: 'Örnek 6, 7 ve 8', sayfa: 188,
        sorular: [
          { no: 'Örnek 6', soru: 'Simit sayılarının tepe değeri nedir?',
            cevap: '<strong>85</strong> (5 kez tekrar eder; 80 ve 90 dörder kez).' },
          { no: 'Örnek 7', soru: 'Kardeş sayılarının tepe değerleri nedir?',
            cevap: '<strong>2 ve 3</strong> (ikisi de 5’er kez tekrar eder).' },
          { no: 'Örnek 8', soru: '4, 2, 3, 1, 5, 6, 7 verisinin tepe değeri var mı?',
            cevap: '<strong>Yoktur.</strong> Her değer yalnızca bir kez geçer.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-189', sayfalar: [189], guncelleme: G,
    konu: 'Veri setlerinin merkezi: Hangi ölçü daha iyi temsil eder?',
    giris: 'Sayfa 189’daki Etkinlik 7’de üç veri setini inceleyip aritmetik ortalama, ortanca ve tepe değerin hangisinde en iyi temsil ettiğini belirliyoruz.',
    konuOzeti: ['Dengeli dağılım → aritmetik ortalama. Sık tekrar eden değer → tepe değer. Uç değer varsa → ortanca.'],
    etkinlikler: [{
      tur: 'Etkinlik 7', baslik: 'Veri Setlerinin Merkezi', sayfa: 189,
      sorular: [
        { no: 'a', soru: 'Aritmetik ortalama hangi sette en iyi temsil eder?',
          cevap: '<strong>10, 12, 14, 16, 18, 20</strong> setinde. Değerler eşit aralıklı ve dengeli dağılmıştır; ortalama 90 ÷ 6 = 15 tam merkezdedir.' },
        { no: 'b', soru: 'Ortanca hangi sette en iyi temsil eder?',
          cevap: '<strong>1, 2, 3, 8, 25</strong> setinde. 25 uç değeri ortalamayı 39 ÷ 5 = 7,8’e çeker; ortanca 3 verilerin çoğuna daha yakındır.' },
        { no: 'c', soru: 'Tepe değer hangi sette en iyi temsil eder?',
          cevap: '<strong>3, 3, 5, 5, 5, 7, 9</strong> setinde. 5 değeri üç kez tekrar eder ve verilerin merkezindedir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-190-191', sayfalar: [190, 191], guncelleme: G,
    konu: 'Sonuçları yorumlama: Kırsal-kentsel nüfus ve Kitap Kurdu yarışması',
    giris: 'Sayfa 190 ve 191’de Türkiye’nin 1927-2012 kırsal ve kentsel nüfus değişimini yorumluyor, Kitap Kurdu yarışması tablosunda okunan kitapların açıklığını, ortalamasını, ortancasını ve en çok tercih edilen türü buluyoruz.',
    etkinlikler: [
      {
        tur: 'Etkinlik 1', baslik: 'Verilerin Değişebilirliği', sayfa: 190,
        sorular: [
          { no: 'a', soru: 'Kırsal ve kentsel nüfustaki değişimi açıklayınız.',
            cevap: 'Kentsel nüfus her dönemde artmış, oranı %24,2’den %77,3’e çıkmıştır. Kırsal nüfus 1980’e kadar artmış, sonra azalmıştır; oranı %75,8’den %22,7’ye düşmüştür. 1980 ile 2000 arasında kentsel nüfus kırsal nüfusu geçmiştir.' },
          { no: 'b', soru: 'Bu değişimin nedenleri neler olabilir?', ornekCevap: true,
            cevap: 'Köyden kente göç, sanayileşme ve şehirlerde iş imkânlarının artması, eğitim ve sağlık hizmetlerine daha kolay ulaşma isteği ve tarımda makineleşme nedeniyle daha az iş gücüne ihtiyaç duyulması.' },
        ],
      },
      {
        tur: 'Etkinlik 2', baslik: 'Veri Seti Yorumlama', sayfa: 191,
        sorular: [
          { no: 'a', soru: 'Toplam sayfa sayısının en büyük ve en küçük değeri nedir? Farkı nasıl yorumlarsınız?',
            cevap: 'En büyük 600 (Turgut), en küçük 60 (Neslihan); açıklık <strong>540</strong>. Öğrencilerin okuma miktarları arasında büyük fark vardır.' },
          { no: 'b', soru: 'Okunan kitap sayısının ortalaması nedir?',
            cevap: '18 ÷ 9 = <strong>2 kitap</strong>' },
          { no: 'c', soru: 'Kitap sayılarının ortancası nedir? Ne anlatır?',
            cevap: '<strong>2</strong>. Sıralı: 1, 1, 1, 2, <strong>2</strong>, 2, 2, 3, 4. Öğrencilerin yarısı 2 veya daha az kitap okumuştur; ortalama ile ortancanın eşit olması verilerin dengeli olduğunu gösterir.' },
          { no: 'ç', soru: 'En çok hangi tür tercih edilmiş? Bu türde kitap ve sayfa sayısı kaçtır?',
            cevap: 'En çok öğrenci <strong>romanı</strong> seçmiştir (3 öğrenci): 5 kitap, 120 + 300 + 110 = <strong>530 sayfa</strong>.',
            aciklama: 'Kitap sayısına bakılırsa hikâye 6 kitapla (480 sayfa) öndedir. Tercih öğrenci sayısıyla ölçüldüğünde tepe değer romandır.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-192-193', sayfalar: [192, 193], guncelleme: G,
    konu: 'Sonuçları yorumlama: TEKNOFEST başvuruları',
    giris: 'Sayfa 192 ve 193’te üç kategorideki TEKNOFEST başvuru sayılarının kök-yaprak gösterimlerini inceliyor, ortalama, ortanca ve tepe değerden hangisinin hangi kategoriyi temsil ettiğini yorumluyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 3', baslik: 'TEKNOFEST', sayfa: 193,
      sorular: [
        { no: 'a', soru: 'Hangi kategoride aritmetik ortalama kullanılabilir?',
          cevap: '<strong>Kategori 1.</strong> Veriler 18-23 arasında birbirine yakın ve dengelidir; ortalama, ortanca ve tepe değer aynıdır (20).',
          aciklama: 'Kategori 2’de veriler 10, 15 ve 20 çevresinde kümelenmiş; Kategori 3’te ise 17, 20, 21 gibi büyük değerler ortalamayı yukarı çeker. Bu kategorilerde ortanca daha uygundur.' },
        { no: 'b', soru: 'Hangi durumlarda ortanca veya tepe değer daha mantıklıdır?',
          cevap: 'Veri setinde aşırı büyük/küçük <strong>uç değerler</strong> varsa ortanca; bazı değerler <strong>çok sık tekrar ediyorsa</strong> veya veri kategorikse tepe değer kullanılır.' },
        { no: 'c', soru: 'İlk ve son sıradaki verilerin merkezi temsil eden sayıya etkisi nedir?',
          cevap: 'Uç değerler ortalamayı kendine doğru çeker, ortancayı ise neredeyse hiç etkilemez. Etkileri, veri sayısı az ve açıklık büyük olduğunda en fazladır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-194-195', sayfalar: [194, 195], guncelleme: G,
    konu: 'Sonuçları yorumlama: Anka ve Duha’nın harçlıkları, sınıf notları',
    giris: 'Sayfa 194 ve 195’te Anka ile Duha’nın bir haftalık harcama ve birikimlerinin ortalamasını hesaplıyor, hangi merkezî eğilim ölçüsünün uygun olduğunu tartışıyor; kız ve erkek öğrencilerin notlarının dağılımını karşılaştırıyoruz.',
    etkinlikler: [
      {
        tur: 'Etkinlik 4', baslik: 'Harçlıklarım ve Harcamalarım', sayfa: 195,
        sorular: [
          { no: 'a', soru: 'Günlük harcamaların ortalaması ve uygun merkezî eğilim ölçüsü nedir?',
            cevap: 'Anka: 15, 20, 30, 40, 50, 55, 0 → 210 ÷ 7 = <strong>30 TL</strong>. Duha: 5, 20, 30, 5, 10, 70, 70 → 210 ÷ 7 = <strong>30 TL</strong>.',
            aciklama: 'Anka’nın harcamaları dengeli dağıldığı için ortalama (ortanca da 30) uygundur. Duha’nın hafta sonu 70’er TL’lik harcamaları ortalamayı yükseltir; sıralı verinin ortancası 20 TL, hafta içini daha iyi temsil eder.' },
          { no: 'b', soru: 'Günlük birikimlerin ortalaması ve uygun ölçü nedir?',
            cevap: 'Anka: 85, 80, 70, 60, 50, 45, 100 → 490 ÷ 7 = <strong>70 TL</strong>. Duha: 95, 80, 70, 95, 90, 30, 30 → 490 ÷ 7 = <strong>70 TL</strong>.',
            aciklama: 'Anka’da ortanca da 70 olduğu için ortalama uygundur. Duha’da ortanca 80’dir; hafta sonundaki 30’ar TL ortalamayı aşağı çeker, bu yüzden ortanca daha iyi temsil eder. İkisi haftada aynı tutarı (490 TL) biriktirmiştir.' },
        ],
      },
      {
        tur: 'Örnek 1', baslik: 'Kız ve erkek öğrencilerin notları', sayfa: 195,
        sorular: [
          { no: '1', soru: 'Notların dağılımını inceleyiniz. Hangi ölçüyle temsil edilir?',
            cevap: 'İki grubun ortalaması da <strong>66</strong>’dır, ancak dağılımları farklıdır. Erkeklerin notları 60-70 arasında toplanmıştır; ortalama iyi temsil eder (ortanca 65). Kızların notları 30 ile 100 arasında geniş dağılmıştır (açıklık 70); ortalama yanıltıcı olur, <strong>ortanca</strong> (57,5) daha uygundur.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-196-197', sayfalar: [196, 197], guncelleme: G,
    konu: 'Sonuçları yorumlama: Sınıfın kitap alma sıklığı',
    giris: 'Sayfa 196 ve 197’deki Etkinlik 5’te sınıfta “Yılda kaç kez kitap satın alıyorsunuz?” anketi yapıp merkezî eğilim ölçülerini hesaplıyoruz. Aşağıdaki cevaplar örnek bir sınıf verisiyle hazırlandı.',
    etkinlikler: [{
      tur: 'Etkinlik 5', baslik: 'Bilinçli Harcama', sayfa: 196,
      sorular: [
        { no: 'a', soru: 'Verileri sıralayıp bir görselleştirme aracıyla özetleyiniz.', ornekCevap: true,
          cevap: 'Örnek veri (20 öğrenci): 0, 1, 1, 2, 2, 2, 3, 3, 3, 3, 3, 4, 4, 5, 5, 6, 6, 8, 10, 12. Az sayıda farklı değer olduğu için <strong>sıklık tablosu</strong> veya nokta grafiği uygundur.' },
        { no: 'b', soru: 'Aritmetik ortalamayı hesaplayınız.', ornekCevap: true,
          cevap: '83 ÷ 20 ≈ <strong>4,15</strong>. Bir öğrencinin yılda ortalama 4 kez kitap aldığını gösterir.' },
        { no: 'c', soru: 'Ortancayı hesaplayınız.', ornekCevap: true,
          cevap: '10. ve 11. veri 3 ve 3 → <strong>3</strong>. Sınıfın yarısı yılda 3 veya daha az kitap alıyor.' },
        { no: 'ç', soru: 'Tepe değeri bulunuz.', ornekCevap: true,
          cevap: '<strong>3</strong> (5 kez). En çok öğrencinin yılda 3 kez kitap aldığını gösterir.' },
        { no: 'd', soru: 'Ortalama ile tepe değer farklı mı? Neden?', ornekCevap: true,
          cevap: 'Evet (4,15 ve 3). 10 ve 12 kez kitap alan öğrenciler ortalamayı yukarı çeker; tepe değer bu uç değerlerden etkilenmez.' },
        { no: 'e', soru: 'Herkes aynı sayıda kitap alırsa ölçüler farklı olur mu?',
          cevap: '<strong>Hayır.</strong> Herkes örneğin 4 kitap alırsa ortalama, ortanca ve tepe değer 4’e eşit olur.' },
        { no: 'f', soru: 'Merkezî eğilim ölçüleri her zaman doğru bilgi verir mi?',
          cevap: '<strong>Hayır.</strong> Uç değerler, yanlı veya eksik veri ve yanlış ölçü seçimi yanıltıcı sonuç verebilir. Dağılıma da bakmak gerekir.' },
        { no: 'g', soru: 'Kitap ihtiyacı kütüphaneden karşılanabilir mi?', ornekCevap: true,
          cevap: 'Evet. Okul ve halk kütüphaneleri ücretsiz ödünç kitap verir; bilinçli harcama isteyen biri sadece sık okuyacağı kitapları satın alabilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-198-199', sayfalar: [198, 199], guncelleme: G,
    konu: 'Sonuçları yorumlama: Finansal okuryazarlık, bilgisayar fiyatları',
    giris: 'Sayfa 198 ve 199’daki Etkinlik 6’da Aybüke’nin takip ettiği 10 aylık bilgisayar fiyatlarının ortalamasını, tepe değerini, ortancasını ve açıklığını bulup en uygun alış zamanını belirliyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 6', baslik: 'Finansal Okuryazarlık', sayfa: 199,
      sorular: [
        { no: 'a', soru: 'İlk 10 ayın ortalama fiyatı kaç TL’dir?',
          cevap: '124 100 ÷ 10 = <strong>12 410 TL</strong>' },
        { no: 'b', soru: 'En sık tekrar eden fiyat kaçtır?',
          cevap: '<strong>12 200, 12 500 ve 12 600 TL</strong>; üçü de 2’şer kez tekrar eder (üç tepe değer).' },
        { no: 'c', soru: 'Ortanca kaçtır? Ne ifade eder?',
          cevap: '(12 400 + 12 500) ÷ 2 = <strong>12 450 TL</strong>. Ayların yarısında fiyat bunun altında, yarısında üstündedir.',
          aciklama: 'Sıralı: 12 100, 12 200, 12 200, 12 300, 12 400, 12 500, 12 500, 12 600, 12 600, 12 700.' },
        { no: 'ç', soru: 'En düşük ve en yüksek fiyat kaçtır? Ne ifade eder?',
          cevap: 'En düşük <strong>12 100 TL</strong> (Ekim), en yüksek <strong>12 700 TL</strong> (Ağustos). Açıklık 600 TL; fiyatın en fazla 600 TL dalgalandığını gösterir.' },
        { no: 'd', soru: 'En uygun alım zamanı nedir? Fiyat bir merkezî eğilim ölçüsüyle örtüşür mü?',
          cevap: 'En uygun zaman <strong>Ekim</strong> (12 100 TL). Bu fiyat ortalama, ortanca veya tepe değerlerin hiçbiriyle örtüşmez; ortalamadan 310 TL düşüktür.',
          aciklama: 'Aybüke fiyatı birkaç ay takip ederek ortalamanın belirgin şekilde altına düştüğünde almalıdır; aceleyle Ağustos’ta alsaydı 600 TL fazla öderdi.' },
      ],
    }],
  },
  {
    slug: 'sayfa-200', sayfalar: [200], guncelleme: G,
    konu: 'Performans görevi: Su sorunu ve su tasarrufu',
    giris: 'Sayfa 200’deki performans görevinde su tasarrufu alışkanlıklarıyla ilgili istatistiksel bir araştırma yapıp poster hazırlıyoruz. Aşağıda örnek bir çalışma planı var.',
    etkinlikler: [{
      tur: 'Performans Görevi', baslik: 'Su sorunu ve su tasarrufu', sayfa: 200,
      sorular: [
        { no: '1', soru: 'Araştırma sorusu ve çalışma takvimi belirleyiniz.', ornekCevap: true,
          cevap: 'Soru: “Sınıfımızdaki öğrencilerin ailelerinde bir günde kaç litre su kullanılıyor?” Takvim: 1. hafta anket hazırlama, 2. hafta veri toplama (su sayacı okuma), 3. hafta tablo-grafik ve ortalama/ortanca/tepe değer hesabı, 4. hafta poster ve sunum.' },
        { no: '2', soru: 'Posterde neler yer almalı?', ornekCevap: true,
          cevap: 'Araştırma sorusu, kök-yaprak gösterimi veya sütun grafiği, merkezî eğilim ölçüleri, sonuçların yorumu ve “dişlerini fırçalarken musluğu kapat” gibi tasarruf önerileri. Ailelerin adları yazılmamalı, kaynaklar belirtilmelidir.' },
      ],
    }],
  },
];
