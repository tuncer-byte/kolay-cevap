import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Matematik 1. Kitap, 3. Tema: araştırma süreçlerini eleştirel inceleme, kişisel verilerin korunması,
 * 3. tema ölçme ve değerlendirme (sayfa 190-200). Grafik değerleri PDF görsellerinden okundu.
 */
const G = '2026-12-05';

export const sayfalar190_200: CevapSayfasi[] = [
  {
    slug: 'sayfa-190', sayfalar: [190], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 10: Fulya\'nın en sevilen ders araştırması',
    giris: "Sayfa 190'da Fulya'nın 7/A sınıfında yaptığı en sevilen ders araştırmasının adımlarını eleştirel bir gözle inceliyor, evren-örneklem uyumsuzluğunu ve hatalı çıkarımları buluyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 10', baslik: 'En sevilen dersler', sayfa: 190,
      sorular: [
        { no: 'a', soru: 'Araştırma adımlarında hatalı veya yanlı olanları belirleyiniz.',
          cevap: `<ul>
<li><b>1. adım:</b> Araştırma sorusu yalnızca 7/A\'yı sorarken evren tüm okul olarak seçilmiştir; soru ile evren uyumlu değildir. Ayrıca tek bir sınıf, tüm okulu temsil eden bir örneklem değildir.</li>
<li><b>3. adım:</b> Kategorik veriler için daire grafiği uygundur; bu adım doğrudur.</li>
<li><b>4. adım:</b> Üç çıkarımın üçü de hatalıdır:
<ul>
<li>“Okulda en çok sevilen ders fen bilimleridir.” Bu yalnızca 7/A için söylenebilir.</li>
<li>“Sosyal bilgileri sevenler Türkçeyi sevenlerden fazladır.” Yanlış: sosyal bilgiler 6 kişi (%15), Türkçe 8 kişidir (%20).</li>
<li>“Yanıtlar okulun genel eğilimini yansıtır.” Tek sınıftan alınan veri okulu temsil etmez.</li>
</ul></li>
</ul>` },
        { no: 'b', soru: 'Sonuçları araştırma sorusu ve evren/örneklem açısından değerlendiriniz.',
          cevap: 'Veriler 7/A\'dan toplandığı için sonuçlar yalnızca Fulya\'nın araştırma sorusunu cevaplar: 7/A\'da en çok sevilen ders <strong>fen bilimleri (%30)</strong>, ardından matematik (%25), Türkçe (%20), sosyal bilgiler (%15) ve İngilizce\'dir (%10). Okul geneli hakkında yorum yapmak için her sınıf düzeyinden ve şubeden öğrencilerin bulunduğu bir örneklem seçilmelidir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-191', sayfalar: [191], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 11: Buz tabakalarının kapladığı alan',
    giris: "Sayfa 191'de güvenilir bir kaynaktan alınan 1980-2020 buz tabakası alanı grafiğini inceliyor, Eren'in “sürekli azalıyor” yorumunu ve Ece'nin 2040 tahminini veriye dayalı olarak değerlendiriyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 11', baslik: 'Buz tabakaları', sayfa: 191,
      sorular: [
        { no: 'a', soru: 'Eren\'in “alan sürekli azalıyor” yorumunu değerlendiriniz.',
          cevap: 'Eren\'in yorumu <strong>tam olarak doğru değildir</strong>. Grafikte alan yıllar boyunca yaklaşık 2,6-3,6 milyon km² arasında <strong>dalgalanmış</strong>; bazı yıllarda artmış, bazı yıllarda azalmıştır. Örneğin 2010\'lu yılların ortasında alan 3,5 milyon km²\'nin üzerine çıkmıştır. Ancak son yıllarda belirgin bir düşüş vardır ve son değer 1,91 milyon km² ile grafiğin en düşük değeridir. Doğru yorum: “Alan dalgalanarak değişmiş, son yıllarda hızla azalmıştır.”' },
        { no: 'b', soru: 'Yalnızca 2000-2010 arasındaki değişime bakarak genel bir yorum yapılabilir mi?',
          cevap: '<strong>Yapılamaz.</strong> 10 yıllık bir dönem 40 yıllık verinin küçük bir parçasıdır ve bu dönemde de değerler inip çıkmıştır. Genel eğilim hakkında yorum yapmak için verinin tamamı incelenmelidir; aksi hâlde yanlış bir sonuca varılabilir.' },
        { no: 'c', soru: 'Ece 2040 tahminini hangi araştırma sonuçlarına dayandırabilir?',
          cevap: 'Ece, <strong>son yıllardaki hızlı azalma eğilimine</strong> ve son ölçülen değerin (1,91 milyon km²) zaten 2 milyon km²\'nin altında olmasına dayanabilir. Bu düşüş eğilimi sürerse 2040\'ta da alanın 2 milyon km²\'nin altında kalması beklenir. Ancak geçmişte dalgalanmalar olduğu için bu kesin değil, veriye dayalı bir tahmindir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-192', sayfalar: [192], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 5 ve Uygulayalım 9: Sosyal medya haberleri, kişisel veriler',
    giris: "Sayfa 192'de kaynağı belirsiz bir sosyal medya haberinin doğruluğunu nasıl kontrol edeceğimizi, Duru'nun herkese açık hesabında paylaştığı kişisel verileri ve mahremiyeti korumanın yollarını yazıyoruz.",
    etkinlikler: [
      {
        tur: 'Katıl-Uygula-Keşfet 5', baslik: '“Su içmek zararlı!” haberi', sayfa: 192,
        sorular: [
          { no: '1', soru: 'Sosyal medyadaki haberlerin doğruluğunu nasıl kontrol edersiniz?', ornekCevap: true,
            cevap: 'Haberin kaynağına bakarım; kaynak yoksa güvenmem. Aynı bilgiyi Sağlık Bakanlığı gibi resmî kurumların sitelerinden (gov.tr, edu.tr) ve güvenilir haber kaynaklarından kontrol ederim. Haberin tarihine ve verilerin nereden alındığına bakarım. Abartılı ve korkutucu başlıklara dikkat ederim; bir uzmana ya da öğretmenime danışırım.' },
          { no: '2', soru: 'Haberleri eleştirel değerlendirmemek hangi olumsuz sonuçlara yol açar?', ornekCevap: true,
            cevap: 'Yanlış bilgi hızla yayılır; insanlar sağlıklarına zarar verecek kararlar alabilir (ör. su içmeyi bırakmak). Gereksiz panik ve korku oluşur. Toplumda güvenilir kaynaklara olan güven azalır, insanlar kandırılmaya ve dolandırılmaya açık hâle gelir.' },
        ],
      },
      {
        tur: 'Uygulayalım 9', baslik: 'Duru\'nun sosyal medya hesabı', sayfa: 192,
        sorular: [
          { no: 'a', soru: 'Duru\'nun paylaşımlarından hangileri kişisel verilerin ve özel hayatın gizliliği kapsamındadır?',
            cevap: '<strong>Doğum tarihi, okul adı ve yaşadığı şehir</strong> kişisel verilerdir; Duru\'nun kim olduğunu ve nerede bulunabileceğini gösterir. <strong>Arkadaşıyla olan fotoğraf</strong> da arkadaşının kişisel verisidir ve onun izni olmadan paylaşıldığı için arkadaşının özel hayatının gizliliğini ihlal eder.' },
          { no: 'b', soru: 'Duru hesabında hangi değişiklikleri yapmalıdır?', ornekCevap: true,
            cevap: 'Hesabını <strong>gizli</strong> yapmalı ve yalnızca tanıdığı kişilerin takip isteklerini kabul etmelidir. Doğum tarihi, okul ve şehir bilgilerini profilinden kaldırmalıdır. Arkadaşının fotoğrafını kaldırmalı; bundan sonra başkalarının fotoğraflarını izin almadan paylaşmamalıdır.' },
          { no: 'c', soru: 'Sosyal medyada mahremiyetinizi korumak için nelere dikkat ediyorsunuz?', ornekCevap: true,
            cevap: 'Hesabımı gizli tutuyorum ve tanımadığım kişileri eklemiyorum. Ev adresimi, telefon numaramı ve anlık konumumu paylaşmıyorum. Güçlü bir şifre kullanıp kimseyle paylaşmıyorum. Arkadaşlarımın fotoğraflarını izinleri olmadan paylaşmıyorum.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-193', sayfalar: [193], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 12: İzin onay metnini okumadan kabul etmek',
    giris: "Sayfa 193'te Ege'nin bir oyunu indirmek için izin onay metnini okumadan kabul etmesini; tüketici mahremiyeti, KVKK ve kişisel verilerin kötüye kullanılması açısından değerlendiriyoruz.",
    konuOzeti: ['Kişisel Verilerin Korunması Kanunu (KVKK), Türkiye\'de kişisel verilerin işlenmesi ve korunmasının temel kurallarını belirler. Amacı özel hayatın gizliliğini ve temel hakları korumaktır.'],
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 12', baslik: 'Uygulama izinleri', sayfa: 193,
      sorular: [
        { no: 'a', soru: 'Ege\'nin davranışı hakkında ne düşünüyorsunuz?', ornekCevap: true,
          cevap: 'Doğru bir davranış değildir. Ege hangi bilgilerinin (rehber, konum, fotoğraflar, kamera, mikrofon gibi) toplanacağını ve nasıl kullanılacağını bilmeden onay vermiştir. Bir oyun için gerekenden fazla izin istenmesi de şüphe uyandırmalıydı.' },
        { no: 'b', soru: 'Ege mahremiyetini ve haklarını korumak için ne yapmalıdır?', ornekCevap: true,
          cevap: 'İzin metnini ve gizlilik politikasını okumalı; oyun için gerekmeyen izinleri reddetmelidir. Uygulamayı yalnızca resmî uygulama mağazasından indirmelidir. Bir yetişkine danışmalı, telefon ayarlarından uygulama izinlerini kontrol etmeli, gerekirse uygulamayı silmelidir.' },
        { no: 'c', soru: 'Bilgilerin kötüye kullanılması hangi sonuçlara yol açabilir?', ornekCevap: true,
          cevap: 'Bilgileri başka şirketlere satılabilir; Ege ve ailesi istenmeyen reklam ve mesajlara maruz kalabilir. Hesapları ele geçirilebilir; kimlik bilgileriyle dolandırıcılık yapılabilir. Konum bilgisi kötü niyetli kişilerin eline geçerse güvenliği tehlikeye girebilir.' },
        { no: 'ç', soru: 'Ege arkadaşlarına hangi tavsiyeleri verebilir?', ornekCevap: true,
          cevap: '“İzin metinlerini okumadan onaylamayın.” “Uygulamalara yalnızca gerçekten gereken izinleri verin.” “Güçlü şifre kullanın ve şifrenizi kimseyle paylaşmayın.” “Tanımadığınız sitelere ad, adres, telefon gibi bilgilerinizi yazmayın.”' },
      ],
    }],
  },
  {
    slug: 'sayfa-194', sayfalar: [194], guncelleme: G,
    konu: 'Performans görevi: Yeterli ve dengeli beslenme raporlarının incelenmesi',
    giris: "Sayfa 194'teki performans görevinde yeterli ve dengeli beslenmeyle ilgili güvenilir bir raporun araştırma adımlarını istatistiksel araştırma sürecine göre değerlendiriyor ve sunuyoruz. Grup çalışması olduğu için örnek bir inceleme planı verdik.",
    etkinlikler: [{
      tur: 'Performans Görevi', baslik: 'Yeterli ve dengeli beslenme', sayfa: 194,
      sorular: [
        { no: '1', soru: 'Bir beslenme araştırmasını seçip adımlarını eleştirel olarak değerlendiriniz ve sununuz.', ornekCevap: true,
          cevap: `Örnek inceleme: Sağlık Bakanlığının Türkiye Beslenme ve Sağlık Araştırması (TBSA) raporu. Sunumda her adım için şu sorular cevaplanabilir:
<ul>
<li><b>Araştırma sorusu:</b> Net mi? Hangi değişkenleri (yaş, cinsiyet, bölge, besin tüketimi) inceliyor?</li>
<li><b>Evren ve örneklem:</b> Evren Türkiye nüfusu mu? Örneklem farklı bölge, yaş ve gelir gruplarını temsil ediyor mu? Kaç kişiyle yapılmış?</li>
<li><b>Veri toplama:</b> Anket mi, ölçüm mü (boy, kilo)? Katılımcıların kişisel verileri nasıl korunmuş?</li>
<li><b>Analiz:</b> Veri türüne uygun grafikler ve merkezî eğilim ölçüleri kullanılmış mı?</li>
<li><b>Yorum:</b> Sonuçlar yalnızca verilere mi dayanıyor? Veride olmayan genellemeler var mı?</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-195-196', sayfalar: [195, 196], guncelleme: G,
    konu: 'Neler Öğrendik? Burdur Gölü su seviyesi, anket ve kişisel veriler',
    giris: "Sayfa 195-196'da Sevgi'nin Burdur Gölü su seviyesi araştırmasındaki hatalı yorumları buluyor, Oğuz'un sosyal medya anketindeki gizlilik sorunlarını tartışıyor ve kişisel verilerle ilgili iki test sorusunu cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Neler Öğrendik?', baslik: 'Araştırma sürecini değerlendirme', sayfa: 195,
      sorular: [
        { no: '1', soru: 'Sevgi\'nin hatalı yorumlarını belirleyip grafiğe ilişkin kendi yorumunuzu yazınız.',
          cevap: `<ul>
<li>“Su seviyesi 1973\'ten itibaren azalma eğilimindedir.” <strong>Genel eğilim olarak doğrudur</strong>; ancak “sürekli” ifadesi tam doğru değildir, çünkü 1970\'lerin sonunda seviye kısa bir süre az da olsa artmıştır.</li>
<li>“2035\'te 820,50 m olabilir.” <strong>Hatalıdır.</strong> Son yıllarda seviye yılda yaklaşık 0,5-0,6 m düşmektedir; bu hızla 2035\'te yaklaşık 830-832 m beklenir. 820,50 m verilerle desteklenmez.</li>
<li>“Sonuçlar Eğirdir Gölü için de geçerlidir.” <strong>Hatalıdır.</strong> Veriler yalnızca Burdur Gölü\'ne aittir; başka bir göl için yorum yapılamaz.</li>
</ul>
<b>Kendi yorumum:</b> Burdur Gölü\'nün su seviyesi 1960\'ların sonunda en yüksek değerine (yaklaşık 857 m) ulaşmış, sonra dalgalanarak ve 1990\'lardan itibaren düzenli biçimde azalarak 2021\'de yaklaşık 839 m\'ye inmiştir. Yaklaşık 50 yılda 18 m civarında düşüş vardır.` },
        { no: '2a', soru: 'Oğuz\'un anket soruları ne olabilir?', ornekCevap: true,
          cevap: '“Günde kaç dakika sosyal medya kullanıyorsunuz?” “Hangi sosyal medya uygulamalarını kullanıyorsunuz?” “Hangi uygulamada ne kadar zaman geçiriyorsunuz?” “Hangi hesapları takip ediyorsunuz?”' },
        { no: '2b', soru: 'Bu sorunu yaşamamak ve gizliliği sağlamak için anket hazırlarken nelere dikkat edilmelidir?', ornekCevap: true,
          cevap: 'Yalnızca araştırma sorusu için gereken bilgi sorulmalıdır (günlük toplam kullanım süresi yeterlidir; takip edilen hesaplar sorulmamalıdır). Anket isimsiz olmalı, katılımın gönüllü olduğu ve verilerin yalnızca bu araştırmada kullanılacağı açıklanmalıdır. Kişisel ayrıntı isteyen sorular çıkarılmalı ya da isteğe bağlı yapılmalıdır.' },
        { no: '2c', soru: 'Gönüllülük ve mahremiyete saygı gösterilmezse hangi etik sorunlar çıkar?', ornekCevap: true,
          cevap: 'Katılımcıların özel hayatının gizliliği ihlal edilir ve kişisel verileri izinsiz kullanılabilir. Baskıyla cevap veren öğrenciler kendini rahatsız ve güvensiz hisseder; araştırmacıya güven kaybolur. Ayrıca bu durum KVKK\'ya aykırı olabilir.' },
        { no: '2ç', soru: 'Öğrencilerin bazı soruları cevaplamak istememesi sonuçları nasıl etkiler?', ornekCevap: true,
          cevap: 'Veri eksik kalır ve örneklem küçülür. Cevap vermeyenler belirli bir grup ise (ör. çok uzun süre kullananlar) sonuçlar <strong>yanlı</strong> olur ve gerçek eğilimi yansıtmaz; ortalama olduğundan düşük çıkabilir.' },
        { no: '3', soru: 'Kişisel verilerin gizliliğini korumak için doğru davranış hangisidir?',
          cevap: '<strong>D)</strong> İnternet hesapları için güçlü ve tahmin edilmesi zor şifreler kullanmak.',
          aciklama: 'Diğer seçenekler (kimlik bilgilerini yabancılarla paylaşmak, şifreyi arkadaşa söylemek, güvenilmeyen sitelere bilgi yazmak) kişisel verileri tehlikeye atar.' },
        { no: '4', soru: 'Kişisel verilerin korunmaması neye yol açabilir?',
          cevap: '<strong>C)</strong> Toplumda güven duygusunun zedelenmesine.' },
      ],
    }],
  },
  {
    slug: 'sayfa-197', sayfalar: [197], guncelleme: G,
    konu: '3. Tema Ölçme ve Değerlendirme (1-2)',
    giris: "Sayfa 197'deki 3. tema değerlendirme sorularında Türkiye'deki tünel uzunlukları için araştırma sorusu, farklı evren ve örneklemler yazıyor; matematik sınavı netleri için yanlış hesaplanan merkezî eğilim ölçüsünü buluyoruz.",
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: '3. Tema değerlendirme', sayfa: 197,
      sorular: [
        { no: '1a', soru: 'Tünellerle ilgili uygun bir araştırma sorusu oluşturunuz.', ornekCevap: true,
          cevap: '“Türkiye\'deki kara yolu tünellerinin uzunlukları bölgelere göre nasıl bir dağılım göstermektedir?”' },
        { no: '1b', soru: 'Evren ve örneklemi belirleyiniz.', ornekCevap: true,
          cevap: '<b>Evren:</b> Türkiye\'deki tüm kara yolu tünelleri. <b>Örneklem:</b> Her coğrafi bölgeden seçilen tüneller (ya da Karayolları Genel Müdürlüğünün hazır verileriyle evrenin tamamı).' },
        { no: '1c', soru: 'Farklı bir evren ve örneklem belirleyiniz.', ornekCevap: true,
          cevap: '<b>Evren:</b> Karadeniz Bölgesi\'ndeki kara yolu tünelleri. <b>Örneklem:</b> Karadeniz Bölgesi\'nde, örneğin Trabzon, Rize ve Artvin\'deki tüneller.' },
        { no: '1ç', soru: 'Farklı evren ve örneklemler sonuçları nasıl değiştirir?', ornekCevap: true,
          cevap: 'Sonuçlar seçilen gruba göre değişir. Karadeniz gibi dağlık bölgelerde tüneller daha çok ve daha uzun olabilir; bu bölgeden alınan örneklem tünel uzunluklarını olduğundan büyük gösterir. Bu yüzden sonuç yalnızca seçilen evren için yorumlanmalı ve örneklem evreni temsil etmelidir.' },
        { no: '2', soru: 'Hesaplanan değerlerden hangisi yanlıştır?',
          cevap: '<strong>A)</strong> Ortanca 14,00 değil, <strong>13,67</strong>\'dir.',
          aciklama: 'Sıralama: 5,33; 8,67; 8,67; 10,67; 16,67; 17,33; 17,33; 17,33. 8 veri olduğu için ortanca 4. ve 5. değerlerin ortalamasıdır: (10,67 + 16,67) ÷ 2 = 13,67. Tepe değer 17,33 (3 kez); açıklık 17,33 − 5,33 = 12; ortalama 102 ÷ 8 = 12,75. Diğerleri doğrudur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-198', sayfalar: [198], guncelleme: G,
    konu: '3. Tema Ölçme ve Değerlendirme (3-4)',
    giris: "Sayfa 198'de dört bisikletçinin parkur sürelerinden en değişken olanı buluyor, Esin'in süreleri için merkezî eğilim ölçülerini ve temsil değerini belirliyor; kalp atış hızı ölçümlerindeki farkları değişebilirlik açısından yorumluyoruz.",
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: '3. Tema değerlendirme', sayfa: 198,
      sorular: [
        { no: '3a', soru: 'Hangi yarışçının süreleri daha fazla değişkenlik göstermiştir? Hangi özetleme aracını kullandınız?',
          cevap: '<strong>Alp.</strong> Ortalama mutlak sapmaya göre Alp ≈ 0,42; Yeliz ≈ 0,37; Levent ≈ 0,33; Esin ≈ 0,02 saattir.',
          aciklama: 'Açıklıklar birbirine çok yakındır: Yeliz 2,50 − 1,13 = 1,37; Alp 2,56 − 1,20 = 1,36; Levent 2,48 − 1,14 = 1,34; Esin 1,42 − 1,33 = 0,09. Açıklık yalnızca en büyük ve en küçük değere baktığı için burada karar vermeye yetmez. Ortalama mutlak sapma, her verinin ortalamaya uzaklığını hesaba katar; bu yüzden kullanıldı. Alp\'in iki yarışı (2,32 ve 2,56 saat) ortalamasından çok uzaktır.' },
        { no: '3b', soru: 'Esin\'in verilerinin merkezî eğilim ölçülerini bulup bir temsil değeri seçiniz.',
          cevap: 'Aritmetik ortalama <strong>1,365 saat</strong>, ortanca <strong>1,355 saat</strong>, tepe değer <strong>1,35 saat</strong>. Üçü birbirine çok yakın ve yayılım çok küçük (açıklık 0,09) olduğu için temsil değeri olarak ortalamayı, yaklaşık <strong>1,36 saati</strong> seçerim.',
          aciklama: 'Toplam 10,92; 10,92 ÷ 8 = 1,365. Sıralama: 1,33; 1,34; 1,35; 1,35; 1,36; 1,38; 1,39; 1,42. Ortanca (1,35 + 1,36) ÷ 2 = 1,355. 1,35 iki kez tekrar eder.' },
        { no: '3c', soru: 'Bu araştırmadan en az üç farklı sonuç yazınız.', ornekCevap: true,
          cevap: `<ul>
<li>En istikrarlı yarışçı Esin\'dir; süreleri hep 1,33-1,42 saat arasındadır.</li>
<li>Tek bir yarıştaki en kısa süreyi Levent (1,14 saat), en uzun süreyi Alp yapmıştır (2,56 saat).</li>
<li>Levent\'in tepe değeri 2,10\'dur (5 kez); ortalaması (≈ 1,95) en yüksek olan, yani genelde en yavaş yarışçıdır.</li>
<li>Ortalamaya göre en hızlı yarışçı Esin\'dir (≈ 1,37 saat).</li>
</ul>` },
        { no: '4a', soru: 'Öğrencilerin ve öğretmenin ölçümleri neden farklı çıkmış olabilir?',
          cevap: '<strong>Ölçüm aracından kaynaklanan değişebilirlik.</strong> Aynı öğrenciler iki farklı cihazla ölçülmüştür; cihazların hassasiyeti farklı olabilir. Ayrıca ölçümler farklı anlarda yapıldıysa kalp atış hızı egzersizden sonra hızla düştüğü için değerler değişebilir.' },
        { no: '4b', soru: 'Bu örneklemin verileri okuldaki tüm öğrenciler için yorum yapmaya yeterli mi?',
          cevap: '<strong>Yeterli değildir.</strong> Ölçüm yalnızca bahçede egzersiz yapan öğrencilerden ve egzersiz sonunda alınmıştır. Egzersiz kalp atış hızını yükselttiği için bu değerler dinlenme hâlindeki öğrencileri temsil etmez. Ayrıca örneklem rastgele seçilmemiştir; farklı yaş ve sınıflardan öğrencileri içermeyebilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-199', sayfalar: [199], guncelleme: G,
    konu: '3. Tema Ölçme ve Değerlendirme (5-6)',
    giris: "Sayfa 199'da Bade'nin odasının bir haftalık sıcaklık değerlerini gösteren çizgi grafiğiyle ilgili doğru ifadeyi seçiyor ve sınıf grubunda sınav notunun paylaşılmasını mahremiyet açısından değerlendiriyoruz.",
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: '3. Tema değerlendirme', sayfa: 199,
      sorular: [
        { no: '5', soru: 'Grafiğe göre hangi ifade doğrudur?',
          cevap: '<strong>D)</strong> Aritmetik ortalama 22,7 °C\'dir.',
          aciklama: '21,5 + 22,3 + 23,0 + 22,7 + 21,9 + 24,1 + 23,4 = 158,9; 158,9 ÷ 7 = 22,7. A yanlış: zamana bağlı sürekli veri için çizgi grafiği uygundur; daire grafiği bütünün parçalarını gösterir. B yanlış: hafta sonu değerleri (24,1 ve 23,4) ortalamadan uzaklaştığı için sapmayı artırır. C yanlış: perşembe ve cuma günü sıcaklık düşmüştür.' },
        { no: '6a', soru: 'Olayı mahremiyet ve kişisel verilerin gizliliği açısından değerlendiriniz.', ornekCevap: true,
          cevap: 'Sınav notu kişisel bir veridir ve yalnızca öğrencinin kendisine ve ailesine aittir. Arkadaşının notunu izinsiz paylaşan öğrenci onun mahremiyetini ihlal etmiştir. Diğer öğrencilerin yorum yapması da arkadaşlarını üzebilir ve zorbalığa dönüşebilir. Doğru davranış, paylaşımı silmek, özür dilemek ve yorum yapmamaktır.' },
        { no: '6b', soru: 'Mahremiyet yalnızca sosyal medyayla mı sınırlıdır? Günlük hayattan örnekler yazınız.', ornekCevap: true,
          cevap: '<strong>Hayır.</strong> Mahremiyet hayatın her alanında vardır. Örnekler: birinin günlüğünü ya da telefonunu izinsiz okumak; başkasının şifresini öğrenip kullanmak; bir arkadaşın sağlık durumunu ya da aile sorunlarını başkalarına anlatmak; izin almadan birinin fotoğrafını çekmek; başkasının mektubunu açmak.' },
      ],
    }],
  },
  {
    slug: 'sayfa-200', sayfalar: [200], guncelleme: G,
    konu: '3. Tema Ölçme ve Değerlendirme (7): Emre\'nin günlük su tüketimi',
    giris: "Sayfa 200'deki son değerlendirme sorusunda Emre'nin bir haftalık su tüketimi çizgi grafiğinden araştırma sorusu yazıyor, doğru-yanlış ifadelerini değerlendiriyor, temsil değerini seçiyor ve günde en az 2 litre önerisine göre yorumluyoruz.",
    etkinlikler: [{
      tur: 'Ölçme ve Değerlendirme', baslik: '3. Tema değerlendirme', sayfa: 200,
      sorular: [
        { no: '7a', soru: 'Grafiğe uygun bir araştırma sorusu oluşturunuz.', ornekCevap: true,
          cevap: '“Emre\'nin bir hafta boyunca günlük tükettiği su miktarları nasıl bir eğilim göstermektedir?”' },
        { no: '7b', soru: 'İfadelerin doğru (D) ya da yanlış (Y) olduğunu belirleyiniz.',
          cevap: '<ul><li>1. <strong>Y</strong></li><li>2. <strong>Y</strong></li><li>3. <strong>D</strong></li><li>4. <strong>Y</strong></li><li>5. <strong>Y</strong></li></ul>',
          aciklama: 'Grafikteki değerler (L): Pazartesi 2,2; Salı 1,8; Çarşamba 2,2; Perşembe 2,4; Cuma 2,8; Cumartesi 2,6; Pazar 3,0. 1) 2,2 iki kez tekrar ettiği için tepe değer 2,2\'dir. 2) Cumartesi tüketim azalmıştır; artış sürekli değildir. 3) Sıralama 1,8; 2,2; 2,2; 2,4; 2,6; 2,8; 3,0, ortadaki değer 2,4. 4) Toplam 17; 17 ÷ 7 ≈ 2,43 L. 5) Açıklık 3,0 − 1,8 = 1,2 L.' },
        { no: '7c', soru: 'Veri seti farklı bir görselleştirme aracıyla özetlenebilir miydi?', ornekCevap: true,
          cevap: 'Su miktarı <strong>sürekli</strong> ve günlere bağlı bir veridir; araştırma sorusu da değişimin eğilimini sorduğu için en uygun araç çizgi grafiğidir. Günleri karşılaştırmak için sütun grafiği de kullanılabilir, ancak eğilim daha zor görülür. Daire grafiği ya da nokta grafiği bu veri ve soru için uygun değildir.' },
        { no: '7ç', soru: 'Veri setini temsil edecek merkez değerini belirleyiniz.',
          cevap: 'Ortalama ≈ 2,43 L ile ortanca 2,4 L birbirine çok yakındır ve belirgin bir uç değer yoktur. Temsil değeri olarak <strong>yaklaşık 2,4 L</strong> seçilebilir.' },
        { no: '7d', soru: 'Günde en az 2 L su içme önerisine göre veri setini yorumlayınız.',
          cevap: 'Emre 7 günün <strong>6\'sında</strong> en az 2 L su içmiştir; yalnızca salı günü (1,8 L) önerinin altında kalmıştır. Haftalık ortalaması (≈ 2,43 L) önerinin üzerindedir ve hafta sonuna doğru tüketimi artmıştır. Emre genel olarak yeterli su içmektedir; hafta başında daha dikkatli olmalıdır.' },
      ],
    }],
  },
];
