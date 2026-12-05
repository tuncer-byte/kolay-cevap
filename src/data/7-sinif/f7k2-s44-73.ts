import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Fen Bilimleri Ders Kitabı 2. Kitap, 5. Ünite: Maddenin Doğasına Yolculuk (sayfa 44-73).
 */
const G = '2026-12-05';

export const sayfalar44_73: CevapSayfasi[] = [
  {
    slug: 'sayfa-44', sayfalar: [44], guncelleme: G,
    konu: 'Ön Değerlendirme: Maddenin tanecikli yapısı, karışımlar ve saf maddeler',
    giris: "5. üniteye giriş sayfası olan 44. sayfada önceki sınıflardan hatırlanan maddenin tanecikli yapısı, süzme yöntemi ve saf madde-karışım farkı sorularını cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Ön Değerlendirme', baslik: 'Maddenin doğasına yolculuğa hazırlık', sayfa: 44,
      sorular: [
        { no: '1', soru: 'Suya eklenen şekerin gözden kaybolup suyun tadını şekerli yapmasını "maddenin tanecikli yapısı" kavramıyla nasıl açıklarsınız?',
          cevap: 'Bütün maddeler taneciklerden oluşur ve tanecikler arasında boşluklar vardır. Şeker su içinde çözündüğünde şeker tanecikleri su taneciklerinin arasındaki boşluklara dağılır; bu yüzden gözle görülmez hâle gelir ancak homojen dağıldığı için suyun her yerinin tadı şekerli olur.' },
        { no: '2', soru: 'Bütün karışımlar süzme yöntemi ile bileşenlerine ayrılabilir mi? Nedenini bir örnekle açıklayınız.',
          cevap: '<strong>Hayır</strong>, bütün karışımlar süzme ile ayrılamaz. Süzme yalnızca katı-sıvı veya katı-gaz heterojen karışımlarda (örneğin kum-su karışımında) tanecik boyutu farkıyla ayırma sağlar. <strong>Tuzlu su veya şekerli su</strong> gibi çözeltilerde çözünen madde tanecikleri çok küçük olduğu için süzgeç kâğıdından geçer ve süzme ile ayrılamaz; bunun için buharlaştırma kullanılır.' },
        { no: '3', soru: 'Saf madde ile karışım arasındaki farkı bir örnek üzerinden açıklayınız.',
          cevap: '<strong>Saf madde</strong> tek cins tanecikten oluşur ve belirli erime/kaynama noktasına sahiptir (örneğin <strong>saf su</strong> veya <strong>demir</strong>). <strong>Karışım</strong> ise birden fazla maddenin kendi özelliklerini kaybetmeden bir araya gelmesiyle oluşur ve tek cins tanecik içermez (örneğin <strong>tuzlu su</strong> veya <strong>salata</strong>).' },
      ],
    }],
  },
  {
    slug: 'sayfa-45', sayfalar: [45], guncelleme: G,
    konu: '1. Bölüm: Maddenin Tanecikli Yapısı — Hücre ve madde tanecikleri karşılaştırması',
    giris: "Sayfa 45'te Eylül'ün tuğla ve toprak tanecikleri üzerinden kurduğu benzetmeyle atomun çekirdeğini, atom altı parçacıkları ve hücre ile farklarını cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Düşünme ve Tartışma', baslik: 'Toprak tanecikleri ve canlı hücreleri', sayfa: 45,
      sorular: [
        { no: '1', soru: 'Bu taneciklerin de hücrelerin çekirdekleri gibi belirli merkezleri olabilir mi? Açıklayınız.', ornekCevap: true,
          cevap: '<strong>Evet</strong>, maddeleri oluşturan atomların da tıpkı hücrelerde olduğu gibi merkezinde bir <strong>çekirdek</strong> bulunur.' },
        { no: '2', soru: 'Toprağı oluşturan bu taneciklerde hücrelerde yer alan organel benzeri daha küçük yapılar bulunabilir mi?', ornekCevap: true,
          cevap: '<strong>Evet</strong>, atomlar da kendilerinden daha küçük temel parçacıklardan (çekirdekte <strong>proton</strong> ve <strong>nötron</strong>, katmanlarda <strong>elektron</strong>) oluşur.' },
        { no: '3', soru: 'Canlıları oluşturan hücreler ile toprağı oluşturan tanecikler arasındaki benzerlik ve farklılıklar neler olabilir?', ornekCevap: true,
          cevap: '<strong>Benzerlikler:</strong> İkisi de kendilerinden daha küçük yapılar barındırır ve merkezî bir çekirdek içerir. <strong>Farklılıklar:</strong> Hücre canlıdır, büyür, çoğalır ve ışık mikroskobuyla görülebilir; atom ise cansızdır, büyüme veya üreme göstermez ve ışık mikroskobuyla görülemez.' },
      ],
    }],
  },
  {
    slug: 'sayfa-46-47', sayfalar: [46, 47], guncelleme: G,
    konu: 'Etkinlik Noktası-1 ve Kontrol Noktası: Atomun temel parçacıkları',
    giris: "Sayfa 46 ve 47'de kum taneleri benzetmesini, maddelerin bölünebilirliğini ve atom modelindeki proton, nötron, elektron yerleşimini cevaplıyoruz.",
    konuOzeti: [
      'Maddeleri oluşturan en küçük yapı taşlarına atom denir.',
      'Atom çekirdeğinde pozitif (+) yüklü proton ve yüksüz nötron yer alır; çekirdek etrafındaki katmanlarda ise negatif (-) yüklü elektronlar hareket eder.',
    ],
    etkinlikler: [
      {
        tur: 'Etkinlik Noktası-1 (Giriş)', baslik: 'Kum taneleri ve maddenin tanecikli yapısı', sayfa: 46,
        sorular: [
          { no: '1', soru: 'Sizce kum taneleri ve kum havuzu arasındaki ilişki ile maddeler ve maddeleri oluşturan tanecikler arasındaki ilişkinin benzerlikleri nelerdir?', ornekCevap: true,
            cevap: 'Kum havuzu uzaktan tek bir bütün gibi görünse de çok sayıda kum tanesinin bir araya gelmesiyle oluşur. Benzer şekilde bütün maddeler de dışarıdan tek parça gibi görünse bile çok küçük taneciklerin (atomların) birleşmesinden meydana gelir.' },
          { no: '2', soru: 'Maddeler bütün hâlinde mi yoksa tanecikli yapıda mıdır?',
            cevap: 'Maddeler bütün hâlinde değil, <strong>tanecikli yapıdadır</strong>.' },
        ],
      },
      {
        tur: 'Etkinlik Noktası-1 (Değerlendirme)', baslik: 'Parçalanan malzemelerin incelenmesi', sayfa: 47,
        sorular: [
          { no: '1', soru: 'İp, kâğıt, kürdan ve alüminyum folyodan elde edilebilen en küçük parçalar daha da küçültülebilir mi? Açıklayınız.',
            cevap: '<strong>Evet</strong>, elimizle veya makasla böldüğümüz parçalar mikroskobik düzeyde ve atom boyutuna kadar çok daha küçük taneciklere ayrılabilir.' },
          { no: '2', soru: 'Elde edilen en küçük parça gözle görülebilir mi? Açıklayınız.',
            cevap: 'Makasla kestiğimiz parçalar gözle görülse de maddenin gerçek yapı taşı olan <strong>atomlar gözle (hatta basit mikroskopla bile) görülemeyecek</strong> kadar küçüktür.' },
          { no: '3', soru: 'Ayrılan her bir parça kendi bütününün özelliğini taşır mı?',
            cevap: 'Atomlarına kadar parçalanmadan önceki küçük parçalar maddenin kendi özelliğini taşır; ancak atom altı parçacıklara (proton, nötron, elektron) inildiğinde artık o maddenin özelliği görülmez.' },
        ],
      },
      {
        tur: 'Kontrol Noktası', baslik: 'Atom modelindeki okların adlandırılması', sayfa: 47,
        sorular: [
          { no: '1-3', soru: 'Ok ile gösterilen taneciklerin isimlerini (proton, nötron ve elektron) yazınız.',
            cevap: '<ol><li><strong>Elektron</strong> (katmandaki “-” yüklü parçacık)</li><li><strong>Nötron</strong> (çekirdekteki yüksüz gri parçacık)</li><li><strong>Proton</strong> (çekirdekteki “+” yüklü koyu parçacık)</li></ol>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-48-49', sayfalar: [48, 49], guncelleme: G,
    konu: 'Atomdaki parçacıkların kütle ve yük karşılaştırması ile atom çizimi',
    giris: "Sayfa 48 ve 49'da proton, nötron ve elektronların kütle-yük ilişkilerini yorumlayıp Kontrol Noktası'nda atom modeli çizimini açıklıyoruz.",
    etkinlikler: [
      {
        tur: 'Değerlendirme', baslik: 'Parçacıkların kütleleri ve yükleri', sayfa: 48,
        sorular: [
          { no: '1', soru: 'Elektron, proton ve nötron parçacıklarının kütlelerini ve yüklerini karşılaştırınız. Birbirlerine olan etkileri hakkında ne düşünüyorsunuz?', ornekCevap: true,
            cevap: 'Proton (+) ve nötron (yüksüz) kütleleri birbirine çok yakın olup atomun kütlesinin neredeyse tamamını çekirdekte toplar. Elektron (-) ise proton ve nötronun yaklaşık 1/2000’i kadar çok küçük kütleye sahiptir. Zıt yüklü olan çekirdekteki protonlar (+) ile katmanlardaki elektronlar (-) arasındaki elektriksel çekim kuvveti, elektronların çekirdek etrafında düzenli biçimde kalmasını sağlar.' },
        ],
      },
      {
        tur: 'Kontrol Noktası', baslik: 'Atomun yapısı hakkında sorular ve atom çizimi', sayfa: 49,
        sorular: [
          { no: '1', soru: 'Atomun yapısı ve bütünlüğü, daha küçük parçacıklar içermesi ve merak edilenler hakkında yanıtlarınız nelerdir?', ornekCevap: true,
            cevap: '<ul><li>Atom; çekirdek ve katmanların uyumlu bir araya gelmesiyle oluşan boşluklu ama düzenli bir bütündür.</li><li>Gözle görülemeyecek kadar küçük bir yapının içinde proton, nötron ve elektron gibi daha küçük parçacıkların bulunması doğadaki düzenin ve çeşitliliğin temelini gösterir.</li><li>Merak edilenler: Farklı atomlarda neden farklı sayılarda proton bulunur ve elektronlar neden çekirdeğin içine düşmez?</li></ul>' },
          { no: '2', soru: 'Verilen boş alana katmanları, çekirdeği ve yükleriyle bir atom modeli nasıl çizilir?',
            cevap: 'Merkeze bir <strong>çekirdek</strong> çizilip içine (+) işaretli <strong>protonlar</strong> ve işaretsiz <strong>nötronlar</strong> yerleştirilir (örneğin 3 proton, 4 nötron — Lityum atomu). Çekirdeğin çevresine iç içe iki daire (<strong>katman</strong>) çizilip 1. katmana 2, 2. katmana 1 tane (-) işaretli <strong>elektron</strong> konur ve her parçacığın adı oklarla gösterilir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-51-52', sayfalar: [51, 52], guncelleme: G,
    konu: 'Geçmişten Günümüze Atom Modelleri ve Performans Görevi',
    giris: "Sayfa 51 ve 52'de geçmişten günümüze atom modellerinin araştırılmasını, Bohr ile modern atom teorisinin karşılaştırılmasını cevaplıyoruz.",
    etkinlikler: [
      {
        tur: 'Kontrol Noktası & Keşif Noktası', baslik: 'Atom modelleri üzerine araştırma', sayfa: 51,
        sorular: [
          { no: '1', soru: 'Atom ile ilgili cevabını merak ettiğiniz sorular ve ulaştığınız temel bilgiler nelerdir?', ornekCevap: true,
            cevap: '<strong>Merak edilen sorular:</strong> İlk atom fikri nasıl ortaya çıktı? Atom modelleri neden zamanla değişti?<br /><strong>Ulaşılan özet bilgiler (MEB / TÜBİTAK kaynakları):</strong> Democritus bölünemeyen taneciklere "atomos" demiştir. Bilimsel gelişmelerle Dalton içi dolu küre, Thomson üzümlü kek, Rutherford çekirdekli model, Bohr ise elektronların belirli katmanlarda dolandığı modeli önermiştir. Günümüzde geçerli <strong>Modern Atom Teorisi</strong> elektronların kesin yörüngelerde değil, bulunma olasılığının yüksek olduğu <strong>elektron bulutu</strong> bölgelerinde yer aldığını açıklar.' },
        ],
      },
      {
        tur: 'Değerlendirme', baslik: 'Bohr ve modern atom teorisinin karşılaştırılması', sayfa: 52,
        sorular: [
          { no: '1', soru: 'Atom modeli teorilerinden Bohr ve modern atom teorisinin ortak özellikleri nelerdir?',
            cevap: 'Her iki modelde de atomun merkezinde <strong>çekirdek</strong> bulunduğu, elektronların çekirdeğin çevresinde yer aldığı ve elektronların enerji düzeylerine göre belirli bir düzen oluşturduğu kabul edilir.' },
          { no: '2', soru: 'Bohr ve modern atom teorisi modelleri dışındaki atom teorilerinin genel özellikleri nelerdir?',
            cevap: 'Dalton, Thomson ve Rutherford modellerinde katman ve elektron bulutu kavramları henüz bulunmaz. Dalton atomu parçalanamayan içi dolu küre, Thomson yüklerin homojen dağıldığı üzümlü kek, Rutherford ise çekirdek etrafında rastgele yörüngelerde dolanan elektronlar olarak açıklamıştır.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-54', sayfalar: [54], guncelleme: G,
    konu: 'Etkinlik Noktası-2 Değerlendirme ve Atom Modelleri Tablosu',
    giris: "Sayfa 54'te atom modellerini bilimsel bilginin değişebilirliği açısından değerlendiriyor, görsellerdeki beş modeli isimlendirip kronolojik olarak sıralıyoruz.",
    etkinlikler: [
      {
        tur: 'Etkinlik Noktası-2 (Değerlendirme)', baslik: 'Atom modellerinin karşılaştırılması', sayfa: 54,
        sorular: [
          { no: '1', soru: 'Tüm atom modellerini karşılaştırarak modellerin benzerlik ve farklılıklarını yazınız.',
            cevap: '<strong>Benzerlik:</strong> Tüm modeller atomun küresel bir yapıya sahip olduğunu ve maddeyi oluşturduğunu kabul eder.<br /><strong>Farklılık:</strong> Dalton elektron ve çekirdekten söz etmez; Thomson proton-elektronun karışık dağıldığını savunur; Rutherford çekirdeği ve boşluğu tanımlar; Bohr elektronları belirli katmanlara yerleştirir; Modern Atom Teorisi elektron bulutu kavramını getirir.' },
          { no: '2', soru: 'Diğer atom modellerini modern atom teorisiyle karşılaştırarak ulaştığınız sonuçları değerlendiriniz.',
            cevap: 'Eski modellerde atomun içi dolu olması veya elektronların tek bir dairesel çizgide dönmesi gibi varsayımlar, modern atom teorisindeki deneysel gözlemlerle güncellenmiş; elektronların hızı nedeniyle yalnızca <strong>elektron bulutu</strong> bölgelerinde bulunma olasılıklarından söz edilebileceği anlaşılmıştır.' },
          { no: '3', soru: 'Zaman içinde atom modeli teorilerinde ne gibi değişiklikler olmuştur? Bilimsel bilgiyle ilgili neler söyleyebilirsiniz?',
            cevap: 'Gelişen teknoloji ve yeni deneysel veriler sayesinde atom hakkındaki modeller sürekli düzeltilmiş ve zenginleşmiştir. Bu durum <strong>bilimsel bilginin değişmez ve mutlak olmadığını, yeni kanıtlarla gelişebileceğini ve güncellenebileceğini</strong> gösterir.' },
        ],
      },
      {
        tur: 'Kontrol Noktası', baslik: 'Görselleri verilen atom modellerini adlandırma ve sıralama', sayfa: 54,
        sorular: [
          { no: '1', soru: 'Tablodaki görsellere göre modelin adını ve özelliğini soldan sağa yazınız.',
            cevap: '<ol><li><strong>Bohr Atom Modeli:</strong> Elektronlar çekirdeğin etrafındaki belirli katmanlarda düzenli olarak dolanır.</li><li><strong>Dalton Atom Modeli:</strong> Atomlar içi dolu, bölünemeyen berk kürelere benzer; her maddenin atomu kendine özgüdür.</li><li><strong>Rutherford Atom Modeli:</strong> Çekirdeği keşfetmiştir; elektronlar çekirdek çevresindeki yörüngelerde dolanır ve atom büyük ölçüde boşlukludur (Güneş sistemine benzer).</li><li><strong>Modern Atom Teorisi:</strong> Günümüzde kabul edilen en güncel modeldir; elektronlar çekirdeğin çevresinde bulunma olasılıklarının yüksek olduğu <em>elektron bulutu</em> bölgelerinde yer alır.</li><li><strong>Thomson Atom Modeli:</strong> Elektronları keşfetmiştir; atomu pozitif (+) yüklerden oluşan keke ve içine gömülü negatif (-) yüklü üzümlere benzetmiştir.</li></ol>' },
          { no: '2', soru: 'Atom modeli teorilerini geçmişten günümüze doğru sıralayınız.',
            cevap: '<strong>Dalton Atom Modeli (1805) → Thomson Atom Modeli (1897) → Rutherford Atom Modeli (1912) → Bohr Atom Modeli (1913) → Modern Atom Teorisi (1930)</strong>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-56', sayfalar: [56], guncelleme: G,
    konu: 'Performans Görevi (Molekül Modeli) ve Bölüm Sonu Soruları',
    giris: "Sayfa 56'da molekül modeli oluşturma performans görevini özetliyor ve atomların etkileşimi ile bir araya gelme biçimine dair soruları cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Düşünme Soruları', baslik: 'Atomların etkileşimi ve moleküller', sayfa: 56,
      sorular: [
        { no: '1', soru: 'Atomların birbirleriyle etkileşimi hakkında ne düşünüyorsunuz?', ornekCevap: true,
          cevap: 'Aynı ya da farklı cins atomlar kararlı yapıya ulaşmak için birbirleriyle etkileşime girip bağ kurar ve belirli oranlarda birleşerek molekülleri veya kristal yapıları oluşturur.' },
        { no: '2', soru: 'Maddeyi oluşturan atomların nasıl bir araya geldiğini düşünüyorsunuz?', ornekCevap: true,
          cevap: 'Bazı maddelerde atomlar tek tek veya düzenli kümeler hâlinde (örneğin demir, bakır), bazı maddelerde ise iki ya da daha fazla atomun birbirine bağlandığı <strong>moleküller</strong> şeklinde (örneğin oksijen, su, karbon dioksit) bir araya gelir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-57', sayfalar: [57], guncelleme: G,
    konu: 'Neler Öğrendik?: Atomun yapısı, kavram eşleştirme ve tanılayıcı ağaç',
    giris: "Sayfa 57'deki 'Neler Öğrendik?' bölümünün A, B, C ve Ç etkinliklerini çözüyoruz.",
    etkinlikler: [
      {
        tur: 'A Bölümü', baslik: 'Atom kavramlarını numaralandırma', sayfa: 57,
        sorular: [
          { no: 'a', soru: 'Atomun yapısındaki (+) yüklü parçacıktır.', cevap: '<strong>6</strong> (proton)' },
          { no: 'b', soru: 'Atomun kütlesini oluşturan parçacıklardır.', cevap: '<strong>1 ve 6</strong> (nötron ve proton)' },
          { no: 'c', soru: 'Elektronların belli mesafelerde hareket ettiği bölgelerdir.', cevap: '<strong>2</strong> (katman)' },
          { no: 'ç', soru: 'Atomun, elektronların belirlediği son sınırıdır.', cevap: '<strong>8</strong> (atom yarıçapı)' },
          { no: 'd', soru: 'Proton ve nötronun bulunduğu bölgedir.', cevap: '<strong>5</strong> (çekirdek)' },
        ],
      },
      {
        tur: 'B Bölümü', baslik: 'İfade-kavram eşleştirmesi', sayfa: 57,
        sorular: [
          { no: '1-5', soru: 'Verilen ifadeleri ilgili kavramla eşleştiriniz.',
            cevap: '<ol><li>Maddenin en küçük yapı taşıdır → <strong>atom</strong></li><li>Atomların bir araya gelmesiyle oluşan gruplardır → <strong>molekül</strong></li><li>Bilimsel bir probleme sunulan geçici çözüm önerisi → <strong>hipotez</strong></li><li>Çekirdekte bulunan yüksüz parçacıklardır → <strong>nötron</strong></li><li>Elektronların çekirdek çevresinde bulunma olasılıklarının yüksek olduğu bölgeler → <strong>elektron bulutu</strong></li></ol>' },
        ],
      },
      {
        tur: 'C Bölümü', baslik: 'Bilimsel bilginin özellikleri', sayfa: 57,
        sorular: [
          { no: '1', soru: 'Bilimsel bilginin özelliklerinden üç tanesini yazınız.', ornekCevap: true,
            cevap: '<ol><li>Gözlem, deney ve kanıtlara dayanır.</li><li>Kesin ve değişmez değildir; yeni bulgular ışığında değişebilir ve gelişebilir.</li><li>Evrenseldir, mantıksal tutarlılık taşır ve sorgulanabilir.</li></ol>' },
        ],
      },
      {
        tur: 'Ç Bölümü', baslik: 'Tanılayıcı dallanmış ağaç', sayfa: 57,
        sorular: [
          { no: 'Ç', soru: 'İfadelerin D veya Y olduğuna karar vererek doğru çıkışı bulunuz.',
            cevap: '<strong>4. Çıkış</strong>',
            aciklama: '<ol><li>"Elektronlar çekirdek etrafında hareket eder." → <strong>D</strong></li><li>"Nötron sayısı atomun kimliğini belirler." → <strong>Y</strong> (Atomun kimliğini <em>proton sayısı</em> belirler.)</li><li>"Elektronlar (+) yüklü parçacıklardır." → <strong>Y</strong> (Elektronlar <em>(-)</em> yüklüdür.) → <strong>4. Çıkış</strong></li></ol>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-58-59', sayfalar: [58, 59], guncelleme: G,
    konu: '2. Bölüm: Saf Maddeler — Tanecik modelleri incelemesi',
    giris: "Sayfa 58 ve 59'da saf maddelere ait tanecik modellerinin renklerini, ortak özelliklerini ve atom çeşitliliğini yorumluyoruz.",
    etkinlikler: [
      {
        tur: 'Giriş Soruları', baslik: 'Tahtadaki tanecik modelleri', sayfa: 58,
        sorular: [
          { no: '1', soru: 'Tahtada bulunan madde örneklerindeki taneciklerin renkleri ve benzerlik-farklılıkları hakkında neler söyleyebilirsiniz?', ornekCevap: true,
            cevap: 'Farklı renkler, maddenin yapısındaki <strong>farklı cins atomları</strong> temsil eder. Örneklerin tamamında tek tip birim (aynı atom veya aynı molekül yapısı) tekrarlanması ortak özelliktir; bazılarının tek renk atomlardan, bazılarının ise birden çok renkte atomdan oluşması ise farklılığıdır.' },
        ],
      },
      {
        tur: 'Etkinlik Noktası-3', baslik: 'Saf maddelere ait tanecik modelleri', sayfa: 59,
        sorular: [
          { no: '1', soru: 'Görsellerdeki modellerin ortak özellikleri nelerdir?',
            cevap: 'Her görselin kendi içinde <strong>tek çeşit tanecikten (aynı atomdan veya aynı molekül yapısından)</strong> oluşması yani hepsinin <strong>saf madde</strong> modeli olmasıdır.' },
          { no: '2', soru: 'Görsellerdeki modellerin atom çeşitliliği hakkında neler söyleyebilirsiniz?',
            cevap: 'Modellerin bir kısmı yalnızca tek cins (tek renk) atomlardan oluşurken, bir kısmı iki veya üç farklı cins (farklı renk) atomun belirli sayıda birleşmesiyle oluşmuştur.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-60', sayfalar: [60], guncelleme: G,
    konu: 'Etkinlik Noktası-3 Değerlendirme ve 1-6 Tanecik Modelleri',
    giris: "Sayfa 60'ta saf madde modellerinin değişen/değişmeyen özelliklerini yanıtlıyor ve 1'den 6'ya kadar verilen tanecik modellerini ayrıştırıyoruz.",
    etkinlikler: [{
      tur: 'Etkinlik Noktası-3 Değerlendirme', baslik: 'Saf madde modellerinin özellikleri ve 1-6 ayrıştırması', sayfa: 60,
      sorular: [
        { no: '1-3', soru: 'Yaptığınız modellerin atom çeşitliliği, saf olma ölçütü ve değişen-değişmeyen özellikleri nelerdir?', ornekCevap: true,
          cevap: '<ul><li><strong>Atom çeşitliliği:</strong> Element modellerinde aynı renk küreler, bileşik modellerinde farklı renk küreler kullandık.</li><li><strong>Saf olma ölçütü:</strong> Kaptaki tüm molekül veya atom birimlerinin birbirinin aynısı olması maddenin saf olduğunu gösterir.</li><li><strong>Değişen ve değişmeyen özellikler:</strong> Modelin malzemesi ve atom sayısı/cinsi seçilen maddeye göre değişir; ancak her birim yapının bütün içinde tekrarlanması (homojenlik/saflık) değişmez.</li></ul>' },
        { no: '4', soru: '1-6 numaralı modelleri aynı ya da farklı cins atom bulundurma durumlarına göre ayrıştırınız ve hangilerinin saf olduğunu belirleyiniz.',
          cevap: '<ul><li><strong>Aynı cins atom bulunduranlar (Element):</strong> 1, 3 ve 6</li><li><strong>Farklı cins atom bulunduranlar (Bileşik):</strong> 2, 4 ve 5</li><li><strong>Hangileri saf maddedir?:</strong> <strong>Tamamı (1, 2, 3, 4, 5 ve 6) saf maddedir.</strong></li></ul>',
          aciklama: 'Hem elementler (1, 3, 6) hem de tek çeşit molekül veya düzenli iyonik örgü içeren bileşikler (2, 4, 5) saf madde sınıfındadır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-61-62', sayfalar: [61, 62], guncelleme: G,
    konu: 'Kontrol Noktası: Element ve bileşik modelleri sınıflandırma tablosu',
    giris: "Sayfa 61 ve 62'de 10 adet tanecik modelini aynı/farklı cins atom, element/bileşik olarak sınıflandırıyor ve tablodaki maddeleri işaretliyoruz.",
    konuOzeti: [
      'Aynı cins atomlardan oluşan saf maddelere element, farklı cins atomların belirli oranlarda birleşmesiyle oluşan saf maddelere bileşik denir.',
    ],
    etkinlikler: [
      {
        tur: 'Kontrol Noktası (Üst)', baslik: 'Modellerin atom çeşidine göre ayrıştırılması', sayfa: 61,
        sorular: [
          { no: '1', soru: 'Üstteki 10 tanecik modelinin altına soldan sağa "aynı cins atomlar" veya "farklı cins atomlar" yazınız.',
            cevap: '<ul><li><strong>Üst sıra (soldan sağa):</strong> 1. Farklı cins atomlar · 2. Farklı cins atomlar · 3. Aynı cins atomlar · 4. Aynı cins atomlar · 5. Farklı cins atomlar</li><li><strong>Alt sıra (soldan sağa):</strong> 6. Aynı cins atomlar · 7. Farklı cins atomlar · 8. Farklı cins atomlar · 9. Farklı cins atomlar · 10. Aynı cins atomlar</li></ul>' },
        ],
      },
      {
        tur: 'Kontrol Noktası (1-2. Sorular)', baslik: 'Element ve bileşiklerin belirlenmesi', sayfa: 62,
        sorular: [
          { no: '1-I', soru: 'Saf madde modellerinden hangileri elementtir? Nasıl belirlediniz?',
            cevap: '<strong>3, 4, 6 ve 10</strong> numaralı modeller elementtir. Yapılarında yalnızca tek cins (tek renk) atom bulundurdukları için element olarak belirledik.' },
          { no: '1-II', soru: 'Saf madde modellerinden hangileri bileşiktir? Nasıl belirlediniz?',
            cevap: '<strong>1, 2, 5, 7, 8 ve 9</strong> numaralı modeller bileşiktir. Farklı cins (farklı renk) atomların belirli oranlarda bir araya gelmesiyle oluştukları için bileşik olarak belirledik.' },
          { no: '1-III', soru: 'Element ile bileşiğin farkı nedir?',
            cevap: 'Elementler <strong>aynı cins atomlardan</strong> oluşur ve fiziksel/kimyasal yöntemlerle daha basit maddelere ayrılamaz, <strong>sembollerle</strong> gösterilir. Bileşikler ise <strong>farklı cins atomların</strong> belirli oranlarda birleşmesiyle oluşur, kimyasal yollarla bileşenlerine ayrılabilir ve <strong>formüllerle</strong> gösterilir.' },
          { no: '2', soru: 'Tabloda verilen saf maddelerin element veya bileşik kutularını işaretleyiniz.',
            cevap: '<ul><li><strong>Oksijen (O₂):</strong> Element</li><li><strong>Hidrojen (H₂):</strong> Element</li><li><strong>Su (H₂O):</strong> Bileşik</li><li><strong>Bakır (Cu):</strong> Element</li><li><strong>Karbon dioksit (CO₂):</strong> Bileşik</li><li><strong>Tuz (NaCl):</strong> Bileşik</li><li><strong>Glikoz (C₆H₁₂O₆):</strong> Bileşik</li><li><strong>Azot (N₂):</strong> Element</li><li><strong>Sülfürik asit (H₂SO₄):</strong> Bileşik</li></ul>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-63-64-65', sayfalar: [63, 64, 65], guncelleme: G,
    konu: 'Elementlerin İsimleri, Sembolleri ve Kontrol Noktası Tablosu',
    giris: "Sayfa 63, 64 ve 65'te elementlerin ortak sembollerle gösterilme nedenlerini yanıtlayıp element ad-sembol tablosunu tamamlıyoruz.",
    etkinlikler: [
      {
        tur: 'Tartışma & İnceleme', baslik: 'Element sembolleri ve uluslararası ortaklık', sayfa: 63,
        sorular: [
          { no: '1', soru: 'Elementlerin isimlendirilmesindeki dil farklılıklarının çözümü için neler yapılabilir ve tablodaki ortak özellikler nelerdir?',
            cevap: 'Tüm dünyada aynı element için ortak bir simge kullanılmalıdır. Tablodaki sembollerin tamamı büyük harfle başlar; tek harfli olanlar büyük, iki harfli olanların ise <strong>ilk harfi büyük ikinci harfi küçük</strong> yazılır ve genellikle elementlerin Latince adlarının baş harflerinden türetilmiştir.' },
        ],
      },
      {
        tur: 'Düşünme Sorusu', baslik: 'Ortak sembollerin sağladığı kolaylıklar', sayfa: 64,
        sorular: [
          { no: '1', soru: 'Elementlerin tüm dünyada geçerli ortak sembollerinin olması ne gibi kolaylıklar sağlamaktadır?',
            cevap: 'Bilimsel makalelerde, deneylerde ve uluslararası ticarette dil farklılığından doğan karışıklıkları önler; kimyasal formüllerin ve tepkimelerin her ülkede aynı şekilde okunup anlaşılmasını sağlar.' },
        ],
      },
      {
        tur: 'Kontrol Noktası', baslik: 'Element sembolü ve adı tablosu', sayfa: 65,
        sorular: [
          { no: '1', soru: 'Tabloda boş bırakılan element sembollerini ve adlarını tamamlayınız.',
            cevap: '<ul><li>He → <strong>Helyum</strong> | Silisyum → <strong>Si</strong></li><li>Berilyum → <strong>Be</strong> | P → <strong>Fosfor</strong></li><li>O → <strong>Oksijen</strong> | Klor → <strong>Cl</strong></li><li>N → <strong>Azot</strong> | Ne → <strong>Neon</strong></li><li>Kalsiyum → <strong>Ca</strong> | Kükürt → <strong>S</strong></li><li>C → <strong>Karbon</strong> | Sodyum → <strong>Na</strong></li></ul>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-66-67-68', sayfalar: [66, 67, 68], guncelleme: G,
    konu: 'Periyodik Tablo ve İlk 18 Elementin Elektron Dağılımı',
    giris: "Sayfa 66, 67 ve 68'de periyodik tablonun sınıflandırma mantığını inceliyor ve Etkinlik Noktası-4'teki ilk 18 elementin elektron dağılımlarını yazıyoruz.",
    konuOzeti: [
      'Elementler periyodik tabloda artan atom numaralarına (proton sayılarına) göre sıralanır.',
      'İlk katmana en fazla 2, ikinci ve üçüncü katmanlara ise en fazla 8 elektron yerleşir.',
    ],
    etkinlikler: [
      {
        tur: 'Bağlantı Noktası', baslik: 'Sınıflandırma ve periyodik tablo ölçütleri', sayfa: 66,
        sorular: [
          { no: '1', soru: 'Kitapları raflara yerleştirirken hangi ölçütleri dikkate alıyorsunuz? Periyodik tablo oluşturulurken nelere dikkat edilmelidir?', ornekCevap: true,
            cevap: 'Kitapları türüne, konusuna veya adına göre ayırmak aradığımız kitabı hızla bulmamızı sağlar. Benzer şekilde periyodik tabloda elementler <strong>artan atom numaralarına (proton sayılarına)</strong> ve benzer kimyasal özelliklerine göre sıralanır.' },
        ],
      },
      {
        tur: 'Düşünme Soruları', baslik: 'Katmanlara elektron yerleşimi', sayfa: 67,
        sorular: [
          { no: '1', soru: 'Sizce elektronlar katmanlara nasıl dizilir ve sayıları nasıl belirlenmiştir?',
            cevap: 'Elektronlar çekirdeğe en yakın katmandan başlanarak belirli kurallarla dizilir: 1. katmana en fazla <strong>2</strong>, 2. katmana en fazla <strong>8</strong>, 3. katmana da ilk 18 element için en fazla <strong>8</strong> elektron yerleşir.' },
        ],
      },
      {
        tur: 'Etkinlik Noktası-4', baslik: 'İlk 18 elementin elektron dağılımları', sayfa: 68,
        sorular: [
          { no: '1-18', soru: 'Tablodaki ilk 18 elementin katman elektron dağılımlarını yazınız.',
            cevap: '<ul><li><strong>1 H:</strong> 1</li><li><strong>2 He:</strong> 2</li><li><strong>3 Li:</strong> 2 - 1</li><li><strong>4 Be:</strong> 2 - 2</li><li><strong>5 B:</strong> 2 - 3</li><li><strong>6 C:</strong> 2 - 4</li><li><strong>7 N:</strong> 2 - 5</li><li><strong>8 O:</strong> 2 - 6</li><li><strong>9 F:</strong> 2 - 7</li><li><strong>10 Ne:</strong> 2 - 8</li><li><strong>11 Na:</strong> 2 - 8 - 1</li><li><strong>12 Mg:</strong> 2 - 8 - 2</li><li><strong>13 Al:</strong> 2 - 8 - 3</li><li><strong>14 Si:</strong> 2 - 8 - 4</li><li><strong>15 P:</strong> 2 - 8 - 5</li><li><strong>16 S:</strong> 2 - 8 - 6</li><li><strong>17 Cl:</strong> 2 - 8 - 7</li><li><strong>18 Ar:</strong> 2 - 8 - 8</li></ul>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-71-72-73', sayfalar: [71, 72, 73], guncelleme: G,
    konu: 'Grup, Periyot İlişkisi — Etkinlik Noktası-5 ve Değerlendirme',
    giris: "Sayfa 71, 72 ve 73'te Li-Na ve Be-N elementlerinin elektron dağılımlarını karşılaştırarak grup numarası ile periyot numarası kuralını açıklıyoruz.",
    konuOzeti: [
      'Bir elementin katman sayısı periyot numarasını, son katmandaki elektron sayısı ise (Helyum hariç) grup numarasını verir.',
    ],
    etkinlikler: [
      {
        tur: 'Giriş & Etkinlik Noktası-5', baslik: 'Li (3) ve Na (11) elektron dağılımı ve karşılaştırma', sayfa: 72,
        sorular: [
          { no: '1', soru: 'Sizce grup ve periyotlar elementlerin hangi özelliklerine göre oluşturulmuştur?',
            cevap: 'Yatay sıralar olan <strong>periyotlar</strong> elementlerin katman sayısına, dikey sütunlar olan <strong>gruplar</strong> ise son katmanlarındaki elektron sayısına göre oluşturulmuştur.' },
          { no: '2', soru: 'Li (3) ve Na (11) elementlerinin elektron dağılımlarını yapınız.',
            cevap: '<ul><li><strong>₃Li:</strong> 2 - 1 (2 katman, son katmanda 1 elektron)</li><li><strong>₁₁Na:</strong> 2 - 8 - 1 (3 katman, son katmanda 1 elektron)</li></ul>' },
          { no: '3', soru: 'Li ve Na elementlerinin elektron dağılımlarındaki benzerlik ve farklılıkları yazınız.',
            cevap: '<strong>Benzerlikler:</strong> Her ikisinin de son katmanında <strong>1 elektron</strong> bulunur ve ikisi de aynı grupta (1A) yer alır. <strong>Farklılıklar:</strong> Li’nin 2 katmanı (2. periyot), Na’nın ise 3 katmanı (3. periyot) ve daha fazla proton/elektronu vardır.' },
        ],
      },
      {
        tur: 'Etkinlik Noktası-5 (Değerlendirme)', baslik: 'Be (4) ve N (7) ile grup-periyot soruları', sayfa: 73,
        sorular: [
          { no: '4', soru: 'Be (4) ve N (7) elementlerinin elektron dağılımlarını yapınız.',
            cevap: '<ul><li><strong>₄Be:</strong> 2 - 2 (2 katman, son katmanda 2 elektron)</li><li><strong>₇N:</strong> 2 - 5 (2 katman, son katmanda 5 elektron)</li></ul>' },
          { no: '5', soru: 'Be ve N elementlerinin periyodik tablodaki yerleri ve elektron dağılımlarındaki benzerlik-farklılıkları yazınız.',
            cevap: '<strong>Benzerlikler:</strong> İkisinin de <strong>2 katmanı</strong> vardır ve ikisi de 2. periyotta (aynı satırda) bulunur. <strong>Farklılıklar:</strong> Be’nin son katmanında 2 elektron (2A grubu), N’nin son katmanında 5 elektron (5A grubu) vardır; yani farklı gruplardadırlar.' },
          { no: '1', soru: 'Li ve Na elementlerinin son katmanlarındaki elektron sayıları ile bulundukları sütun arasındaki ilişkiyi açıklayınız.',
            cevap: 'İkisinin de son katmanında 1 elektron vardır ve ikisi de 1. sütunda (1A grubunda) yer alır; son katmandaki elektron sayısı bulundukları sütuna eşittir.' },
          { no: '2', soru: 'Be ve N elementlerinin katman sayıları ile bulundukları satır arasındaki ilişkiyi açıklayınız.',
            cevap: 'İkisinin de 2 katmanı vardır ve periyodik tablonun 2. satırında (2. periyotta) yer alırlar; katman sayısı bulundukları satıra eşittir.' },
          { no: '3', soru: 'Elementlerin son katmanındaki elektron sayısı ile bulunduğu grup arasında nasıl bir ilişki vardır?',
            cevap: 'Elementin son katmanındaki elektron sayısı (2 elektrona sahip Helyum hariç, 8A’dadır) elementin bulunduğu <strong>grup numarasını</strong> verir.' },
          { no: '4', soru: 'Elementlerin katman sayısı ile bulunduğu periyot arasında nasıl bir ilişki vardır?',
            cevap: 'Elementin toplam <strong>katman sayısı</strong>, periyodik tabloda bulunduğu <strong>periyot (satır) numarasını</strong> verir.' },
        ],
      },
    ],
  },
];
