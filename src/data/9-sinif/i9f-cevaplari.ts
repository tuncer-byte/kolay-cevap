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
      15,
      21,
      'Fizik Bilimi',
      'Fizik; madde, enerji, hareket ve bunların etkileşimlerini gözlem ve deneylerle inceleyen temel bilimdir. Fiziksel modeller karmaşık olayları açıklamak ve sınanabilir öngörülerde bulunmak için kullanılır; yeni kanıtlar modelin geliştirilmesini gerektirebilir. Ölçüm sonuçları sayı ve birimle ifade edilir. Deneylerde güvenlik kurallarına uyulur, ölçüm aracı doğru seçilir ve belirsizlikler göz önünde bulundurulur.',
    ),
    olustur(
      22,
      28,
      'Fiziğin Alt Dalları',
      'Mekanik hareket ve kuvvetleri; elektromanyetizma elektrik ve manyetik olayları; optik ışığın davranışını; termodinamik ısı, sıcaklık ve enerji dönüşümlerini inceler. Atom ve nükleer fizik atom altı yapı ve çekirdeğe, katı hâl fiziği malzemelerin özelliklerine, yüksek enerji ve plazma fiziği temel parçacıklara ve iyonlaşmış gazlara odaklanır. Gerçek yaşam problemleri birden fazla fizik alt dalının bilgisini gerektirebilir.',
    ),
    olustur(
      29,
      35,
      'Fizik Bilimine Yön Verenler',
      'Fizik biliminin gelişimi farklı dönem ve kültürlerdeki gözlem, matematiksel açıklama, deney ve teknoloji birikimiyle ilerlemiştir. Bilim insanlarının çalışmaları önceki bilgileri kullanır, yeni sorular ortaya çıkarır ve deneyle sınanabilir açıklamalar üretir. Bilimsel sonuçlar kişisel görüşten çok kanıt ve akıl yürütmeyle değerlendirilir; bilim tarihi tek bir kişinin veya toplumun katkısına indirgenemez.',
    ),
    olustur(
      36,
      49,
      'Fizik Alanında Kariyer ve 1. Ünite Değerlendirmesi',
      'Fizik bilgisi mühendislik, enerji, sağlık teknolojileri, haberleşme, uzay, malzeme bilimi ve eğitim gibi alanlarda kullanılır. Bir kariyer araştırmasında mesleğin fizik bilgisiyle ilişkisi, gereken eğitim ve beceriler ile toplumdaki katkısı güvenilir kaynaklardan incelenir. Değerlendirme sorularında fizik alt dalı, araştırma yöntemi ve uygulama alanı arasında doğru bağ kurulur; örnekler gerekçeleriyle açıklanır.',
    ),
  ],
  [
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
      'Sorularda nicelikler önce skaler-vektörel olarak sınıflandırılır; vektör işlemlerinde yön ve ölçek korunur. Yol ile yer değiştirme, sürat ile hız ayrımı yapılır. Hareket grafiğinde eğim ve eksenlerin anlamı okunur; hesaplamalarda birimler aynı sisteme çevrilir. Temel kuvvetler etki alanı ve örnekleriyle eşleştirilir. Çizimlerde referans noktası, yön oku, vektör adı ve uygun ölçek gösterilmelidir.',
    ),
  ],
  [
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
      205,
      'Bernoulli İlkesi ve Akışkanlar Ünitesi Değerlendirmesi',
      `İdeal, sıkıştırılamaz ve kararlı akışta aynı akım çizgisi boyunca basınç, kinetik enerji ve çekim potansiyel enerjisinin toplamı sabittir. Yatay boruda kesit daralınca akış hızı artar, statik basınç azalır. Bu ilişki atomizer ve bazı ölçüm düzenekleri gibi uygulamaları açıklar; her gerçek akışta kayıplar ve akış koşulları da değerlendirilmelidir. ${bernoulliCizim}`,
    ),
  ],
  [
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
      263,
      'Enerji Ünitesi Ölçme ve Değerlendirme',
      'Isı-sıcaklık sorularında aktarılan enerji ile cismin sıcaklığı ayırt edilir. Sıcaklık değişiminde Q=m·c·ΔT, hâl değişiminde Q=m·L kullanılır; aynı süreçte birden fazla aşama varsa her aşamanın ısısı ayrı hesaplanıp toplanır. Isıl denge sorularında enerji korunumu uygulanır. İletim, taşınım ve ışınım örnekleri aktarım mekanizmasına göre sınıflandırılır; grafiklerde plato ve eğimli bölümlerin anlamı açıklanır.',
    ),
  ],
];
