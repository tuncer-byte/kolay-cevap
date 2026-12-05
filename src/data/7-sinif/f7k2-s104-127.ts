import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Fen Bilimleri Ders Kitabı 2. Kitap, 6. Ünite: Elektriklenme (sayfa 104-127).
 */
const G = '2026-12-05';

export const sayfalar104_127: CevapSayfasi[] = [
  {
    slug: 'sayfa-104', sayfalar: [104], guncelleme: G,
    konu: '6. Ünite Ön Değerlendirme: Atom ve Elektrik Yükleri',
    giris: "Sayfa 104'te elektriklenme konusuna temel oluşturan atom altı parçacıklar, yük çeşitleri ve atomdaki konumları ile ilgili ön değerlendirme sorularını yanıtlıyoruz.",
    konuOzeti: [
      'Atom çekirdeğinde pozitif (+) yüklü protonlar ve yüksüz nötronlar bulunur.',
      'Katmanlarda (yörüngelerde) ise negatif (-) yüklü elektronlar hareket eder.',
    ],
    etkinlikler: [{
      tur: 'Ön Değerlendirme', baslik: 'Atomun temel parçacıkları ve yük durumları', sayfa: 104,
      sorular: [
        { no: '1', soru: 'Atomu oluşturan temel parçacıkları, bu parçacıkların yük çeşitlerini ve atomda bulundukları yerleri tabloya yazınız.',
          cevap: '<table><thead><tr><th>Atomu Oluşturan Temel Parçacık</th><th>Yük Çeşidi</th><th>Atomda Bulundukları Yer</th></tr></thead><tbody><tr><td><strong>Proton</strong></td><td>Pozitif (+)</td><td>Çekirdek</td></tr><tr><td><strong>Nötron</strong></td><td>Yüksüz (0)</td><td>Çekirdek</td></tr><tr><td><strong>Elektron</strong></td><td>Negatif (-)</td><td>Katmanlar (çekirdek çevresi)</td></tr></tbody></table>' },
        { no: '2', soru: 'Atomu oluşturan parçacıkların bulundukları yerleri gösteren temsilî bir atom modeli çiziniz.',
          cevap: 'Merkezde birbirine yakın küreler hâlinde <strong>proton (+)</strong> ve <strong>nötronları (yüksüz)</strong> içeren bir <strong>çekirdek</strong>, bunun etrafındaki dairesel yörüngelerde (katmanlarda) ise dönen küçük <strong>elektronları (-)</strong> gösterecek şekilde basit bir atom modeli çizebilirsiniz.' },
        { no: '3', soru: 'Atomların yük durumları ile bu atomlardan oluşan cisimlerin yük durumları arasında nasıl bir ilişki olabilir? Yazınız.',
          cevap: 'Cisimler çok sayıda atomdan oluştuğu için cismin toplam elektrik yükü, onu oluşturan atomlardaki <strong>pozitif (proton)</strong> ve <strong>negatif (elektron)</strong> yüklerin toplam dengesine bağlıdır. Atomlarda pozitif ve negatif yük sayısı eşitse cisim <strong>nötr</strong> olur; bir yük türü fazlaysa cisim o yükle yüklü hâle gelir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-105', sayfalar: [105], guncelleme: G,
    konu: 'Bağlantı Noktası: Elektrik Yükleri ve Elektriklenme',
    giris: "Sayfa 105'te Elif'in günlük yaşamda karşılaştığı elektriklenme olayları ile şimşek ve yıldırım arasındaki ilişkiyi inceliyoruz.",
    etkinlikler: [{
      tur: 'Bağlantı Noktası', baslik: 'Günlük yaşam olayları ile şimşek ve yıldırım ilişkisi', sayfa: 105,
      sorular: [
        { no: '1', soru: 'Şimşek ve yıldırım oluşumu ile Elif’in kazağını giyerken yaşadığı olay arasında bir ilişki var mıdır? Açıklayınız.',
          cevap: '<strong>Evet, vardır.</strong> Her iki olay da <strong>elektriklenme</strong> sonucunda gerçekleşir. Yün kazak giyilirken kazak ile saçlar arasında sürtünme yoluyla yük aktarımı olur; benzer şekilde gökyüzündeki bulutlar da hareket sırasında sürtünerek elektrik yükü ile yüklenir ve yük boşalması sonucunda şimşek veya yıldırım oluşur.' },
        { no: '2', soru: 'Gün içinde yaşadığınız olaylardan Elif’in yaşadığına benzer olanları yazınız.',
          cevap: 'Karanlıkta yün battaniyeyi çıkarırken kıvılcım ve çıtırtı görülmesi, plastik tarakla saç tararken saçların tarağa yapışması, kaydıraktan kaydıktan sonra saçların dikleşmesi ve metal kapı koluna dokununca hafif elektrik çarpması hissedilmesi benzer olaylardır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-106-107', sayfalar: [106, 107], guncelleme: G,
    konu: 'Keşif Noktası: Günlük Hayatta Elektriklenme',
    giris: "Sayfa 106 ve 107'de elektriklenmenin nasıl gerçekleştiğini, atom parçacıklarını ve çalışma kâğıdı sorularını yanıtlıyoruz.",
    etkinlikler: [
      {
        tur: 'Giriş Soruları', baslik: 'Şimşek, yıldırım ve atomdaki parçacıklar', sayfa: 106,
        sorular: [
          { no: '•1', soru: 'Sizce şimşek ve yıldırım nasıl oluşur?',
            cevap: 'Hava akımlarıyla hareket eden bulutlar sürtünme etkisiyle elektrik yüküyle yüklenir. İki bulut arasında yük geçişi olduğunda <strong>şimşek</strong>, bulut ile yeryüzü arasında yük aktarımı gerçekleştiğinde ise <strong>yıldırım</strong> oluşur.' },
          { no: '•2', soru: 'Atomda yer alan parçacıklardan hangileri atomun çekirdeğinde, hangileri katmanlarında yer almaktadır? Yük çeşitleri nelerdir?',
            cevap: '<strong>Proton (+)</strong> ve <strong>nötron (yüksüz)</strong> atomun çekirdeğinde; <strong>elektron (-)</strong> ise çekirdeğin dışındaki katmanlarda yer alır.' },
        ],
      },
      {
        tur: 'Keşif Noktası', baslik: 'Araştırma tablosu ve değerlendirme çalışma kâğıdı', sayfa: 107,
        sorular: [
          { no: 'Araştırma', soru: 'Yararlandığınız araçlar, ulaştığınız bilgiler ve kaynakça alanlarına neler yazılabilir?',
            cevap: '<strong>Yararlandığınız Araçlar:</strong> Ders kitabı, EBA dijital içerikleri, TÜBİTAK Bilim Genç ve güvenilir eğitim portalları.<br><strong>Ulaştığınız Bilgiler:</strong> Elektriklenme, maddeler arasında negatif yüklerin (elektronların) yer değiştirmesiyle oluşur. Saç tarama, yün kıyafet giyme ve bulutlardaki sürtünme bunun günlük örnekleridir; teknolojide ise fotokopi makineleri, lazer yazıcılar, elektrostatik boyama ve baca filtrelerinde kullanılır.<br><strong>Kaynakça:</strong> MEB 7. Sınıf Fen Bilimleri Ders Kitabı, EBA ve .edu / .gov uzantılı kaynaklar.' },
          { no: 'Çalışma Kâğıdı 1', soru: 'Anahtar kavramları (proton, nötron, nötr cisim, pozitif yüklü cisim, negatif yüklü cisim, elektron) kullanarak elektriklenme olayını kendi cümlelerinizle açıklayınız.',
            cevap: 'Atomun çekirdeğinde pozitif yüklü <strong>proton</strong> ve yüksüz <strong>nötron</strong>, katmanlarda ise negatif yüklü <strong>elektron</strong> bulunur. Proton ve elektron sayıları eşit olan maddeler <strong>nötr cisim</strong> olarak adlandırılır. Cisimler arasında hareket edebilen elektronların aktarılmasıyla elektriklenme olur; elektron kaybeden madde <strong>pozitif yüklü cisim</strong>, elektron kazanan madde ise <strong>negatif yüklü cisim</strong> hâline gelir.' },
          { no: 'Çalışma Kâğıdı 2', soru: 'Elektriklenmenin teknolojideki uygulama alanlarına örnekler veriniz.',
            cevap: '<strong>Lazer yazıcı ve fotokopi makinelerinde</strong> toner tozunun kâğıda çekilmesinde, <strong>otomobil ve beyaz eşya boyamada</strong> boyanın yüzeye eşit dağılmasında, <strong>elektrostatik baca filtrelerinde</strong> is ve tozun tutulmasında, <strong>klimalarda</strong> ve <strong>elektrikli süpürgelerde</strong> toz tutmada elektriklenmeden yararlanılır.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-108', sayfalar: [108], guncelleme: G,
    konu: 'Kontrol Noktası ve Performans Görevi: Elektriklenme',
    giris: "Sayfa 108'de elektriklenmenin doğa olayları ve teknolojideki kullanım alanlarıyla ilgili özet ve performans görevi poster planını bulabilirsiniz.",
    etkinlikler: [{
      tur: 'Kontrol Noktası & Performans Görevi', baslik: 'Özet ve poster hazırlık metni', sayfa: 108,
      sorular: [
        { no: 'Kontrol', soru: 'Doğa olayları ve elektriklenmenin teknolojideki kullanım alanları ile ilgili edindiğiniz bilgileri kısaca özetleyiniz.',
            cevap: 'Doğada bulutların sürtünmesiyle oluşan yük birikimi <strong>şimşek</strong> ve <strong>yıldırım</strong> gibi olaylara neden olur. Teknolojide ise zıt yüklerin çekme ve aynı yüklerin itme ilkesinden yararlanılarak lazer yazıcılar, elektrostatik boyama sistemleri, baca filtreleri ve olay yeri parmak izi inceleme yöntemleri geliştirilmiştir.' },
        { no: 'Poster Özeti', soru: '“Elektriklenme Kavramı ve Uygulamaları” posterinizde kullanacağınız bilgileri özetleyiniz.',
          cevap: 'Poster başlığı: <strong>“Görünmeyen Güç: Elektriklenme”</strong>.<br><strong>1. Bölüm (Temel Kavram):</strong> Elektriklenme negatif yüklerin (elektronların) yer değiştirmesidir.<br><strong>2. Bölüm (Doğadaki Örnekler):</strong> Şimşek, yıldırım, saçların kabarması.<br><strong>3. Bölüm (Teknolojideki Uygulamalar):</strong> Otomotiv boyama, baca filtreleri, lazer yazıcılar ve parmak izi tespiti.' },
      ],
    }],
  },
  {
    slug: 'sayfa-109', sayfalar: [109], guncelleme: G,
    konu: 'Elektriklenmenin Teknolojideki Kullanımı',
    giris: "Sayfa 109'daki teknolojik örneklerden yola çıkarak elektrik yüklerinin birbirine etkisini değerlendiriyoruz.",
    etkinlikler: [{
      tur: 'Düşünme Soruları', baslik: 'Yüklü cisimlerin birbirine etkisi', sayfa: 109,
      sorular: [
        { no: '1', soru: 'Elektriklenmenin teknolojideki kullanım alanları ile ilgili örnekleri dikkate aldığınızda yüklü cisimlerin birbirlerini nasıl etkilediğini düşünüyorsunuz?',
          cevap: 'Örneklerde tozların veya boyanın başka bir yüzeye çekildiği görülmektedir. Bu durum yüklü cisimlerin aralarında <strong>çekme kuvveti</strong> (ve aynı yüklü tanecikler arasında da itme kuvveti) uyguladığını gösterir.' },
        { no: '2', soru: 'Elektriklenmede etkili olan yük çeşitleri neler olabilir? Açıklayınız.',
          cevap: 'Elektriklenmede <strong>pozitif (+)</strong> ve <strong>negatif (-)</strong> olmak üzere iki çeşit elektrik yükü etkilidir. Cisimler elektron alışverişine bağlı olarak pozitif ya da negatif yükle yüklenir.' },
        { no: '3', soru: 'Yüklü cisimler birbirini nasıl etkiler? Tartışınız.',
          cevap: 'Aynı tür elektrik yüküyle yüklü cisimler birbirini <strong>iter</strong>, zıt yükle yüklü cisimler ise birbirini <strong>çeker</strong>.' },
      ],
    }],
  },
  {
    slug: 'sayfa-110-111', sayfalar: [110, 111], guncelleme: G,
    konu: 'Etkinlik Noktası-1: Elektriklenme Çeşitleri Deneyi',
    giris: "Sayfa 110 ve 111'de sürtünme ve dokunma ile elektriklenmeyi gözlemlediğimiz Etkinlik Noktası-1 sorularını cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Etkinlik Noktası-1', baslik: 'II. Aşama planlama ve değerlendirme soruları', sayfa: 111,
      sorular: [
        { no: 'II. Aşama', soru: 'Tasarladığınız deney için seçeceğiniz malzemeler ve uygulama basamakları neler olabilir?',
          cevap: '<strong>Malzemeler:</strong> Plastik çubuk, yün kumaş, destek çubuğu, ip ve iki adet küçük strafor köpük top.<br><strong>Uygulama Basamakları:</strong><br>1. İki strafor topu iplerle asarak birbirine dokundurunuz.<br>2. Plastik çubuğu yün kumaşa sürterek yükleyiniz.<br>3. Yüklü plastik çubuğu strafor toplardan birine dokundurup toplar arasındaki itme etkileşimini gözlemleyiniz.' },
        { no: '1', soru: 'İlk aşamada balona dokundurduğunuz topları birbirine yaklaştırdığınızda nasıl bir etkileşim gözlemlediniz?',
          cevap: 'Yün kumaşa sürtülen balondan toplara yük geçişi olduğu için iki alüminyum folyo top aynı cins yükle yüklendi ve birbirine yaklaştırıldığında <strong>birbirini itti</strong>.' },
        { no: '2', soru: 'Etkinliğin birinci ve ikinci aşamasında yaptığınız deneylerde hangi elektriklenme çeşitlerini gözlemlediniz?',
          cevap: 'Balonu yün kumaşa sürterken <strong>sürtünme ile elektriklenme</strong>, balonu folyo toplara değdirdiğimizde ise <strong>dokunma ile elektriklenme</strong> gözlemlendi.' },
        { no: '3', soru: 'Gözlemlediğiniz elektriklenme çeşitlerinde cisimlerin birbirine temas etme durumunu açıklayınız.',
          cevap: 'Hem sürtünme hem de dokunma ile elektriklenmede yük geçişi gerçekleşebilmesi için cisimlerin birbirine <strong>temas etmesi</strong> (değmesi) gerekir. Bu nedenle ikisi de temaslı elektriklenme türüdür.' },
      ],
    }],
  },
  {
    slug: 'sayfa-112-113', sayfalar: [112, 113], guncelleme: G,
    konu: 'Etkinlik Noktası-2: Temassız (Etki ile) Elektriklenme',
    giris: "Sayfa 112 ve 113'te etki ile elektriklenme düzeneği, değerlendirme soruları ve deney raporu örneğini hazırlıyoruz.",
    etkinlikler: [{
      tur: 'Etkinlik Noktası-2', baslik: 'Planlama, değerlendirme ve deney raporu', sayfa: 113,
      sorular: [
        { no: 'II. Aşama', soru: 'Etki ile elektriklenmeyi gözlemleyeceğiniz alternatif deney tasarımı nasıl olabilir?',
          cevap: '<strong>Malzemeler:</strong> Plastik tarak, yün kumaş, küçük kâğıt parçaları.<br><strong>Basamaklar:</strong><br>1. Kâğıt parçalarını masaya koyunuz.<br>2. Tarağı yün kumaşa sürtünüz.<br>3. Tarağı kâğıt parçalarına dokundurmadan yaklaştırıp kâğıtların tarağa doğru çekilmesini gözlemleyiniz.' },
        { no: '1', soru: 'Kurduğunuz deney düzeneklerinde hangi elektriklenme çeşitlerini gözlemlediniz?',
          cevap: 'Balonu yün kumaşa sürterken <strong>sürtünme ile elektriklenmeyi</strong>; balonu pipete dokundurmadan yaklaştırıp pipeti döndürdüğümüzde ise <strong>etki (temassız) ile elektriklenmeyi</strong> gözlemledik.' },
        { no: '2', soru: 'Gözlemlediğiniz elektriklenme çeşitlerinden yola çıkarak cisimlerin birbirine temas etme durumuna göre elektriklenme türlerini yazınız.',
          cevap: 'Cisimler temas durumuna göre iki ana yolla elektriklenir:<br>• <strong>Temaslı elektriklenme:</strong> Sürtünme ve dokunma ile elektriklenme.<br>• <strong>Temassız elektriklenme:</strong> Etki (tesir) ile elektriklenme.' },
        { no: '3 (Rapor)', soru: 'Deney Raporum bölümüne neler yazılabilir?',
          cevap: '<strong>Amaç:</strong> Temassız (etki ile) elektriklenmeyi gözlemlemek.<br><strong>Gözlem:</strong> Yün kumaşa sürtülen balon pet şişe üzerindeki nötr plastik pipete yaklaştırıldığında temas olmadan pipetin balon yönünde döndüğü görüldü.<br><strong>Sonuç:</strong> Yüklü cisimler nötr cisimlere yaklaştırıldığında temassız biçimde yük dağılımını etkileyerek çekme kuvveti uygular.' },
      ],
    }],
  },
  {
    slug: 'sayfa-114', sayfalar: [114], guncelleme: G,
    konu: 'Keşif Noktası: Elektriklenme Türlerinde Cisimlerin Yükleri',
    giris: "Sayfa 114'te cisimlerin hangi yükle yüklendiğini belirleme yolları ve elektriklenme türlerindeki yük değişimlerini inceliyoruz.",
    etkinlikler: [{
      tur: 'Keşif Noktası', baslik: 'Yük tayini ve elektriklenme çeşitleri değerlendirmesi', sayfa: 114,
      sorular: [
        { no: '•1', soru: 'Elektriklenme sonucunda cisimlerin yük durumlarında değişiklik olabilir. Cisimlerin hangi elektrik yükü ile yüklendiğini nasıl anlayabiliriz?',
          cevap: 'Cisimlerin yüklü olup olmadığını ve yük cinsini anlamak için <strong>elektroskop</strong> adı verilen alet kullanılır ya da yük cinsi önceden bilinen başka bir yüklü cisme yaklaştırılıp itme-çekme durumuna bakılır.' },
        { no: '•2', soru: 'Elektriklenme çeşitlerinde cisimlerin elektrik yükü ile yüklenme durumlarını açıklayınız.',
          cevap: '<strong>Sürtünme ile elektriklenmede</strong> cisimler zıt yüklerle yüklenir. <strong>Dokunma ile elektriklenmede</strong> toplam yük paylaşılır ve cisimler aynı cins yükle yüklenir. <strong>Etki ile elektriklenmede</strong> ise cismin toplam yükü değişmez, sadece kendi içindeki yükler bir tarafa toplanır (kutuplanma).' },
        { no: 'Değerlendirme', soru: 'Elde ettiğiniz verilerden yararlanarak cisimlerin sahip olduğu elektrik yüklerinin özelliklerini yazınız.',
          cevap: 'Cisimler <strong>pozitif yüklü</strong>, <strong>negatif yüklü</strong> veya <strong>nötr</strong> olabilir. Aynı tür elektrik yüküne sahip cisimler birbirini <strong>iter</strong>, zıt yükle yüklü cisimler ise birbirini <strong>çeker</strong>. Ayrıca yüklü cisimler nötr cisimleri de etkileyerek kendine çeker.' },
      ],
    }],
  },
  {
    slug: 'sayfa-115-116', sayfalar: [115, 116], guncelleme: G,
    konu: 'Etkinlik Noktası-3: Cisimlerin Elektrik Yüklerini Sınıflandırma',
    giris: "Sayfa 115 ve 116'daki deney sonuçlarına göre nötr ve yüklü cisimleri gruplandırıp değerlendirme sorularını yanıtlıyoruz.",
    etkinlikler: [{
      tur: 'Etkinlik Noktası-3', baslik: 'Tablo sınıflandırması ve değerlendirme', sayfa: 115,
      sorular: [
        { no: 'Tablo 1', soru: 'Yüklü Cisim – Nötr Cisim tablosu nasıl doldurulmalıdır?',
          cevap: '<table><thead><tr><th>Yüklü Cisim</th><th>Nötr Cisim</th></tr></thead><tbody><tr><td>Yün kumaşa sürtülen balon</td><td>Sürtünme öncesi balon</td></tr><tr><td>Yün kumaşa sürtülen plastik kalem</td><td>Kâğıt parçaları</td></tr><tr><td>Sürtünme sonrası yün kumaş</td><td>Strafor parçaları</td></tr></tbody></table>' },
        { no: 'Tablo 2', soru: 'Pozitif Yüklü Cisim – Negatif Yüklü Cisim tablosu nasıl doldurulmalıdır?',
          cevap: '<table><thead><tr><th>Pozitif Yüklü Cisim</th><th>Negatif Yüklü Cisim</th></tr></thead><tbody><tr><td>Yün kumaş (elektron verdiği için)</td><td>Plastik balon (elektron aldığı için)</td></tr><tr><td>—</td><td>Plastik kalem (elektron aldığı için)</td></tr></tbody></table>' },
        { no: '1 (s.116)', soru: 'Yaptığınız etkinlikten yola çıkarak nötr cisimlerin yük durumuyla ilgili neler söyleyebilirsiniz?',
          cevap: 'Nötr cisimlerde hiç yük yok değildir; pozitif (+) ve negatif (-) yük sayıları birbirine <strong>eşittir</strong>. Nötr iki cisim birbirini itmez veya çekmez, ancak yüklü bir cisim yaklaştırıldığında çekim etkisi gösterir.' },
        { no: '2 (s.116)', soru: 'Elektriklenme sonucunda cisimlerin değişebilen yük durumları ile ilgili merak ettiklerinizi yazınız.',
          cevap: 'Örnek sorular: <em>“İki nötr plastik çubuk birbirine sürtülürse elektriklenir mi?”</em>, <em>“Dokunma ile yük paylaşımında cisimlerin büyüklüğü önemli midir?”</em>' },
      ],
    }],
  },
  {
    slug: 'sayfa-119', sayfalar: [119], guncelleme: G,
    konu: 'Kontrol Noktası: Yük Grafiği ve Etkileşim',
    giris: "Sayfa 119'daki grafikte K, L ve M cisimlerinin pozitif ve negatif yük sayılarını okuyarak cisimlerin yük türlerini ve etkileşimlerini belirliyoruz.",
    etkinlikler: [{
      tur: 'Kontrol Noktası', baslik: 'K, L ve M cisimlerinin yük analizi', sayfa: 119,
      sorular: [
        { no: '1', soru: 'Grafiğe göre K, L ve M cisimlerinin pozitif yüklü, negatif yüklü ve nötr olma durumlarını belirleyiniz.',
          cevap: 'Grafik değerlerine göre:<br>• <strong>K cismi</strong> (4 pozitif, 4 negatif): <strong>Nötr</strong><br>• <strong>L cismi</strong> (3 pozitif, 5 negatif): <strong>Negatif yüklü</strong><br>• <strong>M cismi</strong> (4 pozitif, 2 negatif): <strong>Pozitif yüklü</strong>' },
        { no: '2', soru: 'K, L, M cisimleri yük durumları değişmeden birbirine yaklaştırıldığında aralarında nasıl bir etkileşim gözlenir?',
          cevap: '• <strong>K cismi L cismine yaklaştırılırsa:</strong> Birbirini <strong>çeker</strong> (nötr cisim – yüklü cisim çekimi).<br>• <strong>L cismi M cismine yaklaştırılırsa:</strong> Birbirini <strong>çeker</strong> (zıt yüklü cisimler birbirini çeker).<br>• <strong>K cismi M cismine yaklaştırılırsa:</strong> Birbirini <strong>çeker</strong> (nötr cisim – yüklü cisim çekimi).' },
      ],
    }],
  },
  {
    slug: 'sayfa-121', sayfalar: [121], guncelleme: G,
    konu: 'Neler Öğrendik? (Elektriklenme Türleri ve Uygulamaları)',
    giris: "Sayfa 121'deki tabloyu, K-L-M-N kürelerinin etkileşimlerini ve teknolojik kullanım örneklerini çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Neler Öğrendik? A', baslik: 'Elektriklenme türleri eşleştirme tablosu', sayfa: 121,
        sorular: [
          { no: 'Tablo', soru: 'Verilen olayların hangi tür elektriklenmeye örnek olduğunu işaretleyiniz.',
            cevap: '<table><thead><tr><th>Olay</th><th>Elektriklenme Türü</th></tr></thead><tbody><tr><td>Televizyon ekranlarının zamanla tozları çekmesi</td><td><strong>Temassız Elektriklenme</strong> (etki ile çekme; ekran oluşumu sürtünme kaynaklı yük taşısa da tozları çekmesi temassızdır)</td></tr><tr><td>Kapı koluna dokunulduğunda çıtırtı duyulması</td><td><strong>Dokunma ile Elektriklenme</strong></td></tr><tr><td>Elektrik yükü ile yüklenmiş bir balonun tavanda asılı durması</td><td><strong>Temassız Elektriklenme</strong></td></tr><tr><td>Plastik tarak ile saçın taranması</td><td><strong>Sürtünme ile Elektriklenme</strong></td></tr><tr><td>Elektrik yükü ile yüklenmiş plastik bir kalemin kâğıt parçalarını çekmesi</td><td><strong>Temassız Elektriklenme</strong></td></tr></tbody></table>' },
        ],
      },
      {
        tur: 'Neler Öğrendik? B', baslik: 'K, L, M ve N kürelerinin itme-çekme durumları', sayfa: 121,
        sorular: [
          { no: 'Küreler', soru: 'K (6+, 2-), L (2+, 6-), M (4+, 2-), N (2+, 4-) küreleri asıldığında meydana gelen itme-çekme durumları nasıl olur?',
            cevap: 'Net yükler: <strong>K pozitif (+)</strong>, <strong>L negatif (-)</strong>, <strong>M pozitif (+)</strong>, <strong>N negatif (-)</strong> yüklüdür.<br>• <strong>K ve L:</strong> Zıt yüklü olduklarından <strong>birbirini çeker</strong>.<br>• <strong>L ve N:</strong> Aynı (negatif) yüklü olduklarından <strong>birbirini iter</strong>.<br>• <strong>K ve M:</strong> Aynı (pozitif) yüklü olduklarından <strong>birbirini iter</strong>.' },
        ],
      },
      {
        tur: 'Neler Öğrendik? C', baslik: 'Elektriklenmenin teknolojideki kullanım alanları', sayfa: 121,
        sorular: [
          { no: 'Görseller', soru: 'Elektriklenmenin teknolojideki kullanım alanlarına uygun olanları işaretleyiniz.',
            cevap: 'İşaretlenecek örnekler: <strong>✓ Bacalara takılan filtre</strong>, <strong>✓ Otomobil parçalarının boyanması</strong>, <strong>✓ Klima</strong>, <strong>✓ Elektrikli süpürge</strong>.<br>(Ütü ve su ısıtıcısı elektrik akımının ısı etkisinden yararlanır, elektrostatik elektriklenme ile çalışmaz.)' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-123', sayfalar: [123], guncelleme: G,
    konu: '6. Ünite Sonu Değerlendirme (A ve B Bölümleri)',
    giris: "Sayfa 123'teki boşluk doldurma ve Doğru/Yanlış sorularını çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Ünite Sonu Değerlendirme A', baslik: 'Boşluk doldurma soruları', sayfa: 123,
        sorular: [
          { no: '1', soru: 'Maddelerin negatif elektriksel yüklerinin yer değiştirmesine ………. denir.', cevap: '<strong>elektriklenme</strong>' },
          { no: '2', soru: 'Sürtünme ve ………. ile elektriklenme temas gerektiren elektriklenme türleridir.', cevap: '<strong>dokunma</strong>' },
          { no: '3', soru: 'Pozitif ve negatif yük miktarı birbirine eşit cisimlere ………. denir.', cevap: '<strong>nötr cisim</strong>' },
          { no: '4', soru: 'Pozitif yüklü bir küre negatif yüklü bir küreye yaklaştırıldığında bu iki küre birbirine ………. kuvveti uygular.', cevap: '<strong>çekme</strong>' },
          { no: '5', soru: 'Sürtünme sonucunda yüklü hâle geçen bulutlar arasında elektrik yüklerinin aktarılması ile ………. oluşur.', cevap: '<strong>şimşek</strong>' },
          { no: '6', soru: 'Cisimlerin yük durumunun tespit edilmesini sağlayan alet ………. olarak adlandırılır.', cevap: '<strong>elektroskop</strong>' },
          { no: '7', soru: 'Cisimler arasında temas olmadan gerçekleşen elektriklenme ………. ile elektriklenmedir.', cevap: '<strong>etki</strong>' },
          { no: '8', soru: 'Sürtünme ile elektriklenme sonucunda cisimler ………. yük ile yüklenir.', cevap: '<strong>zıt</strong>' },
          { no: '9', soru: 'Atomda elektrik yükü taşımayan tanecikler ………. olarak adlandırılır.', cevap: '<strong>nötron</strong>' },
          { no: '10', soru: 'Lazer yazıcı, klima, baca filtreleri ve ………. elektriklenmenin teknolojideki kullanım alanlarına örnektir.', cevap: '<strong>elektrikli süpürge</strong>' },
        ],
      },
      {
        tur: 'Ünite Sonu Değerlendirme B', baslik: 'Doğru / Yanlış soruları', sayfa: 123,
        sorular: [
          { no: '1', soru: '( ) Elektriklenme olabilmesi için cisimler arasında temas olması gerekmektedir.',
            cevap: '<strong>Y</strong> — Etki (tesir) ile elektriklenmede cisimler arasında temas gerekmez.' },
          { no: '2', soru: '( ) Aynı elektrik yükü ile yüklü cisimler birbirlerine yaklaştırıldığında aralarında itme kuvveti olduğu gözlemlenir.',
            cevap: '<strong>D</strong>' },
          { no: '3', soru: '( ) Sürtünme ile elektriklenmede cisimlerden biri negatif diğeri pozitif yüklü olur.',
            cevap: '<strong>D</strong>' },
          { no: '4', soru: '( ) Elektriklenme olayında cisimler arasında aktarılabilen parçacıklar protonlardır.',
            cevap: '<strong>Y</strong> — Elektriklenme olayında cisimler arasında aktarılabilen parçacıklar negatif yüklü <strong>elektronlardır</strong>.' },
          { no: '5', soru: '( ) Cisimlerin yük durumları sahip oldukları elektriksel yük miktarına göre belirlenir.',
            cevap: '<strong>D</strong>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-124', sayfalar: [124], guncelleme: G,
    konu: '6. Ünite Sonu Değerlendirme: C Bölümü (1 ve 2. Sorular)',
    giris: "Sayfa 124'teki Ela'nın balon deneyi ve sanayide elektrostatik boyama sorularını çözüyoruz.",
    etkinlikler: [{
      tur: 'Ünite Sonu Değerlendirme C', baslik: '1 ve 2. soruların çözümleri', sayfa: 124,
      sorular: [
        { no: '1', soru: 'Ela, balonu yün kazağa sürtüp çeşmeye yaklaştırdığında akan suyun balon tarafından çekildiğini gözlemliyor. Balon, kazak ve suyun elektriklenme türlerini yazınız.',
          cevap: '• <strong>Balon:</strong> Sürtünme ile elektriklenme (negatif yüklenir).<br>• <strong>Kazak:</strong> Sürtünme ile elektriklenme (pozitif yüklenir).<br>• <strong>Su:</strong> Etki (temassız) ile elektriklenme.' },
        { no: '2-I', soru: 'Mustafa Bey ve Gökalp Bey’in boyama örnekleriyle ilgili ifadelerden hangisi hatalıdır?',
          cevap: '<strong>C</strong> — Araba pozitif yüklü iken sprey boya <strong>nötr</strong> olsaydı itme kuvveti oluşmazdı; yüklü cisim ile nötr cisim arasında <strong>çekme kuvveti</strong> oluşur.' },
        { no: '2-II', soru: 'Boyanacak cisim ile sprey boyanın hangi yüklerle yüklenmiş olması boyanın yüzeye eşit şekilde dağılmasını sağlayacaktır? Açıklayınız.',
          cevap: 'Boyanacak cisim ile sprey boya <strong>zıt elektrik yükleriyle</strong> (biri pozitif, diğeri negatif) yüklenmelidir. Böylece boya tanecikleri zıt yüklü yüzeye çekilir; ayrıca aynı yüklü boya tanecikleri birbirini ittiği için yüzeyin her noktasına eşit dağılır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-125', sayfalar: [125], guncelleme: G,
    konu: '6. Ünite Sonu Değerlendirme: C Bölümü (3 ve 4. Sorular)',
    giris: "Sayfa 125'te etki ile elektriklenen V, Y, Z küreleri ile K, L, M yük grafiği sorularını çözüyoruz.",
    etkinlikler: [{
      tur: 'Ünite Sonu Değerlendirme C', baslik: '3 ve 4. soruların çözümleri', sayfa: 125,
      sorular: [
        { no: '3', soru: 'Yün kumaşa sürtülen plastik çubuk birbirine temas eden nötr V, Y, Z kürelerine soldan yaklaştırılıp ayrıldığında kürelerin IV. durumdaki yükleri ne olur?',
          cevap: 'Yün kumaşa sürtülen plastik çubuk <strong>negatif (-)</strong> yüklenir. Soldan V küresine yaklaştırıldığında elektronları en sağdaki Z küresine iter.<br>• <strong>V:</strong> Pozitif yüklü (+)<br>• <strong>Y:</strong> Nötr (0)<br>• <strong>Z:</strong> Negatif yüklü (-)' },
        { no: '4-I', soru: 'Grafiğe göre K (7-, 5+), M (3-, 3+) ve L (1-, 1+) cisimleri için K cismi M cismine dokundurulduktan sonra L cismine yaklaştırılırsa nasıl bir etkileşim gözlemlenir?',
          cevap: 'K cismi <strong>negatif yüklü</strong>, M ve L cisimleri <strong>nötr</strong>dür. Negatif yüklü K nötr M’ye dokundurulduğunda ikisi de negatif yüklenir. Ardından negatif yüklü K, nötr L cismine yaklaştırıldığında aralarında <strong>çekme kuvveti</strong> gözlenir (K ve L birbirini çeker).' },
        { no: '4-II', soru: 'K, L ve M cisimleri aynı anda birbirine dokundurulduktan sonra ayrıldığında yük durumları nasıl olur?',
          cevap: 'Toplamda negatif yük fazlalığı (toplam 9+, 11-) olduğu için yükler cisimler arasında paylaşılır ve ayrıldıklarında <strong>K, L ve M cisimlerinin üçü de negatif yüklü</strong> olur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-126', sayfalar: [126], guncelleme: G,
    konu: '6. Ünite Sonu Değerlendirme: C Bölümü (5 ve 6. Sorular)',
    giris: "Sayfa 126'daki elektrik yüklü terazi düzeneği ve Gözde'nin kâğıt parçaları deneyine ait soruları çözüyoruz.",
    etkinlikler: [{
      tur: 'Ünite Sonu Değerlendirme C', baslik: '5 ve 6. soruların çözümleri', sayfa: 126,
      sorular: [
        { no: '5-I', soru: 'K ve L kürelerinin elektriksel yük durumları ile ilgili ifadelerden hangisi yanlıştır?',
          cevap: '<strong>B</strong> — Terazi K yönüne eğildiğinden K ile M arasında çekim (zıt yükler), L ile N arasında itme (aynı yükler) oluşur. M ve N zıt yüklü olduğu için K ve N aynı cins elektrik yüküne sahip olmalıdır; zıt yüklü olamazlar.' },
        { no: '5-II', soru: 'K küresi ile M cisminin birbirine temas etmesiyle oluşacak yük dağılımı terazinin dengesinde nasıl bir değişiklik meydana getirebilir?',
          cevap: 'Zıt yüklü K ve M birbirine dokunduğunda son durumda ikisi de <strong>aynı cins yükle</strong> yüklenir (veya eşit miktarda zıt yüklüyseler <strong>nötr</strong> olurlar). Aynı yükler birbirini iteceği (ya da nötrleşince çekim kalkacağı) için K küresi yukarı doğru hareket eder; L ile N arasındaki itmenin ya da yeni kuvvet dengesinin durumuna göre terazi dengeye gelebilir veya L tarafına doğru eğilebilir.' },
        { no: '6-a', soru: 'Gözde’nin deneyinde hangi elektriklenme türleri gerçekleşmiştir?',
          cevap: '<strong>D) I, II ve III</strong> — Çubuğun yüne sürtülmesi sürtünme (I), kâğıtları çekmesi etki (III), kâğıtların çubuğa yapışıp yüklenmesi ise dokunma (II) ile elektriklenmedir.' },
        { no: '6-b', soru: 'Deney sırasında gerçekleşen elektriklenme türlerini sırasıyla yazınız.',
          cevap: '1. <strong>Sürtünme ile elektriklenme</strong> → 2. <strong>Etki ile elektriklenme</strong> → 3. <strong>Dokunma ile elektriklenme</strong>.' },
        { no: '6-c', soru: 'Deneyde kâğıt parçalarının bir süre sonra yere düşmesinin nedenini yazınız.',
          cevap: 'Kâğıt parçaları yüklü plastik çubuğa yapıştığında dokunma ile elektriklenme gerçekleşir ve çubuktan kâğıtlara yük geçişi olur. Çubukla <strong>aynı cins yükle</strong> yüklenen kâğıt parçaları çubuk tarafından <strong>itildiği</strong> için yere düşer.' },
      ],
    }],
  },
  {
    slug: 'sayfa-127', sayfalar: [127], guncelleme: G,
    konu: '6. Ünite Sonu Değerlendirme: Ç Bölümü (Bulmaca)',
    giris: "Sayfa 127'deki 6. ünite bulmacasını harf sayılarına uygun şekilde tamamlıyoruz.",
    etkinlikler: [
      {
        tur: 'Bulmaca — Yukarıdan Aşağıya', baslik: 'Dikey sorular (2–5)', sayfa: 127,
        sorular: [
          { no: '2', soru: 'Cisimlerin elektriklenme ile kazandığı ya da kaybettiği yüktür. (8 harf)', cevap: '<strong>ELEKTRON</strong>' },
          { no: '3', soru: 'Cisimlerin yüklü olup olmadığını, yüklü ise hangi tür yükle yüklü olduğunu anlamamızı sağlayan alettir. (11 harf)', cevap: '<strong>ELEKTROSKOP</strong>' },
          { no: '4', soru: 'Bulut ile yeryüzü arasında meydana gelen elektrik yükü aktarımıdır. (8 harf)', cevap: '<strong>YILDIRIM</strong>' },
          { no: '5', soru: 'Kaydıraktan kayarken saçların havalanmasına neden olan elektriklenme türüdür. (8 harf)', cevap: '<strong>SÜRTÜNME</strong>' },
        ],
      },
      {
        tur: 'Bulmaca — Soldan Sağa', baslik: 'Yatay sorular (1, 6, 7, 8, 9)', sayfa: 127,
        sorular: [
          { no: '1', soru: 'Zıt elektrik yüküne sahip cisimlerin birbirine uyguladığı kuvvettir. (5 harf)', cevap: '<strong>ÇEKME</strong>' },
          { no: '6', soru: 'Atomda yer alan proton ve elektronların belirlediği özelliktir. (13 harf)', cevap: '<strong>ELEKTRİKLENME</strong>' },
          { no: '7', soru: 'Pozitif ve negatif yük miktarı aynı olan cisimlerin yük durumudur. (4 harf)', cevap: '<strong>NÖTR</strong>' },
          { no: '8', soru: 'Atomda bulunan yüksüz taneciklerdir. (6 harf)', cevap: '<strong>NÖTRON</strong>' },
          { no: '9', soru: 'Yüklerin bulutlar arasında iletilmesi ile meydana gelir. (6 harf)', cevap: '<strong>ŞİMŞEK</strong>' },
        ],
      },
    ],
  },
];
