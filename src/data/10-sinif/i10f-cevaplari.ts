import type { CevapSayfasi } from '../types';

const G = '2026-12-06';
const aralik = (ilk: number, son: number) => Array.from({ length: son - ilk + 1 }, (_, i) => ilk + i);

const hareketGrafigi = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="520" height="210" viewBox="0 0 520 210" role="img" aria-label="Sabit hızlı hareket için konum-zaman ve hız-zaman grafikleri">
<defs><marker id="f10-hareket-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#263238"/></marker></defs>
<line x1="45" y1="165" x2="235" y2="165" stroke="#263238" stroke-width="2" marker-end="url(#f10-hareket-ok)"/><line x1="45" y1="165" x2="45" y2="35" stroke="#263238" stroke-width="2" marker-end="url(#f10-hareket-ok)"/><line x1="58" y1="151" x2="205" y2="59" stroke="#087e70" stroke-width="3"/><text x="50" y="28" font-size="13">x</text><text x="238" y="170" font-size="13">t</text><text x="70" y="190" font-size="12">x-t: eğim = v</text>
<line x1="290" y1="165" x2="480" y2="165" stroke="#263238" stroke-width="2" marker-end="url(#f10-hareket-ok)"/><line x1="290" y1="165" x2="290" y2="35" stroke="#263238" stroke-width="2" marker-end="url(#f10-hareket-ok)"/><line x1="305" y1="88" x2="455" y2="88" stroke="#c35a1b" stroke-width="3"/><text x="295" y="28" font-size="13">v</text><text x="483" y="170" font-size="13">t</text><text x="322" y="190" font-size="12">v-t: alan = Δx</text></svg><figcaption>Grafiklerin eksenleri ve eğim/alan ilişkisi hareketi yorumlamaya yardımcı olur.</figcaption></figure>`;

const isGrafik = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="360" height="220" viewBox="0 0 360 220" role="img" aria-label="Kuvvet-yer değiştirme grafiğinin altında kalan alan yapılan işi verir">
<defs><marker id="f10-is-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#263238"/></marker></defs>
<line x1="55" y1="175" x2="315" y2="175" stroke="#263238" stroke-width="2" marker-end="url(#f10-is-ok)"/><line x1="55" y1="175" x2="55" y2="30" stroke="#263238" stroke-width="2" marker-end="url(#f10-is-ok)"/>
<path d="M60 155 L260 65 L260 175 L60 175 Z" fill="#b2dfdb" opacity=".8"/><line x1="60" y1="155" x2="260" y2="65" stroke="#087e70" stroke-width="4"/><text x="320" y="180" font-size="14">x</text><text x="43" y="25" font-size="14">F</text><text x="105" y="145" font-size="14">Alan = W</text><text x="81" y="202" font-size="12">F-x grafiği</text></svg><figcaption>Kuvvet yer değiştirmeyle aynı yöndeyse grafik altında kalan alan işi verir.</figcaption></figure>`;

const devreCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="520" height="210" viewBox="0 0 520 210" role="img" aria-label="İki direnç için seri ve paralel devre şemaları">
<text x="48" y="24" font-size="14">Seri bağlama</text><path d="M38 52 H95 l10 -12 16 24 16 -24 16 24 10 -12 H225 V130 H38 Z" fill="none" stroke="#455a64" stroke-width="3"/><circle cx="127" cy="52" r="13" fill="#fff3cd" stroke="#8d6e63" stroke-width="2"/><circle cx="184" cy="52" r="13" fill="#fff3cd" stroke="#8d6e63" stroke-width="2"/><line x1="54" y1="112" x2="54" y2="145" stroke="#c35a1b" stroke-width="3"/><line x1="65" y1="118" x2="65" y2="139" stroke="#c35a1b" stroke-width="2"/><text x="81" y="165" font-size="12">Rₑş = R₁ + R₂</text>
<text x="300" y="24" font-size="14">Paralel bağlama</text><path d="M292 52 H470 V145 H292 Z M292 52 V90 H335 l10 -12 16 24 16 -24 16 24 10 -12 H470 M292 145 V108 H335 l10 -12 16 24 16 -24 16 24 10 -12 H470" fill="none" stroke="#455a64" stroke-width="3"/><circle cx="380" cy="52" r="13" fill="#fff3cd" stroke="#8d6e63" stroke-width="2"/><circle cx="380" cy="145" r="13" fill="#fff3cd" stroke="#8d6e63" stroke-width="2"/><line x1="307" y1="42" x2="307" y2="72" stroke="#c35a1b" stroke-width="3"/><line x1="318" y1="48" x2="318" y2="66" stroke="#c35a1b" stroke-width="2"/><text x="329" y="180" font-size="12">1/Rₑş = 1/R₁ + 1/R₂</text></svg><figcaption>Seri devrede akım aynı, paralel kollarda gerilim aynıdır.</figcaption></figure>`;

const dalgaCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="420" height="220" viewBox="0 0 420 220" role="img" aria-label="Enine dalgada genlik ve dalga boyu">
<defs><marker id="f10-dalga-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#c35a1b"/></marker></defs>
<line x1="28" y1="115" x2="395" y2="115" stroke="#90a4ae" stroke-width="1.5"/><path d="M35 115 C65 35 95 35 125 115 S185 195 215 115 S275 35 305 115 S365 195 395 115" fill="none" stroke="#087e70" stroke-width="4"/>
<line x1="65" y1="115" x2="65" y2="48" stroke="#c35a1b" stroke-width="2" marker-end="url(#f10-dalga-ok)"/><text x="70" y="75" font-size="14">A</text>
<line x1="65" y1="28" x2="185" y2="28" stroke="#c35a1b" stroke-width="2" marker-end="url(#f10-dalga-ok)"/><line x1="185" y1="28" x2="65" y2="28" stroke="#c35a1b" stroke-width="2" marker-end="url(#f10-dalga-ok)"/><text x="113" y="20" font-size="14">λ</text><text x="32" y="211" font-size="12">Bir tam dalga boyu: ardışık iki tepe arası</text></svg><figcaption>Genlik denge konumundan uzaklık, dalga boyu ardışık eş fazlı noktalar arası uzaklıktır.</figcaption></figure>`;

const rezonansCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="360" height="220" viewBox="0 0 360 220" role="img" aria-label="Zorlayıcı frekans doğal frekansa yaklaşınca rezonans genliğinin artması">
<defs><marker id="f10-rezonans-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#263238"/></marker></defs>
<line x1="50" y1="175" x2="318" y2="175" stroke="#263238" stroke-width="2" marker-end="url(#f10-rezonans-ok)"/><line x1="50" y1="175" x2="50" y2="28" stroke="#263238" stroke-width="2" marker-end="url(#f10-rezonans-ok)"/>
<path d="M58 162 C115 159 137 148 157 105 C170 76 176 38 187 38 C199 38 205 78 219 112 C238 151 264 160 307 163" fill="none" stroke="#c35a1b" stroke-width="4"/><line x1="187" y1="38" x2="187" y2="175" stroke="#90a4ae" stroke-width="2" stroke-dasharray="5 5"/><text x="19" y="25" font-size="13">A</text><text x="322" y="180" font-size="13">f</text><text x="151" y="198" font-size="12">f₀: doğal frekans</text></svg><figcaption>Zorlayıcı frekans doğal frekansa yaklaştığında titreşim genliği büyür.</figcaption></figure>`;

const olustur = (ilk: number, son: number, konu: string, cevap: string): CevapSayfasi => {
  const sayfalar = aralik(ilk, son);
  return {
    slug: `sayfa-${ilk}-${son}`,
    sayfalar,
    guncelleme: G,
    konu,
    giris: `10. sınıf Fizik ders kitabı ${konu} konu özeti ve etkinlik cevapları.`,
    konuOzeti: [konu],
    etkinlikler: [{
      tur: 'Ders kitabı çalışmaları',
      baslik: konu,
      sayfa: ilk,
      sorular: [{
        no: 'Etkinlikler',
        soru: `${konu} ile ilgili kavram, grafik ve hesaplama soruları`,
        cevap,
        ornekCevap: true,
      }],
    }],
  };
};

export const fizik10Temalari: CevapSayfasi[][] = [
  [
    olustur(
      16,
      32,
      'Kuvvet ve Hareket - Sabit Hızlı Hareket',
      `Sabit hızlı doğrusal harekette eşit zaman aralıklarında eşit yer değiştirmeler gerçekleşir; hızın büyüklüğü ve yönü değişmez. Konum bağıntısı x=x₀+vt biçimindedir. Konum-zaman grafiğinin eğimi hızı, hız-zaman grafiğinin altında kalan alan yer değiştirmeyi verir. Başlangıç konumu, referans noktası ve seçilen pozitif yön belirtilmeden hareket grafiği eksiksiz yorumlanamaz. ${hareketGrafigi}`,
    ),
    olustur(
      33,
      42,
      'İvme ve Hız Değişimi',
      'İvme, hızdaki değişimin geçen zamana oranıdır: a=Δv/Δt. Hız ve ivme aynı yöndeyse sürat artar; zıt yöndeyse sürat azalır. İvmenin işareti seçilen koordinat yönüne bağlıdır; negatif ivme her zaman yavaşlama anlamına gelmez. Hız-zaman grafiğinin eğimi ivmeyi verir. Hesaplamalarda hız, zaman ve yön bilgisi tutarlı kullanılır.',
    ),
    olustur(
      43,
      59,
      'Bir Boyutta Sabit İvmeli Hareket',
      'Sabit ivmeli harekette hız zamana göre doğrusal değişir. Temel bağıntılar v=v₀+at, Δx=v₀t+(1/2)at² ve v²=v₀²+2aΔx biçimindedir. Hareket yönü pozitif seçilirse hız ve ivme işaretleri bu seçime göre yazılır. Hız-zaman grafiğinin eğimi ivme, alanı yer değiştirmedir; konum-zaman grafiğinin eğimi anlık hızı verir. Verilenler ve istenen nicelik belirlenip uygun bağıntı seçilir.',
    ),
    olustur(
      60,
      71,
      'Kuvvet ve Hareket Ünitesi Ölçme ve Değerlendirme',
      'Grafik ve hesaplama sorularında başlangıç konumu, hız, ivme, zaman aralığı ve pozitif yön önce belirlenir. Sabit hızlı ve sabit ivmeli hareket ayrıştırılır; hız-zaman grafiğinde eğim ivmeyi, alan yer değiştirmeyi verir. Aynı yöndeki hız ve ivme sürati artırırken zıt yöndekiler azaltır. Sonuçlar birimleriyle yazılır ve işaretlerin seçilen eksene göre anlamı kontrol edilir.',
    ),
  ],
  [
    olustur(
      76,
      92,
      'Enerji - İş ve Kuvvet-Yer Değiştirme Grafiği',
      `Bir kuvvetin yaptığı iş, kuvvetin yer değiştirme doğrultusundaki bileşeni ile yer değiştirmenin çarpımıdır: W=F·d·cosθ. Kuvvet ile hareket aynı yöndeyse iş pozitif, zıt yöndeyse negatiftir; dik kuvvet iş yapmaz. Sabit kuvvette F-x grafiğinin altında kalan işaretli alan işi verir. ${isGrafik}`,
    ),
    olustur(
      93,
      108,
      'İş, Enerji ve Güç Arasındaki İlişki',
      'İş, enerji aktarımını; enerji iş yapabilme kapasitesini; güç ise iş yapma veya enerji aktarma hızını ifade eder. Ortalama güç P=W/t bağıntısıyla bulunur. Net iş cismin kinetik enerjisindeki değişime eşittir: Wnet=ΔEₖ. Bir cisme daha kısa sürede aynı işi yapan sistemin gücü daha büyüktür. Hesaplamalarda joule ve saniye kullanılır; böylece güç watt çıkar.',
    ),
    olustur(
      109,
      119,
      'Enerji Biçimleri ve Dönüşümleri',
      'Enerji; kinetik, çekim potansiyel, esneklik potansiyel, kimyasal, elektrik, ışık, ses ve ısıl enerji gibi biçimlerde bulunabilir. Enerji dönüşümünde toplam enerji korunur; bir biçim azalırken başka biçimler artabilir. Gerçek sistemlerde enerjinin bir kısmı çevreye ısıl enerji veya ses olarak aktarılabilir, bu nedenle yararlı enerji oranı azalır. Dönüşüm şemalarında başlangıç, aktarım ve son enerji biçimleri oklarla gösterilir.',
    ),
    olustur(
      120,
      136,
      'Mekanik Enerji',
      'Mekanik enerji, kinetik enerji ile potansiyel enerjinin toplamıdır. Kinetik enerji Eₖ=(1/2)mv², yer çekimi potansiyel enerjisi seçilen referans düzeyine göre Eₚ=mgh bağıntısıyla hesaplanır. Sürtünmenin ihmal edildiği sistemlerde mekanik enerji korunur; sürtünme varsa mekanik enerjinin bir bölümü iç enerjiye dönüşür. Referans düzeyi belirtilmeli ve enerji değişimleri sistem sınırları içinde izlenmelidir.',
    ),
    olustur(
      137,
      152,
      'Enerji Kaynakları',
      'Enerji kaynakları yenilenebilir ve yenilenemeyen olarak sınıflandırılabilir. Güneş, rüzgâr, su, jeotermal ve biyokütle kaynakları yenilenebilir; kömür, petrol, doğal gaz ve nükleer yakıtlar sınırlı rezervlere dayalı kaynaklardır. Kaynak seçimi verim, güvenilirlik, maliyet, coğrafi koşullar ve çevresel etkilerle değerlendirilir. Enerji dönüşümünde hiçbir kaynak etkisiz değildir; yaşam döngüsü, emisyon ve atıklar birlikte incelenir.',
    ),
    olustur(
      153,
      161,
      'Enerji Ünitesi Ölçme ve Değerlendirme',
      'İş, enerji ve güç sorularında kuvvetin yer değiştirme doğrultusundaki bileşeni kullanılır; grafiklerde iş alanla bulunur. Kinetik ve potansiyel enerji hesaplarında hızın karesi, kütle ve referans yüksekliği doğru uygulanır. Enerji korunumu, sistem sınırı ve sürtünme koşuluna göre değerlendirilir. Enerji kaynakları karşılaştırmalarında üretim kapasitesi kadar çevresel etki ve süreklilik de dikkate alınır.',
    ),
  ],
  [
    olustur(
      166,
      174,
      'Elektrik - Basit Elektrik Devreleri',
      'Basit devrede üreteç, iletken kablolar, anahtar ve alıcılar kapalı bir yol oluşturur. Anahtar açıkken devre tamamlanmadığı için kararlı akım oluşmaz; kapalı devrede enerji aktarımı gerçekleşir. Devre şemalarında pilin uzun çizgisi pozitif kutbu, kısa çizgisi negatif kutbu gösterir; lamba ve direnç sembolleri standart biçimde çizilir. Gerçek bağlantının şeması hazırlanırken her elemanın iki ucu ve akım yolu izlenebilir olmalıdır.',
    ),
    olustur(
      175,
      188,
      'Elektrik Akımı ve Ohm Yasası',
      'Elektrik akımı, bir kesitten birim zamanda geçen net yük miktarıdır: I=Δq/Δt. Akımın yönü geleneksel olarak pozitif yüklerin hareket yönü kabul edilir; metal iletkende elektronların hareketi bunun tersidir. Ohm yasasına uyan iletkende sıcaklık ve fiziksel koşullar sabitken gerilim akımla doğru orantılıdır: V=IR. Direnç R=V/I ile belirlenir ve birimi ohmdur. Gerilim ve akım ölçerler devreye sırasıyla paralel ve seri bağlanır.',
    ),
    olustur(
      189,
      207,
      'Dirençlerin Seri ve Paralel Bağlanması',
      `Seri bağlı dirençlerden aynı akım geçer ve eşdeğer direnç Rₑş=R₁+R₂+… olur. Paralel kollardaki gerilim aynıdır; eşdeğer direnç için 1/Rₑş=1/R₁+1/R₂+… bağıntısı kullanılır. Özdeş dirençler paralel bağlandığında eşdeğer direnç tek bir direncinkinden küçüktür. Devre çözümünde önce bağlantı türü belirlenir, sonra eşdeğer direnç ve akım/gerilim değerleri bulunur. ${devreCizim}`,
    ),
    olustur(
      208,
      215,
      'Üreteçlerin Bağlanması',
      'İdeal özdeş üreteçler seri ve aynı yönde bağlandığında elektromotor kuvvetleri toplanır; ters yönde bağlanmış üreteçlerin etkileri birbirini azaltabilir. Özdeş üreteçlerin paralel bağlanması ideal durumda gerilimi artırmaz, fakat akım sağlama süresini ve kapasiteyi etkileyebilir. Farklı gerilimli üreteçler doğrudan paralel bağlanmamalıdır. Bağlantı şemasında kutuplar ve devredeki etkin gerilim açıkça gösterilir.',
    ),
    olustur(
      216,
      234,
      'Elektrik Güvenliği, Topraklama ve Ünite Değerlendirmesi',
      'Elektrik çarpması ve yangın riskini azaltmak için hasarlı kablolar kullanılmamalı, elektrikli araçlara ıslak elle dokunulmamalı ve devreler enerjisizken kurulmalıdır. Topraklama, yalıtım hatasında kaçak akımın güvenli yoldan toprağa iletilmesine yardımcı olur; kaçak akım koruma düzenekleri tehlikeli akımı kesebilir. Devre sorularında seri-paralel bağlantılar, ölçü aletlerinin yeri ve üreteç kutupları doğru çizilir. Gerçek elektrik tesisatına müdahale yetkili kişilerce yapılmalıdır.',
    ),
  ],
  [
    olustur(
      240,
      248,
      'Dalgalar - Periyodik Hareketler',
      'Periyodik hareket eşit zaman aralıklarıyla kendini tekrar eder. Bir tam titreşim için geçen süre periyot T, bir saniyedeki titreşim sayısı frekans f olarak tanımlanır ve f=1/T bağıntısı geçerlidir. Genlik denge konumundan en büyük uzaklıktır. Basit sarkaç ve yay-kütle sistemi periyodik harekete örnek olabilir; periyot sistemin özelliklerine ve koşullara bağlıdır.',
    ),
    olustur(
      249,
      257,
      'Dalgaların Temel Kavramları',
      `Dalga, enerji ve momentum aktarırken ortam taneciklerinin kalıcı olarak taşınmasını gerektirmez. Genlik A, dalga boyu λ, periyot T ve frekans f dalgayı tanımlayan büyüklüklerdir. Dalga sürati v=λf bağıntısıyla bulunur; aynı ortamda sürat değişmiyorsa frekans arttığında dalga boyu azalır. ${dalgaCizim}`,
    ),
    olustur(
      258,
      265,
      'Dalgaların Sınıflandırılması',
      'Mekanik dalgalar yayılmak için maddesel ortama ihtiyaç duyar; elektromanyetik dalgalar boşlukta da yayılabilir. Enine dalgalarda titreşim yönü yayılma yönüne dik, boyuna dalgalarda paraleldir. Su yüzeyi dalgalarında enine ve boyuna özellikler birlikte görülebilir. Dalgalar ayrıca atma veya periyodik ve yayılma ortamına göre farklı biçimlerde sınıflandırılır; sınıflandırmada titreşim ve yayılma yönü belirtilir.',
    ),
    olustur(
      266,
      274,
      'Dalgaların Yayılma Süratini Etkileyen Etmenler',
      'Dalga sürati kaynağın titreşim sıklığından çok yayıldığı ortamın özelliklerine bağlıdır. Gerilmiş bir telde sürat gerilme kuvveti ve birim uzunluk başına kütleyle; ses dalgalarında ortamın esnekliği, yoğunluğu ve sıcaklığıyla değişebilir. Ortam sınırında frekans kaynak tarafından belirlendiği için sabit kalırken sürat değişirse dalga boyu değişir. Karşılaştırmalarda aynı dalganın hangi ortamda ve hangi koşulda yayıldığı belirtilir.',
    ),
    olustur(
      275,
      289,
      'Su Dalgalarında Yansıma ve Kırılma',
      'Su dalgaları bir engele çarptığında yansır; yansıma açısı gelme açısına eşittir ve açılar normale göre ölçülür. Dalgalar derin ve sığ bölgeler arasında geçerken süratleri değiştiği için yönleri kırılabilir; frekans değişmeden kaldığından dalga boyu da süratle birlikte değişir. Dalga cephesinin sınırı farklı zamanlarda geçmesi yön değişimini açıklar. Çizimlerde normal, gelme-yansıma doğrultuları ve ortam sınırı gösterilmelidir.',
    ),
    olustur(
      290,
      305,
      'Rezonans ve Deprem',
      `Rezonans, dışarıdan uygulanan periyodik etkinin frekansı sistemin doğal frekansına yaklaştığında titreşim genliğinin büyümesidir. Deprem dalgalarının frekansı ile yapıların doğal frekansı arasındaki ilişki hasarı etkileyebilir; zemin özellikleri de sarsıntıyı değiştirebilir. Güvenli tasarımda yapı-zemin etkileşimi, malzeme ve sönüm dikkate alınır. ${rezonansCizim}`,
    ),
    olustur(
      306,
      315,
      'Dalgalar Ünitesi Ölçme ve Değerlendirme',
      'Dalga sorularında genlik, dalga boyu, periyot, frekans ve sürat doğru tanımlanır; v=λf ve f=1/T bağıntıları birimleriyle uygulanır. Yansıma-kırılma çizimlerinde normal, ortam sınırı ve dalga cephesi belirtilir. Rezonans, her titreşimin aşırı büyümesi değil, zorlayıcı ve doğal frekansların yakınlaşmasıyla genliğin artmasıdır. Deprem güvenliğiyle ilgili öneriler bilimsel zemin ve yapı verilerine dayanmalıdır.',
    ),
  ],
];
