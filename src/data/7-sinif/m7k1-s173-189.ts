import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Matematik 1. Kitap, 3. Tema: veriyi yorumlama, yayılım ölçüleri (açıklık, ortalama mutlak sapma),
 * araştırma süreci uygulamaları (sayfa 173-189). Tablo değerleri PDF'den okunup hesaplandı.
 */
const G = '2026-12-05';

export const sayfalar173_189: CevapSayfasi[] = [
  {
    slug: 'sayfa-173', sayfalar: [173], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 4: Melek Hanım\'ın kilosunun haftalara göre değişimi',
    giris: "Sayfa 173'te Melek Hanım'ın 10 haftalık kilo değişimini gösteren tablo ve çizgi grafiğini inceliyor, çizgi grafiğinin neden seçildiğini ve kilosunun referans değerlere yaklaşma eğilimini yorumluyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 4', baslik: 'Kilo değişimi', sayfa: 173,
      sorular: [
        { no: 'a', soru: 'Verilerin çizgi grafiğiyle gösterilmesinin gerekçesi nedir?',
          cevap: 'Kilo <strong>sürekli bir veridir</strong> ve haftalara, yani <strong>zamana bağlı</strong> olarak değişmektedir. Çizgi grafiği bu değişimi ve azalma eğilimini en açık gösteren araçtır.' },
        { no: 'b', soru: 'Kilonun referans değerlere yaklaşma eğilimine göre zayıflama sürecini yorumlayınız.', ornekCevap: true,
          cevap: 'Melek Hanım 10 haftada 101,50 kg\'dan 79,50 kg\'a inmiş, <strong>22 kg</strong> vermiştir (haftada ortalama 2,2 kg). Kilosu her hafta düzenli olarak azalmış ve referans aralığa (54,5-68,1 kg) yaklaşmıştır. Ancak üst sınıra hâlâ 79,50 − 68,1 = <strong>11,4 kg</strong> vardır. İlk haftalarda kilo hızlı, 4-9. haftalarda daha yavaş azalmıştır. Bu eğilim sürerse birkaç ay içinde referans aralığa ulaşabilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-174', sayfalar: [174], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 5: Ege ve Marmara\'nın deniz suyu sıcaklıkları',
    giris: "Sayfa 174'te 1970-2024 arasında Ege ve Marmara denizlerinin ortalama deniz suyu sıcaklıklarını gösteren çizgi grafiğini yorumluyor, en hızlı artışı buluyor ve 2025-2035 için tahmin yapıyoruz.",
    konuOzeti: ['Araştırma sonuçları, verinin ötesine geçen tahmin ve kararlar için kullanılabilir (ör. yağış azaldığını gören bir çiftçinin kuraklığa dayanıklı ürün ekmesi).'],
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 5', baslik: 'Deniz suyu sıcaklıkları', sayfa: 174,
      sorular: [
        { no: 'a', soru: 'En hızlı artış hangi yıllar arasında görülmüştür?',
          cevap: 'Her iki denizde de <strong>2003-2013 ile 2014-2024</strong> dönemleri arasında. Ege\'de sıcaklık 19 °C\'den 19,8 °C\'ye (0,8 °C), Marmara\'da 15,8 °C\'den 17,2 °C\'ye (1,4 °C) çıkmıştır. Grafikte çizginin en dik olduğu kısım burasıdır. Önceki dönemlerdeki artışlar 0,1-0,5 °C arasındadır.' },
        { no: 'b', soru: '2025-2035 yılları için tahmininiz nedir?', ornekCevap: true,
          cevap: 'Artış her dönem hızlandığı için sıcaklıkların <strong>artmaya devam etmesi</strong> beklenir. Ege için yaklaşık 20,5 °C, Marmara için 18 °C ve üzeri tahmin edilebilir. Bu, veriye dayalı bir tahmindir; kesin değildir.' },
        { no: 'c', soru: 'Deniz suyu sıcaklığındaki artışın canlılara etkileri neler olabilir?', ornekCevap: true,
          cevap: 'Sudaki oksijen azalır ve balıklar soğuk sulara göç eder; balık türleri ve balıkçılık etkilenir. Deniz salyası (müsilaj) gibi aşırı çoğalmalar artar. Yabancı (istilacı) türler yayılır; mercan ve deniz çayırları zarar görür. Ekosistem dengesi bozulur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-175', sayfalar: [175], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 6: Türkiye\'nin ortalama kar örtülü gün sayısı',
    giris: "Sayfa 175'te 1970-2024 arasındaki ortalama kar örtülü gün sayıları için araştırma sorusu yazıyor, veri setini temsil eden değeri seçiyor ve temsil değerinin veri setinde bulunmamasını tartışıyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 6', baslik: 'Kar örtülü gün sayısı', sayfa: 175,
      sorular: [
        { no: 'a', soru: 'Uygun bir araştırma sorusu oluşturunuz.', ornekCevap: true,
          cevap: '“Türkiye\'de 1970-2024 yılları arasında ortalama kar örtülü gün sayısı nasıl değişmiştir?”' },
        { no: 'b', soru: 'Veri setini temsil edecek bir değer belirleyiniz ve gerekçesini yazınız.', ornekCevap: true,
          cevap: 'Aritmetik ortalama: (30,0 + 29,6 + 30,0 + 27,1 + 22,4) ÷ 5 = 139,1 ÷ 5 ≈ <strong>27,8 gün</strong>. Tüm dönemleri hesaba kattığı için seçtim. (Ortanca 29,6, tepe değer 30,0\'dır; ancak son dönemdeki belirgin düşüşü yansıtmazlar.)' },
        { no: 'c', soru: 'Seçtiğiniz değer veri setinde var mı? Veri seti ve temsil değeri sürekli veri mi?',
          cevap: '27,82 veri setinde <strong>yoktur</strong>. Veri setindeki değerler de, temsil değeri de ortalama değerlerdir ve ondalıklıdır; bu yüzden ikisi de <strong>sürekli veri</strong> türüne uygundur.' },
        { no: 'ç', soru: 'Kar örtülü gün sayısı verisinin sürekli veriyle sunulması uygun mu?',
          cevap: 'Tek bir yıldaki kar örtülü gün sayısı sayılarak bulunur ve <strong>kesiklidir</strong> (ör. 28 gün). Ancak tablodaki değerler 11 yıllık dönemlerin ve birçok istasyonun <strong>ortalamasıdır</strong>; ortalama 29,6 gibi ondalıklı çıkabilir. Bu yüzden kesikli bir veri setinin sürekli bir değerle sunulması uygundur.' },
        { no: 'd', soru: 'Temsil değerinin veri setinde bulunmaması bir sorun mudur?',
          cevap: '<strong>Sorun değildir.</strong> Temsil değeri, verilerin merkezini gösteren bir özettir; veri setindeki değerlerden biri olmak zorunda değildir.' },
        { no: 'e', soru: 'Kayak okulu açmak için iklim dışında hangi araştırma sorularına ihtiyaç duyulur?', ornekCevap: true,
          cevap: '“Kayak merkezine yılda kaç turist geliyor, bu sayı yıllara göre nasıl değişiyor?” “Turistlerin kaçı kayak dersi almak istiyor?” “Bölgedeki diğer kayak okullarının ders ücretleri nasıl dağılıyor?” “Merkezdeki otel doluluk oranları aylara göre nasıl değişiyor?”' },
      ],
    }],
  },
  {
    slug: 'sayfa-176', sayfalar: [176], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 7: Motorun yakıt tüketimi iddiası',
    giris: "Sayfa 176'da mühendisin 1 litre benzinle en az 13 km gidilir iddiasını, 10 deneme sürüşünün aritmetik ortalaması, ortancası ve tepe değeriyle test ediyoruz.",
    konuOzeti: ['Temsil değeri veri setinde bulunmayabilir.', 'Kesikli bir veri seti sürekli bir değerle temsil edilebilir.', 'Temsil değeri, gerekçesi açıklanarak merkezî eğilim ölçülerine yakın başka bir sayı olarak da seçilebilir.'],
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 7', baslik: 'Yakıt tüketimi denemeleri', sayfa: 176,
      sorular: [
        { no: 'a', soru: 'Uygun bir araştırma sorusu oluşturunuz.', ornekCevap: true,
          cevap: '“Yeni motor takılan arabanın 1 litre benzinle gidebildiği yol uzunlukları nasıl bir eğilim göstermektedir?”' },
        { no: 'b', soru: 'Aritmetik ortalama, ortanca ve tepe değeri hesaplayınız.',
          cevap: '<ul><li>Aritmetik ortalama: <strong>11,97 km</strong></li><li>Ortanca: <strong>12,1 km</strong></li><li>Tepe değer: <strong>10,5 km</strong></li></ul>',
          aciklama: 'Toplam: 11,7 + 10 + 13 + 10,5 + 12,5 + 10,5 + 9 + 13,5 + 14 + 15 = 119,7; 119,7 ÷ 10 = 11,97. Sıralama: 9; 10; 10,5; 10,5; 11,7; 12,5; 13; 13,5; 14; 15. Ortadaki iki değer 11,7 ve 12,5; ortanca (11,7 + 12,5) ÷ 2 = 12,1. 10,5 iki kez tekrar eder.' },
        { no: 'c', soru: 'Merkezî eğilim ölçülerine göre mühendisin iddiası doğrulanır mı?',
          cevap: '<strong>Doğrulanmaz.</strong> Ortalama (11,97), ortanca (12,1) ve tepe değer (10,5) 13 km\'nin altındadır. 10 denemenin yalnızca 4\'ünde 13 km ve üzeri yol gidilmiştir.' },
        { no: 'ç', soru: 'Sonraki deneme sürüşlerinde elde edilecek değerlerin eğilimini yorumlayınız.', ornekCevap: true,
          cevap: 'Değerler 9 ile 15 km arasında dağılmıştır (açıklık 6 km). Sonraki denemelerde de değerlerin çoğunun 10-14 km arasında, ortalama 12 km civarında olması beklenir. Son denemelerde değerler yükseldiği için motorun daha verimli çalışmaya başladığı düşünülebilir. Ancak bunu söylemek için daha fazla deneme gerekir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-177-178', sayfalar: [177, 178], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 3: Bebek baş çevresi persentil değerleri',
    giris: "Sayfa 177-178'de erkek bebeklerin ilk bir yıldaki baş çevresi persentil değerlerini (P25, P50, P75) hesap tablosunda çizgi grafiğine dönüştürüyor ve 9 aylık Kerem'in 46 cm'lik baş çevresini yorumluyoruz.",
    konuOzeti: ['Persentil eğrisi bir bebeğin ölçülerini aynı yaştaki bebeklerle karşılaştırır. P75\'teki bir bebek, yaşıtlarının %75\'inden daha büyük ölçüye sahiptir.', 'Referans değeri, gerçek bir ölçümü karşılaştırmak için önceden belirlenmiş değerdir.'],
    etkinlikler: [{
      tur: 'Katıl-Uygula-Keşfet 3', baslik: 'Persentil grafiği', sayfa: 178,
      sorular: [
        { no: '1', soru: 'Tablodaki verileri çizgi grafiğiyle görselleştiriniz.', ornekCevap: true,
          cevap: 'Hesap tablosunda zaman (Doğum, 1, 2, 3, 6, 9, 12 ay) ve P25, P50, P75 sütunlarını seçin. Ekle → Grafikler → Çizgi Grafiği → “İşaretçileri Olan Çizgi” ile üç çizgili bir grafik elde edilir. Yatay eksende zaman, dikey eksende baş çevresi (cm) yer alır; üç çizgi de zamanla artar.' },
        { no: '2', soru: '9 aylık Kerem\'in baş çevresi 46 cm\'dir. Gelişimini referans değerlere göre yorumlayınız.',
          cevap: 'Kerem\'in baş çevresi <strong>normal aralıktadır</strong>, ortalamanın biraz üzerindedir.',
          aciklama: '9. ayda P50 = 45,8 cm, P75 = 46,6 cm. 46 cm bu iki değerin arasındadır, yani Kerem yaşıtlarının yarısından fazlasından büyük, %75\'inden küçük bir baş çevresine sahiptir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-179', sayfalar: [179], guncelleme: G,
    konu: 'Uygulayalım 6: Esra Bayrak\'ın uzun atlama mesafeleri',
    giris: "Sayfa 179'da millî paralimpik sporcu Esra Bayrak'ın 2017-2021 yıllarındaki uzun atlama mesafelerinin veri türünü belirliyor, bu verileri görselleştiriyor ve yorumluyoruz.",
    etkinlikler: [{
      tur: 'Uygulayalım 6', baslik: 'Uzun atlama mesafeleri', sayfa: 179,
      sorular: [
        { no: 'a', soru: 'Atlama mesafeleri hangi veri türüyle temsil edilir?',
          cevap: '<strong>Nicel (sürekli) veri.</strong> Mesafeler ölçülerek bulunur ve 5,17 m gibi ondalıklı değerler alır.' },
        { no: 'b', soru: 'Verileri bir görselleştirme aracıyla gösteriniz.', ornekCevap: true,
          cevap: '<strong>Çizgi grafiği</strong> uygundur. Yatay eksene yılları (2017-2021), dikey eksene mesafeleri (ör. 5,10-5,40 m arası) yazın. 5,17; 5,27; 5,38; 5,37; 5,36 noktalarını işaretleyip birleştirin.' },
        { no: 'c', soru: 'Atlama mesafeleri hakkında hangi sonuçlara ulaşılabilir?',
          cevap: '2017-2019 arasında mesafeler düzenli olarak artmış, 5,17 m\'den 5,38 m\'ye çıkmıştır. En iyi derece 2019\'dadır. 2020 ve 2021\'de mesafeler çok az azalmış (5,37 ve 5,36 m), yani performans <strong>5,37 m civarında istikrarlı</strong> kalmıştır. Beş yıldaki açıklık 5,38 − 5,17 = 0,21 m\'dir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-180-182', sayfalar: [180, 181, 182], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 4: Açıklık ve ortalama mutlak sapma (voleybol)',
    giris: "Sayfa 180-182'de ortalamaları aynı (17) olan iki voleybolcunun maçlarda aldığı sayıları, açıklık ve ortalama mutlak sapmayla karşılaştırıyor ve hangisinin daha istikrarlı olduğunu yorumluyoruz.",
    konuOzeti: [
      'Yayılım ölçüleri verilerin merkezden ne kadar uzaklaştığını gösterir. Açıklık ve ortalama mutlak sapma birer yayılım ölçüsüdür.',
      'Açıklık = en büyük veri − en küçük veri.',
      'Ortalama mutlak sapma: önce aritmetik ortalama bulunur, sonra her verinin ortalamaya uzaklığı hesaplanır, bu uzaklıklar toplanıp veri sayısına bölünür.',
    ],
    etkinlikler: [{
      tur: 'Katıl-Uygula-Keşfet 4', baslik: 'Selma ve Yasemin\'in performansı', sayfa: 180,
      sorular: [
        { no: '1', soru: 'Antrenör siz olsaydınız oyuncuların performansını nasıl yorumlardınız?',
          cevap: 'Ortalamalar ve ortancalar aynı (17) olsa da <strong>Yasemin daha istikrarlıdır</strong>; Selma\'nın performansı <strong>dalgalıdır</strong>. Selma\'nın açıklığı 27, ortalama mutlak sapması 6,4\'tür. Yasemin\'in açıklığı 4, ortalama mutlak sapması 1,2\'dir. Her maçta güvenilir bir katkı istenirse Yasemin seçilir; Selma bazı maçlarda çok yüksek sayı alsa da bazı maçlarda düşük kalmaktadır.',
          aciklama: 'Selma: ortalamadan uzaklıklar |18 − 17| = 1, |5 − 17| = 12, |32 − 17| = 15, |17 − 17| = 0, |13 − 17| = 4; toplam 32; 32 ÷ 5 = 6,4. Yasemin: 2, 1, 0, 1, 2; toplam 6; 6 ÷ 5 = 1,2.' },
      ],
    }],
  },
  {
    slug: 'sayfa-183', sayfalar: [183], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 8: Meyve ve sebzelerdeki C vitamini',
    giris: "Sayfa 183'te Zeynep Hanım'ın buzdolabındaki 8 meyve ve sebzenin 100 gramındaki C vitamini değerleri için merkez değeri seçiyor, maydanozun uç değer olarak açıklık ve ortalama mutlak sapmaya etkisini yorumluyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 8', baslik: 'C vitamini değerleri', sayfa: 183,
      sorular: [
        { no: 'a', soru: 'Merkezî eğilim ölçülerini inceleyerek bir merkez değeri belirleyiniz.',
          cevap: 'Aritmetik ortalama <strong>77,5 mg</strong>, ortanca <strong>67,8 mg</strong>; tepe değer <strong>yoktur</strong>. Merkez değeri olarak <strong>ortancayı (67,8 mg)</strong> seçerim.',
          aciklama: 'Değerler (mg): 75,5; 35,7; 60,1; 44,1; 47,4; 82,8; 85,4; 188,9. Toplam 619,9; 619,9 ÷ 8 ≈ 77,5. Sıralayınca ortadaki iki değer 60,1 ve 75,5; (60,1 + 75,5) ÷ 2 = 67,8. Hiçbir değer tekrar etmez. Maydanoz (188,9 mg) uç değerdir ve ortalamayı yukarı çeker; 8 değerden 6\'sı ortalamanın altında kalır.' },
        { no: 'b', soru: 'Yayılım ölçüleri merkez değerinin belirlenmesini nasıl etkiler?',
          cevap: 'Açıklık 188,9 − 35,7 = <strong>153,2 mg</strong>, ortalama mutlak sapma <strong>31,2 mg</strong>\'dır. İkisi de büyüktür; yani veriler merkezden çok uzağa dağılmıştır. Bu dağılmanın asıl sebebi maydanozdur. Yayılım büyük ve bir uç değer olduğunda, uç değerden etkilenmeyen ortanca daha uygun bir merkez değeridir.' },
        { no: 'c', soru: 'Merkez değerini günlük C vitamini ihtiyacına (75-90 mg) göre yorumlayınız.',
          cevap: 'Bu ürünlerin 100 gramı ortanca olarak 67,8 mg C vitamini içerir; bu da günlük ihtiyacın alt sınırı olan 75 mg\'ın altındadır. Zeynep Hanım her üründen yalnızca 100 g yerse ihtiyacını tek bir ürünle karşılayamayabilir. Maydanoz, tere, sivri biber ve çilek gibi C vitamini yüksek ürünleri tercih etmeli ya da birkaç ürünü birlikte tüketmelidir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-184-185', sayfalar: [184, 185], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 9 ve Uygulayalım 7: Yenilenebilir enerji, vücut sıcaklığı',
    giris: "Sayfa 184-185'te güneş, rüzgâr ve hidroelektrik enerjisinin 2020-2024 elektrik üretimindeki paylarını yorumluyor, hangisinin daha değişken olduğunu buluyoruz. Ardından Mehtap'ın saat başı vücut sıcaklıklarından yalnızca veriye dayalı yorum yapıyoruz.",
    konuOzeti: ['Grafikte ya da tabloda olmayan bilgilerle yorum yapmak yanıltıcıdır; yorumlar veriye dayanmalıdır.'],
    etkinlikler: [
      {
        tur: 'Düşün-Tartış-Açıkla 9', baslik: 'Yenilenebilir enerji kaynakları', sayfa: 184,
        sorular: [
          { no: 'a', soru: 'Uygun bir araştırma sorusu oluşturunuz.', ornekCevap: true,
            cevap: '“Türkiye\'de 2020-2024 yılları arasında güneş, rüzgâr ve hidroelektrik enerjisinin elektrik üretimindeki payları nasıl değişmiştir?”' },
          { no: 'b', soru: 'Hangi kaynakta üretim daha fazla değişkenlik göstermiştir? Hangi özetleme aracını kullandınız?',
            cevap: '<strong>Hidroelektrik.</strong> Açıklıkları kullanırsak: hidroelektrik 25,60 − 16,80 = <strong>8,80</strong>; güneş 7,46 − 3,70 = <strong>3,76</strong>; rüzgâr 10,83 − 8,10 = <strong>2,73</strong>.',
            aciklama: 'Ortalama mutlak sapmalar da aynı sonucu verir: hidroelektrik ≈ 2,17, güneş ≈ 1,17, rüzgâr ≈ 0,90. Hidroelektrik üretimi yağışlara bağlı olduğu için yıldan yıla dalgalanır.' },
          { no: 'c', soru: 'Gelecek yıllarda üretim değerleri nasıl olabilir?', ornekCevap: true,
            cevap: 'Güneş enerjisinin payı her yıl artmıştır (3,70 → 7,46) ve artış hızlanmaktadır; artmaya devam etmesi beklenir. Rüzgâr 10,5 civarında yatay seyretmektedir; yavaş artabilir. Hidroelektrik ise yağışa bağlı olarak %17-26 arasında dalgalanmaya devam edebilir.' },
          { no: 'ç', soru: 'Yatırımcı olsanız hangi enerji türüne yatırım yapardınız?', ornekCevap: true,
            cevap: '<strong>Güneş enerjisine.</strong> Veriler payının beş yılda iki katına çıktığını ve düzenli arttığını göstermektedir; ayrıca yayılımı hidroelektriğe göre düşüktür, yani daha öngörülebilirdir. Rüzgârı seçen biri de istikrarını gerekçe gösterebilir.' },
        ],
      },
      {
        tur: 'Uygulayalım 7', baslik: 'Mehtap\'ın vücut sıcaklığı', sayfa: 185,
        sorular: [
          { no: 'a', soru: 'Kıvanç\'ın “ateş düşürücü ilaç kullanıldığı için ateş düştü” yorumu bu veri setine göre yapılabilir mi?',
            cevap: '<strong>Yapılamaz.</strong> Tabloda yalnızca saat ve vücut sıcaklığı vardır; ilaç kullanıldığına dair bir bilgi yoktur. Veri yalnızca ateşin 12.00\'den sonra düştüğünü gösterir; nedenini göstermez. Veride olmayan bilgiyle yorum yapmak yanıltıcıdır.' },
          { no: 'b', soru: 'Saat 16.00\'da Mehtap\'ın ateşi kaç °C olabilir?', ornekCevap: true,
            cevap: 'Yaklaşık <strong>37 °C</strong>, yani normal aralıkta (36,5-37,5 °C) olabilir. 12.00\'den sonra sıcaklık her saat yaklaşık 0,6-0,7 °C düşmüştür; bu eğilim sürerse 37,5 − 0,6 ≈ 36,9 °C olur. Ancak bu yalnızca eğilime dayalı bir tahmindir; ateş yeniden de yükselebilir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-186-187', sayfalar: [186, 187], guncelleme: G,
    konu: 'Uygulayalım 8: Bilgisayarda oyun oynama süreleri araştırması',
    giris: "Sayfa 186-187'de öğrencilerin haftalık bilgisayarda oyun oynama süreleri için istatistiksel araştırma sürecinin dört adımını baştan sona tasarlıyoruz. Veriler sınıftan toplanacağı için örnek bir veri setiyle çözdük.",
    etkinlikler: [{
      tur: 'Uygulayalım 8', baslik: 'Oyun oynama süreleri', sayfa: 186,
      sorular: [
        { no: '1a', soru: 'Araştırma sorusu ve anket sorusu yazınız.', ornekCevap: true,
          cevap: '<b>Araştırma sorusu:</b> “Sınıfımızdaki öğrencilerin bir haftada bilgisayarda oyun oynama süreleri nasıl bir eğilim göstermektedir?” <b>Anket sorusu:</b> “Bu hafta bilgisayarda toplam kaç dakika oyun oynadınız?”' },
        { no: '1b', soru: 'Evren ve örneklem belirleyiniz.', ornekCevap: true,
          cevap: '<b>Evren:</b> Okulumuzdaki 7. sınıf öğrencileri. <b>Örneklem:</b> Bizim sınıfımızdaki öğrenciler (ya da her 7. sınıf şubesinden rastgele seçilen öğrenciler).' },
        { no: '2a', soru: 'Topladığınız verileri yazınız.', ornekCevap: true,
          cevap: 'Örnek veri seti (dakika, sıralı): 0, 60, 90, 120, 150, 180, 180, 210, 240, 300, 360, 420.' },
        { no: '2b', soru: 'Veri setinin türü nedir?',
          cevap: '<strong>Nicel (sürekli) veri.</strong> Süre ölçülerek bulunur; iki değer arasında (ör. 120 ile 121 dakika arasında) sınırsız değer alabilir.' },
        { no: '3', soru: 'Hangi görselleştirme aracı daha uygundur?', ornekCevap: true,
          cevap: '<strong>Histogram.</strong> Süreler çok çeşitli olduğu için 0-99, 100-199, 200-299 … dakika gibi eşit aralıklara ayırıp her aralıktaki öğrenci sayısını göstermek dağılımı en açık biçimde gösterir.' },
        { no: '4a', soru: 'Verileri görselleştiriniz.', ornekCevap: true,
          cevap: 'Örnek veri için histogram sütunları: 0-99 dk → 3 öğrenci, 100-199 dk → 4, 200-299 dk → 2, 300-399 dk → 2, 400-499 dk → 1.' },
        { no: '4b', soru: 'Bir temsil değeri belirleyiniz.', ornekCevap: true,
          cevap: 'Örnek veride aritmetik ortalama 2310 ÷ 12 = 192,5 dakika, ortanca (180 + 180) ÷ 2 = <strong>180 dakika</strong>dır. Çok oynayan birkaç öğrenci ortalamayı yükselttiği için temsil değeri olarak ortancayı, yani haftada yaklaşık 3 saati seçerim.' },
        { no: '4c', soru: 'Sonuçlar araştırma sorusuna ne düzeyde cevap veriyor?', ornekCevap: true,
          cevap: 'Sınıfımızın eğilimini gösterir; ancak tek bir haftanın verisi olduğu ve öğrenciler süreyi kendileri kaydettiği için sonuçlar kesin değildir. Daha uzun süre ve daha çok sınıftan veri toplanırsa soru daha iyi cevaplanır.' },
        { no: '4ç', soru: 'Kendi oyun sürenizi değerlendirip kararlarınızı yazınız.', ornekCevap: true,
          cevap: 'Haftalık sürem temsil değerinin çok üzerindeyse oyun süremi günde en fazla 30 dakikayla sınırlamaya, hafta içi ödevlerden sonra oynamaya ve ekran süresini takip etmeye karar veririm.' },
        { no: '4d', soru: 'Sürecin adımlarını eleştirel olarak değerlendiriniz.', ornekCevap: true,
          cevap: 'Araştırma sorusu net ve veri toplamaya uygundur. Örneklem yalnızca bir sınıf olduğu için okulun tüm 7. sınıflarını tam temsil etmeyebilir; her şubeden öğrenci eklenerek yeniden planlanabilir. Kayıtların unutulmaması için her gün aynı saatte tabloya yazılması sağlanabilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-188', sayfalar: [188], guncelleme: G,
    konu: 'Neler Öğrendik? Enes\'in 10 dakikada koştuğu mesafeler',
    giris: "Sayfa 188'de Enes'in bir hafta boyunca 10 dakikada koştuğu mesafelerin veri türünü, uygun grafiği ve temsil değerini buluyor, ilk iki günün değeri 3,4 km olsaydı merkezî eğilim ölçülerinin nasıl değişeceğini hesaplıyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: 'Koşu mesafeleri', sayfa: 188,
      sorular: [
        { no: 'a', soru: 'Veri seti hangi veri türüyle temsil edilir?', cevap: '<strong>Nicel (sürekli) veri.</strong> Mesafe ölçülerek bulunur; 2,5 km, 2,8 km gibi ondalıklı değerler alır.' },
        { no: 'b', soru: 'Veri seti hangi görselleştirme aracıyla analiz edilebilir?',
          cevap: '<strong>Çizgi grafiği.</strong> Veri sürekli ve günlere, yani zamana bağlıdır; çizgi grafiği günden güne artış ve azalışı açıkça gösterir.' },
        { no: 'c', soru: 'Veri setini seçtiğiniz grafikle analiz ediniz.', ornekCevap: true,
          cevap: 'Yatay eksene günleri, dikey eksene 2,4-3,6 km aralığını yazın. Noktaları birleştirince mesafenin pazartesiden çarşambaya arttığı (2,5 → 3,5 km), cuma günü düştüğü (2,6 km), hafta sonu yeniden 2,9-3,2 km\'ye çıktığı görülür.' },
        { no: 'ç', soru: 'Bir temsil değeri belirleyiniz.',
          cevap: 'Aritmetik ortalama ≈ <strong>2,96 km</strong>, ortanca <strong>2,9 km</strong>, tepe değer <strong>3,2 km</strong>, açıklık <strong>1 km</strong>. Uç değer olmadığı için temsil değeri olarak yaklaşık <strong>3 km</strong> (ortalama) seçilebilir.',
          aciklama: 'Toplam 2,5 + 2,8 + 3,5 + 3,2 + 2,6 + 3,2 + 2,9 = 20,7; 20,7 ÷ 7 ≈ 2,96. Sıralama: 2,5; 2,6; 2,8; 2,9; 3,2; 3,2; 3,5. Ortanca 4. değer olan 2,9\'dur. 3,5 − 2,5 = 1.' },
        { no: 'd', soru: 'Sonuçlar araştırma sorusuna ne düzeyde cevap veriyor?', ornekCevap: true,
          cevap: 'Araştırma sorusu yalnızca bir haftayı kapsadığı için sonuçlar soruyu yeterince cevaplar: Enes 10 dakikada 2,5-3,5 km, ortalama yaklaşık 3 km koşmaktadır. Uzun vadeli gelişimi görmek için birkaç haftalık veri gerekir.' },
        { no: 'e', soru: 'İlk iki günün mesafesi 3,4 km olsaydı dağılım ve merkezî eğilim ölçüleri nasıl değişirdi?',
          cevap: 'Ortalama ≈ <strong>3,17 km</strong>\'ye, ortanca <strong>3,2 km</strong>\'ye çıkar. Tepe değer <strong>3,2 ve 3,4</strong> olur (ikisi de ikişer kez). Açıklık 3,5 − 2,6 = <strong>0,9 km</strong>\'ye düşer; veriler daha yüksek değerlerde toplanır.',
          aciklama: 'Yeni toplam 20,7 − 2,5 − 2,8 + 3,4 + 3,4 = 22,2; 22,2 ÷ 7 ≈ 3,17. Sıralama: 2,6; 2,9; 3,2; 3,2; 3,4; 3,4; 3,5.' },
      ],
    }],
  },
  {
    slug: 'sayfa-189', sayfalar: [189], guncelleme: G,
    konu: 'Performans görevi: İklim değişikliği araştırması',
    giris: "Sayfa 189'daki performans görevinde iklim değişikliğiyle ilgili istatistiksel bir araştırma yapıp poster, afiş veya broşür hazırlıyor ve sunuyoruz. Grup çalışması olduğu için örnek bir araştırma planı verdik.",
    etkinlikler: [{
      tur: 'Performans Görevi', baslik: 'İklim değişikliği', sayfa: 189,
      sorular: [
        { no: '1', soru: 'İklim değişikliğiyle ilgili istatistiksel bir araştırma yapıp poster, afiş veya broşürle sununuz.', ornekCevap: true,
          cevap: `Örnek araştırma planı:
<ul>
<li><b>Araştırma sorusu:</b> “Türkiye\'nin yıllık ortalama sıcaklığı 1970\'ten günümüze nasıl değişmiştir?”</li>
<li><b>Veri:</b> Meteoroloji Genel Müdürlüğünün (mgm.gov.tr) yayımladığı yıllık ortalama sıcaklıklar gibi hazır veriler. Evrenin tamamına ulaşıldığı için örneklem gerekmez.</li>
<li><b>Analiz:</b> Zamana bağlı sürekli veri olduğu için çizgi grafiği kullanılır. Dönemlerin ortalaması, açıklık ve ortalama mutlak sapma hesaplanır.</li>
<li><b>Yorum:</b> Sıcaklıkların artış eğilimi ve en hızlı artışın olduğu dönem yazılır; yalnızca veriye dayalı tahmin ve öneriler (su tasarrufu, enerji verimliliği) eklenir.</li>
</ul>
Posterde araştırma sorusu, grafik, temsil değeri ve sonuç kısa ve anlaşılır cümlelerle, uyumlu renklerle yer almalıdır. Kaynakları posterin altına yazmayı unutmayın.` },
      ],
    }],
  },
];
