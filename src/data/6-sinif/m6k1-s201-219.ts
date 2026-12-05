import type { CevapSayfasi } from '../types';

/**
 * 6. Sınıf Matematik 1. Kitap, 4. Tema: Sonuç veya yorumları tartışma ve tema sonu ölçme-değerlendirme (sayfa 201-219).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 */
const G = '2026-12-06';

export const sayfalar201_219: CevapSayfasi[] = [
  {
    slug: 'sayfa-201', sayfalar: [201], guncelleme: G,
    konu: 'Sonuçları tartışma: Kız ve erkeklerin sevdiği spor dalları',
    giris: 'Sayfa 201’deki Etkinlik 1’de kız ve erkek öğrencilerin ayrı sıklık tablolarını birleştirip okulda en çok ve en az sevilen spor dalını buluyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 1', baslik: 'Bir Bütün Olarak Gösterilen Veriler', sayfa: 201,
      sorular: [
        { no: 'a', soru: 'Tek bir tabloya bakarak okulda en sevilen spor hakkında yorum yapılabilir mi?',
          cevap: '<strong>Hayır.</strong> Kızların tablosuna bakılırsa voleybol, erkeklerinkine bakılırsa futbol en sevilen görünür. Okulun tamamı için iki grubun birlikte incelenmesi gerekir.' },
        { no: 'b', soru: 'İki tabloyu birleştiren bir tablo oluşturup adlandırınız.',
          cevap: '<strong>Tablo: Ortaokul Öğrencilerinin En Çok Sevdiği Spor Dalları</strong><br>Futbol 26 · Voleybol 32 · Basketbol 32 · Buz Pateni 23 · Hentbol 12 · Okçuluk 16',
          aciklama: 'Her spor dalında kız ve erkek öğrenci sayıları toplanır (ör. futbol 2 + 24 = 26).' },
        { no: 'c', soru: 'En çok ve en az sevilen spor dalları hangileridir?',
          cevap: 'En çok: <strong>voleybol ve basketbol</strong> (32’şer). En az: <strong>hentbol</strong> (12).' },
        { no: 'ç', soru: 'Birleşik tablo verileri daha kolay görmenizi sağladı mı?',
          cevap: '<strong>Evet.</strong> Tek tabloda okulun tamamına ait sayılar doğrudan karşılaştırılabilir; ayrı tablolarda bu toplamları zihinden yapmak gerekir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-202-203', sayfalar: [202, 203], guncelleme: G,
    konu: 'Sonuçları tartışma: Kişisel verilerin gizliliği ve erişilebilirlik',
    giris: 'Sayfa 202 ve 203’te KVKK’ye yapılan şikâyetlerin konularını ve yıllara göre verilen Erişilebilirlik Belgesi sayılarını yorumluyoruz.',
    etkinlikler: [
      {
        tur: 'Etkinlik 2', baslik: 'Kişisel Verilerin Gizliliği', sayfa: 202,
        sorular: [
          { no: 'a', soru: 'En çok ihlal hangi alanda yapılmıştır?',
            cevap: 'Kişisel verilerin veri sorumlusu tarafından <strong>hukuka aykırı işlenmesi</strong> (4495 başvuru). Bu, tüm başvuruların yarısından fazlasıdır (8275’in yaklaşık %54’ü).' },
          { no: 'b', soru: 'Kişisel verilerin korunması için nelere dikkat edilmeli?', ornekCevap: true,
            cevap: 'Kişisel bilgileri yalnızca güvendiğimiz yerlerle paylaşmak, uygulamaların istediği izinleri okumak, telefon numarasını gereksiz yere vermemek, güçlü şifre kullanmak ve sorun olduğunda KVKK’ye başvurmak.' },
        ],
      },
      {
        tur: 'Etkinlik 3', baslik: 'Erişilebilirlik', sayfa: 203,
        sorular: [
          { no: 'a', soru: 'Belge alan yer sayısı yıllara göre nasıl değişmiştir?',
            cevap: '2014’te 9 olan sayı 2016’ya kadar az kalmış, 2017’de 314’e, 2018’de 413’e çıkmıştır. 2019’da 270’e düşmüş, 2020’de 702 ve 2021’de en yüksek değer olan <strong>759</strong>’a ulaşmış, 2022’de 588’e inmiştir. Genel eğilim artış yönündedir.' },
          { no: 'b', soru: 'Belge en çok hangi alanda verilmiştir?',
            cevap: '<strong>Toplu taşıma aracı</strong> (toplam 1782).' },
          { no: 'c', soru: 'Erişilebilirlik sorunuyla karşılaştınız mı? Ne yaparsınız?', ornekCevap: true,
            cevap: 'Okulumuzun girişinde rampa olmadığı için tekerlekli sandalye kullanan bir veli zorlanıyordu. Durumu okul yönetimine dilekçeyle bildirdik ve rampa yapılmasını istedik.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-204-205', sayfalar: [204, 205], guncelleme: G,
    konu: 'Yanlı (taraflı) araştırma ve anket soruları',
    giris: 'Sayfa 204 ve 205’te katılımcıyı yönlendiren yanlı soruları yanlı olmayanlardan ayırıyor ve yanlı soruları tarafsız hâle getiriyoruz.',
    konuOzeti: ['Katılımcının cevabını etkileyen, içinde yargı veya önyargı barındıran sorular yanlıdır ve araştırmada kullanılmamalıdır.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 4', baslik: 'Uygun Araştırma Sorusu', sayfa: 204,
        sorular: [
          { no: '1', soru: 'Soruların yanlı olup olmadığını belirleyiniz.',
            cevap: '<strong>Yanlı değil:</strong> 12 yaş grubunun en sevdiği video oyunu · Osmangazi Mahallesi’nde en sevilen evcil hayvan · Kantinde en sevdiğin atıştırmalık · En iyi arkadaşınla yaptığın etkinlikler.<br><strong>Yanlı:</strong> Video oyunları sizi tembel yapar mı? · Evcil hayvan tüm çocukların sosyal becerisini geliştirir mi? · Daha lezzetli olan ev yemekleri mi…? · İyi ilişkilerin olduğu için hep aynı fikirde misin?' },
          { no: 'a', soru: 'Yanlı soruların ortak özelliği nedir?',
            cevap: 'İçlerinde “tembel yapar”, “daha lezzetli”, “tüm çocuklar” gibi bir <strong>yargı veya varsayım</strong> bulunur ve katılımcıyı belirli bir cevaba yönlendirirler.' },
          { no: 'b', soru: 'Yanlı olmayanların ortak özelliği nedir?',
            cevap: 'Tarafsızdırlar; yalnızca bilgi isterler ve katılımcının kendi tercihini serbestçe söylemesine izin verirler.' },
        ],
      },
      {
        tur: 'Etkinlik 5', baslik: 'Yanlı Anket Sorusu', sayfa: 205,
        sorular: [
          { no: 'a', soru: 'Anket sorularını yanlı veya yanlı değil olarak işaretleyiniz.',
            cevap: '<strong>Yanlı:</strong> Şekerli yiyecekler sağlığa çok mu zararlı? · Satranç kişiyi hareketsiz yapıyor mu? · Spor mu kitap mı daha iyi? · Eğlenceli animasyonlar hareketli aksiyon filmlerinden daha çok mu tercih edilir?<br><strong>Yanlı değil:</strong> En sevdiğin spor dalı · Boş zamanlarında ne yaparsın · Halk müziği mi sanat müziği mi tercih edersin · Hangi mesleği yapmak istersin.' },
          { no: 'b', soru: 'Yanlılık sebeplerini açıklayınız.',
            cevap: '“Çok zararlı”, “hareketsiz yapıyor”, “eğlenceli”, “hareketli” gibi ifadeler bir görüşü baştan kabul ettirir. “Hangisi daha iyi?” sorusu ise kişisel bir değer yargısı ister ve ölçülebilir bir veri üretmez.' },
        ],
      },
      {
        tur: 'Örnek 1', baslik: 'Yanlı soruları düzeltme', sayfa: 205,
        sorular: [
          { no: '1', soru: 'Denize girme-dağ yürüyüşü sorusunu tarafsız yazınız.', ornekCevap: true,
            cevap: '“Sıcak bir günde denize girmeyi mi yoksa dağda yürüyüş yapmayı mı tercih edersiniz?”' },
          { no: '2', soru: 'Bağımlılık yapan cep telefonları sorusunu tarafsız yazınız.', ornekCevap: true,
            cevap: '“Cep telefonu kullanmanın sizce ne gibi etkileri vardır?” veya “Günde kaç saat cep telefonu kullanıyorsunuz?”' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-206-208', sayfalar: [206, 207, 208], guncelleme: G,
    konu: 'Sonuçları tartışma: Yanıltıcı haberler',
    giris: 'Sayfa 206-208’de yanıltıcı haberler anketini uygulayıp sonuçları sıklık tablosunda gösteriyor, doğal afetlerde yanıltıcı haberlerin etkisini gösteren tablo ve daire grafiğini yorumluyoruz.',
    etkinlikler: [
      {
        tur: 'Etkinlik 6', baslik: 'Yanıltıcı Haberler', sayfa: 207,
        sorular: [
          { no: 'a', soru: 'Anket verilerini sıklık tablosunda gösteriniz.', ornekCevap: true,
            cevap: 'Her anket maddesi için “Katılmıyorum – Kararsızım – Katılıyorum” sütunlarında kaç öğrencinin işaretleme yaptığı yazılır. Örnek: “İnsanları yanıltır” → 0 – 2 – 26.' },
          { no: 'b-ç', soru: 'Hangi maddeler en çok katılıyorum, katılmıyorum ve kararsızım almıştır?', ornekCevap: true,
            cevap: 'Örnek sınıfımızda en çok “katılıyorum” “Güvenilir kaynaklara başvurarak” maddesinde, en çok “katılmıyorum” “Kavgaya sebep olur” maddesinde, en çok “kararsızım” “Kamu düzenini bozmak için” maddesinde işaretlendi. Sonuç sınıftan sınıfa değişir.' },
          { no: 'd', soru: 'Bir haberin güvenilirliğini nasıl incelersiniz?',
            cevap: 'Haberin kaynağını kontrol eder, aynı bilgiyi farklı ve resmî kaynaklarda arar, başlığa değil içeriğe ve tarihe bakar, doğrulamadan paylaşmam.' },
          { no: 'e', soru: 'Karşılaştığınız yanıltıcı bir haber örneği veriniz.', ornekCevap: true,
            cevap: 'Kar yağışı nedeniyle “yarın tüm okullar tatil” şeklinde sahte bir duyuru yayıldı. Okul yönetimi, veliler ve öğrenciler bu haberden olumsuz etkilendi; açıklama valilikten gelince yanlış olduğu anlaşıldı.' },
        ],
      },
      {
        tur: 'Etkinlik 7', baslik: 'Yanıltıcı Haberlerin Yayılması', sayfa: 208,
        sorular: [
          { no: 'a', soru: 'Yanıltıcı haberler doğal afetlerde en çok neye sebep olur?',
            cevap: '<strong>Paniğe</strong> (50 kişiden 24’ü, %48) ve ardından <strong>kaosa</strong> (18 kişi, %36).' },
          { no: 'b', soru: 'Bazı insanlar neden etkilenmez? Etkilenmemek için ne yapılmalı?', ornekCevap: true,
            cevap: 'Bu kişiler haberleri resmî kaynaklardan doğruluyor olabilir. Etkilenmemek için AFAD gibi resmî kurumların açıklamaları takip edilmeli, doğrulanmamış mesajlar paylaşılmamalıdır.' },
          { no: 'c', soru: 'Yanıltıcı haberin yol açacağı haksızlıkları nasıl önlersiniz?', ornekCevap: true,
            cevap: 'Haberi yaymam, paylaşan kişiyi nazikçe uyarırım, doğru bilgiyi kaynağıyla paylaşırım ve gerekirse ilgili kuruma bildiririm.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-209', sayfalar: [209], guncelleme: G,
    konu: 'Araştırmalarda yanlılık: En çok sevilen oyuncaklar anketi',
    giris: 'Sayfa 209’daki Etkinlik 8’de Beyza’nın kız ve erkek öğrencilere uyguladığı oyuncak anketinin yanlı olup olmadığını tartışıyor ve formu düzeltiyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 8', baslik: 'Araştırmalarda Yanlılık', sayfa: 209,
      sorular: [
        { no: 'a', soru: 'Form 6. sınıflar için uygun mu?',
          cevap: '<strong>Uygun değildir.</strong> Seçenekler sınıftaki tüm öğrencilerin ilgi alanlarını kapsamıyor.' },
        { no: 'b', soru: 'Ankette yanlılık var mı?',
          cevap: '<strong>Evet.</strong> Seçenekler belirli bir ilgi grubuna yönelik seçilmiştir (takı, dikiş, örgü, bez bebek vb.). Bu, sonucu baştan etkiler ve “en sevilen oyuncak” sorusunun cevabını yansıtmaz.' },
        { no: 'c', soru: 'Forma hangi seçenekler eklenebilir?', ornekCevap: true,
          cevap: 'Yapı/lego setleri, bilim deney setleri, kutu oyunları, top ve spor malzemeleri, uzaktan kumandalı araçlar, yapboz, robotik kodlama seti ve “Diğer: …” seçeneği.' },
        { no: 'ç', soru: 'Anket hatalarını en aza indirmek için ne yapılmalı?',
          cevap: 'Seçenekler herkesi kapsayacak çeşitlilikte olmalı, “diğer” seçeneği eklenmeli, sorular yönlendirmesiz yazılmalı ve form önce küçük bir grupta denenmelidir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-210-211', sayfalar: [210, 211], guncelleme: G,
    konu: 'Grafik yorumlama: Halk kütüphaneleri üye ve yararlanan sayısı',
    giris: 'Sayfa 210 ve 211’de aynı veriyi farklı ölçeklerle gösteren iki sütun grafiğini karşılaştırıp hangisinin daha doğru okunduğunu tartışıyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 9', baslik: 'Halk Kütüphanelerinden Yararlanan Kişi Sayısı', sayfa: 211,
      sorular: [
        { no: 'a', soru: 'Grafikler arasındaki fark nedir?',
          cevap: 'Veriler aynıdır; fark dikey eksenin <strong>ölçeğindedir</strong>. Grafik 1’de eksen 1’er milyon artar (0-34), Grafik 2’de 10’ar milyon artar (0-40).' },
        { no: 'b', soru: 'Veriyi en uygun gösteren grafik hangisidir?',
          cevap: '<strong>Grafik 1.</strong> Sütunların değeri doğrudan okunabilir: kayıtlı üye 4, 4, 5, 6, 6 milyon; yararlanan kişi 32, 13, 16, 27, 34 milyon.' },
        { no: 'c', soru: 'Hangi grafik hatalı yoruma yol açabilir?',
          cevap: '<strong>Grafik 2.</strong> Ölçek aralığı büyük olduğu için sütunların çoğu iki çizgi arasında kalır; örneğin 2020’de yararlanan kişi sayısı 13 yerine 14-15 milyon gibi tahmin edilebilir, küçük farklar fark edilmez.' },
      ],
    }],
  },
  {
    slug: 'sayfa-212', sayfalar: [212], guncelleme: G,
    konu: 'Verileri yanlış yorumlamaya yol açan durumlar: Eksen ölçeği',
    giris: 'Sayfa 212’deki Etkinlik 10’da Akif’in çözdüğü soru sayılarını gösteren iki sütun grafiğini karşılaştırıyor, eksenin 10’dan başlamasının nasıl yanıltıcı olduğunu görüyoruz.',
    konuOzeti: ['Sütun grafiğinde dikey eksen 0’dan başlamazsa sütun boyları arasındaki oran bozulur ve grafik yanlış yorumlanabilir.'],
    etkinlikler: [{
      tur: 'Etkinlik 10', baslik: 'Verileri Yanlış Yorumlamaya Yol Açan Durumlar', sayfa: 212,
      sorular: [
        { no: 'a', soru: 'Grafikler arasında fark var mı?',
          cevap: '<strong>Evet.</strong> Veriler aynı olsa da Grafik 1’in dikey ekseni 10’dan, Grafik 2’ninki 0’dan başlar. Bu yüzden sütun boylarının oranları farklı görünür.' },
        { no: 'b', soru: 'Hangisi yanlış yoruma yol açabilir?',
          cevap: '<strong>Grafik 1.</strong>' },
        { no: 'c', soru: 'Yapılabilecek yanlış yoruma örnek veriniz.',
          cevap: 'Grafik 1’de Cuma sütunu (5 birim) Çarşamba sütununun (30 birim) altıda biri kadar görünür. Buna bakan biri “Akif Çarşamba günü Cuma’nın 6 katı soru çözmüş” diyebilir; oysa 40 ÷ 15 ≈ 2,7 kattır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-213', sayfalar: [213], guncelleme: G,
    konu: 'Nokta grafiğinde verileri yorumlama: Otobüs seferleri',
    giris: 'Sayfa 213’teki Etkinlik 11’de cuma ve cumartesi günleri 28’er seferde taşınan yolcu sayılarının nokta grafiklerine bakarak Gülşen, Asaf ve Bade’nin yorumlarını değerlendiriyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 11', baslik: 'Nokta Grafiğinde Verileri Yorumlama', sayfa: 213,
      sorular: [
        { no: 'Gülşen', soru: '“İki grafikte de tepe değer bir tanedir.”',
          cevap: '<strong>Doğru.</strong> Cuma’nın tepe değeri 33 (6 sefer), Cumartesi’nin tepe değeri 50’dir (5 sefer); başka değer bu kadar tekrar etmez.' },
        { no: 'Asaf', soru: '“İki grafikte de ortanca tepe değerden küçüktür.”',
          cevap: '<strong>Hatalı.</strong> Cuma’da ortanca 32 &lt; 33 doğrudur; ancak Cumartesi’de ortanca 50’dir ve tepe değere eşittir.',
          aciklama: '28 veri olduğu için ortanca 14. ve 15. verinin ortalamasıdır. Cuma’da ikisi de 32, Cumartesi’de ikisi de 50’dir.' },
        { no: 'Bade', soru: '“Sefer sayısı değişmediği için açıklık değişmez.”',
          cevap: '<strong>Gerekçe hatalı.</strong> Açıklıklar gerçekten eşittir (36 − 26 = 10, 56 − 46 = 10), ama bunun sebebi sefer sayısı değildir. Açıklık en büyük ve en küçük yolcu sayısına bağlıdır; sefer sayısı aynı kalsa da açıklık değişebilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-214-215', sayfalar: [214, 215], guncelleme: G,
    konu: 'Kök-yaprak gösteriminde verileri yorumlama ve TÜİK performans görevi',
    giris: 'Sayfa 214’teki Etkinlik 12’de Seher’in 20 günde okuduğu sayfa sayılarının kök-yaprak gösterimi hakkındaki üç yorumu değerlendiriyor, sayfa 215’teki TÜİK Çocuk Portalı performans görevine örnek plan veriyoruz.',
    etkinlikler: [
      {
        tur: 'Etkinlik 12', baslik: 'Kök-Yaprak Gösterimindeki Verileri Yorumlama', sayfa: 214,
        sorular: [
          { no: 'Samet', soru: '“En çok veri ikinci satırda olduğu için ortalamanın onlar basamağı 3’tür.”',
            cevap: '<strong>Hatalı.</strong> Ortalama 593 ÷ 20 = 29,65’tir; onlar basamağı 2’dir.',
            aciklama: 'Veriler: 25, 25, 25, 27, 27, 28, 28, 28, 29 (toplam 242) ve 30, 30, 30, 30, 30, 32, 32, 32, 35, 35, 35 (toplam 351). Bir satırda çok veri olması ortalamanın o satırda olacağını garanti etmez.' },
          { no: 'Berrin', soru: '“Grafikte tepe değer kolayca bulunabilir.”',
            cevap: '<strong>Doğru.</strong> Yapraklar sıralı yazıldığı için en çok tekrar eden yaprak hemen görülür: 30 (5 kez).' },
          { no: 'Zafer', soru: '“Ortanca, verinin çok olduğu satırda bulunur.”',
            cevap: '<strong>Genelleme hatalı.</strong> Bu grafikte ortanca (10. ve 11. veri: 30 ve 30) gerçekten ikinci satırdadır, ama bu her zaman böyle olmaz. Ortanca sıralamadaki konuma göre bulunur, satırdaki veri yoğunluğuna göre değil.' },
        ],
      },
      {
        tur: 'Performans Görevi', baslik: 'TÜİK Çocuk Portalı ile araştırma', sayfa: 215,
        sorular: [
          { no: '1', soru: 'TÜİK Çocuk Portalı verileriyle bir araştırma planlayınız.', ornekCevap: true,
            cevap: 'Seçilen konu: yaşadığı il. Araştırma sorusu: “Türkiye’de 0-17 yaş arası çocuk nüfusu en fazla olan 5 il hangileridir?” Veriler portaldan alınıp sıklık tablosu ve sütun grafiğiyle gösterilir; sonuçlar nüfus büyüklüğü ile karşılaştırılır. Sunumda veri kaynağı ve olası eksiklikler belirtilir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-216-217', sayfalar: [216, 217], guncelleme: G,
    konu: '4. Tema ölçme ve değerlendirme: Problem sayıları ve doğal ürün etiketi',
    giris: 'Sayfa 216 ve 217’de 6-C öğrencilerinin çözdüğü problem sayılarının ortalama, ortanca ve tepe değerini buluyor; “doğal ürün” yazan 25 ürünün içeriğini gösteren daire grafiğindeki hataları tespit ediyoruz.',
    etkinlikler: [
      {
        tur: 'Ölçme ve Değerlendirme', baslik: 'Soru 1', sayfa: 216,
        sorular: [
          { no: '1a', soru: 'Problem sayılarının aritmetik ortalaması nedir?',
            cevap: '(15 + 20 + 10 + 25 + 35 + 15) ÷ 6 = 120 ÷ 6 = <strong>20</strong>' },
          { no: '1b', soru: 'Problem sayısı ortalamaya eşit olan öğrenci kimdir?',
            cevap: '<strong>Zeynep</strong> (20 problem)' },
          { no: '1c', soru: 'Ortanca ve tepe değeri bulup yorumlayınız.',
            cevap: 'Sıralı: 10, 15, 15, 20, 25, 35. Ortanca (15 + 20) ÷ 2 = <strong>17,5</strong>; tepe değer <strong>15</strong>.',
            aciklama: 'Harun’un 35 problemi ortalamayı yukarı çeker. Öğrencilerin çoğu 20 veya daha az çözdüğü için ortanca (17,5) grubu ortalamadan biraz daha iyi temsil eder; tepe değer yalnızca 2 öğrenciyi yansıtır.' },
          { no: '1ç', soru: 'Gruba bir kişi eklenince ortalama 1 artıyor. Eklenen kişi kaç problem çözmüştür?',
            cevap: '<strong>27</strong>',
            aciklama: 'Yeni ortalama 21, kişi sayısı 7 → toplam 21 x 7 = 147. 147 − 120 = 27.' },
        ],
      },
      {
        tur: 'Ölçme ve Değerlendirme', baslik: 'Soru 2', sayfa: 217,
        sorular: [
          { no: '2a', soru: '“Doğal ürün” ifadesi gerçeği yansıtıyor mu?',
            cevap: '<strong>Hayır.</strong> 25 üründen yalnızca 6’sı (%24) gerçekten doğaldır; 19’u koruyucu madde ve/veya yapay tatlandırıcı içerir.' },
          { no: '2b', soru: 'Doğal ürün denen gıdalarda nelere dikkat edilmeli?',
            cevap: 'Ambalajın önündeki ifadeye değil, arkadaki <strong>içindekiler listesine</strong> bakılmalı; koruyucu, tatlandırıcı ve katkı maddeleri (E kodları) kontrol edilmelidir.' },
          { no: '2c', soru: 'Daire grafiğinde hangi dilimler hatalı çizilmiştir?',
            cevap: '<strong>Sadece yapay tatlandırıcı içeren</strong> (%15 yerine %16) ve <strong>tatlandırıcı ve koruyucu içeren</strong> (%33 yerine %32) dilimler.',
            aciklama: 'Doğru yüzdeler: 6/25 = %24, 7/25 = %28, 4/25 = %16, 8/25 = %32.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-218-219', sayfalar: [218, 219], guncelleme: G,
    konu: '4. Tema ölçme ve değerlendirme: İzci kampı, sınav notları, araba satışı',
    giris: 'Sayfa 218 ve 219’da açıklığı 6 artan yaş verisinin en büyük ortalamasını, kök-yaprak gösterimindeki notların doğru ifadesini ve 10’dan başlayan sütun grafiğinde kesin söylenemeyecek yorumu buluyoruz.',
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: 'Soru 3, 4 ve 5', sayfa: 218,
      sorular: [
        { no: '3', soru: 'Yeni katılan öğrenciyle açıklık 6 artıyor. Ortalama en fazla kaç olur?',
          cevap: '<strong>C) 20</strong>',
          aciklama: 'Eski açıklık 21 − 18 = 3, yeni açıklık 9. Ortalamanın en büyük olması için yeni öğrenci 18 + 9 = 27 yaşında olmalı. Toplam: 6 x 18 + 3 x 19 + 3 x 20 + 8 x 21 + 27 = 108 + 57 + 60 + 168 + 27 = 420. 420 ÷ 21 = 20.' },
        { no: '4', soru: 'Kök-yaprak gösterimindeki notlar için hangisi doğrudur?',
          cevap: '<strong>D) Tepe değeri 90’dır.</strong>',
          aciklama: '90 beş kez tekrar eder. A yanlış: açıklık 98 − 70 = 28. B yanlış: 20 notun 10. ve 11. değeri 82 ve 82, ortanca 82. C yanlış: en yüksek not 98.' },
        { no: '5', soru: 'Araba satış grafiğine göre hangisi kesin olarak söylenemez?',
          cevap: '<strong>C) 6. ayda satılan araç, 3. ayda satılanın 2 katıdır.</strong>',
          aciklama: 'Grafikte 6. ay 40, 3. ay 25 civarındadır; 40, 25’in 2 katı değildir. Eksen 10’dan başladığı için 6. ayın sütunu 3. ayınkinin 2 katı gibi görünür, bu yanıltıcıdır. Diğer seçenekler grafikle uyumludur.' },
      ],
    }],
  },
];
