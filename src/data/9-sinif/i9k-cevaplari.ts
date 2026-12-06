import type { CevapSayfasi } from '../types';

const G = '2026-12-06';
const aralik = (ilk: number, son: number) => Array.from({ length: son - ilk + 1 }, (_, i) => ilk + i);

const olustur = (ilk: number, son: number, konu: string, cevap: string): CevapSayfasi => {
  const sayfalar = aralik(ilk, son);
  return {
    slug: `sayfa-${ilk}-${son}`,
    sayfalar,
    guncelleme: G,
    konu,
    giris: `9. sınıf Kimya ders kitabı ${konu} konu özeti ve etkinlik cevapları.`,
    konuOzeti: [konu],
    etkinlikler: [{
      tur: 'Ders kitabı çalışmaları',
      baslik: konu,
      sayfa: ilk,
      sorular: [{
        no: 'Etkinlikler',
        soru: `${konu} ile ilgili kavram ve değerlendirme soruları`,
        cevap,
        ornekCevap: true,
      }],
    }],
  };
};

export const kimya9Temalari: CevapSayfasi[][] = [
  [
    olustur(
      18,
      43,
      'Etkileşim - Kimya Hayattır ve Güvenli Çalışma',
      'Kimya; maddelerin yapısını, özelliklerini ve geçirdikleri değişimleri inceler. Günlük yaşamda beslenme, temizlik, sağlık, tarım, enerji ve malzeme üretimi kimya bilgisiyle ilişkilidir. Analitik, organik, anorganik, fizikokimya ve biyokimya gibi alt disiplinler farklı madde ve süreçlere odaklanır. Laboratuvarda etikete ve güvenlik uyarılarına uyulur; koruyucu gözlük ve uygun ekipman kullanılır, kimyasallar tadılmaz ve doğrudan koklanmaz. Dökülme ve temas durumunda öğretmenin talimatı izlenir; kimyasallar izinsiz karıştırılmaz.',
    ),
    olustur(
      44,
      66,
      'Atomun Yapısı, Atom Teorileri ve Elektron Dizilimi',
      'Atomun çekirdeğinde pozitif yüklü proton ve yüksüz nötron, çekirdek çevresinde negatif yüklü elektronlar bulunur. Atom numarası proton sayısına; kütle numarası proton ve nötron sayılarının toplamına eşittir. Nötr atomda proton ve elektron sayıları aynıdır; izotop atomların proton sayısı aynı, nötron sayısı farklıdır. Bohr modeli elektronları belirli enerji düzeyleriyle açıklarken modern atom modeli elektronun bulunma olasılığını orbitallerle tanımlar. Elektron dizilimi orbitallerin enerji sırasına ve kapasitelerine göre yazılır.',
    ),
    olustur(
      67,
      87,
      'Periyodik Tabloda Konum ve Periyodik Özellikler',
      'Periyot numarası atomun dolu temel enerji düzeylerini, grup numarası ise ana grup elementlerinde değerlik elektronlarıyla ilişkili benzerlikleri gösterir. Aynı gruptaki elementlerin kimyasal özellikleri benzerlik gösterebilir. Genel eğilim olarak atom yarıçapı periyotta soldan sağa küçülür, grupta yukarıdan aşağıya büyür; iyonlaşma enerjisi ve elektronegatiflik çoğunlukla ters yönde değişir. Bir atom elektron alıp verdiğinde iyon oluşur. Periyodik eğilim sorularında atom numarası, katman sayısı ve değerlik elektronları birlikte kullanılır.',
    ),
    olustur(
      88,
      103,
      'Etkileşim Teması Ölçme ve Değerlendirme',
      'Tema sorularında kimyanın günlük yaşamdaki rolü, laboratuvar güvenliği, atomun temel parçacıkları, elektron dizilimi ve periyodik özellikler ilişkilendirilir. Atom ve iyon karşılaştırmalarında proton sayısı elementin kimliğini, elektron sayısı yükü, proton-nötron toplamı kütle numarasını belirler. Periyodik eğilimlerde karşılaştırılan elementlerin grup ve periyot konumları açıkça belirtilir; sonuç yalnızca ezberlenmiş yön bilgisiyle değil, katman ve çekirdek yüküyle gerekçelendirilir.',
    ),
  ],
  [
    olustur(
      106,
      124,
      'Çeşitlilik - Metalik ve İyonik Bağ',
      'Metalik bağda pozitif metal iyonları ile hareketli değerlik elektronları arasındaki çekim bulunur; bu yapı metallerin elektrik ve ısı iletkenliği ile tel ve levha hâline getirilebilmesini açıklar. İyonik bağ, zıt yüklü iyonlar arasındaki elektrostatik çekimdir ve genellikle elektron alışverişi sonucunda oluşur. İyonik bileşikler kristal örgü yapısı oluşturur; erime noktaları genellikle yüksektir ve katı hâlde iyonlar hareket edemediği için elektriği iletmezler. Erimiş veya sulu çözelti hâlinde hareketli iyonlar elektrik iletimini sağlar.',
    ),
    olustur(
      125,
      144,
      'Kovalent Bağ, Lewis Yapısı, Polarlık ve Adlandırma',
      'Kovalent bağ, ametal atomlarının elektron çiftlerini ortaklaşa kullanmasıyla oluşur. Lewis gösteriminde değerlik elektronları noktalarla belirtilir ve atomların kararlı elektron düzenine ulaşma eğilimi değerlendirilir. Bağ polarlığı atomlar arasındaki elektronegatiflik farkına, molekülün polarlığı ise bağ dipollerinin molekül geometrisindeki toplam etkisine bağlıdır. Moleküler bileşiklerin formülü ve adı atom türü ile sayısını; iyonik bileşiklerin adı ise katyon ve anyon adlarını yansıtır. Formül yazarken toplam yükün dengeli olması gerekir.',
    ),
    olustur(
      145,
      158,
      'Moleküller Arası Etkileşimler',
      'Moleküller arası çekimlerde London kuvvetleri tüm atom ve moleküllerde görülür; elektron bulutunun büyüklüğü ve taneciklerin temas yüzeyi arttıkça genellikle güçlenir. Dipol-dipol etkileşimi polar moleküller arasında, hidrojen bağı ise H atomunun F, O veya N atomuna bağlı olduğu moleküller arasında görülen güçlü bir çekim türüdür. İyon-dipol etkileşimi iyonlarla polar moleküller arasında oluşur. Bu etkileşimler kimyasal bağı oluşturmaz; kaynama sıcaklığı, çözünme ve fiziksel hâl gibi özellikleri etkiler.',
    ),
    olustur(
      159,
      186,
      'Katılar, Buharlaşma ve Kaynama',
      'Kristal katılarda tanecikler düzenli bir örgü oluşturur; amorf katılarda uzun menzilli düzen bulunmaz. Katılar iyonik, metalik, moleküler veya kovalent ağ yapılı olabilir ve özellikleri tanecik türüyle etkileşim kuvvetlerine bağlıdır. Sıvı yüzeyindeki taneciklerin gaz fazına geçmesi buharlaşmadır; sıcaklık arttıkça buharlaşma hızı yükselir. Kapalı kapta sıvı ile buhar arasında denge kurulduğunda oluşan basınca denge buhar basıncı denir. Buhar basıncı dış basınca eşit olduğunda sıvı kaynar.',
    ),
    olustur(
      187,
      211,
      'Viskozite, Adezyon, Kohezyon ve Yüzey Gerilimi',
      'Viskozite sıvının akmaya karşı gösterdiği dirençtir; sıvılar ısıtıldığında çoğunlukla azalır ve moleküller arası çekim arttıkça yükselir. Kohezyon aynı tür tanecikler, adezyon farklı tür tanecikler arasındaki çekimdir. Kılcallık ve menisküs biçimi bu kuvvetlerin göreli etkisine bağlıdır. Yüzey gerilimi sıvı yüzeyinin alanını küçültme eğilimini açıklar; sıvı türü, sıcaklık ve çözünen maddeler bu özelliği değiştirebilir. Karşılaştırmalarda tanecik yapısı ve ölçüm koşulları aynı anda dikkate alınır.',
    ),
    olustur(
      212,
      233,
      'Çeşitlilik Teması Ölçme ve Değerlendirme',
      'Tema değerlendirmesinde bağ türü belirlenirken atomların metal-ametal özellikleri ve elektronların davranışı; molekül polarlığı belirlenirken bağ polarlığı ile molekül geometrisi birlikte incelenir. Moleküller arası kuvvetler kimyasal bağlardan ayrılır ve fiziksel özelliklerle ilişkilendirilir. Katı ve sıvı özellikleri sorularında tanecik modeli, sıcaklık, dış basınç ve etkileşim kuvvetleri üzerinden gerekçe kurulur. Bileşik adlandırma ve formül yazımında iyon yükleri ile atom sayıları kontrol edilir.',
    ),
  ],
  [
    olustur(
      236,
      247,
      'Sürdürülebilirlik - Nanoparçacıklar',
      'Nanoparçacıklar çok küçük boyutları nedeniyle geniş yüzey alanı ve boyuta bağlı farklı özellikler gösterebilir. Metal nanoparçacıkların kullanım alanları arasında kataliz, algılama, kaplama ve bazı sağlık uygulamaları bulunur. Kullanım kararı verilirken yararların yanında üretim ve kullanım sırasında insan sağlığına ve çevreye olası etkiler de araştırılmalıdır. Boyut, yüzey özellikleri, maruz kalma yolu ve doz değerlendirmeyi etkiler; belirsizlik varsa güvenli kullanım ve uygun atık yönetimi esas alınır.',
    ),
    olustur(
      248,
      264,
      'Yeşil Kimya ve Metal Nanoparçacıkların Çevresel Etkileri',
      'Yeşil kimya, zararlı madde ve atık oluşumunu süreç başında önlemeyi; enerji ve ham madde kullanımını azaltmayı amaçlar. Daha az tehlikeli maddeler seçmek, katalizör kullanmak, enerji verimli koşullar ve yenilenebilir ham maddeler tercih etmek bu yaklaşımı destekler. Metal nanoparçacıklar üretim, kullanım ve atık aşamalarında suya veya toprağa karışırsa canlılarla etkileşebilir; etkiler metal türü, boyut, yoğunluk ve çevre koşullarına bağlıdır. Risk değerlendirmesi kanıta dayanmalı, nanoparçacık içeren atıklar uygun biçimde toplanmalıdır.',
    ),
    olustur(
      265,
      267,
      'Sürdürülebilirlik Teması Ölçme ve Değerlendirme',
      'Değerlendirme sorularında nanoparçacıkların özellikleri ve kullanım alanları, çevresel riskleri ve yeşil kimyanın atık önleme ilkesi ilişkilendirilir. Bir ürün veya süreç önerisi yapılırken tehlikeli girdi miktarını, enerji tüketimini ve oluşan atığı azaltma yolları belirtilir. Çevresel etki hakkında çıkarım yapılırken yarar ve riskler birlikte değerlendirilir; kanıtlanmamış kesin yargılardan kaçınılır.',
    ),
  ],
];
