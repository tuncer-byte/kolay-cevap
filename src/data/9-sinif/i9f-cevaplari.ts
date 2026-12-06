import type { CevapSayfasi } from '../types';

const G = '2026-12-06';
const aralik = (ilk: number, son: number) => Array.from({ length: son - ilk + 1 }, (_, i) => ilk + i);

const vektorCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="340" height="190" viewBox="0 0 340 190" role="img" aria-label="Uç uca ekleme ile iki vektörün bileşkesi">
<defs><marker id="f9-vektor-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#087e70"/></marker><marker id="f9-bileske-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#c35a1b"/></marker></defs>
<line x1="45" y1="150" x2="165" y2="150" stroke="#087e70" stroke-width="4" marker-end="url(#f9-vektor-ok)"/>
<line x1="165" y1="150" x2="235" y2="55" stroke="#087e70" stroke-width="4" marker-end="url(#f9-vektor-ok)"/>
<line x1="45" y1="150" x2="235" y2="55" stroke="#c35a1b" stroke-width="4" marker-end="url(#f9-bileske-ok)"/>
<circle cx="45" cy="150" r="4" fill="#263238"/><text x="34" y="171" font-size="15">O</text>
<text x="100" y="143" font-size="16" fill="#087e70">A</text><text x="197" y="104" font-size="16" fill="#087e70">B</text><text x="132" y="83" font-size="16" fill="#c35a1b">R = A + B</text>
<text x="46" y="24" font-size="14" fill="#455a64">Uç uca ekleme yöntemi</text></svg><figcaption>Vektör bileşkesi: A ve B vektörlerinin toplamı R'dir.</figcaption></figure>`;

const hareketCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="360" height="220" viewBox="0 0 360 220" role="img" aria-label="Sabit hızlı hareket için konum-zaman grafiği">
<defs><marker id="f9-graf-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#263238"/></marker></defs>
<line x1="55" y1="180" x2="320" y2="180" stroke="#263238" stroke-width="2" marker-end="url(#f9-graf-ok)"/><line x1="55" y1="180" x2="55" y2="28" stroke="#263238" stroke-width="2" marker-end="url(#f9-graf-ok)"/>
<line x1="75" y1="162" x2="292" y2="55" stroke="#087e70" stroke-width="4"/>
<text x="324" y="185" font-size="15">t</text><text x="43" y="24" font-size="15">x</text><text x="164" y="89" font-size="14" fill="#087e70">eğim = Δx / Δt = v</text>
<text x="58" y="205" font-size="12">Konum-zaman grafiği</text></svg><figcaption>Doğrunun eğimi sabit hızı verir; eğim işareti hareket yönünü gösterir.</figcaption></figure>`;

const basinCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="360" height="230" viewBox="0 0 360 230" role="img" aria-label="Sıvı basıncının derinlikle artması">
<defs><marker id="f9-basin-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#1565c0"/></marker></defs>
<path d="M55 35 L55 195 L255 195 L255 35" fill="none" stroke="#455a64" stroke-width="3"/><path d="M58 62 L252 62 L252 192 L58 192 Z" fill="#b3e5fc" opacity=".8"/>
<line x1="88" y1="90" x2="128" y2="90" stroke="#1565c0" stroke-width="3" marker-end="url(#f9-basin-ok)"/><line x1="88" y1="130" x2="155" y2="130" stroke="#1565c0" stroke-width="3" marker-end="url(#f9-basin-ok)"/><line x1="88" y1="170" x2="192" y2="170" stroke="#1565c0" stroke-width="3" marker-end="url(#f9-basin-ok)"/>
<text x="265" y="96" font-size="13">h az: p küçük</text><text x="265" y="176" font-size="13">h çok: p büyük</text><text x="75" y="52" font-size="13">Sıvı yüzeyi</text><text x="61" y="220" font-size="14">p = ρgh</text></svg><figcaption>Yoğunluk ve yer çekimi sabitken sıvı basıncı derinlikle artar.</figcaption></figure>`;

const kaldirmaCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="340" height="220" viewBox="0 0 340 220" role="img" aria-label="Sıvı içindeki cisme etki eden kaldırma kuvveti ve ağırlık">
<defs><marker id="f9-kuvvet-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#087e70"/></marker><marker id="f9-agirlik-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#c35a1b"/></marker></defs>
<path d="M42 42 L42 185 L285 185 L285 42" fill="none" stroke="#455a64" stroke-width="3"/><path d="M45 75 L282 75 L282 182 L45 182 Z" fill="#b3e5fc" opacity=".75"/>
<rect x="130" y="106" width="66" height="48" rx="4" fill="#ffe0b2" stroke="#8d6e63" stroke-width="2"/>
<line x1="163" y1="105" x2="163" y2="57" stroke="#087e70" stroke-width="4" marker-end="url(#f9-kuvvet-ok)"/><line x1="163" y1="155" x2="163" y2="199" stroke="#c35a1b" stroke-width="4" marker-end="url(#f9-agirlik-ok)"/>
<text x="174" y="68" font-size="15" fill="#087e70">Fₖ</text><text x="174" y="196" font-size="15" fill="#c35a1b">G</text><text x="55" y="66" font-size="13">Sıvı</text></svg><figcaption>Kaldırma kuvveti yukarı, cismin ağırlığı aşağı yönlüdür.</figcaption></figure>`;

const bernoulliCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="420" height="210" viewBox="0 0 420 210" role="img" aria-label="Daralan boruda akış hızı artarken basıncın azalması">
<defs><marker id="f9-akis-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#087e70"/></marker></defs>
<path d="M25 55 H145 Q180 55 205 82 H395 M25 155 H145 Q180 155 205 128 H395" fill="none" stroke="#455a64" stroke-width="4"/>
<line x1="55" y1="105" x2="125" y2="105" stroke="#087e70" stroke-width="3" marker-end="url(#f9-akis-ok)"/><line x1="220" y1="105" x2="290" y2="105" stroke="#087e70" stroke-width="3" marker-end="url(#f9-akis-ok)"/>
<line x1="95" y1="78" x2="95" y2="132" stroke="#c35a1b" stroke-width="2"/><line x1="250" y1="87" x2="250" y2="123" stroke="#c35a1b" stroke-width="2"/>
<text x="52" y="37" font-size="14">Geniş kesit: v küçük, p büyük</text><text x="214" y="176" font-size="14">Dar kesit: v büyük, p küçük</text></svg><figcaption>Yatay akışta kesit daraldığında akış hızı artar, basınç azalır.</figcaption></figure>`;

const halCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="420" height="235" viewBox="0 0 420 235" role="img" aria-label="Isıtma eğrisi ve hâl değişimi sırasında sıcaklık platosu">
<defs><marker id="f9-hal-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#263238"/></marker></defs>
<line x1="50" y1="190" x2="385" y2="190" stroke="#263238" stroke-width="2" marker-end="url(#f9-hal-ok)"/><line x1="50" y1="190" x2="50" y2="25" stroke="#263238" stroke-width="2" marker-end="url(#f9-hal-ok)"/>
<polyline points="60,170 115,140 165,140 220,95 270,95 335,45" fill="none" stroke="#c35a1b" stroke-width="4"/>
<text x="18" y="30" font-size="14">T</text><text x="389" y="195" font-size="14">Q</text><text x="91" y="132" font-size="12">erime</text><text x="228" y="87" font-size="12">kaynama</text><text x="63" y="218" font-size="12">Isı verildikçe sıcaklık</text></svg><figcaption>Saf maddede hâl değişimi sürerken verilen ısı, sıcaklığı değil hâli değiştirir.</figcaption></figure>`;

const isiAktarimCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="600" height="190" viewBox="0 0 600 190" role="img" aria-label="Isının iletim, taşınım ve ışınımla aktarımı">
<defs><marker id="f9-isi-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#c35a1b"/></marker></defs>
<text x="35" y="25" font-size="14">İletim</text><rect x="24" y="48" width="150" height="70" rx="6" fill="#eceff1" stroke="#607d8b" stroke-width="2"/><circle cx="42" cy="83" r="10" fill="#ef6c00"/><line x1="55" y1="83" x2="144" y2="83" stroke="#c35a1b" stroke-width="3" marker-end="url(#f9-isi-ok)"/><text x="26" y="145" font-size="12">Temasla tanecik aktarımı</text>
<text x="222" y="25" font-size="14">Taşınım</text><rect x="210" y="48" width="150" height="70" rx="6" fill="#e1f5fe" stroke="#607d8b" stroke-width="2"/><path d="M255 103 C230 63 310 55 315 91" fill="none" stroke="#c35a1b" stroke-width="3" marker-end="url(#f9-isi-ok)"/><text x="211" y="145" font-size="12">Akışkanın toplu hareketi</text>
<text x="410" y="25" font-size="14">Işınım</text><circle cx="455" cy="82" r="23" fill="#ffca28"/><path d="M485 63 Q520 82 485 101 M500 52 Q550 82 500 112" fill="none" stroke="#c35a1b" stroke-width="3" marker-end="url(#f9-isi-ok)"/><text x="397" y="145" font-size="12">Elektromanyetik dalgalar</text></svg><figcaption>Isı; iletim, taşınım veya ışınımla aktarılabilir.</figcaption></figure>`;

const olustur = (ilk: number, son: number, konu: string, cevap: string): CevapSayfasi => {
  const sayfalar = aralik(ilk, son);
  return {
    slug: `sayfa-${ilk}-${son}`,
    sayfalar,
    guncelleme: G,
    konu,
    giris: `9. sınıf Fizik ders kitabı ${konu} konu özeti ve etkinlik cevapları.`,
    konuOzeti: [konu],
    etkinlikler: [{
      tur: 'Ders kitabı çalışmaları',
      baslik: konu,
      sayfa: ilk,
      sorular: [{
        no: 'Etkinlikler',
        soru: `${konu} ile ilgili kavram, model ve değerlendirme soruları`,
        cevap,
        ornekCevap: true,
      }],
    }],
  };
};

export const fizik9Temalari: CevapSayfasi[][] = [
  [
    olustur(
      12,
      14,
      'Üniteye Giriş ve Laboratuvar Güvenliği',
      'Laboratuvar çalışmalarında deney yönergeleri izlenir; koruyucu gözlük ve uygun kişisel koruyucu donanım kullanılır. Kimyasallar tadılmaz ve doğrudan koklanmaz; elektrikli düzenekler öğretmen gözetiminde kurulur. Kırık cam, dökülme veya yaralanma durumunda çalışmaya ara verilip öğretmene haber verilir. Fizik bilimi doğa olaylarını gözlem, ölçüm ve deneyle inceler; sonuçlar kanıta dayalı biçimde açıklanır.',
    ),
    olustur(
      15,
      19,
      'Fizik Biliminin Diğer Disiplinlerle İlişkisi',
      '<ol><li>Uzay Ajansında astronomi, fizik, matematik, mühendislik, bilgisayar bilimi, malzeme bilimi ve biyoloji uzmanları birlikte çalışabilir. Örnek meslekler: uzay mühendisi, fizikçi, astronom, yazılım geliştirici ve biyolog.</li><li>Konu eşleştirmeleri: ısı ve madde etkileşimi—fizik ve kimya; hücre ve organeller—biyoloji; asit-baz özellikleri—kimya; elektrik enerjisinin harekete dönüşmesi—fizik; periyodik tablo—kimya; genetik ve kalıtım—biyoloji.</li><li>Akustik salon tasarımında sesin yansıması ve yayılması için fizik; eğim, görüş ve yapı güvenliği için matematik, mimarlık ve inşaat mühendisliği kullanılır. Aydınlatma ve kandil isi sorunlarının çözümünde optik, elektrik-elektronik, kimya ve koruma-restorasyon bilgileri de katkı sağlar.</li><li>Teleskop ve gezegen yörüngeleri astronomi-fizik; mikroskop görüntülemesi biyoloji-optik; telli çalgılarda ses ve tel gerilimi fizik-akustik ve müzik alanlarının ortak konusudur. Benzer başka örnek: tıbbi görüntüleme, fizik ile tıp ve biyolojiyi buluşturur.</li></ol>',
    ),
    olustur(
      20,
      22,
      'Fizik Biliminin Uygulamaları',
      '<ol><li>Elektrikli yılan balığının elektrik üretimi hücre zarındaki iyon hareketleriyle oluşur; biyoloji ve elektrik-elektromanyetizma bilgisinden birlikte yararlanılır.</li><li>Fizik; madde, enerji, hareket ve etkileşimleri gözlem, ölçüm ve deneyle inceleyen bilim dalıdır.</li><li>Gökkuşağı ışığın su damlacıklarında kırılıp renklere ayrılmasıyla oluşur (optik). Kaykaycının hareketi mekanik; GPS elektromanyetik dalgalar ve zaman ölçümü; LED ise yarı iletkenlerin elektriksel ve optik özellikleriyle açıklanır.</li><li>Heykelin devrilmeden durması mekanik ve dengeyle; biyonik uzuvlar biyomekanik, elektriksel sinyaller, sensörler, malzeme bilimi ve robotikle ilişkilidir. Tablodaki heykel yapımı için fizik yanında sanat ve mühendislik; biyonik uzuv için fizik, biyoloji ve sağlık bilimleri yazılabilir.</li></ol>',
    ),
    olustur(
      23,
      25,
      'Fiziğin Alt Dallarını Görsellerle Eşleştirme',
      '<ol><li>Görsel gruplama için geçerli bir örnek: (1,16) mekanik; (2,9) yüksek enerji/plazma; (3,5) termodinamik; (4,14) atom fiziği; (6,10) elektromanyetizma; (7,12) katı hâl fiziği; (8,13) optik; (11,15) nükleer fizik. Görselleri sınıflandırırken seçilen ortak özellik açıkça belirtilmelidir.</li><li>Grup-alt dal eşleştirmesi: Optik 1; Atom fiziği 4; Nükleer fizik 7; Elektromanyetizma 5; Mekanik 2; Katı hâl fiziği 6; Termodinamik 3; Yüksek enerji ve plazma fiziği 8.</li><li>Terim eşleştirmesi: Radyasyon—nükleer fizik; ısı iletimi—termodinamik; kutup ışıkları—yüksek enerji ve plazma fiziği; hareket—mekanik; elektron dizilimi—atom fiziği; kristal yapı—katı hâl fiziği; mıknatıs—elektromanyetizma; ışık—optik; hücre—biyoloji (fizik alt dalı değildir). Örnekler sırasıyla radyoterapi, yalıtım, kutup ışıkları, bisikletin hareketi, atom spektrumu, yarı iletken, pusula, prizma ve hücre görüntülemedir.</li></ol>',
    ),
    olustur(
      26,
      29,
      'Fizik Biliminin Alt Dalları ve Uygulamaları',
      'Mekanik hareket, kuvvet ve dengeyi; elektromanyetizma elektrik yükü, akım ve manyetizmayı; termodinamik ısı, sıcaklık ve enerji aktarımını; optik ışığı inceler. Katı hâl fiziği kristal ve malzeme özelliklerine, atom fiziği atom ve elektron düzenine, nükleer fizik çekirdeğe, yüksek enerji ve plazma fiziği parçacıklara ve plazmaya odaklanır. Örnek eşleştirmeler: bisiklet—mekanik; pusula—elektromanyetizma; yalıtım—termodinamik; prizma—optik; yarı iletken çip—katı hâl; elektron dizilimi—atom fiziği; çekirdek tepkimesi—nükleer fizik; kutup ışıkları—plazma fiziği.',
    ),
    olustur(
      30,
      35,
      'Fizik Bilimine Yön Verenler ve Kariyer',
      'Hazini’nin ölçüm ve ispatı vurgulaması, bilimsel iddiaların gözlem ve ölçümle desteklenmesi gerektiğini gösterir. Newton’un önceki bilim insanlarına atıf yapması, bilimin birikimli ve ortak bir çalışma olduğunu anlatır. Faraday örneği merak, öz öğrenme ve deneysel çalışmanın önemini; matematiksel ifade eksikliği ise farklı becerilerin bilimsel üretimi tamamladığını gösterir. Bilim insanları soruları kanıta dayalı inceler, yöntemlerini paylaşır ve sonuçlarını yeni veriler ışığında gözden geçirir. Açık uçlu biyografi ve kariyer tablolarında araştırılan kişinin eğitimi, çalışmaları, etkisi ve kullanılan fizik alanı güvenilir kaynaklarla gerekçelendirilmelidir.',
    ),
    olustur(
      36,
      44,
      'Fizik Alanında Kariyer Keşfi',
      '<ol><li>CERN’de parçacık fiziği ve temel kuvvetler araştırılır; Büyük Hadron Çarpıştırıcısı parçacıkları yüksek enerjilerde çarpıştırır. Örnek araştırma soruları: Cezeri’nin makinelerindeki hareket ilkeleri hızlandırıcı sistemlerinde nerede kullanılır? Tesla’nın elektromanyetizma çalışmaları hızlandırıcı mıknatıslarıyla nasıl ilişkilidir? Curie’nin radyoaktivite araştırmaları parçacık dedektörlerinin tasarımına nasıl katkı sağlar?</li><li>Kurum eşleştirmeleri: TÜBİTAK—araştırma desteği ve Ar-Ge; TENMAK—enerji, nükleer teknoloji ve maden; MTA—yer bilimleri ve maden; TUA—Türkiye uzay çalışmaları; ASELSAN—savunma elektroniği ve sağlık teknolojileri; CERN—parçacık fiziği; NASA ve ESA—uzay araştırmaları. Bu kurumlarda fizikçiler farklı mühendislik, bilgisayar, kimya ve biyoloji uzmanlarıyla ekip çalışması yapar.</li><li>5. Alıştırma örnekleri: Selma—fizik, matematik, jeofizik veya afet yönetimi; Kandilli Rasathanesi, MTA ya da TÜBİTAK’ta araştırma. Halil—biyomedikal/elektrik-elektronik/makine mühendisliği veya medikal fizik; hastane, ASELSAN, TENMAK ya da TÜBİTAK. Dila—fizik, kimya, biyoloji, astronomi/uzay bilimleri veya bilgisayar bilimi; TÜBİTAK, TUA, ESA/NASA ya da üniversite araştırma merkezi. Doruk—fizik, astronomi ve uzay bilimleri/kozmoloji; TUA, TÜBİTAK, ESA/NASA veya üniversite. Bunlar örnek tercihlerdir; gerekçe öğrencinin ilgi alanıyla ilişkilendirilmelidir.</li><li>Fizik mezunları akademi ve eğitim, bilgi teknolojileri/veri bilimi, medikal fizik, enerji, uzay, savunma ve malzeme alanlarında çalışabilir. Kariyer seçimi için gereken bölüm ve lisansüstü eğitim, temel beceriler, çalışma ortamı ve toplumsal katkı araştırılır. Ünite özeti: fizik çok sayıda disiplin ve meslekle etkileşim içindedir; bilimsel kariyerler merak, kanıt, iş birliği ve sürekli öğrenme gerektirir.</li></ol>',
    ),
    olustur(
      45,
      49,
      'Fizik Bilimi ve Kariyer Keşfi Ünitesi Değerlendirmesi',
      '<ol><li>Örnek disiplin ilişkileri: kasların hareketi biyoloji ve mekanikle; vücudun enerji üretimi kimya ve termodinamikle; denge ve kaldıraç fiziğin mekaniği ile açıklanır. Fizik, madde ve enerjiyi ve bunların etkileşimlerini gözlem, ölçüm ve deneyle inceleyen bilimdir.</li><li>a) B) Nükleer fizik, verilen dere akışı (mekanik), teleskop (optik), ateş (termodinamik) ve pusula (elektromanyetizma) örnekleri arasında yoktur. b) Termometre—termodinamik; aynada görüntü—optik; bisiklet—mekanik; mıknatısla toplu iğnenin çekilmesi—elektromanyetizma. c) ABS; tekerlek hareketi, sürtünme ve frenleme bakımından mekanikle, sensör ve elektronik kontrol bakımından elektrik-elektronik/elektromanyetizma ile açıklanır.</li><li>a) İbnü’l Heysem için uygun nitelikler sorgulayan ve şüpheci olmaktır; savlarını gözlem ve delillerle sınamış, görme olayını ışığın cisimden göze ulaşmasıyla açıklayarak optiğin gelişmesine katkı sağlamıştır. b-c) Örnek: Faraday kendi kendini eğitmiş ve deneylerini sürdürmüştür; bu deneysel yaklaşım elektromanyetizma bilgisinin gelişmesini ve elektrik motoru/jeneratör gibi teknolojilerin temelini desteklemiştir. Açık uçlu soruda bilim insanı ve etkisi için gerekçe sunulmalıdır.</li><li>a) TÜBİTAK, ASELSAN, TENMAK ve CERN’de fizikçiler; mühendisler, teknisyenler, yazılım ve sağlık uzmanlarıyla birlikte çalışır. Örnek merak soruları: MR cihazında manyetik alan nasıl görüntü oluşturur? Bir enerji teknolojisinin verimi ve çevresel etkisi nasıl ölçülür? b) Sempozyum soruları araştırma yöntemi, gerekli eğitim, ekip çalışması ve teknolojinin toplumsal etkisi üzerine kurulabilir. c) Örnek kariyer: elektrik-elektronik mühendisliği; devre, elektromanyetizma ve enerji dönüşümü bilgisini kullanır, güvenli ve verimli teknolojiler geliştirir.</li></ol>',
    ),
  ],
  [
    olustur(
      50,
      53,
      'Kuvvet ve Hareket Ünitesine Giriş',
      'Bir fiziksel nicelik sayı ve birimle ifade edilir. Niceliğin temel ya da türetilmiş, skaler ya da vektörel olması ölçme ve hareketi açıklarken hangi bilgilerin gerektiğini belirler. Bir hareketi tanımlamak için referans noktası seçilir; yön içeren konum ve yer değiştirme gibi nicelikler yön belirtilerek yazılır.',
    ),
    olustur(
      54,
      63,
      'Kuvvet ve Hareket - Temel, Türetilmiş, Skaler ve Vektörel Nicelikler',
      'Temel nicelikler başka niceliklerle tanımlanmadan ölçülür; uzunluk, kütle ve zaman bunlara örnektir. Türetilmiş nicelikler temel niceliklerden elde edilir; sürat, hız ve kuvvet uygun birimlerle ifade edilir. Skaler niceliklerin yalnızca büyüklüğü, vektörel niceliklerin büyüklük ve yönü vardır. Yol ve sürat skaler; yer değiştirme, hız ve kuvvet vektöreldir. Ölçümlerde niceliğin türü, birimi ve gerekliyse yönü açıkça belirtilir.',
    ),
    olustur(
      64,
      85,
      'Vektörler ve Vektörlerin Toplanması',
      `Vektörler okla gösterilir; okun uzunluğu büyüklüğü, ucu yönü belirtir. Aynı doğrultu ve yöndeki vektörler toplanır, zıt yöndekiler çıkarılır ve bileşkenin yönü büyük vektörün yönündedir. Farklı doğrultulardaki vektörler uç uca ekleme veya paralelkenar yöntemiyle toplanabilir. Bileşke vektör başlangıç noktasından son noktaya çizilir. ${vektorCizim}`,
    ),
    olustur(
      86,
      91,
      'Doğadaki Temel Kuvvetler',
      'Doğadaki dört temel etkileşim kütle çekim, elektromanyetik, güçlü nükleer ve zayıf nükleer kuvvettir. Kütle çekim büyük ölçekli gök cisimlerinin hareketinde; elektromanyetik kuvvet elektrik, manyetizma ve atomların bağlarında etkilidir. Güçlü nükleer kuvvet çekirdeği bir arada tutar; zayıf nükleer kuvvet bazı radyoaktif bozunmalarda rol oynar. Kuvvetler etki uzaklığı ve etki ettikleri parçacıklar bakımından karşılaştırılır.',
    ),
    olustur(
      92,
      104,
      'Hareketin Temel Kavramları',
      'Konum seçilen referans noktasına göre belirlenir. Alınan yol toplam gidilen mesafe, yer değiştirme başlangıç ve bitiş konumlarını birleştiren yönlü değişimdir. Ortalama sürat toplam yolun geçen zamana; ortalama hız yer değiştirmenin zamana oranıdır. İvme hızdaki değişimin zamana oranıdır. Hareket anlatımında referans noktası seçimi önemlidir; sürat ve hız birbirinin yerine kullanılmaz.',
    ),
    olustur(
      105,
      116,
      'Hareket Türleri ve Konum-Zaman Grafiği',
      `Öteleme hareketinde cisim yer değiştirir, dönme hareketinde bir eksen çevresinde döner, titreşim hareketinde denge konumu çevresinde tekrarlı salınım yapar. Bir cisim aynı anda birden fazla hareket türü gösterebilir. Konum-zaman grafiğinin eğimi hızı verir; yatay çizgi durmayı, sabit eğimli doğru sabit hızlı hareketi gösterir. ${hareketCizim}`,
    ),
    olustur(
      117,
      129,
      'Kuvvet ve Hareket Ünitesi Ölçme ve Değerlendirme',
      '<ol><li><b>Fiziksel nicelikler.</b> a) Kütle ve uzunluk temel; hacim, ağırlık, hız/sürat, yoğunluk, enerji ve kuvvet türetilmiştir. Türetilmiş nicelikler temel niceliklerle tanımlanır. b) Temel nicelikler birbirinden bağımsızdır; örnek: yemek pişirme süresi (zaman) ve malzeme kütlesi. Hacim ve sürat türetilmiş nicelik örnekleridir. c) Doğrudan ölçülebilme tek başına sınıflandırma ölçütü değildir; türetilmiş bir nicelik de ölçüm aracıyla ölçülebilir, tanımı yine temel niceliklere dayanır. ç) Kütle skalerdir ve 5 kg+2 kg=7 kg olur; çantanın konumunu bulmak için yön ve yer değiştirme de gerekir. d) Skaler: kütle, hacim, uzunluk/yol, sürat, yoğunluk, enerji. Vektörel: ağırlık, hız, kuvvet, konum/yer değiştirme. e) C; kuvvet ve ağırlığın SI birimi newtondur (N).</li><li><b>Güzergâh ve birimler.</b> a) Kara yolu uzunluğu alınan yoldur (skaler); kuş uçuşu uzaklık başlangıçtan varışa yönlü yer değiştirme olarak ele alınır (vektörel). b) Yol uzunluğu ve ortalama sürat toplam yolculuk süresini kestirmeye, yer değiştirme ve ortalama hız ise varış yönü ve doğrudan uzaklığı değerlendirmeye yarar. c) SI birimleri ortak kullanmak sonuçları karşılaştırılabilir ve tekrarlanabilir kılar. ç) Örnek: temel nicelik zaman saniye (s); türetilmiş nicelik sürat metre/saniye (m/s). Trabzon-Erzurum yakıtı: 262 km×8 L/100 km=20,96 L, yaklaşık 21 L.</li><li><b>SI nicelikleri etkinliği.</b> a) Uzunluk—temel; sıcaklık—temel; hız—türetilmiş; zaman—temel; kuvvet—türetilmiş; elektrik akımı—temel; alan—türetilmiş. b) Örnek: hız=uzunluk/zaman; kuvvet=kütle×ivme. c) Kütle ve uzunluk gibi temel nicelikler seçilen birim sistemiyle tanımlanır; türetilmiş niceliklerin birimleri bunlardan elde edilir.</li><li><b>Hareket eden araç.</b> A başlangıçta B noktasına göre 45 m batıdadır; konumu −45 m (doğu pozitif seçilirse). A-B ortalama hız büyüklüğü 45 m/3 s=15 m/s. B-C yer değiştirmesi 105−45=60 m doğu; B-D yer değiştirmesi 180−45=135 m doğu.</li><li><b>Rafting botu.</b> Akıntı 50 N akıntı yönünde. a) Sporcular 70 N aynı yönde kürek çekerse net kuvvet 120 N akıntı yönündedir. b) 70 N akıntıya karşı çekişte net kuvvet 20 N akıntıya karşıdır. c) Botu akıntıya göre dengede tutmak için 50 N ters yönde kuvvet gerekir; net kuvvet sıfır olur.</li><li><b>Amortisör etiketi.</b> I: kütle, II: hacim, III: yoğunluk, IV: ağırlık. Temel: kütle; türetilmiş: hacim, yoğunluk ve ağırlık. Skaler: kütle, hacim, yoğunluk; vektörel: ağırlık. SI dönüşümleri: 100 g=0,100 kg; 11,8 cm³=1,18×10⁻⁵ m³; 8,47 g/cm³=8470 kg/m³; 1250 N zaten SI birimindedir. Birim dönüştürülürken sayısal değer de aynı fiziksel büyüklüğü koruyacak biçimde değiştirilir.</li><li><b>Temel kuvvetler.</b> Düşen elma—kütle çekim; pusula iğnesi—elektromanyetik; uranyumun radyoaktif bozunması—zayıf nükleer; çekirdeğin kararlılığı—güçlü nükleer kuvvet. a) Yüklü parçacıklar arasındaki elektromanyetik kuvvet itme de çekme de gösterebilir. b) Yalnız çekici olan kütle çekim kuvvetidir. c) I: elektromanyetik ve güçlü nükleer; II: zayıf nükleer; III: elektromanyetik; IV: kütle çekim.</li><li><b>Hareket türleri.</b> Tren—öteleme; lunapark gondolu—salınım; duvara tırmanan örümcek—öteleme; helikopter pervanesi—dönme; bisiklet tekerleği—dönme ve ilerlerken öteleme. Bilimsel adları sırasıyla öteleme, titreşim/salınım ve dönme hareketidir.</li><li><b>Koşucular.</b> A’nın KLMNP doğrusal yolu 2r; B’nin yarım çember yolu πr olduğundan aynı 4t sürede B daha uzun yol alır ve ortalama sürati daha büyüktür. İkisi de K’den P’ye aynı 2r yer değiştirmeyi aynı sürede yaptığı için ortalama hızları eşittir. İlk eşit zaman aralığında A r/2, B πr/4 kadar yol alır; πr/4>r/2 olduğundan başlangıç aralığındaki ortalama sürat B için büyüktür. Aynı süratle aynı KLMNP yolunda koşarlarsa ikisinin yolu ve süresi aynı olur; berabere bitirirler.</li><li><b>Ali ve Kadir.</b> Kare aralığı 3 m. Ali’nin aldığı toplam yol (6+3+2+3)×3=42 m; Kadir’in yolu (3+2+6+3)×3=42 m. Yer değiştirmeleri: Ali 10 kare=30 m, Kadir 9 kare=27 m. B-C ve D-E aralıklarında Ali 9 m’yi 3 s’de aldığı için her ikisinde de ortalama sürat ve hız büyüklüğü 3 m/s’dir. Toplam süreler 14 s: ortalama süratler ikisi için de 3 m/s; ortalama hız büyüklükleri Ali 30/14≈2,14 m/s, Kadir 27/14≈1,93 m/s. Test yanıtı E (I ve III). Doğru genellemeler: aynı yer değiştirmede süre artarsa hız büyüklüğü azalır; hızın büyüklüğü sürate eşittir; konum vektörü referans noktasına bağlıdır; ortalama hız büyüklüğü ortalama sürate eşitse yol ve yer değiştirme büyüklükleri eşittir; hız sabitse ivme sıfırdır. “Aynı sürede alınan yol arttıkça sürat azalır” yanlıştır.</li><li><b>Temel kuvvetleri ayırt etme.</b> Grup 1—kütle çekim; grup 2—elektromanyetik; grup 3—güçlü nükleer; grup 4—zayıf nükleer kuvvet.</li><li><b>Satranç taşlarının hareketi.</b> Kare başına 3 m. Filin yolu 6√2 kare, yer değiştirmesi 6 kare (18√2 m ve 18 m). Kalenin yolu 16 kare, yer değiştirmesi 4 kare (48 m ve 12 m). Atın yolu 3√5 kare, yer değiştirmesi √5 kare (9√5 m ve 3√5 m). Süreler eşitse ortalama sürat sırası kale&gt;fil&gt;at; ortalama hız büyüklüğü sırası fil&gt;kale&gt;at. Her taşın hamlesi için net vektörler sırasıyla fil: B2→B8, kale: H8→D8, at: E5→G4 olarak çizilir.</li></ol>',
    ),
  ],
  [
    olustur(
      130,
      132,
      'Akışkanlar Ünitesine Giriş',
      'Sıvı ve gazlar akışkan olarak adlandırılır; bulundukları kabın şeklini alır ve temas ettikleri yüzeylere basınç uygular. Basınç, kaldırma kuvveti ve akış ilkeleri günlük yaşamda barajlar, araçlar, hava olayları ve ölçüm düzeneklerini açıklamak için kullanılır. Bir problemi incelerken akışkanın türü, yoğunluğu, derinlik ve hareket koşulları belirtilir.',
    ),
    olustur(
      133,
      144,
      'Akışkanlar - Basınç',
      'Basınç, yüzeye dik kuvvetin yüzey alanına oranıdır: P=F/A. Aynı kuvvette temas alanı küçüldükçe basınç artar; katılarda basınç kuvvetin büyüklüğüne ve temas alanına bağlıdır. Basıncın SI birimi paskaldır (Pa). Basınç hesabında kuvvetin yüzeye dik bileşeni ve alan birimleri kullanılır; kuvvet ile basınç aynı nicelik değildir.',
    ),
    olustur(
      145,
      160,
      'Sıvılarda Basınç',
      `Durgun sıvılardaki basınç derinlik, sıvı yoğunluğu ve yer çekimi ivmesine bağlıdır: p=ρgh. Aynı sıvıda aynı derinlikte basınç eşittir ve kabın biçimine bağlı değildir. Sıvı basıncı temas ettiği yüzeylere her yönde etki eder; kapalı sıvılara uygulanan basınç Pascal ilkesiyle iletilir. ${basinCizim}`,
    ),
    olustur(
      161,
      168,
      'Açık Hava Basıncı',
      'Atmosferin ağırlığı yeryüzüne açık hava basıncı uygular. Hava yoğunluğu ve üzerimizdeki hava sütunu yükseklikle azaldığından açık hava basıncı yükselti arttıkça genellikle düşer. Barometre basıncı ölçer; pipet ve vantuz gibi uygulamalarda basınç farkı etkili olur. Bir sıvının yükselmesi yalnızca “çekilmesiyle” açıklanmaz; açık hava basıncı ile sıvı içindeki basınç farkı birlikte değerlendirilir.',
    ),
    olustur(
      169,
      184,
      'Kaldırma Kuvveti',
      `Sıvı veya gaz içindeki cisme, akışkanın alt ve üst yüzeylerine uyguladığı basınç kuvvetleri farkından dolayı yukarı yönlü kaldırma kuvveti etki eder. Arşimet ilkesine göre kaldırma kuvvetinin büyüklüğü cismin yer değiştirdiği akışkanın ağırlığına eşittir: Fₖ=ρakışkan·g·Vbatan. Cismin ağırlığı ile kaldırma kuvveti karşılaştırılarak batma, askıda kalma veya yüzme durumu açıklanır. ${kaldirmaCizim}`,
    ),
    olustur(
      185,
      195,
      'Bernoulli İlkesi',
      `İdeal ve kararlı akışta akışkanın sürati arttığında statik basıncı azalır; yatay borunun dar kesitinde akış daha hızlıdır. Bu ilke atomizer, püskürtücü ve yelken gibi düzeneklerde basınç farkını açıklamaya yardımcı olur. Gerçek akışlarda sürtünme ve akış koşulları da hesaba katılır. ${bernoulliCizim}`,
    ),
    olustur(
      196,
      205,
      'Akışkanlar Ünitesi Ölçme ve Değerlendirme',
      '<ol><li><b>Katı basıncı.</b> a) D) I, II ve V. Basınç P=G/A; ağırlık, temas alanı ve ağırlığı etkileyen g önemlidir. b) Prizmanın ağırlığı G sabit kalır. 1. yüzey 2A ise P₁=G/(2A); 2. yüzey 6A ise P₂=G/(6A)=P₁/3; 3. yüzey 4A ise P₃=G/(4A)=P₁/2. Her yönde zemine iletilen normal kuvvet G’dir. Alan büyüdükçe basınç azalır.</li><li><b>Sıvı basıncı.</b> a) D) Yoğunluk, derinlik ve yer çekimi ivmesi (I, II, IV). b) Dikey depo yükseltilip tamamen dolu tutulursa taban basıncı değişmez; aynı sıvı ve derinlikte kap şekli/yüksekliği değil, sıvı sütununun derinliği belirleyicidir. c) Su azaldıkça derinlik ve taban basıncı azalır. ç) Daha yoğun sıvı daha büyük, daha az yoğun sıvı daha küçük basınç oluşturur. d) Yayla daha yüksek olduğunda g azıcık küçülür; aynı sıvı derinliğinde basınç az da olsa düşer. e) p=ρgh. Basınç yoğunluk, derinlik ve g ile doğru orantılıdır; kabın kesit alanına ve biçimine bağlı değildir.</li><li><b>Sıvı basıncının günlük yaşamdaki kullanımı.</b> Örnekler: hidrolik fren, hidrolik kriko/lift, hidrolik pres ve su deposu. Seçilen düzenek açıklanırken kapalı sıvıya uygulanan basıncın sıvı boyunca iletilmesi (Pascal ilkesi) anlatılır; kaynak güvenilirliği, verinin kaynağı ve sunumun anlaşılır olması kontrol ölçütleridir.</li><li><b>Açık hava basıncı.</b> a) Kürelerin içindeki hava boşaltılınca iç basınç azalır; dış atmosfer basıncı yarım küreleri birbirine bastırdığı için atlar ayıramaz. Hipotez: iç-dış basınç farkı büyüdükçe küreleri ayırmak için gereken kuvvet artar. b) Benzerlik: ikisi de akışkan basıncıdır ve yüzeylere her yönde etki eder. Fark: sıvı basıncı ρgh ile sıvı yoğunluğu ve derinliğe; atmosfer basıncı hava sütununa ve yükseltiye bağlıdır, yükseldikçe azalır. c) Hava basınç uygular; basınç yükseklikle değişir; basınç farkı akış ve kuvvet doğurur. ç) E) Mıknatısın demiri çekmesi açık hava basıncıyla açıklanmaz.</li><li><b>Yüzen gemi ve tuzluluk.</b> a) Daha yoğun/tuzlu suda gemi daha az batar; seviyeler üstten alta K, L, M, N, P, R olarak verilmiş ve Ege için M işaretlenmiştir. Buna göre Kızıldeniz K, Akdeniz L, Ege M, Marmara P, Karadeniz R; N kullanılmayan ara seviyedir. b) Aynı ağırlık için batmış hacim arttıkça kaldırma kuvveti artar; yoğun su aynı kaldırma kuvvetini daha küçük batmış hacimle sağlar. c) Aynı batmış hacimde tuzluluk ve yoğunluk arttıkça kaldırma kuvveti artar. Yüzen gemi dengesinde kaldırma kuvveti her denizde geminin ağırlığına eşittir; geminin batmış hacmi değişerek dengeyi sağlar. ç) g, Karadeniz’de yaklaşık 9,80’den Akdeniz’de 9,79 m/s²’ye azalmıştır. Enlem ve Dünya’nın dönmesi/şekli gibi konum farkları g’yi değiştirir. d) Fₖ=ρsıvı·g·Vbatmış: sıvı yoğunluğu, yer çekimi ivmesi ve yer değiştiren sıvı hacmi.</li><li><b>Su altı aracı.</b> a) Araca etki eden kaldırma kuvveti, yer değiştirdiği sıvının ağırlığına eşittir; denge durumunda ağırlıkla karşılaştırılır. b) Suyun uyguladığı yukarı yönlü kaldırma kuvveti aracın su içindeki görünen ağırlığını azaltır: Ggörünür=G−Fₖ. c) Arşimet ilkesi: Fₖ=ρsıvı·g·Vyer değiştiren. Sıvı basıncı p=ρgh’dir. İkisi de yoğunluk ve g’ye bağlıdır; kaldırma kuvveti basıncın derinlikle değişmesinden doğan net kuvvettir ve batan hacme de bağlıdır. d-e) Cismin alt yüzeyindeki basınç kuvveti üst yüzeydekinden büyük olduğundan bileşke yukarı yönlüdür. Basınç kuvvetleri yüzey alanına ve basınca bağlıdır; kaldırma kuvveti bu kuvvetlerin farkıdır.</li><li><b>Yelken ve Bernoulli.</b> a) Evet; dışbükey taraftaki daha hızlı akış daha düşük basınca, içbükey taraftaki daha yavaş akış daha yüksek basınca yol açar. b) Poster ilişkiyi doğru kuruyor: akış hızı artarken basınç azalır. c) Günlük örnekler: atomizer, parfüm püskürtücü, rüzgârda şemsiyenin ters dönmesi ve kanat profili. ç) İlk dört ifade ideal akış yaklaşımında uygundur; beşinci ifade kuvveti aşırı basitleştiriyor. Daha doğru anlatım: iki taraftaki basınç farkı yelkene bir bileşke kuvvet uygular; bu kuvvetin tekne doğrultusundaki bileşeni tekneyi ilerletir.</li></ol>',
    ),
  ],
  [
    olustur(
      206,
      209,
      'Enerji Ünitesine Giriş',
      'Enerji farklı biçimlerde bulunur ve bir sistemden diğerine aktarılabilir ya da biçim değiştirebilir. Isı, sıcaklık ve iç enerji ilişkili fakat farklı kavramlardır: sıcaklık taneciklerin ortalama kinetik enerjisiyle ilişkilidir; ısı sıcaklık farkı nedeniyle aktarılan enerjidir. Enerji dönüşümleri incelenirken sistem ve çevre sınırı açıkça belirlenir.',
    ),
    olustur(
      210,
      218,
      'Enerji - İç Enerji, Isı ve Sıcaklık',
      'İç enerji, taneciklerin mikroskobik kinetik ve potansiyel enerjilerinin toplamıdır. Sıcaklık taneciklerin ortalama kinetik enerjisiyle ilişkilidir; ısı ise sıcaklık farkı nedeniyle aktarılan enerjidir. Isı alan ve veren maddelerin iç enerjileri değişebilir. Aynı sıcaklıktaki iki cismin iç enerjileri madde miktarı ve türü farklıysa eşit olmak zorunda değildir.',
    ),
    olustur(
      219,
      225,
      'Öz Isı, Isı Sığası ve Termometreler',
      'Sıcaklık değişimi için alınan ya da verilen ısı Q=m·c·ΔT bağıntısıyla hesaplanır. Öz ısı c birim kütlenin sıcaklığını bir derece değiştirmek için gereken ısıdır; ısı sığası C=m·c cismin tamamı için geçerlidir. Termometreler sıcaklığa bağlı bir özelliğin değişimini ölçer ve uygun ölçeğe göre kalibre edilir. Hesaplamalarda kütle, sıcaklık farkı ve ısı birimleri tutarlı olmalıdır.',
    ),
    olustur(
      226,
      235,
      'Hâl Değişimi',
      `Saf bir madde sabit basınç altında hâl değiştirirken aldığı veya verdiği ısı sıcaklığı değiştirmek yerine tanecikler arası potansiyel enerjiyi değiştirir. Hâl değişiminde Q=m·L bağıntısı kullanılır; L özgül hâl değiştirme ısısıdır. Isıtma eğrisindeki yatay bölümler erime veya kaynama sürecini gösterir. ${halCizim}`,
    ),
    olustur(
      236,
      246,
      'Isıl Denge ve Isı Aktarım Yolları',
      `Isıl temas hâlindeki cisimler aynı sıcaklığa ulaşıncaya kadar enerji aktarır; yalıtılmış sistemde alınan ve verilen ısıların toplamı sıfırdır. İletim, taneciklerin doğrudan etkileşimiyle; taşınım, sıvı veya gazın toplu hareketiyle; ışınım, elektromanyetik dalgalarla gerçekleşir. Işınım için maddesel ortam gerekmez. ${isiAktarimCizim}`,
    ),
    olustur(
      247,
      254,
      'Isı İletim Hızı',
      'Bir maddeden iletimle geçen ısı miktarı; maddenin ısı iletkenliğine, kesit alanına ve iki yüzey arasındaki sıcaklık farkına bağlı olarak artar; kalınlık ve aktarım süresiyle ilişkilendirilerek hesaplanır. Yalıtım malzemeleri ısı aktarımını yavaşlatır. Malzemeler karşılaştırılırken kalınlık, alan ve sıcaklık farkı sabit tutulmalı; iletkenlik katsayısının birimi doğru kullanılmalıdır.',
    ),
    olustur(
      255,
      264,
      'Enerji Ünitesi Ölçme ve Değerlendirme',
      '<ol><li><b>Isı, sıcaklık ve iç enerji.</b> a) Isıtılan suyun sıcaklığı ve iç enerjisi artar; soğutulan suyun sıcaklığı ve iç enerjisi azalır. b) Sıcak suda taneciklerin ortalama kinetik enerjisi daha büyüktür; akış ve tanecik hareketleri mürekkebin daha hızlı dağılmasına yol açar. c) I yanlış: “ısısı azalır” yerine iç enerjisinin azaldığı söylenir; II ve III doğrudur. Yanıt D.</li><li><b>Hâl değişimi ve basınç.</b> a) İlk düzeneğin karşılaştırmaları kütle (150 g/300 g buz) ve madde türünü (buz/tereyağı) değiştirir; hâl değiştirme ısısı kütleye ve maddeye bağlıdır. b) Isıtıcı gücü sabit olduğundan buz için 150 g→4 dk ve 300 g→8 dk; 500 g buz yaklaşık 13⅓ dk sürer. Tereyağı için 150 g→3 dk olduğundan 800 g yaklaşık 16 dk sürer. c) Basınç değişimi hâl değiştirme sıcaklığını etkiler; basınç azalınca suyun kaynama sıcaklığı düşer. Etki yönü erime/donma için maddenin özelliğine bağlıdır (buzun erime noktası örneğinde basınç azalınca erime sıcaklığı yükselir). ç) Antifriz ve alkol-glikoz karışımı suyun donma sıcaklığını düşürür; böylece sıvı daha düşük sıcaklıkta donar.</li><li><b>K maddesinin ısıtma eğrisi.</b> a) Erime sıcaklığı 60 °C’dir. b) Erime platosu 400–800 cal aralığıdır; tamamen eritmek için 400 cal gerekir. c) Kütle 100 g’dan 200 g’a çıkınca aynı sıcaklık değişimleri için gereken ısı ve plato uzunluğu iki katına çıkar; hâl değişim sıcaklıkları aynı kalır. ç) Saflık değişince erime/kaynama sıcaklıkları değişebilir; saf olmayan maddelerde hâl değişimi tek bir sıcaklıkta değil aralıkta gerçekleşebilir.</li><li><b>Benmari ve ısıl denge.</b> a) Çikolatanın erime sıcaklığı 35 °C; tabloda sıcaklığının 2–3,5 dakika boyunca 35 °C’de sabit kalması erimeyi gösterir. b) B) 4,5 dakikadan sonra; su ve çikolata aynı sıcaklıktadır. c) Isıl denge sıcaklığı 41 °C’dir (4,5 ve 5. dakikada ikisi de 41 °C). ç) Yalıtılmış kabul edilen sistemde suyun verdiği ısı büyüklükçe çikolatanın aldığı ısıya eşittir. d) 45 °C son sıcaklık için suyun kütlesi veya başlangıç sıcaklığı artırılmalı, çikolata kütlesi azaltılmalıdır. e) Boşluklar: farklı; büyük; küçük; sıcaklık; denge sıcaklığı; aynı; ısıl denge.</li><li><b>Öz ısı ve ısıtma.</b> a) X için ΔT=4800/(100×3,2)=15 °C, son sıcaklık 40 °C. Y için ΔT=4800/(100×4,8)=10 °C, son sıcaklık 30 °C. b) X’in öz ısısı daha küçük olduğu için aynı koşullarda sıcaklığı daha hızlı değişir; Y’nin sıcaklığı daha yavaş değişir ve soğuma süresi daha uzundur.</li><li><b>Temas yüzeyleri.</b> K, L ve M temas alanları sırasıyla 3a², 5a² ve 10a²’dir. Isı aktarım hızı alanla arttığı için dengeye ulaşma süresi t₁&gt;t₂&gt;t₃ (K teması en uzun, M en kısa) olur. Özdeş cisimler ve yalıtılmış koşulda temas yüzeyi yalnızca dengeye ulaşma süresini değiştirir; son sıcaklıklar eşittir: T₁=T₂=T₃.</li><li><b>Isı aktarım yolları.</b> İletim: II (ısı yalıtımı kötü ayakkabıyla zeminden ısı kaybı) ve VI (sıcak çaydan cam fincana, sonra ele). Taşınım: IV (fanın taşıdığı sıcak hava) ve VIII (ısınan havanın yükselmesi). Işınım: I (bulutların gece yeryüzünden ışınımla ısı kaybını azaltması), III (parlak battaniyenin kızılötesi ışınımı yansıtması), V (Güneş’in odayı ısıtması), VII (Güneş ışınımının cildi ısıtması). Sınıflandırmada doğrudan temas, akışkan hareketi ve elektromanyetik dalgayla aktarım ölçüt alınır.</li><li><b>Sera gazları ve iklim grafikleri.</b> a) Grafiklerde atmosferik CO₂ miktarı ile küresel ortalama sıcaklık zamanla birlikte artar; bu birlikte değişim olası ilişkiyi gösterir ancak tek başına nedenselliği kanıtlamaz. b) Türkiye grafiğinde özellikle enerji ve sanayi kaynaklı salımların artması, küresel CO₂ grafiğindeki yükseliş ve küresel sıcaklık grafiğindeki artış öğrencinin çıkarımını destekler.</li><li><b>Isıl denge deneyi.</b> a) Su kısmen donup kısmen sıvı kaldığı için denge sıcaklığı 0 °C’dir. Demirin sıcaklığı değişmediğinden ilk sıcaklığı da 0 °C; alüminyum ısındığı için başlangıçta 0 °C’nin altındadır, su ise 0 °C’den sıcaktır. Sıralama: Tsu&gt;Tdemir&gt;Talüminyum. b) Isı sıcak sudan demire ve alüminyuma; demirden de daha soğuk alüminyuma aktarılır. Donan suyun hâl değişiminde açığa çıkan enerji de dengeye katkı sağlar. c) Termos yalıtılmış olduğundan dışarıyla net enerji alışverişi yoktur; sonunda tüm maddeler 0 °C’de ısıl dengededir.</li><li><b>Bardak ve ısı iletim hızı.</b> a) Camın ısı iletkenliği kartondan büyük olduğundan el, aynı sıcaklıktaki camdan ısıyı daha hızlı alır ve cam daha sıcakmış gibi hissedilir. b) Karton kötü iletkendir; çaydan çevreye ısı aktarımını yavaşlatır, bu yüzden çay daha uzun süre sıcak kalır. c) İç içe karton bardak ve kapak yalıtım/temasla ısı kaybını azaltır; kışın daha büyük sıcaklık farkı soğumayı hızlandırır; çorbayı geniş tabağa dökmek yüzey alanını artırıp daha hızlı soğutur. Bu örneklerde malzemenin iletkenliği, yüzey alanı, sıcaklık farkı ve yalıtım etkilidir.</li></ol>',
    ),
  ],
];
