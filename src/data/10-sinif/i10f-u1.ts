import type { CevapSayfasi } from '../types';
import { hareketGrafigi, olustur, soruSayfasi } from './i10f-ortak';

export const sayfalar: CevapSayfasi[] = [
    olustur(
      12,
      15,
      'Kuvvet ve Hareket Ünitesine Giriş',
      'Hareket, cismin konumunun seçilen referans noktasına göre zamanla değişmesidir. Hareketi incelerken başlangıç konumu, zaman aralığı, yön ve etki eden kuvvetler belirlenir. Sürat alınan yolun zamana oranı, hız yer değiştirmenin zamana oranıdır; ivme hız değişimini açıklar. Gerçek yaşam örneklerinde bu nicelikler birimleriyle ifade edilir.',
    ),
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
    soruSayfasi(22, 'Sabit hızlı hareket', [
      { no: '1.1a', soru: 'Karşılıklı hareket eden bisikletlilerin 0–5 s hız-zaman grafikleri', cevap: 'K’nın hızı +5 m/s, L’nin hızı −6 m/s’tir; ikisi için de hız-zaman grafiği 0–5 s boyunca bu sabit değerlerde yatay doğrudur.' },
      { no: '1.1b', soru: 'Bisikletliler 8. saniyede ne kadar uzaktadır?', cevap: 'Karşılaşma anından sonra aralarındaki uzaklık, (5+6)·8=88 m olur.' },
      { no: '1.1c', soru: '0–8 s konum-zaman grafikleri', cevap: 'Başlangıç konumları sıfır alınırsa xK=5t ve xL=−6t; doğrular sırasıyla (0,0)–(8,40) ve (0,0)–(8,−48) noktalarından geçer.' },
      { no: '1.1ç', soru: 'L’nin 5 saniyede aldığı yolu K kaç saniyede alır?', cevap: 'L 5·6=30 m alır. K’nın sürati 5 m/s olduğundan bu yolu 30/5=6 s’de alır.' },
    ]),
    soruSayfasi(23, 'Konum, yer değiştirme ve hız', [
      { no: '1.2a', soru: 'Grafiğe göre (0–30) s ve (20–30) s yer değiştirmeleri', cevap: 'Grafikte konum 0 s’de 0 m, 20 s’de 80 m, 30 s’de 120 m’dir. Yer değiştirmeler sırasıyla 120 m ve 40 m olur.' },
      { no: '1.2b', soru: 'Sporcunun sürati ve hızının büyüklüğü', cevap: 'Konum-zaman grafiğinin eğimi (120−0)/30=4 m/s’dir. Hareket tek yönde olduğundan sürat ve hız büyüklüğü 4 m/s olur.' },
    ]),
    soruSayfasi(25, 'Sabit hızlı hareket grafikleri', [
      { no: '1.4a', soru: 'Ada ile Tuna’dan hangisinin sürati büyüktür?', cevap: 'Ada 8 m’yi 2 s’de, Tuna 2 m’yi 1 s’de alır. Ada 4 m/s, Tuna 2 m/s süratle hareket eder; daha hızlı olan Ada’dır.' },
      { no: '1.4b', soru: 'İki saniyelik aralıklardaki yer değiştirmeler', cevap: 'Ada’nın (0–2), (2–4), (4–6), (6–8) s aralıklarındaki yer değiştirmeleri 8’er m; Tuna’nınki 4’er m’dir.' },
      { no: '1.4c', soru: '0–8 s konum-zaman grafikleri', cevap: 'Başlangıç konumları sıfırsa Ada için x=4t (son konum 32 m), Tuna için x=2t (son konum 16 m); her ikisi de doğrusal artar.' },
      { no: '1.4ç', soru: '0–8 s hız-zaman grafikleri', cevap: 'Ada için 4 m/s, Tuna için 2 m/s değerlerinde yatay doğrular çizilir.' },
    ]),
    soruSayfasi(26, 'Alınan yol ve ortalama hız', [
      { no: '1.5a', soru: 'Mete’nin yolculuk boyunca aldığı toplam yol', cevap: '800+2380+400=3580 m.' },
      { no: '1.5b', soru: 'Mete’nin ortalama hızını bulmak için gereken nicelikler', cevap: 'Toplam yer değiştirme (büyüklük ve yönüyle) ile bu yer değiştirme için geçen toplam süre gerekir; ortalama hız yer değiştirme/zamandır.' },
      { no: '1.5c', soru: 'Otobüsün iki durak arasındaki sürati', cevap: 'Otobüs 2380 m’yi 07:24:30–07:30:10 arasındaki 340 s’de almıştır. Sürati 2380/340=7 m/s’dir.' },
    ]),
    soruSayfasi(29, 'Hareket çalışma yaprağı', [
      { no: '1a', soru: 'Ayla ve Burak ne zaman karşılaşır?', cevap: 'Birbirlerine yaklaşma süratleri 5+7=12 m/s olduğundan karşılaşma süresi 480/12=40 s’dir.' },
      { no: '1b', soru: 'Karşılaşma anına kadar konum-zaman grafikleri', cevap: 'K noktası x=0, L noktası x=480 m seçilirse Ayla için x=5t, Burak için x=480−7t (0≤t≤40 s); doğrular (0,0)–(40,200) ve (0,480)–(40,200) noktalarını birleştirir.' },
      { no: '2a', soru: 'Koşu bandı üzerindeki bir noktanın 0–240 s aldığı yol', cevap: 'İlk 120 s’de 3·120=360 m, sonraki 120 s’de 6·120=720 m; toplam 1080 m.' },
      { no: '2b', soru: 'Sporcunun 120–240 s aralığındaki yer değiştirmesi', cevap: 'Sporcu bandın aynı noktasında kaldığından zemin referansına göre bantla birlikte 6·120=720 m yer değiştirir.' },
    ]),
    soruSayfasi(30, 'Hareket çalışma yaprağı', [
      { no: '3a', soru: 'Konum-zaman ve hız-zaman grafikleri', cevap: 'Veriler x=10+10t bağıntısını verir. Konum-zaman grafiği (0,10) noktasından başlayan eğimi 10 m/s olan doğru; hız-zaman grafiği 10 m/s’de yatay doğrudur.' },
      { no: '3b', soru: '2–5 s aralığında alınan yol', cevap: 'x(5)−x(2)=60−30=30 m.' },
      { no: '3c', soru: 'Sabit hızlı harekette konum-zaman grafiğinin özelliği', cevap: 'Eğim sabittir; grafik doğrusal bir doğru olur.' },
      { no: '3ç', soru: 'Aracın 6. saniyedeki konumu', cevap: 'x=10+10·6=70 m.' },
    ]),
    soruSayfasi(31, 'Hareket çalışma yaprağı', [
      { no: '4a', soru: 'Kılıç balığının 0–14 s toplam yer değiştirmesi ve aldığı yol', cevap: 'Tüm aralıklar aynı yönde olduğundan toplam yer değiştirme ve alınan yol 45+46+112+96+44=343 m’dir.' },
      { no: '4b', soru: 'Kılıç balığının konum-zaman grafiği için noktalar', cevap: 'Grafik (0,0), (3,45), (5,91), (9,203), (12,299), (14,343) noktalarından geçer; aralıklarda doğrusal birleştirilir.' },
      { no: '4c', soru: '5–9 s aralığındaki hız büyüklüğü ve sürat', cevap: 'Bu aralıkta 112 m yer değiştirme 4 s sürer; hız büyüklüğü ve sürat 112/4=28 m/s’dir.' },
      { no: '4d', soru: 'Zaman aralıklarına göre olası su sıcaklıkları', cevap: 'Ortalama süratler sırasıyla 15, 23, 28, 32 ve 22 m/s’dir. Tablodaki aralıklara göre olası sıcaklıklar sırasıyla 5–10 °C, 10–15 °C, 15–20 °C, 20–25 °C ve 10–15 °C’dir.' },
    ]),
    soruSayfasi(32, 'Hareket çalışma yaprağı', [
      { no: '4ç', soru: 'Kılıç balığının hız-zaman grafiği', cevap: 'Sırasıyla (0–3), (3–5), (5–9), (9–12), (12–14) s aralıklarında hız 15, 23, 28, 32 ve 22 m/s’dir; her aralık için yatay doğru çizilir.' },
      { no: '5a', soru: 'Ali’nin gidiş ve dönüş hız büyüklükleri', cevap: 'Gidiş süresi 600 s olduğundan 600/600=1 m/s; dönüş süresi 1200 s olduğundan 600/1200=0,5 m/s.' },
      { no: '5b', soru: 'Ali ilk 3 dakikada ne kadar yer değiştirir?', cevap: '3 dakika 180 s’dir. Sabit 1 m/s hızla 180 m yer değiştirir.' },
    ]),
    soruSayfasi(60, 'Kuvvet ve Hareket ünitesi değerlendirmesi', [
      { no: '1a', soru: 'Dronun konum, yol, yer değiştirme ve hız tablosu', cevap: 'Doğuyu pozitif alırsak konumlar t=0, 20, 50, 100 s anlarında sırasıyla 0, −100, −100, +200 m’dir. 0–20 s: yol 100 m, yer değiştirme −100 m, hız −5 m/s; 20–50 s: 0 m, 0 m, 0 m/s; 50–100 s: 300 m, +300 m, +6 m/s.' },
      { no: '1b', soru: 'Dronun konum-zaman grafiği ve 50–100 s ortalama hareket nicelikleri', cevap: 'Grafikte (0,0)–(20,−100) arasında doğru, (20,−100)–(50,−100) arasında yatay parça, ardından (50,−100)–(100,200) arasında doğru çizilir. Son aralıkta ortalama hız +6 m/s, sürat 6 m/s, yer değiştirme +300 m, alınan yol 300 m’dir.' },
    ]),
    soruSayfasi(61, 'Kuvvet ve Hareket ünitesi değerlendirmesi', [
      { no: '1c', soru: 'Dronla ilgili çıkarılamayan genelleme', cevap: 'C seçeneğidir. Toplam yol 400 m, toplam yer değiştirme 200 m olduğundan birbirine eşit değildir.' },
      { no: '2a', soru: 'A, B ve C araçlarının aralıklardaki ivme işaretleri', cevap: 'Her 1 s’deki hız değişimleri sabittir: A için +4 m/s² (bütün aralıklar pozitif), B için +2 m/s² (bütün aralıklar pozitif), C için −3 m/s² (bütün aralıklar negatif).' },
      { no: '2b', soru: 'Araçların 6. saniyedeki hızları', cevap: 'A: 32 m/s, B: 26 m/s, C: 15 m/s.' },
      { no: '2c', soru: 'İvme genellemeleri için doğru/yanlış dizisi', cevap: 'I–VII sırasıyla D, Y, Y, D, D, Y, D. A’nın ivmesi ilk aralıktan beri vardır; B’nin ivmesi tüm aralıklarda sabittir; pozitif yönde yavaşlayan C’nin ivmesi negatiftir.' },
    ]),
    soruSayfasi(62, 'Kuvvet ve Hareket ünitesi değerlendirmesi', [
      { no: '2ç', soru: 'İvme ile hız değişimi ilişkisi', cevap: 'İvme, hızdaki değişimin geçen zamana oranıdır. İvmenin yönü hız değişiminin yönünü belirler; hız ve ivme aynı yönlüyse sürat artar, zıt yönlüyse azalır.' },
      { no: '3a', soru: 'A sporcusunun 3. saniyedeki hız, ivme ve yer değiştirmesi', cevap: 'Grafiklerden a=2 m/s², v=10 m/s sabit ve x(3)=9 m okunur; istenen büyüklükler sırasıyla 10 m/s, 2 m/s² ve 9 m’dir.' },
    ]),
    soruSayfasi(63, 'Kuvvet ve Hareket ünitesi değerlendirmesi', [
      { no: '3b', soru: 'B sporcusunun ivme grafiğinden hız ve konum grafikleri', cevap: 'B başlangıçta durgun ve ivmesi 0–5 s boyunca +3 m/s²’dir. Bu nedenle v=3t ve x=1,5t²; hız-zaman doğrusu (0,0)–(5,15), konum-zaman eğrisi (0,0)–(5,37,5) noktalarından geçer.' },
      { no: '3c', soru: 'Sporcuların hareket bağıntıları', cevap: 'A için v=10 m/s, a=2 m/s² ve grafikten x=t² m; B için v=3t m/s, a=3 m/s² ve x=1,5t² m (0–5 s, başlangıç konumu ve hızı sıfır).' },
      { no: '3ç', soru: 'Sabit ivmeli hareket grafikleri ile modellerin ilişkisi', cevap: 'Hız-zaman grafiğinin eğimi ivmeyi, altında kalan işaretli alan yer değiştirmeyi verir. İvme-zaman grafiğinin alanı hız değişimidir; konum-zaman grafiğinin eğimi hızdır.' },
    ]),
    soruSayfasi(64, 'Kuvvet ve Hareket ünitesi değerlendirmesi', [
      { no: '4a', soru: 'Hız-zaman grafiklerinde hangi araçlar ivmelidir?', cevap: 'Hız-zaman grafiği eğimli olan A, B, K ve L araçlarının hızları değişir; bunlar ivmelidir. M ve N’nin hızları sabittir.' },
      { no: '4b', soru: 'Hangi araçlar yavaşlamaktadır?', cevap: 'A (pozitif hız ve negatif ivme) ile L (negatif hız ve pozitif ivme) yavaşlar.' },
      { no: '4c', soru: 'Araçların yön, ivme ve hareket durumu', cevap: 'A: (+, −, yavaşlayan); B: (−, −, hızlanan); K: (+, +, hızlanan); L: (−, +, yavaşlayan); M: (+, 0, sabit hızlı); N: (−, 0, sabit hızlı).' },
      { no: '4ç', soru: 'K, L, M ve N hakkındaki önermeler', cevap: 'I, II ve III doğrudur; seçenek E.' },
    ]),
    soruSayfasi(65, 'Kuvvet ve Hareket ünitesi değerlendirmesi', [
      { no: '5a', soru: 'I. vagonun 4. saniyedeki hız büyüklüğü', cevap: 'I. vagon pozitif yönde 20 m/s ile başlayıp −4 m/s² ivmeyle yavaşlar: v=20−4t. t=4 s’de v=4 m/s.' },
      { no: '5b', soru: 'II. vagonun 3. saniyedeki hızı', cevap: 'II. vagonun başlangıç hızı −30 m/s, ivmesi +6 m/s²’dir. v(3)=−30+6·3=−12 m/s.' },
      { no: '5c', soru: 'I. vagonun hız-zaman grafiği', cevap: 'v=20−4t (0≤t≤5 s); doğru (0,20) noktasından başlayıp (5,0)’da biter. Model v=v₀+at’tir.' },
      { no: '5ç', soru: 'II. vagonun ivme-zaman grafiği', cevap: 'II. vagon −30 m/s’den durana dek +6 m/s² sabit ivmeye sahiptir; 0–5 s aralığında a-t grafiği +6 m/s²’de yataydır. I. vagonunki −4 m/s²’de yataydır.' },
    ]),
    soruSayfasi(67, 'Kuvvet ve Hareket ünitesi değerlendirmesi', [
      { no: '6ç', soru: 'Sabit ivmeli hareket grafikleriyle ilgili yanlış ifade', cevap: 'E yanlıştır. Sabit ivmeli harekette konum genel olarak x=x₀+v₀t+(1/2)at²’dir; zamanla doğrusal olmak zorunda değildir.' },
      { no: '7a', soru: 'BT masasında ivmenin negatif olduğu zaman aralığı', cevap: 'Hız 12–20 s aralığında 120 mm/s’den 0’a, 20–28 s aralığında 0’dan −120 mm/s’ye düşer. Dolayısıyla ivme 12–28 s boyunca negatiftir; D.' },
      { no: '7b', soru: 'BT masası hakkındaki yanlış ivme-hız ifadesi', cevap: 'B seçeneği yanlıştır: 16–24 s aralığında hız sabit değil, 60 mm/s’den −60 mm/s’ye değişir; ivme −30 mm/s²’dir.' },
    ]),
    soruSayfasi(68, 'Kuvvet ve Hareket ünitesi değerlendirmesi', [
      { no: '8a', soru: 'Yeşil dalga tablosunda aralıklara göre yer değiştirme ve hız', cevap: 'Her 10 s aralığında yer değiştirme 150 m, hız 15 m/s’dir; eşit zamanlarda eşit yer değiştirme sabit hızı gösterir.' },
      { no: '8b', soru: 'Konum-zaman grafiği ve eğimi', cevap: 'Grafik (0,0), (10,150), (20,300), (30,450), (40,600) noktalarından geçen doğrudur. Eğimi hızdır: 15 m/s.' },
      { no: '8c', soru: 'Hızın matematiksel modeli', cevap: 'v=Δx/Δt=15 m/s; konum bağıntısı x=15t (x₀=0). 5 s’deki yer değiştirme hız-zaman grafiğinin alanından bulunur.' },
      { no: '8ç', soru: 'Sabit hızlı hareket önermeleri', cevap: 'Yalnız II ve III doğrudur; araç 60. saniyede x=900 m konumundadır. Seçenek D.' },
    ]),
    soruSayfasi(66, 'Kuvvet ve Hareket ünitesi değerlendirmesi', [
      { no: '6a', soru: 'Aracın 0–4 s ve 4–6 s yer değiştirmesi ile ivmesi', cevap: 'Hız-zaman grafiği (0,0), (4,8), (6,0) noktalarından oluşur. 0–4 s yer değiştirme üçgen alanı ½·4·8=16 m; ivme eğim 8/4=+2 m/s². 4–6 s yer değiştirme ½·2·8=8 m; ivme (0−8)/(6−4)=−4 m/s².' },
      { no: '6b', soru: 'Hız-zaman grafiğinden ivme-zaman ve konum-zaman grafikleri', cevap: 'a-t grafiği 0–4 s boyunca +2 m/s², 4–6 s boyunca −4 m/s²’dir. x(0)=0 alınırsa x=t² (0≤t≤4); 4–6 s için x=16+8(t−4)−2(t−4)². Konum 4. saniyede 16 m, 6. saniyede 24 m olur.' },
      { no: '6c', soru: 'İvme ve yer değiştirme bağıntıları', cevap: 'Her aralıkta a=Δv/Δt; 0–4 s için a=2 m/s², 4–6 s için a=−4 m/s². Yer değiştirme v-t grafiğinin işaretli alanıdır: Δx=∫vdt; burada sırasıyla 16 m ve 8 m.' },
    ]),
    soruSayfasi(69, 'Kuvvet ve Hareket ünitesi değerlendirmesi', [
      { no: '9a', soru: 'Gemilerin t anındaki hız büyüklükleri', cevap: 'Şekilde eşit aralıklar sayıldığında A 2 aralık kuzeye, B 4 aralık güneye, C 6 aralık kuzeye yer değiştirir. Aynı sürede başlangıçta durgun hareket ettiklerinden vC>vB>vA.' },
      { no: '9b', soru: 'A’nın ivme büyüklüğü a ise B ve C’nin ivmeleri', cevap: 'Başlangıç hızları sıfır ve süreleri aynı olduğundan alınan yol ivme büyüklüğüyle orantılıdır. Kuzey pozitif: aA=+a, aB=−2a, aC=+3a.' },
      { no: '9c', soru: 'Gemilerin hareketlerine ilişkin doğru önermeler', cevap: 'I ve II doğrudur; III yanlıştır (yer değiştirmeler farklı), IV yanlıştır (B’nin sürati A’dan büyüktür). Cevap A.' },
    ]),
    soruSayfasi(70, 'Kuvvet ve Hareket ünitesi değerlendirmesi', [
      { no: '10a', soru: 'A–D araçlarının 30. saniyedeki hızları', cevap: 'Grafikten A doğrusu (0,0)–(60,30), B (0,0)–(60,20), C v=15 m/s sabit, D ise (0,0)–(30,5)–(60,15) noktalarından geçer. Bu nedenle t=30 s’de hızlar A=15, B=10, C=15, D=5 m/s’dir.' },
      { no: '10b', soru: 'Araçların ivme-zaman grafikleri ve modelleri', cevap: 'A: a=0,5 m/s² ve v=0,5t (0–60 s); B: a=1/3 m/s² ve v=t/3 (0–60 s); C: a=0 ve v=15 m/s; D: 0–30 s a=1/6 m/s², 30–60 s a=1/3 m/s²; v=t/6 (0–30), v=5+(t−30)/3 (30–60).' },
      { no: '10c', soru: 'Araçların 0–60 s yer değiştirmeleri ve yeniden yan yana olma', cevap: 'v-t alanlarından A=900 m, B=600 m, C=900 m, D=75+300=375 m bulunur. Başlangıçta yan yana oldukları için 60. saniyede A ve C yeniden yan yanadır.' },
    ]),
    soruSayfasi(71, 'Kuvvet ve Hareket ünitesi değerlendirmesi', [
      { no: '10ç', soru: 'A–D araçlarının konum-zaman grafikleri', cevap: 'x₀=0 için A: x=t²/4; B: x=t²/6; C: x=15t. D için 0–30 s x=t²/12; 30–60 s x=75+5(t−30)+(t−30)²/6. Her grafiğin eğimi ilgili andaki hızı verir.' },
      { no: '10d', soru: 'Grafiklerle matematiksel modeller arasındaki ilişki', cevap: 'v-t grafiği eğimi a’yı, alanı yer değiştirmeyi verir; a-t grafiği alanı hız değişimidir. x-t grafiğinin eğimi hızdır. Parçalı doğrusal v-t grafiği, parçalı sabit ivmeli hareket modeline karşılık gelir.' },
    ]),
    soruSayfasi(16, 'Sabit hızlı hareket etkinliği', [
      { no: 'Giriş', soru: 'Yürüyen merdiven ve platform tipi asansörün benzerlikleri', cevap: 'İkisi de motorla insan taşır, kontrollü biçimde çalışır ve güvenlik düzenekleri gerektirir. Yürüyen merdiven sürekli basamaklarla çoğunlukla eğimli bir hat üzerinde, platform asansörü ise duraklar arasında doğrusal ve aralıklı çalışır.', ornekCevap: true },
      { no: '1', soru: 'Animasyondaki uçak ve otomobilin yer değiştirmesi ile farklı varış süreleri', cevap: 'Aynı başlangıç ve bitiş konumları varsa yer değiştirmeleri eşittir; varış sürelerinin farklı olması ortalama hızlarının farklı olduğunu gösterir. Yük treni genellikle daha yavaş hızlandığından aynı mesafeyi daha uzun sürede alır; kesin karşılaştırma seçilen simülasyon/animasyon verisine bağlıdır.', ornekCevap: true },
      { no: 'Giriş', soru: 'Sabit süratli bantta A–B ve B–C boyunca hız', cevap: 'Sürat sabit olsa da hız vektörü yön içerir. Yol doğrultusu değişmiyorsa hız sabit kalır; yol kıvrılıyorsa A–B veya B–C boyunca yön değiştikçe hız da değişir.', ornekCevap: true },
    ]),
    soruSayfasi(17, 'Sabit hızlı hareket etkinliği', [
      { no: '4–6', soru: 'Seçilen hızlarla tablo ve hareket grafikleri', cevap: 'Örnek olarak A için 2 m/s, B için 4 m/s seçilirse her 1 s aralığında yer değiştirmeler sırasıyla 2 m ve 4 m olur; t=1…5 s konumları A: 2,4,6,8,10 m; B: 4,8,12,16,20 m. x-t grafikleri xA=2t ve xB=4t doğrularıdır; hız-zaman grafikleri 2 ve 4 m/s yatay doğrularıdır. Başka hız seçilirse aynı işlemler seçilen v ile yapılır.' },
    ]),
    soruSayfasi(18, 'Sabit hızlı hareket etkinliği', [
      { no: '7a–ç', soru: '3–5 s aralığında konum-zaman değişimi ve hız-zaman alanı', cevap: 'Sabit hız v için (3–5) s yer değiştirme Δx=x(5)−x(3)=2v’dir. v-t grafiğinin 3–5 s arasındaki alanı da 2v olur; alan ile yer değiştirme eşittir. Genel model Δx=vΔt.' },
      { no: '7d', soru: 'İlk 5 s’deki yer değiştirme', cevap: 'Başlangıç konumu sıfır ve hız sabit v ise Δx=5v; grafikten x(5)−x(0) okunur.' },
      { no: '7e–g', soru: 'x-t eğimi, hız ve sürat/alınan yol ilişkisi', cevap: 'x-t doğrusunun eğimi Δx/Δt=v’dir. Yön değişmiyorsa sürat=|v| ve alınan yol=|Δx|; yön değişiyorsa toplam yol, her hareket parçasının yol uzunlukları toplanarak bulunur.' },
      { no: '8', soru: 'Yatay doğrultuda sabit hızlı hareketin özellikleri', cevap: 'Eşit zamanlarda eşit yer değiştirme olur; hızın büyüklüğü ve yönü sabit kalır, ivme sıfırdır. x=x₀+vt; x-t grafiğinin eğimi v, v-t grafiğinin alanı yer değiştirmedir.' },
    ]),
    soruSayfasi(19, 'Sabit hızlı hareket etkinliği', [
      { no: '8', soru: 'Sabit hızlı harekette konum, yer değiştirme, hız ve zaman arasındaki ilişki', cevap: 'Sabit hız v ve başlangıç konumu x₀ için x=x₀+vt; Δx=vΔt’dir. Hız, yer değiştirmenin zamana oranıdır. Yön değişmiyorsa sürat hızın büyüklüğüne, alınan yol da yer değiştirme büyüklüğüne eşittir.' },
      { no: '9–11', soru: 'Animasyondaki topun konum-zaman ve hız-zaman verileri', cevap: 'Sayısal tablo animasyondaki başlangıç konumu ve hıza bağlıdır. Sabit hızlı doğrusal hareket gözleniyorsa x(t)=x₀+vt bağıntısıyla t=1…5 s konumları bulunur; x-t grafiği eğimi v olan doğru, v-t grafiği v değerindeki yatay doğrudur. Aynı yönde ilerliyorsa 0–5 s’de alınan yol ve yer değiştirme büyüklüğü 5|v|, sürat ve hız büyüklüğü |v| olur.' },
      { no: 'Değerlendirme 1', soru: 'Simülasyonda hızı −5 m/s yapılan aracın 1–5 s konumları ve grafiği', cevap: 'Başlangıç konumu 0 alınırsa x=−5t; t=1,2,3,4,5 s için konumlar −5, −10, −15, −20, −25 m’dir. x-t grafiği orijinden başlayıp eğimi −5 m/s olan doğrudur.' },
    ]),
    soruSayfasi(33, 'Sabit ivmeli hareket etkinliği', [
      { no: 'Konuya başlarken', soru: 'Kuşların ve sporcuların hızlarının değiştiği durumlar', cevap: 'Kuşlar yön değiştirirken, hızlanırken, yavaşlarken veya dururken hız vektörünü değiştirir. Kısa mesafe koşusunda hız değişimi daha belirgin olabilir; hızlanma ve yavaşlama ivme ile açıklanır.', ornekCevap: true },
    ]),
    soruSayfasi(34, 'Sabit ivmeli hareket etkinliği', [
      { no: '1', soru: 'A, B, C ve D araçlarının hız büyüklükleri tablosu', cevap: 'Şekilde t=0…4 s için A ve C durgun başlayıp hız büyüklüklerini 2 m/s her saniye artırır: 0,2,4,6,8. B doğuya, D batıya 8 m/s ile başlayıp her saniye 2 m/s yavaşlar: her ikisinin hız büyüklükleri 8,6,4,2,0 m/s’dir.' },
      { no: '2–3', soru: 'Araçların hız değişimi büyüklükleri', cevap: 'Her araç için her 1 s aralığındaki hız değişimi büyüklüğü 2 m/s’dir. A, B ve D’nin vektörel hız değişimi batı yönünde; C’ninki doğu yönündedir.' },
    ]),
    soruSayfasi(35, 'Sabit ivmeli hareket etkinliği', [
      { no: '4–8', soru: 'Araçların ivme ve hız değişimleri', cevap: '0–4 s’de A doğuya hızlanır, B doğuya yavaşlar, C batıya hızlanır, D batıya yavaşlar. Hız değişimi büyüklükleri 8 m/s; ivmeler sırasıyla +2, −2, −2, +2 m/s² (doğu pozitif). A ile C’nin ve B ile D’nin ivme büyüklükleri eşit, yönleri zıttır. İvme hız değişiminin zamana oranıdır.' },
      { no: 'Değerlendirme 1–3', soru: 'Fren, gaz ve sabit ivmeye günlük yaşam örneği', cevap: 'Hareket eden araç frenlenince ivme hız vektörüne zıt olur ve sürat azalır. Gaz verildiğinde net kuvvetin yönünde ivme oluşur; net kuvvet artarsa ivme büyüklüğü de artar. Örneğin hızını her saniye 2 m/s artıran araç sabit 2 m/s² ivmeyle hareket eder.', ornekCevap: true },
    ]),
    soruSayfasi(24, 'Sabit hızlı hareket grafikleri', [
      { no: '1.3a', soru: 'CNC makinesinin x-t grafiğini yorumlayınız.', cevap: 'Makine 0–10 s aralığında A’dan B’ye doğru +x yönünde 5 cm/s hızla ilerleyip x=50 cm’ye ulaşır. 10–20 s aralığında yön değiştirerek başlangıç konumuna döner; hızın büyüklüğü yine 5 cm/s’dir.' },
      { no: '1.3b', soru: '3 s sonra makinenin konumu', cevap: 'İlk 10 s’de x=5t olduğundan x(3)=15 cm; makine A’dan B’ye giderken harfin ilk kolu üzerindedir.' },
      { no: '1.3c', soru: 'Makinenin hareket boyunca sürati', cevap: 'Her iki doğrusal parçada da sürat 5 cm/s’dir; toplam yol 100 cm ve toplam süre 20 s olduğundan ortalama sürat de 5 cm/s olur.' },
      { no: '1.3ç', soru: 'Makinenin hız-zaman grafiği', cevap: '0–10 s boyunca v=+5 cm/s, 10–20 s boyunca v=−5 cm/s yatay doğruları çizilir (A’dan B’ye yön pozitif seçilmiştir).' },
    ]),
    soruSayfasi(27, 'Sabit hızlı hareket grafikleri', [
      { no: '1.6', soru: 'A ve C’nin x-t grafiklerinden v-t grafiklerini, B’nin v-t grafiğinden x-t grafiğini çiziniz.', cevap: 'A: 0–1 s’de x 0’dan 10 m’ye çıkar (v=+10 m/s), 1–2 s’de sabit kalır (v=0), 2–3 s’de 10 m’den 5 m’ye iner (v=−5 m/s). B başlangıçta x=0’dır; v=+5 m/s (0–1 s), ardından +10 m/s (1–3 s) olduğundan x-t grafisi (0,0), (1,5), (3,25) noktalarını doğrusal birleştirir. C’nin x-t grafiği (0,0), (2,8), (4,12) noktalarından geçer; v-t grafiği 0–2 s’de +4 m/s, 2–4 s’de +2 m/s yatay parçalardır.' },
    ]),
    soruSayfasi(38, 'İvme ve hız değişimi', [
      { no: '1.7a', soru: 'Kürek çekme verilerindeki eksik hız büyüklüklerini tamamlayınız.', cevap: 'Tablodaki hız değerleri sırasıyla 2t anında c, 4t anında 2,5c ve 6t anında 2,5c’dir.' },
      { no: '1.7b', soru: 'Sabit hızlı ve sabit ivmeli hareket aralıklarını belirleyiniz.', cevap: 'Sabit hızlı aralıklar t–2t, 4t–5t ve 5t–6t’dir. Diğer eşit aralıklarda hız doğrusal değiştiğinden hareket sabit ivmelidir: 0–t, 2t–3t, 3t–4t, 6t–7t, 7t–8t, 8t–9t ve 9t–10t.' },
      { no: '1.7c', soru: 'İvmeli hareket aralıklarındaki ivmeleri karşılaştırınız.', cevap: 'İleri yön pozitif alınırsa ivmeler: 0–t ve 2t–3t için +c/t; 3t–4t ve 6t–7t için +0,5c/t; 7t–8t için +c/t; 8t–9t ve 9t–10t için −c/t’dir. Büyüklükçe c/t olan ivmeler, 0,5c/t olanların iki katıdır; son iki aralıktaki ivme yavaşlama yönündedir.' },
    ]),
    soruSayfasi(39, 'İvme ve hız değişimi', [
      { no: '1.8', soru: 'A, B ve C araçlarının ivme büyüklüklerini karşılaştırıp önermeleri değerlendiriniz.', cevap: 'A’nın t süresindeki yer değiştirmesi x, B ve C’ninki 3x’tir. Araçlar durgun başlayıp aynı sürede sabit ivmeli hareket ettiğinden Δx=at²/2; dolayısıyla aB=aC=3aA. I ve III doğrudur, II yanlıştır.' },
    ]),
    soruSayfasi(40, 'İvme ve hız değişimi', [
      { no: '1.9', soru: 'K, L, M ve N araçlarının son hızlarını ve hız değişimlerini bulunuz.', cevap: 'Her araç için Δt=3 s ve ivme büyüklüğü 2 m/s²’dir. K: v₀=0, a=+2, v=+6 m/s, Δv=+6 m/s. L: v₀=+10, a=−2, v=+4 m/s, Δv=−6 m/s. M: v₀=−10, a=+2, v=−4 m/s, Δv=+6 m/s. N: v₀=−10, a=−2, v=−16 m/s, Δv=−6 m/s. Dört aracın hız değişimi büyüklüğü eşittir.' },
    ]),
    soruSayfasi(41, 'İvme ve hız değişimi', [
      { no: '1.10a', soru: 'A, B ve C ivme sensörlerinin ivme büyüklüklerini karşılaştırınız.', cevap: 'Eşit zaman aralıklarındaki konum birimleri A için 4, 8, 12; B için 1, 4, 9; C için 5, 8, 9’dur. İkinci farklardan A’nın ivmesi 0, B’nin ivmesi +2 birim/t², C’nin ivmesi −2 birim/t² çıkar. Bu nedenle aA=0 ve |aB|=|aC|.' },
      { no: '1.10b', soru: 'Birim zamandaki hız değişimi ile ivme arasındaki ilişki', cevap: 'İvme, birim zamandaki hız değişimidir. Eşit zaman aralıkları için hız değişimi büyüdükçe ivme büyüklüğü de artar; ivmenin işareti hız vektöründeki değişimin yönünü gösterir.' },
      { no: '1.10c', soru: 'B ve C sensörlerinin hareket türü', cevap: 'B pozitif yönde ilerlerken hızı artar ve ivmesi hareket yönündedir; düzgün hızlanır. C pozitif yönde ilerlerken hızı azalır ve ivmesi hareket yönüne zıttır; düzgün yavaşlar.' },
    ]),
    soruSayfasi(42, 'Sabit ivmeli hareket çıkış kartı', [
      { no: 'A–B', soru: 'A’dan B’ye son hız ve ivme yönü', cevap: 'Doğuyu pozitif alırsak vB=5+3·9=32 m/s. Hız büyüklüğü artar ve cisim doğuya hareket ettiğinden ivme yönü doğudur.' },
      { no: 'B–C', soru: 'B’den C’ye ivme büyüklüğü ve yönü', cevap: 'a=(7−32)/5=−5 m/s²; ivmenin büyüklüğü 5 m/s² ve yönü batıdır. Hız büyüklüğü azalır.' },
      { no: 'c', soru: 'Sabit ivmede hızın nasıl değiştiğini açıklayınız.', cevap: 'Hız vektöründeki değişim Δv=aΔt bağıntısıyla bulunur. İvme hızla aynı yöndeyse hız büyüklüğü artar, zıt yöndeyse azalır; yönün kendisi seçilen pozitif eksene göre belirlenir.' },
    ]),
    soruSayfasi(43, 'Sabit ivmeli hareket çıkış kartı', [
      { no: 'Örnek yanıt', soru: 'Sabit ivmeli hareketle ilgili öğrendiklerim, anlamadığım noktalar ve pekiştirme çalışmam', cevap: 'Örnek: Sabit ivmede hız eşit zaman aralıklarında eşit miktarda değişir; v-t grafiğinin eğimi ivmeyi, alanı yer değiştirmeyi verir. Anlamadığım nokta: yön değişiminde hızın işaretini yorumlama. Pekiştirmek için farklı yönlerde hareket eden araçların v-t grafiklerini çizip Δv/Δt ile ivmeyi hesaplayabilirim.', ornekCevap: true },
    ]),
    soruSayfasi(44, 'Sabit ivmeli hareket etkinliği', [
      { no: '1.11a', soru: 'Elif en kısa sürede hangi güzergâhı seçmelidir?', cevap: 'Haritada güzergâhların uzunlukları ve yolculuk süreleri verilmediğinden tek bir rotanın en kısa sürede ulaştırdığı kesin olarak söylenemez. Elif, anlık trafik yoğunluğunu ve tahmini süreyi birlikte karşılaştırıp en düşük süreli rotayı seçmelidir; en kısa mesafe her zaman en kısa süre demek değildir.' },
      { no: '1.11b', soru: 'Yakıt tüketimini ve çevre kirliliğini azaltma yolları', cevap: 'Trafiğin yoğun olmadığı rotayı seçmek, ani hızlanma ve frenlerden kaçınmak, aracı bakımlı ve lastik basınçlarını uygun tutmak, gereksiz rölantiyi önlemek ve mümkün olduğunda toplu taşımayı tercih etmek yakıt tüketimini ve egzoz salımını azaltır.', ornekCevap: true },
    ]),
    soruSayfasi(45, 'Sabit ivmeli hareket grafikleri etkinliği', [
      { no: '1.3 adım 4–6', soru: 'Hızlanan araçların hız tabloları, v-t grafikleri ve yorumları', cevap: 'Örnek seçim: A’nın ivme büyüklüğü 2 m/s², B’ninki 1 m/s²; ikisi de durgun başlasın. t=0,1,2,3,4,5 s için hız büyüklükleri A’da 0,2,4,6,8,10 m/s; B’de 0,1,2,3,4,5 m/s olur. v-t grafikleri doğrusal; pozitif yönlü A için v=2t, negatif yönlü B için v=−t çizilir. İvme büyüklüğü büyük olan A’nın hız büyüklüğü daha hızlı artar.' },
      { no: '1.3 adım 6', soru: 'Hız-zaman grafiği ile hız ve konum arasındaki ilişki', cevap: 'v-t grafiğinin eğimi ivmeyi, işaretli alanı yer değiştirmeyi verir. Başlangıç konumu sıfırsa örnekte xA=t², xB=−t²/2 olur.' },
    ]),
    soruSayfasi(46, 'Sabit ivmeli hareket grafikleri etkinliği', [
      { no: '1.3 adım 7–11', soru: 'Yavaşlayan araçların hız tabloları ve v-t grafikleri', cevap: 'Örnek seçim: A doğuya 10 m/s ilk hızla −2 m/s² ivmeyle, B batıya 15 m/s ilk hızla +3 m/s² ivmeyle yavaşlasın. t=0,1,2,3,4,5 s için hız büyüklükleri A’da 10,8,6,4,2,0 m/s; B’de 15,12,9,6,3,0 m/s olur. İşaretli hız grafikleri vA=10−2t ve vB=−15+3t doğrularıdır; her iki araç da 5 s’de durur.' },
      { no: '1.3 adım 11', soru: 'Yavaşlayan araçların v-t grafiklerini karşılaştırınız.', cevap: 'İki araç da düzgün yavaşlar; hız büyüklükleri eşit zaman aralıklarında sabit miktarda azalır. A’nın ivmesi batı, B’nin ivmesi doğu yönündedir; çünkü her araç için ivme hareket yönüne zıttır.' },
    ]),
    soruSayfasi(47, 'Sabit ivmeli hareket grafikleri etkinliği', [
      { no: '1.3 adım 12', soru: 'Hızlanan ve yavaşlayan araçların a-t grafikleri', cevap: 'Önceki örnek seçimlerine göre hızlanırken A için a=+2, B için a=−1 m/s²; yavaşlarken A için a=−2, B için a=+3 m/s² yatay doğruları çizilir. Sabit ivmeli harekette a-t grafiği yataydır.' },
      { no: '1.3 adım 13', soru: 'Yer değiştirme ve ivme için matematiksel modeller', cevap: 'Durgun başlayıp sabit ivmeyle hareket eden araç için x=at²/2 (başlangıç konumu sıfırsa) ve v=at’tir. Başlangıç hızı sıfır değilse Δx=v₀t+at²/2 kullanılır.' },
      { no: '1.3 adım 14', soru: 'Hızlanan araçların konum tablosu', cevap: 'Örnek seçimde A için x=t² m, B için x=−t²/2 m. t=0,1,2,3,4,5 s konumları A: 0,1,4,9,16,25 m; B: 0,−0,5,−2,−4,5,−8,−12,5 m.' },
    ]),
    soruSayfasi(48, 'Sabit ivmeli hareket grafikleri etkinliği', [
      { no: '1.3 adım 15', soru: 'Hızlanan araçların x-t grafiklerini karşılaştırınız.', cevap: 'Örnek seçimde A’nın x-t grafiği x=t² ile artan, yukarı doğru kıvrılan bir eğridir. B’nin x-t grafiği x=−t²/2 ile negatif yönde azalan ve eğimi zamanla daha negatif olan eğridir; A’nın ivme büyüklüğü daha büyük olduğundan eğrisi daha hızlı değişir.' },
      { no: '1.3 adım 16–17', soru: 'Yavaşlayan araçların konum tabloları ve x-t grafikleri', cevap: 'Örnek seçimde A için x=10t−t², B için x=−15t+1,5t². t=0,1,2,3,4,5 s’de A’nın konumları 0,9,16,21,24,25 m; B’ninkiler 0,−13,5,−24,−31,5,−36,−37,5 m’dir. Her iki aracın konum grafiğinde eğimin büyüklüğü azalır; A’nın eğimi sıfıra üstten, B’ninki sıfıra alttan yaklaşır.' },
    ]),
    soruSayfasi(49, 'Sabit ivmeli hareket grafikleri etkinliği', [
      { no: '1.3 adım 18–19', soru: 'Yer değiştirme ve ivme ilişkisi; grafik ve matematiksel model yorumu', cevap: 'Durgun başlangıç ve sabit ivme için Δx=at²/2; dolayısıyla ivme a=2Δx/t²’dir. Başlangıç hızı varsa Δx=v₀t+at²/2 bağıntısı kullanılır. v-t grafiğinin eğimi a’yı, alanı Δx’i verir; x-t grafiğinin eğimi hızdır.' },
      { no: 'Değerlendirme 1', soru: 'İlk hızı 2 m/s, ivmesi 4 m/s² olan aracın 5. saniye hızı ve yer değiştirmesi', cevap: 'v=2+4t olduğundan v(5)=22 m/s. Başlangıç konumu sıfır kabul edilirse Δx=2·5+(1/2)·4·5²=60 m. v-t grafiği (0,2) ile (5,22) noktalarını birleştiren doğrudur.' },
    ]),
    soruSayfasi(50, 'Sabit ivmeli hareket grafikleri', [
      { no: '2', soru: 'Aracın c-t grafiğini çiziniz ve C’den A’ya dönüş ivmesini bulunuz.', cevap: 'A’dan B’ye 0–10 s’de hız 0’dan +20 m/s’ye doğrusal artar; B’den C’ye 10–15 s’de +20’den 0’a iner. Bu aralıklarda alınan yollar sırasıyla 100 m ve 50 m olduğundan C, A’nın 150 m doğusundadır. C’den durgun başlayıp A’dan 10 m/s batı yönünde geçiş için a=(−10)² yönüyle birlikte −1/3 m/s²; ivme büyüklüğü 1/3 m/s²’dir. Dönüşün sabit ivmeli olduğu kabulüyle bu bölüm 30 s sürer; hız grafiği (15 s,0) noktasından (45 s,−10 m/s) noktasına doğrusal iner.' },
    ]),
    soruSayfasi(54, 'Sabit ivmeli hareket grafikleri', [
      { no: '1.12a', soru: 'YHT’nin 100 s’de aldığı yol', cevap: 'Başlangıç hızı sıfır, ivmesi 0,6 m/s² olduğundan v(100)=60 m/s. v-t grafiği altında kalan üçgen alanı yol verir: (1/2)·100·60=3000 m.' },
      { no: '1.12b', soru: 'Grafiğin eğimini ivme ile karşılaştırınız.', cevap: 'Örneğin (0 s,0 m/s) ve (100 s,60 m/s) noktalarıyla eğim (60−0)/(100−0)=0,6 m/s² bulunur; verilen ivme ile aynıdır.' },
      { no: '1.12c', soru: '90–100 s aralığındaki yer değiştirme', cevap: 'Hızlar 54 ve 60 m/s olduğundan alan (54+60)·10/2=570 m’dir; bu trapez alanı v-t grafiğinde gösterilir.' },
    ]),
    soruSayfasi(55, 'Sabit ivmeli hareket grafikleri', [
      { no: '1.13a', soru: '20 m/s hızla giden aracın tepki süresi ve frenleme dahil durana kadar aldığı yol', cevap: 'Tepki süresinde 20·0,5=10 m alır. Frenleme süresi 20/4=5 s, frenleme mesafesi 20²/(2·4)=50 m’dir. Toplam durma mesafesi 60 m olur.' },
      { no: '1.13b', soru: 'Tepki süresi olmadan durma mesafesi', cevap: 'Yalnız frenleme mesafesi 50 m’dir.' },
      { no: '1.13c', soru: 'Hız 40 m/s olduğunda durma mesafesi ve hızın etkisi', cevap: 'Aynı 0,5 s tepki süresinde araç 20 m gider; frenleme mesafesi 40²/(2·4)=200 m olur. Toplam 220 m (tepki mesafesi hariç yalnız fren mesafesi 200 m). Hız iki katına çıkınca fren mesafesi dört katına çıkar; tepki mesafesi de iki katına çıkar.' },
      { no: '1.14a', soru: 'Başlangıç hızı 10 m/s olan cismin v-t grafiği', cevap: 'Grafikten ivme 0–2 s’de 0, 2–4 s’de 3 m/s², 4–6 s’de 6 m/s²’dir. Hız grafiği (0,10), (2,10), (4,16), (6,28) noktalarını doğrusal birleştirir.' },
      { no: '1.14b', soru: 'Cismin 6 s’de yaptığı yer değiştirme', cevap: 'v-t grafiğinin alanı: ilk 2 s’de 20 m, 2–4 s’de (10+16)·2/2=26 m, 4–6 s’de (16+28)·2/2=44 m. Toplam yer değiştirme 90 m’dir.' },
    ]),
    soruSayfasi(56, 'Sabit ivmeli hareket grafikleri', [
      { no: '1.15a', soru: 'Otomobil ve motosikletin 1. saniyedeki aralarındaki uzaklık', cevap: 'Otomobil için a=10 m/s², motosiklet için x=400 m=at²/2 bağıntısından a=8 m/s². Durgun başlayıp aynı noktadan hareket ettiklerinde 1 s’de sırasıyla 5 m ve 4 m alırlar; aralarındaki uzaklık 1 m’dir.' },
      { no: '1.15b', soru: 'Araçların 10 s’lik hız-zaman grafikleri', cevap: 'Otomobilin grafiği v=10t (0≤t≤10 s), motosikletinki v=8t doğrusudur; son hızlar sırasıyla 100 m/s ve 80 m/s olur.' },
      { no: '1.15c', soru: 'Motosikletin ivmesi', cevap: 'x=at²/2 olduğundan a=2·400/10²=8 m/s².' },
      { no: '1.15ç', soru: 'Sürücünün tercihi', cevap: 'Aynı 10 s sonunda otomobil 100 m/s, motosiklet 80 m/s hıza ulaşır. Aynı sürede daha yüksek hıza ulaşan otomobildir; verilen ölçüte göre sürücü otomobili seçer.' },
    ]),
    soruSayfasi(58, 'Sabit ivmeli hareket grafikleri', [
      { no: '1.16', soru: '0–10 s aralığı için a-t, v-t ve x-t grafiklerini çiziniz.', cevap: '0–5 s’de a=+4 m/s², 5–10 s’de a=−2 m/s². Hız: v=5+4t (0–5 s), sonra v=25−2(t−5) (5–10 s); v(5)=25, v(10)=15 m/s. Konum başlangıca göre x=5t+2t² (0–5 s), ardından x=75+25(t−5)−(t−5)² (5–10 s); x(5)=75 m, x(10)=175 m. Grafikler bu parçalı bağıntılara göre çizilir.' },
    ]),
  ];
