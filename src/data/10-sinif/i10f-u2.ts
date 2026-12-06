import type { CevapSayfasi } from '../types';
import { G, isGrafik, olustur, soruSayfasi } from './i10f-ortak';

export const sayfalar: CevapSayfasi[] = [
    olustur(
      72,
      75,
      'Enerji Ünitesine Giriş',
      'Enerji iş yapabilme kapasitesidir; iş, kuvvetin cismi yer değiştirtmesiyle gerçekleşen enerji aktarımıdır. Bir sistemin enerji değişimi incelenirken sisteme giren ve çıkan enerji biçimleri belirlenir. Kuvvetin yönü ile yer değiştirme yönü, yapılan işin işaretini ve büyüklüğünü etkiler.',
    ),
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
    soruSayfasi(153, 'Enerji ünitesi değerlendirmesi', [
      { no: '1a', soru: 'Bisiklet için kuvvet-konum grafiği', cevap: 'Aralıklar sırasıyla 0–18 m, 18–33 m, 33–51 m ve 51–59 m’dir. Uygulanan kuvvetler 60 N, 90 N, 0 N, 0 N; fren kuvvetleri 0 N, 0 N, −120 N, −30 N alınarak net kuvvet bu aralıklarda sırasıyla 60, 90, −120 ve −30 N yatay parçalarla gösterilir.' },
      { no: '1b', soru: 'Bisikletin net işi', cevap: 'F-x grafiğinin işaretli alanları toplamı W=60·18+90·15−120·18−30·8=30 J’dir.' },
      { no: '1c', soru: 'İş hakkındaki önermeler', cevap: 'I yanlış; kuvvet yer değiştirme doğrultusundaysa iş yapar. II ve III doğrudur. Cevap E.' },
    ]),
    soruSayfasi(154, 'Enerji ünitesi değerlendirmesi', [
      { no: '2a', soru: 'Emniyet kemeri metninden iş, enerji ve güç hipotezleri', cevap: 'Emniyet kemeri yolcunun kinetik enerjisinin iş yapılarak azaltılmasını ve durmasını sağlar. Durma mesafesini artırmak aynı enerji değişimi için ortalama kuvveti azaltır (W=F·d). Aynı enerji aktarımı daha uzun sürede gerçekleştiğinde ortalama güç küçülür (P=W/t).' },
      { no: '2b', soru: 'İş-enerji-güç ilişkileri', cevap: 'Kemer yolcu üzerinde negatif iş yaparak kinetik enerjiyi azaltır; durma mesafesinin uzaması darbe kuvvetini küçültür. Güç, bu enerji değişiminin zaman başına miktarıdır.' },
    ]),
    soruSayfasi(155, 'Enerji ünitesi değerlendirmesi', [
      { no: '3a', soru: 'Metindeki enerji türleri ve özellikleri', cevap: 'Güneş’te çekirdek füzyonundan nükleer enerji açığa çıkar; Güneş ışık ve ısı yayar. Fotosentez bu enerjiyi bitkilerde kimyasal enerji olarak depolar. Santralde kimyasal enerji ısıya, ardından türbinle mekanik enerjiye ve jeneratörle elektrik enerjisine dönüşür; güneş panelleri ışını elektrik enerjisine dönüştürür.' },
      { no: '3b', soru: 'İki enerji türünün benzerlik ve farklılıkları', cevap: 'Kimyasal ve elektrik enerjisi iş yapabilen enerji türleridir ve dönüşebilir. Kimyasal enerji maddelerin bağlarında depolanır; elektrik enerjisi yüklerin hareketi ve elektriksel etkileşimleriyle ilişkilidir.' },
    ]),
    soruSayfasi(156, 'Enerji ünitesi değerlendirmesi', [
      { no: '4a', soru: 'Teleferikteki mekanik enerji bileşenleri', cevap: 'Teleferiğin kinetik enerjisi ve yüksekliğine bağlı yer çekimi potansiyel enerjisi vardır.' },
      { no: '4b', soru: 'Tepeye çıkınca potansiyel enerji değişimi', cevap: 'Yükseklik arttığı için potansiyel enerji artar; başlangıç referans düzeyi Yıldırım seçilirse artış ΔEp=mg·1634 olur.' },
      { no: '4c', soru: 'Teleferiğin mekanik enerji değişimi', cevap: 'Sürtünme ihmal edilirse mekanik enerji korunur: ΔEm=ΔEk+ΔEp=0. Sabit hızda kinetik enerji değişmediğinden ΔEk=0, dolayısıyla toplam değişim sıfırdır.' },
    ]),
    soruSayfasi(157, 'Enerji ünitesi değerlendirmesi', [
      { no: '5a', soru: 'Türbinleri döndüren kaynaklar ve özellikleri', cevap: 'Hidroelektrik santralde akan/düşen su, rüzgâr santralinde rüzgâr, termik ve jeotermal santralde ısıyla üretilen buhar, nükleer santralde fisyonla ısıtılan buhar türbini döndürür. Su ve rüzgâr yenilenebilir akış kaynaklarıdır; fosil yakıt sınırlıdır, jeotermal ve nükleer kaynakların da kendine özgü rezerv/çevresel koşulları vardır.' },
      { no: '5b', soru: 'Hidroelektrik ve termik santral kaynaklarının avantajları', cevap: 'Hidroelektrik su döngüsünden yararlanır ve işletmede doğrudan yakıt yakmaz; termik santraller uygun yakıt ve altyapıyla sürekli, kontrol edilebilir elektrik üretebilir. İkisinin de çevresel ve ekonomik etkileri değerlendirilmelidir.' },
      { no: '5c', soru: 'Santrallerle ilgili yanlış ifade', cevap: 'E yanlıştır; hidroelektrik santrallerin kuruluş maliyeti genellikle termik santrallerden daha düşük değildir.' },
    ]),
    soruSayfasi(158, 'Enerji ünitesi değerlendirmesi', [
      { no: '6a', soru: 'Kızağa ait kuvvet-konum grafiği', cevap: 'İlk 80 m boyunca Aysun ve Melisa’nın kuvvetleri aynı yönde olduğundan toplam 90 N; sonraki 20 m’de yalnız Melisa 50 N uygular; son 20 m’de kuvvet sıfırdır. Grafik bu üç aralıkta sırasıyla 90, 50 ve 0 N yatay parçadır.' },
      { no: '6b', soru: 'Kızağa yapılan toplam iş', cevap: 'W=90·80+50·20+0·20=8200 J.' },
      { no: '6c', soru: 'Aysun kızağı itmeye devam etseydi yapılan toplam iş', cevap: 'Aysun 80 m’den sonra da Melisa ile birlikte 20 m daha itseydi ilk 100 m’de kuvvet 90 N olurdu; son 20 m’de kuvvet olmazdı. Toplam iş 90·100=9000 J olurdu; mevcut duruma göre 800 J artar.' },
      { no: '7a', soru: 'Hangi asansör daha güçlüdür?', cevap: 'Aynı kütle için 2. asansör daha fazla yüksekliğe daha kısa sürede çıkar. Aynı kat yüksekliği h kabul edilirse P1=300g·20h/60=100gh, P2=300g·60h/40=450gh; P2=4,5P1.' },
    ]),
    soruSayfasi(159, 'Enerji ünitesi değerlendirmesi', [
      { no: '7b', soru: 'Birinci asansörde taşınan yük yarıya indirilirse iş ve güç', cevap: 'Yükseklik ve süre aynı kalırken kütle yarıya inince W=mgh ve P=W/t de yarıya iner.' },
      { no: '7c', soru: 'Asansörlerle ilgili yanlış ifade', cevap: 'E’nin yanlış olduğu kesindir: sabit hızla yukarı çıkan asansörde kuvvet ağırlığa eşit olabilir. Ancak soru gövdesindeki sabit hız koşulu altında A’daki “yukarı yönlü net kuvvet” de sıfır olmayan net kuvvet olarak okunursa yanlıştır; basılı madde bu yorumla tek doğru seçenek vermiyor.' },
      { no: '7ç', soru: 'İş ve güç modeli', cevap: 'Ortalama güç P=W/t’dir; sabit hızla m kütlesini h yüksekliğine çıkarırken W=mgh olduğundan P=mgh/t.' },
      { no: '8a', soru: 'Metindeki enerji biçimleri', cevap: 'Benzindeki kimyasal enerji motorla mekanik/kinetik enerjiye dönüşür; bataryadaki elektrik enerjisi elektrikli aracın hareket enerjisine dönüşür. Frenlemede kinetik enerji ısıya aktarılabilir veya jeneratörle elektrik enerjisi olarak bataryaya geri kazanılabilir.' },
      { no: '8b', soru: 'Enerji biçimlerinin benzerlik ve farklılıkları', cevap: 'Enerji biçimleri birbirine dönüşebilir ve enerji korunur. Kimyasal enerji yakıtta, elektrik enerjisi yüklerin devre hareketinde depolanır/aktarılır; kinetik enerji hareketle, ısı enerjisi ise mikroskobik düzensiz hareketle ilişkilidir.' },
    ]),
    soruSayfasi(160, 'Enerji ünitesi değerlendirmesi', [
      { no: '9a', soru: 'Yıkım güllesinin mekanik enerjisini oluşturan bileşenler', cevap: 'Gülle hareket ederken kinetik enerjiye, yerden yüksekliği varken çekim potansiyel enerjisine sahiptir.' },
      { no: '9b', soru: 'Sürtünmesiz durumda mekanik enerji bileşenlerinin ilişkisi', cevap: 'Toplam mekanik enerji Ek+Ep sabittir. Gülle düşerken Ep azalırken Ek aynı miktarda artar; çarpışma öncesi enerji iş yapabilir.' },
      { no: '10a', soru: 'Kayakçının M’deki kinetik enerjisi', cevap: 'M yer düzeyinde olduğundan Ep=0 seçilir. Mekanik enerji 30 J korunduğu için Ek(M)=30 J.' },
      { no: '10b', soru: 'Kayakçının K’deki kinetik enerjisi', cevap: 'Şekilde K ve L aynı yüksekliktedir; bu nedenle Ep(K)=Ep(L)=20 J. Toplam mekanik enerji 30 J olduğundan Ek(K)=30−20=10 J.' },
    ]),
    soruSayfasi(161, 'Enerji ünitesi değerlendirmesi', [
      { no: '11a', soru: 'Yenilenebilir ve yenilenemeyen enerji kaynaklarının karşılaştırılması', cevap: 'Petrol, kömür, doğal gaz ve nükleer yakıtların rezervi sınırlıdır; tabloda fosil yakıtlarda iklim, hava, su ve toprak kirliliği, nükleerde ise radyoaktif risk öne çıkar. Hidrolik, rüzgâr, güneş ve jeotermal yenilenebilir; kullanımda yakıt tükenmesi/emisyon daha düşüktür, ancak hidroliğin ekosistem-su etkisi, rüzgârın gürültüsü ve jeotermalin su/toprak etkisi olabilir. Maliyet, güvenilirlik ve yerel koşullar birlikte değerlendirilir.' },
      { no: '11b', soru: 'Enerji politikası için temel ilkeler', cevap: 'Enerji verimliliği, kaynak çeşitliliği, yenilenebilir kaynakların sürdürülebilir kullanımı, arz güvenliği, erişilebilir maliyet, yaşam döngüsü çevre etkileri ve atık/risk yönetimi birlikte gözetilmelidir.' , ornekCevap: true },
    ]),
    soruSayfasi(76, 'İş ve enerji etkinliği', [
      { no: 'Konuya başlarken', soru: 'Yükü farklı yollarla aynı yüksekliğe çıkarınca yapılan iş ve yöntem seçimi', cevap: 'Sürtünme ihmal edilirse yükü aynı yüksekliğe çıkarmak için yapılan iş mgh kadardır; yol değişse de yer çekimine karşı yapılan iş aynıdır. Daha hızlı taşıma daha büyük güç gerektirir. Rampa kuvveti azaltırken yolu uzatır; makara kuvvetin yönünü değiştirebilir. Asansör hızlı ve kullanışlı, merdiven/rampa ise enerji ve erişilebilirlik bakımından farklı avantajlar sağlar.', ornekCevap: true },
    ]),
    soruSayfasi(77, 'Kuvvet-yer değiştirme etkinliği', [
      { no: '3–5', soru: '2 kg cisim için 10 N, 20 N ve 30 N kuvvet deneyleri', cevap: 'Başlangıçta durgun ve sürtünmesiz cisimde a=F/m. Kuvvet sabitse x(t)=½(F/2)t²=Ft²/4. Her 1 s’lik aralıkta alınan yollar (ilk kuvvetten başlayarak) F=10 N için 2,5; 7,5; 12,5; 17,5; 22,5 m; F=20 N için 5; 15; 25; 35; 45 m; F=30 N için 7,5; 22,5; 37,5; 52,5; 67,5 m’dir. Her deneyde F-x grafiği kuvvet değerinde yatay doğrudur.' },
    ]),
    soruSayfasi(78, 'Kuvvet-yer değiştirme etkinliği', [
      { no: '6', soru: 'Kuvvet-değişim grafiğinden iş modeli', cevap: 'Sabit kuvvette W=FΔx. Değişen kuvvette F-x grafiğinin altında kalan işaretli alan kullanılır; ortalama kuvvetle W=F̄Δx.' },
      { no: '7–9', soru: 'Simülasyon grafiğinden iş ve genel sonuç', cevap: 'Önce seçilen simülasyonun kuvvet, zaman ve konum verileri yazılır; F-x grafiğinin alanı hesaplanır. Kuvvet ve yer değiştirme aynı yöndeyse iş pozitif, zıt yöndeyse negatif, dikse sıfırdır. Sayısal sonuç seçilen simülasyon verisine bağlıdır.' },
    ]),
    soruSayfasi(79, 'İş ve enerji değerlendirme çalışması', [
      { no: '1', soru: '37° açı yapan 1 N kuvvetin 15 m yer değiştirmedeki bileşenleri ve grafikleri', cevap: 'Yatay bileşen Fx=1·cos37°=0,8 N, düşey bileşen Fy=1·sin37°=0,6 N’dir. 0–15 m boyunca her iki F-x grafiği sabittir; yatay bileşenin yaptığı iş 0,8·15=12 J, yer değiştirmeye dik düşey bileşenin işi sıfırdır.' },
      { no: '2a', soru: 'Kuvvet artışıyla iş ve yer değiştirme ilişkisi', cevap: 'Grafikte kuvvet artarken yer değiştirme de artar; bu nedenle yapılan iş artar.' },
      { no: '2b', soru: '20–30 m aralığındaki iş', cevap: 'Bu aralıkta kuvvet 40 N’den 0’a doğrusal azalır; alan üçgendir: W=½·10·40=200 J.' },
      { no: '2c', soru: 'Kuvvet 20 N olduğunda yapılan iş', cevap: 'Kuvvet 0’dan 10 m’de 20 N’a doğrusal artar. İlk 10 m’deki iş üçgen alanı ½·10·20=100 J’dir.' },
    ]),
    soruSayfasi(80, 'İş ve enerji değerlendirme çalışması', [
      { no: '3a', soru: 'Alışveriş arabasının kuvvet-konum grafiği', cevap: 'İlk bölüm x=0’dan x=20 m’ye kadar F=+20 N’dir. İkinci bölüm x=20 m’den x=−40 m’ye kadar F=−10 N’dir; grafikte kuvvet yön değişimi belirtilir.' },
      { no: '3b', soru: 'Derya’nın toplam yer değiştirmesi', cevap: 'İlk bölüm +20 m, ikinci bölüm −60 m olduğundan toplam Δx=−40 m’dir.' },
      { no: '3c', soru: 'Derya’nın yaptığı toplam iş', cevap: 'W₁=20·20=400 J, W₂=(−10)(−60)=600 J. Toplam iş 1000 J’dir.' },
    ]),
    soruSayfasi(87, 'İş ve kuvvet-yer değiştirme grafiği', [
      { no: '2.1a', soru: 'Kuvvet-yer değiştirme grafiğine göre cismin hareketini yorumlayınız.', cevap: '0–x aralığında net kuvvet +F, x–3x aralığında +F’den −F’ye doğrusal değişir ve 2x’te sıfır olur; 3x–4x aralığında kuvvet negatiftir. Cisim +x yönünde ilerliyorsa 0–2x’te sürati artar, 2x’ten sonra kuvvet hareketine ters olduğundan yavaşlar (hızının sıfırlanıp sıfırlanmadığı ilk hızına bağlıdır).' },
      { no: '2.1b', soru: '4x sonunda cisim üzerinde yapılan net işi F·x cinsinden bulunuz.', cevap: '0–x alanı +F·x, x–3x aralığındaki işaretli alan sıfır, 3x–4x aralığındaki üçgen alanı −(F·x)/2’dir. Net iş +(F·x)/2 olur.' },
    ]),
    soruSayfasi(89, 'İş ve kuvvet-yer değiştirme grafiği', [
      { no: '2.2a', soru: 'Roketin F-x grafiğini çiziniz.', cevap: 'Motor çalışırken net kuvvet F sabittir; x₀’dan motorun kapandığı x₁ konumuna kadar F-x grafiği F değerinde yataydır. Motor kapandıktan sonra net kuvvet sıfır olduğundan x₁’den sonraki grafik x ekseni üzerindedir.' },
      { no: '2.2b', soru: 'Roketin v-t grafiğini çizip hareketi yorumlayınız.', cevap: 'Motorun çalıştığı ilk t sürede a=F/m olduğundan hız v=v₀+(F/m)t doğrusal artar (başlangıçta duruyorsa v₀=0). Motor kapandıktan sonraki 2t sürede dış kuvvet olmadığından hız sabit kalır; roket aynı yönde düzgün doğrusal hareket eder.' },
      { no: '2.3', soru: 'F-x grafiklerine uygun iş hikâyeleri oluşturunuz.', cevap: 'Örnekler: (1) Cisme x kadar +F uygulanıp sonraki x kadar −F uygulanır; toplam iş sıfırdır. (2) Cisme önce artan, sonra sabit ve azalan yönde kuvvet uygulanır; son bölümdeki zıt yönlü kuvvet işin bir kısmını geri alır. (3) Cisim önce − yönde kuvvetle yavaşlatılır, sonra + yönde kuvvetle hızlandırılır; grafiğin net alanı negatif olduğundan toplam kinetik enerji azalır. Her durumda yapılan iş, grafiğin işaretli alanlarının toplamıdır.', ornekCevap: true },
    ]),
    soruSayfasi(90, 'İş ve enerji çalışma yaprağı', [
      { no: '2.3 devamı', soru: 'Dördüncü F-x grafiğine uygun bir hikâye yazınız.', cevap: 'Örnek: Cisim önce hareket yönündeki kuvvetle hızlanır, kuvvet zamanla azalır ve yönünü tersine çevirerek cismi yavaşlatır. Kuvvetin x boyunca yaptığı iş, F-x grafiğinin işaretli alanlarının toplamıdır.', ornekCevap: true },
      { no: '1', soru: '5 m sonunda cisme yapılan net işi bulunuz.', cevap: 'İlk 4 m’de +10 N kuvvetin işi 10·4=40 J, son 1 m’de harekete zıt −10 N kuvvetin işi −10·1=−10 J’dir. Net iş 30 J olur.' },
      { no: '2a', soru: '8 m yer değiştirmede kuvvetin yaptığı net iş', cevap: 'F-x grafiğinin alanı: 0–2 m üçgeni 5 J, 2–4 m dikdörtgeni 10 J, 4–6 m üçgeni 5 J, 6–8 m negatif üçgeni −5 J. Net iş 15 J’dir.' },
      { no: '2b', soru: 'Her 2 m’de yapılan işi ve hız değişimini yorumlayınız.', cevap: 'Ardışık 2 m aralıklarındaki işler +5, +10, +5 ve −5 J’dir. Başlangıç kinetik enerjisi 16 J olduğundan aralık sonlarındaki kinetik enerjiler 21, 31, 36 ve 31 J; hız büyüklükleri √21, √31, 6 ve √31 m/s olur. İlk üç aralıkta hız artar, son aralıkta azalır.' },
    ]),
    soruSayfasi(91, 'İş ve enerji çalışma yaprağı', [
      { no: '3a', soru: 'Teknenin hareketini kuvvet ve hızla ilişkilendirerek yorumlayınız.', cevap: '0–5 m’de +20 N kuvvet pozitif iş yapar ve tekne hızlanır. 5–10 m’de kuvvet sıfır, sürtünme de ihmal edildiğinden hız sabit kalır. 10–15 m’de −30 N kuvvet negatif iş yapar; tekne yavaşlayıp sahilde durur.' },
      { no: '3b', soru: 'Her kuvvetin yaptığı işi karşılaştırınız.', cevap: 'I. bölge: +20·5=+100 J; II. bölge: 0 J; III. bölge: −30·5=−150 J. Net iş −50 J’dir. Tekne durduğundan başlangıç kinetik enerjisi 50 J olmalıdır.' },
      { no: '4', soru: 'Valize zıt yönde 2 N kuvvet kaç metre daha uygulanmalıdır ki net iş sıfır olsun?', cevap: 'İlk 15 m’deki pozitif iş, alanlardan 25+50+25=100 J; 15–30 m’deki negatif iş −10−10=−20 J’dir. Mevcut net iş 80 J olduğundan bunu sıfırlamak için −2d=−80, d=40 m ek yol gerekir.' },
      { no: '5a', soru: 'Uçağın F-x grafiğini çiziniz.', cevap: '0–20 000 m aralığında kuvvet sabit +3000 N olduğundan grafikte bu aralık boyunca F=3000 N yatay doğru çizilir.' },
    ]),
    soruSayfasi(92, 'İş ve enerji çalışma yaprağı', [
      { no: '5b', soru: 'Uçak üzerinde yapılan işi hesaplayınız.', cevap: 'W=FΔx=3000·20 000=60 000 000 J=6,0·10⁷ J.' },
    ]),
    soruSayfasi(94, 'İş, enerji ve güç etkinliği', [
      { no: '1a', soru: 'Animasyondaki vinçlerin yaptığı işleri karşılaştırınız.', cevap: 'Her vinç için iş-enerji teoremine göre yapılan net iş kinetik enerji değişimine eşittir; yükü kaldıran vincin işi, kayıplar yoksa ΔEp+ΔEk=mgΔh+ΔEk olur. Sabit hızla kaldırılıyorsa ΔEk=0 ve W=mgΔh. Animasyondan kütle, yükseklik ve hız bilgileri alınarak işler karşılaştırılır; seçili QR verileri olmadan sayısal sıralama belirlenemez.' },
      { no: '1b', soru: 'Yüklerin kazandığı enerji ve konum niceliklerinden hangileri eşit olabilir?', cevap: 'Yüklerin son yükseklikleri eşitse konumları (yükseklikleri) aynıdır. Kazanılan çekim potansiyel enerjilerinin eşit olması için mgh değerlerinin, özellikle aynı g ve aynı yükseklikte kütlelerinin de eşit olması gerekir.' },
      { no: '1c–ç', soru: 'Vinçlerin farklı sürede yük kaldırması ve iş-enerji-güç ilişkisi', cevap: 'Aynı işi farklı sürelerde yapan vinçlerin güçleri farklıdır: P=W/Δt. Yük yukarı çıkarılırken vinç pozitif iş yapar ve yükün potansiyel enerjisi artar; yük indirilirken vinç kuvveti hareket yönüne zıt olduğundan yaptığı iş negatif, potansiyel enerji değişimi azalma yönündedir.' },
    ]),
    soruSayfasi(95, 'İş, enerji ve güç etkinliği', [
      { no: 'Tablo', soru: 'İş, enerji ve güç kavramlarının tanımı, ilişkisi ve birimi', cevap: 'İş, kuvvetin yer değiştirme doğrultusundaki bileşeniyle yer değiştirmenin çarpımıdır (W=FΔx; birimi J). Enerji iş yapabilme kapasitesidir (birimi J). Güç birim zamanda yapılan iş/aktarılan enerjidir (P=W/Δt; birimi W). İş enerji aktarır; güç aktarım hızını belirtir.' },
      { no: 'Değerlendirme 1a–b', soru: 'Kerem ile İrem’in yarışı, yaptıkları işler ve birim zamandaki işleri', cevap: 'Kütleleri ve ulaştıkları yükseklik aynı olduğundan yer çekimine karşı yapılan işler W=mgh eşittir (kayıplar ihmal edilirse). Kerem daha kısa sürede bitirdiği için birim zamanda yaptığı iş, yani ortalama gücü, İrem’inkinden büyüktür.' },
      { no: 'Değerlendirme 1c–ç', soru: 'Aynı işin farklı sürede yapılmasını açıklayan kavram', cevap: 'Bu fark güç kavramıyla açıklanır: P=W/t. Aynı W daha kısa sürede yapılırsa güç daha büyüktür; bu nedenle PKerem>Pİrem.' },
    ]),
    soruSayfasi(98, 'İş, enerji ve güç deneyi', [
      { no: 'Deney adım 12', soru: '1 kg kütleyi h yüksekliğe çıkarırken yapılan iş ve kazandığı enerji', cevap: 'g=10 m/s² ve sabit hız varsayımıyla W=mgh=1·10·h=10h J; cismin kazandığı çekim potansiyel enerjisi de 10h J’dir. Sayısal sonuç ölçülen h değerine göre yazılır.' },
      { no: 'Deney adım 13–15', soru: 'İş, süre, güç ve enerji kazanımı ilişkileri', cevap: 'Aynı iş daha kısa sürede yapılırsa güç daha büyüktür. Güç modeli P=W/t’dir. İdeal kaldırmada cisme aktarılan enerji, cisim üzerinde yapılan işe eşittir; yatay çekme ölçümlerinde W=FΔx ve P=W/t kullanılır.' },
      { no: 'Sorular 1a–b', soru: 'İş ve güçle ilgili boşlukları tamamlayınız.', cevap: 'a) Yapılan iş, kuvvet ve yer değiştirme değişmedikçe aynı kalır. b) Güç, yapılan iş ile doğru; işin yapılma süresi ile ters orantılıdır.' },
    ]),
    soruSayfasi(99, 'İş, enerji ve güç arasındaki ilişki', [
      { no: '2', soru: 'Aynı işin farklı sürelerde yapılması neyi ifade eder?', cevap: 'İş miktarı aynı olup süreler farklıysa güçler farklıdır. P=W/t olduğundan aynı iş daha kısa sürede yapılınca ortalama güç daha büyük olur.' },
      { no: '3', soru: 'İş, enerji ve güçle ilgili günlük yaşam posteri', cevap: 'Örnek: Bir vinç 500 kg yükü 4 m yükseltirse, g=10 m/s² ve kayıplar ihmal edildiğinde 20 000 J iş yapar. Bu işi 10 s’de yapan vincin ortalama gücü 2000 W’tır. Yükün kazandığı çekim potansiyel enerjisi yapılan işe eşittir.', ornekCevap: true },
    ]),
    soruSayfasi(101, 'İş, enerji ve güç', [
      { no: '2.4', soru: '5 tonluk yükü 3 m yüksekliğe 20 s’de kaldıran forkliftin gücü', cevap: 'm=5000 kg, g=10 m/s². Yapılan iş mgh=5000·10·3=150 000 J; P=W/t=150 000/20=7500 W=7,5 kW.' },
    ]),
    soruSayfasi(102, 'İş, enerji ve güç', [
      { no: '2.5', soru: '10 kg yükü 80 W motorla 10 s’de kaldıran sistemin yüksekliği', cevap: 'Motorun yaptığı iş W=Pt=80·10=800 J. Sabit hız ve sürtünmesiz durumda bu enerji mgh’ye eşittir: 800=10·10·h, h=8 m.' },
    ]),
    soruSayfasi(105, 'İş, enerji ve güç', [
      { no: '2.6a', soru: 'Cihazların aylık enerji tüketimi ve bedeli', cevap: 'Bilgisayar: 65 W=0,065 kW, 8 h/gün → 15,6 kWh/ay ve 23,40 TL. Ütü: 2380 W=2,38 kW, 3 h/gün → 214,2 kWh/ay ve 321,30 TL. Buzdolabı: 160 W=0,16 kW, 24 h/gün → 115,2 kWh/ay ve 172,80 TL. Toplam 345 kWh ve 517,50 TL (30 gün, 1,5 TL/kWh).'},
      { no: '2.6b', soru: 'Bir cihazın günlük kullanımını 1 saat azaltınca aylık tasarruf', cevap: 'Tasarruf=cihaz gücü(kW)·30 h·1,5 TL/kWh. Örneğin bilgisayarı her gün 1 saat daha az çalıştırmak 0,065·30=1,95 kWh, yani 2,925 TL/ay tasarruf sağlar.' },
      { no: '2.6c', soru: 'Enerji tüketim bedellerindeki fark ve tasarruf yolları', cevap: 'Farklar cihaz gücü, günlük kullanım süresi, çalışma biçimi ve enerji etiketi değerlerinden kaynaklanır. Kullanılmayan cihazı kapatmak, verimli ürün seçmek, aydınlatmada LED kullanmak ve gereksiz çalışmayı azaltmak faturayı ve toplam enerji talebini düşürür.', ornekCevap: true },
    ]),
    soruSayfasi(106, 'İş, enerji ve güç', [
      { no: '2.7', soru: 'Dizüstü ve masaüstü bilgisayarların güçleri', cevap: 'Günde 6 saat × 30 gün=180 saat çalışırlar. Dizüstü: E=27/1,5=18 kWh; P=18/180=0,1 kW=100 W. Masaüstü: E=54/1,5=36 kWh; P=36/180=0,2 kW=200 W.' },
      { no: '2.8', soru: 'Serkan ve Sabri’nin güçlerini karşılaştırınız.', cevap: 'Serkan’ın işi 40·20=800 J; 100 W güçle harcadığı süre 800/100=8 s’dir. Aynı sürede Sabri’nin işi 20·16=320 J olduğundan gücü 320/8=40 W olur.' },
    ]),
    soruSayfasi(107, 'İş, enerji ve güç çalışma yaprağı', [
      { no: '1', soru: 'Su pompasının gücü', cevap: 'P=E/t=200/10=20 W.' },
      { no: '2', soru: 'İklimleme cihazının gücü', cevap: 'Aylık enerji 90/1,5=60 kWh; çalışma süresi 5·30=150 saat. P=60/150=0,4 kW.' },
      { no: '3', soru: 'İki özdeş asansörün güçlerini karşılaştırınız.', cevap: 'Birinci asansör 12 m’yi 8 s’de, ikinci 96 m’yi 40 s’de çıkar. P₁=mg·12/8=1,5mg, P₂=mg·96/40=2,4mg; P₂/P₁=1,6. İkinci asansörün gücü birincinin 1,6 katıdır.' },
      { no: '4', soru: 'Enerji-zaman grafiğinden P₁/P₂ oranı', cevap: '0–1 s’de enerji 0’dan 8 J’ye çıkar, P₁=8 W. 1–2 s’de 8 J’den 50 J’ye çıkar, P₂=42 W. Oran P₁/P₂=8/42=4/21.' },
    ]),
    soruSayfasi(108, 'İş, enerji ve güç', [
      { no: '5', soru: 'F-x grafiğindeki işlerden 10 s sonunda harcanan gücü bulunuz.', cevap: '0–2x aralığında kuvvet 2F olduğundan yapılan iş 4Fx=40 J; buradan Fx=10 J. 2x–3x aralığında kuvvet sıfır, 3x–4x aralığında −F olduğundan ek iş −Fx=−10 J’dir. Toplam iş 30 J ve ortalama güç 30/10=3 W olur.' },
    ]),
    soruSayfasi(109, 'Enerji biçimleri etkinliği', [
      { no: 'Konuya başlarken', soru: 'Elektrikli ev aletleri elektrik enerjisini hangi enerji biçimlerine dönüştürebilir?', cevap: 'Alete göre elektrik enerjisi ısıya (ütü), ışığa (lamba), mekanik/kinetik enerjiye (vantilatör) veya sese (hoparlör) dönüşebilir; çoğu cihazda birden fazla çıkış biçimi ve ısı kaybı bulunur.' },
      { no: '2.3 etkinlik 1–2', soru: 'Mekanik, kimyasal, nükleer, ısı, ışık, ses ve elektrik enerjilerinin özellikleri', cevap: 'Mekanik enerji kinetik ve potansiyel enerjilerin toplamıdır; kimyasal enerji bağlarda, nükleer enerji atom çekirdeğinde depolanır. Isı sıcaklık farkıyla aktarılan enerjidir; ışık elektromanyetik dalgalarla, ses maddesel ortamda titreşimlerle yayılır. Elektrik enerjisi yüklerin hareketi ve elektrik alanıyla ilişkilidir. Hepsi enerji aktarımı/dönüşümünde yer alır ve SI birimi jouledür.' },
    ]),
    soruSayfasi(110, 'Enerji biçimleri etkinliği', [
      { no: '2.3 etkinlik 4–5', soru: 'Enerji biçimlerinin özellik, benzerlik ve farklılık tablosu', cevap: 'Örnek karşılaştırma: mekanik enerji hareket/konumla; kimyasal enerji moleküler bağlarla; nükleer enerji çekirdekle; ısı sıcaklık farkından dolayı aktarılan enerjidir; ışık elektromanyetik yayılmayla; ses ortam taneciklerinin titreşimiyle; elektrik enerji yükleriyle ilişkilidir. Tümü joule ile ölçülür ve dönüşebilir; ses ortam gerektirirken ışık boşlukta da yayılır, kimyasal ve nükleer enerji depolanmış enerji türleridir.', ornekCevap: true },
      { no: 'Değerlendirme 1a–b', soru: 'Yıldırım olayındaki enerji biçimleri ve sesin farklı zamanlarda duyulma nedeni', cevap: 'Yıldırım ışık ve ses enerjisi oluşturur. Işık çok hızlı yayıldığı için iki arkadaş yıldırımı yaklaşık aynı anda görür; ses havada çok daha yavaş yayıldığından uzaktaki Ahmet sesi daha geç duyar.' },
    ]),
    soruSayfasi(111, 'Enerji biçimleri etkinliği', [
      { no: 'Değerlendirme 2a', soru: 'Vantilatörde gerçekleşen enerji dönüşümleri', cevap: 'Elektrik enerjisi önce motorun mekanik enerjisine, ardından havanın hareket (kinetik) enerjisine dönüşür; cihaz aynı zamanda ses ve ısı üretir.' },
      { no: 'Değerlendirme 2b–c', soru: 'Vantilatördeki enerji kayıpları ile enerji biçimlerinin benzerlik/farklılıkları', cevap: 'Motor sargılarındaki direnç ve sürtünmeler nedeniyle enerjinin bir bölümü ısıya, ayrıca sese dönüşür. Enerji biçimleri birbirine dönüşebilir ve joule ile ifade edilir; ancak kaynakları, depolanma/taşınma yolları ve gözlenen etkileri farklıdır.' },
    ]),
    soruSayfasi(115, 'Enerji dönüşümleri', [
      { no: '2.9', soru: 'Görsellerdeki enerji dönüşümlerini yazınız.', cevap: 'Pil → el feneri: kimyasal → elektrik → ışık ve ısı. Besin → bisikletçi: kimyasal → mekanik/kinetik (bir bölümü ısı). Priz → fırın: elektrik → ısı. Yakıt → otomobil: kimyasal → mekanik/kinetik (ayrıca ısı ve ses). Priz → lamba: elektrik → ışık ve ısı. Güneş → ağaç: ışık enerjisi fotosentezle kimyasal enerjiye dönüşür; Güneş’in kaynağı nükleer füzyondur.' },
    ]),
    soruSayfasi(116, 'Enerji dönüşümleri', [
      { no: '2.10', soru: 'Cep telefonu şarj edilirken gerçekleşen dönüşümler ve enerji kaybı', cevap: 'Şebekeden gelen elektrik enerjisi adaptörde uygun elektriksel biçime dönüştürülür ve bataryada kimyasal enerji olarak depolanır. Direnç ve dönüştürücü verimsizlikleri nedeniyle enerjinin bir kısmı ısıya dönüşür; bu nedenle enerji kaybı (yararlı olmayan ısı aktarımı) vardır.' },
      { no: 'Performans görevi', soru: 'Enerji kaynakları hakkında yerel rapor', cevap: 'Örnek rapor; bölgedeki güneş, rüzgâr, su, jeotermal veya fosil kaynakları; kullanım alanları, enerji dönüşümleri, çevresel etkileri ve sürdürülebilirlik önerilerini güvenilir yerel/resmî kaynaklarla açıklayıp kaynakça vermelidir. Bölge belirtilmediğinden kaynak ve üretim verileri yerelde araştırılmalıdır.', ornekCevap: true },
    ]),
    soruSayfasi(117, 'Enerji biçimleri çalışma yaprağı', [
      { no: '1', soru: 'Enerji özellikleri ile enerji biçimlerini eşleştiriniz.', cevap: '1-ç (kimyasal), 2-a (nükleer), 3-d (potansiyel), 4-c (ses), 5-e (elektrik), 6-g (ısı), 7-f (ışık).' },
      { no: '2a–f', soru: 'Enerji biçimleri ile ilgili boşlukları doldurunuz.', cevap: 'a) mekanik, b) kimyasal, c) nükleer, ç) elektrik, d) ses, e) iç enerji, f) ışık.' },
    ]),
    soruSayfasi(118, 'Enerji biçimleri çalışma yaprağı', [
      { no: '3', soru: 'Bilim fuarı metnindeki enerji biçimleri ve dönüşümleri', cevap: 'Güneş ışığı panellerde elektrik enerjisine, elektrik de otomobilin mekanik/kinetik enerjisine dönüşür. Rüzgârın kinetik enerjisi rüzgârgülünde mekanik, jeneratörde elektrik, lambada ışık enerjisi olur. Pedalları çeviren kişinin kimyasal enerjisi mekanik, sonra elektrik ve ışığa dönüşür. Kaynayan suyun ısı enerjisi buhar/çarkta mekanik enerjiye dönüşür.' },
      { no: '4a–b', soru: 'İklimleme cihazında metindeki enerji biçimleri, özellikleri ve benzerlik/farklılıkları', cevap: 'Elektrik enerjisi cihaza güç verir; cihazın çalışmasıyla ısı soğuk ortamdan alınıp sıcak ortama aktarılır. Isı kendiliğinden sıcaktan soğuğa aktarılsa da elektrik enerjisiyle çalışan ısı pompası bu akışa karşı iş yapar. Elektrik ve ısı joule ile ölçülen enerji aktarım biçimleridir; elektrik yük hareketiyle, ısı sıcaklık farkı ve tanecik etkileşimiyle ilişkilidir.' },
    ]),
    soruSayfasi(119, 'Enerji biçimleri çalışma yaprağı', [
      { no: '5a–b', soru: 'Nükleer santralde reaktör, türbin ve jeneratördeki enerji biçimleri ve dönüşüm sırası', cevap: 'Reaktörde nükleer enerji ısıya; buharın enerjisi türbinde mekanik/kinetik enerjiye; jeneratörde mekanik enerji elektrik enerjisine dönüşür. Isı suyu buhara çevirir, buhar türbini döndürür ve jeneratör elektrik üretir.' },
      { no: '6', soru: 'Mutfak makinelerinde elektrik enerjisinin dönüşümleri', cevap: 'I hamur yoğurma makinesi: elektrik → mekanik; II buzdolabı: elektrik → mekanik (kompresör) ve ısı aktarımı; III çırpıcı: elektrik → mekanik; IV fırın: elektrik → ısı; V bulaşık makinesi: elektrik → mekanik ve ısı; VI kahve makinesi: elektrik → ısı. Ortak yön, enerjinin bir biçimden başka biçimlere dönüşmesidir; örnek: elektrikli lambanın elektrik enerjisini ışık ve ısıya çevirmesi.' },
    ]),
    soruSayfasi(120, 'Mekanik enerjiye giriş', [
      { no: 'Konuya başlarken', soru: 'Cezeri’nin su saatinde cisimlerin konumundan yararlanması', cevap: 'Yüksek konumdaki suyun çekim potansiyel enerjisi, su akıp kovaları doldurdukça hareket enerjisine dönüşür. Kovaların dolup boşalması ağırlık dengesini değiştirerek teraziyi ve bağlı mekanizmayı harekete geçirir.' },
    ]),
    soruSayfasi(121, 'Mekanik enerji bileşenleri etkinliği', [
      { no: '2.4 adım 3–5', soru: 'Serbest bırakılan topun enerjisi, hızı ve farklı yüksekliklerden bırakılınca sıçrama yüksekliği', cevap: 'Top yüksekteyken çekim potansiyel enerjisine, düşerken ayrıca kinetik enerjiye sahiptir. Hava direnci ihmal edilirse inerken potansiyel enerji kinetiğe dönüşür ve hızı artar. Gerçek çarpışmada enerjinin bir kısmı ses, ısı ve şekil değişimine gider; daha yüksekten bırakılan top genellikle daha fazla enerjiyle çarpar ve daha yükseğe sıçrar.' },
      { no: 'Değerlendirme 1', soru: 'Serbest düşen elmadaki enerji dönüşümü', cevap: 'Elma düşerken çekim potansiyel enerjisi kinetik enerjiye dönüşür; yer çekimi elmaya iş yaparak hızını artırır. Hava direnci varsa enerjinin bir bölümü ısıya dönüşür.' },
      { no: 'Değerlendirme 2', soru: 'Daldaki kuş ile aynı seviyede uçan kuşun enerjileri', cevap: 'Daldaki kuşun hızı ihmal edilirse çekim potansiyel enerjisi vardır. Uçan kuş aynı seviyede olduğundan aynı kütledeyse aynı çekim potansiyel enerjisine ek olarak kinetik enerjiye sahiptir; kütleler farklıysa potansiyel enerjileri mgh ile karşılaştırılır.' },
    ]),
    soruSayfasi(122, 'Mekanik enerji etkinliği', [
      { no: '2.5 adım 2–7', soru: '60 kg ve 80 kg sporcuların parkur konumlarında kinetik, potansiyel ve mekanik enerji tabloları', cevap: 'Sayısal değerler simülasyonda seçilen yükseklik ve hızlara bağlıdır. Her ölçüm noktası için Ep=mgh, Ek=½mv² ve Em=Ek+Ep hesaplanır. Sürtünmesiz simülasyonda aynı sporcu için Em her noktada sabittir; 80 kg kütlede aynı h ve v için 60 kg durumuna göre her enerji değeri 80/60=4/3 katına çıkar.' },
    ]),
    soruSayfasi(123, 'Mekanik enerji etkinliği', [
      { no: '2.5 adım 8–10', soru: 'Parkur boyunca enerji ve hız değişimleri; mekanik enerjinin korunumu', cevap: 'Sporcu yüksekten alçağa inerken Ep azalır, Ek ve hız artar; sürtünmesiz durumda Em=Ep+Ek sabit kalır. Aynı h ve v’de kütle artırılırsa Ep ve Ek kütleyle doğru orantılı artar. İlişki ΔEk=−ΔEp ve Em=Ek+Ep=sabit biçimindedir.' },
      { no: 'Değerlendirme 1', soru: 'Sürtünmeli parkurda mekanik ve toplam enerji', cevap: 'Sürtünme mekanik enerjinin bir kısmını ısı ve sese dönüştürür; bu nedenle Em azalır ve sporcu sürtünmesiz duruma göre daha alçak bir yüksekliğe çıkar. Enerji yok olmaz: sporcu, parkur ve çevrenin toplam enerjisi korunur.' },
      { no: 'Değerlendirme 2', soru: 'Mekanik enerjiyle ilgili bilgi görseli', cevap: 'Örnek: Salıncakta en yüksek noktalarda Ep en büyük, hız ve Ek en küçüktür; en alt noktada Ek en büyük, Ep en küçüktür. Sürtünme yoksa Em=Ep+Ek sabittir; sürtünme varsa mekanik enerjinin bir kısmı ısı ve sese dönüşür.', ornekCevap: true },
    ]),
    soruSayfasi(125, 'Yer çekimi potansiyel enerjisi', [
      { no: '2.11', soru: 'Saksı çiçeklerinin potansiyel enerjilerini karşılaştırınız.', cevap: 'Şekilde X’in kütlesi m ve yüksekliği h; Y’nin kütlesi 3m ve yüksekliği 3h; Z’nin kütlesi 2m ve yüksekliği 2h’dir. Ex=mgh, Ey=9mgh, Ez=4mgh; sıralama Ey>Ez>Ex (oran 1:9:4).'},
    ]),
    soruSayfasi(126, 'Yer çekimi potansiyel enerjisi', [
      { no: '2.12', soru: '2 m ve 5 m’den düşen 1 kg cisimlerin teneke kutuda oluşturacağı değişiklik', cevap: 'Çarpma öncesi potansiyel enerjiler sırasıyla 1·10·2=20 J ve 1·10·5=50 J’dir. Sürtünmesiz düşüşte bu enerji kinetiğe dönüşür; 5 m’den bırakılan cisim daha büyük enerji ve hızla çarpar, kutuda daha fazla şekil değişikliği oluşturur.' },
      { no: '2.13a', soru: 'K, L ve M toplarının potansiyel enerjilerini mgh cinsinden bulunuz.', cevap: 'K: (2m)g·h=2mgh; L: m·g·2h=2mgh; M: (3m)g·h=3mgh. Dolayısıyla EM>EK=EL.' },
      { no: '2.13b', soru: 'Topların yere çarptıktan sonra yükselecekleri yükseklikleri karşılaştırınız.', cevap: 'Sürtünmesiz ve enerji kayıpsız ideal çarpışma varsayımında toplar bırakıldıkları yüksekliklere geri çıkar: L (2h) en yüksek, K ve M eşit (h) yüksekliğe çıkar. Gerçek çarpışmada sıçrama oranı ayrıca esneklik/enerji kaybına bağlıdır.' },
    ]),
    soruSayfasi(127, 'Yer çekimi potansiyel enerjisi', [
      { no: '2.14a', soru: '4. kattan 2. ve 7. kata giden turistlerin potansiyel enerji değişimleri', cevap: 'Her kat arası h olduğundan 4’ten 2’ye inen turist için ΔEp=mg(2h−4h)=−2mgh; 4’ten 7’ye çıkan için ΔEp=mg(7h−4h)=+3mgh.' },
      { no: '2.14b', soru: 'Yer çekimine karşı iş yapan turist', cevap: '7. kata çıkan turist yer çekimine karşı iş yapar; ideal durumda yaptığı iş +3mgh ve potansiyel enerji artışı da 3mgh olur. 2. kata inen turistte yer çekimi pozitif iş yapar.' },
    ]),
    soruSayfasi(129, 'Esneklik potansiyel enerjisi', [
      { no: '2.15', soru: 'Yay mekanizmasıyla topu en yükseğe fırlatmak için neler yapılabilir?', cevap: 'Yayda depolanan enerji Es=½kx²’dir. Daha kalın/sert (yay sabiti k büyük) yay seçmek ve yayı esneklik sınırını aşmadan daha fazla sıkıştırmak enerjiyi artırır; top daha yükseğe çıkar.' },
    ]),
    soruSayfasi(131, 'Kinetik enerji', [
      { no: '2.16', soru: 'Cezeri’nin pompa düzeneğinde potansiyel ve kinetik enerji nerelerde bulunur?', cevap: 'Yüksekte depolanan su ve 12 m’ye çıkarılan su çekim potansiyel enerjisine sahiptir. Akan su, dönen çark ve eksen mili, hareket eden krank ve pistonlar kinetik enerjiye sahiptir. Su enerjisi çark ve mekanizma üzerinden pistona aktarılır.' },
      { no: '2.17', soru: 'Aracın hızı yarıya düşerse kinetik enerjisi nasıl değişir?', cevap: 'Ek=½mv² olduğundan hız 1/2’ye inince enerji (1/2)²=1/4 olur; kinetik enerji ilk değerinin dörtte birine düşer.' },
    ]),
    soruSayfasi(132, 'Kinetik enerji ve iş-enerji teoremi', [
      { no: '2.18a', soru: 'Üç cismin kinetik enerjilerini karşılaştırınız.', cevap: 'Şekil 1: E1=½mc². Şekil 2: E2=½m(2c)²=4E1. Şekil 3: E3=½(2m)(c/2)²=½E1. Sıralama E2>E1>E3; oran E1:E2:E3=2:8:1.' },
      { no: '2.18b', soru: 'Cisimlerin verilen hızlara ulaşmaları için gereken yer değiştirmeleri', cevap: 'İş-enerji teoremine göre W=FΔx=ΔEk. Şekil 1 için Fx=½mc². Şekil 2’de enerji değişimi 4 kat, kuvvet 2F olduğundan yer değiştirme 2x; Şekil 3’te enerji değişimi E1/2 ve kuvvet F olduğundan yer değiştirme x/2 olur.' },
    ]),
    soruSayfasi(134, 'Mekanik enerjinin korunumu', [
      { no: '2.19', soru: 'Masa üzerinden yukarı ve aşağı atılan özdeş topların yere çarpma hızlarını karşılaştırınız.', cevap: 'Hava direnci yoksa her top için enerji korunur: ½mv²son=½mc²+mgh. İki topun yere çarpma hız büyüklüğü de √(c²+2gh) olur; yönleri aşağı olsa da hız büyüklükleri eşittir.' },
    ]),
    soruSayfasi(135, 'Mekanik enerjinin korunumu', [
      { no: '2.20a', soru: 'Sürtünmesiz kaydırakta Görkem’in A noktasındaki hızı', cevap: 'Başlangıçta durgun, h=5 m ve g=10 m/s². mgh=½mv² olduğundan v=√(2gh)=√100=10 m/s.' },
      { no: '2.20b', soru: 'A noktasındaki hız 5 m/s ise mekanik enerji kaybı', cevap: 'Başlangıç enerjisi mgh=50·10·5=2500 J’dir. A’da Ep=0 alınırsa Ek=½·50·5²=625 J. Mekanik enerji kaybı 2500−625=1875 J olur.' },
      { no: '2.21', soru: 'Benzini biten otomobilin enerji biçimleri ve dönüşümleri', cevap: 'Araç yokuş inerken çekim potansiyel enerjisi kinetik enerjiye dönüşür; sürtünme ve hava direnci bir kısmını ısı ve sese aktarır. Tepeye çıkarken kinetik enerji potansiyel enerjiye dönüşür, aşağı inerken tersi gerçekleşir. Frenleme sırasında kinetik enerji çoğunlukla ısıya dönüşür; depodaki yakıt varsa kimyasal enerji de motorla mekanik enerjiye dönüşür.' },
    ]),
    soruSayfasi(137, 'Enerji kaynakları etkinliği', [
      { no: 'Konuya başlarken', soru: 'Yeni enerji kaynakları arayışının nedenleri ve gelecekteki çözümler', cevap: 'Enerji talebi artarken fosil yakıt rezervleri sınırlı, sera gazı salımları ise iklimi etkiliyor; arz güvenliği ve dışa bağımlılık da önem taşıyor. Verimlilik, güneş-rüzgâr-hidroelektrik-jeotermal gibi kaynakların uygun yerde geliştirilmesi, enerji depolama/şebeke iyileştirmeleri ve düşük karbonlu üretim seçenekleri birlikte kullanılabilir.', ornekCevap: true },
      { no: '2.6 etkinlik 1–4', soru: 'Yenilenebilir ve yenilenemeyen enerji kaynaklarının avantaj ve dezavantajları', cevap: 'Yenilenebilir kaynaklar doğal süreçlerle yenilenir, işletme sırasında genellikle daha az sera gazı üretir ve yerli kaynaklarla dışa bağımlılığı azaltabilir; ancak hava/coğrafya koşullarına bağlı üretim, arazi-ekosistem etkileri ve yatırım maliyetleri olabilir. Fosil yakıtlar depolanabilir ve gerektiğinde kullanılabilir; fakat rezervleri sınırlıdır ve yakılmaları sera gazı ile kirletici salımlarına yol açar. Nükleer enerji düşük işletme sera gazı salımı ve yüksek enerji yoğunluğu sunar; radyoaktif atık ve güvenlik yönetimi gerektirir.' },
    ]),
    soruSayfasi(138, 'Enerji kaynakları etkinliği', [
      { no: '2.6 değerlendirme 1', soru: 'Enerji kaynaklarını sürdürülebilirlik açısından değerlendiriniz.', cevap: 'Sürdürülebilirlik; kaynağın yenilenme hızı, yaşam döngüsü emisyonu, atık ve ekosistem etkileri ile güvenilirliğin birlikte değerlendirilmesini gerektirir. Güneş ve rüzgâr gibi kaynaklar işletmede düşük emisyonludur ancak üretimleri değişkendir; fosil yakıtlar süreklilik ve depolama kolaylığı sağlarken tükenme ve iklim etkisi yaratır. Verimlilik, depolama ve kaynak çeşitliliği önemlidir.', ornekCevap: true },
      { no: '2.6 değerlendirme 2', soru: 'Kömürle ve güneş enerjisiyle ısınan konutları ekonomi ve çevre bakımından karşılaştırınız.', cevap: 'Kömür yakıtı depolanıp istenen zamanda kullanılabilir; ancak yakıt ve baca giderleri, CO₂ ve hava kirleticileri oluşturur. Güneş enerjisi yerli ve işletmede düşük emisyonlu olabilir, fakat ilk kurulum maliyeti ve hava/mevsim koşullarına bağlılık vardır; ısı depolama veya yedek sistem gerekebilir.' },
    ]),
    soruSayfasi(145, 'Enerji kaynakları', [
      { no: '2.22', soru: 'Özellikleri yenilenebilir veya yenilenemeyen kaynaklarla eşleştiriniz.', cevap: '1: yenilenemeyen; 2: yenilenebilir; 3: yenilenebilir; 4: yenilenemeyen; 5: yenilenebilir; 6: yenilenemeyen. Bunlar genel özelliklerdir; her kaynağın çevresel etkisi ve depolanabilirliği teknolojiye göre de değişebilir.' },
    ]),
    soruSayfasi(146, 'Enerji kaynakları', [
      { no: '2.23', soru: 'Türkiye’de nükleer enerjiye neden ihtiyaç duyulabilir?', cevap: 'Tabloda Türkiye’nin doğal gaz payı %44, dünya payı %21,3; Türkiye’nin nükleer payı ise %0’dır. Nükleer enerji, düşük işletme sera gazı salımıyla sürekli üretim sağlayıp kaynak çeşitliliğini ve arz güvenliğini artırabilir, doğal gaza bağımlılığı azaltabilir. Atık, güvenlik, maliyet ve kaza riskleri de yönetilmelidir.' },
    ]),
    soruSayfasi(147, 'Enerji kaynaklarının avantaj ve dezavantajları etkinliği', [
      { no: '2.7 değerlendirme 1', soru: 'Türkiye’nin enerji kullanımı, üretimi ve çevre etkileri hakkındaki düşünceler', cevap: 'Örnek yanıt: Türkiye’de üretimde fosil yakıtların ve doğal gazın payını azaltmak için enerji verimliliği ve yerli yenilenebilir kaynaklar geliştirilmelidir. Kaynak seçimi arz güvenliği ve maliyet yanında emisyon, atık, su ve ekosistem etkileriyle değerlendirilmelidir.', ornekCevap: true },
      { no: '2.7 değerlendirme 2', soru: 'Yaşanılan bölge için uygun enerji kaynağı', cevap: 'Seçim güneşlenme, rüzgâr rejimi, su kaynakları, jeoloji ve yerel ekosistem verilerine bağlıdır. Örnek olarak güneşlenmesi yüksek bir bölgede çatı GES’i; kesintili üretim için depolama ve verimlilik önlemleriyle birlikte düşünülebilir. Bölge belirtilmediğinden tek bir kaynak kesin biçimde seçilemez.', ornekCevap: true },
      { no: '2.7 değerlendirme 3', soru: 'Dünyanın geleceği için tercih edilecek enerji kaynağı', cevap: 'Örnek tercih: Güneş ve rüzgâr gibi yenilenebilir kaynakları enerji depolama, güçlü şebekeler ve verimlilikle birlikte kullanmak; yerel koşulların elvermediği dönemlerde düşük karbonlu ve güvenli yedek üretimle desteklemek. Tercih, yaşam döngüsü etkileri dikkate alınarak yapılmalıdır.', ornekCevap: true },
    ]),
    soruSayfasi(148, 'Enerji kaynakları etkinliği', [
      { no: 'Öğrenme günlüğü', soru: 'Etkinlikte öğrenilenler, merak edilenler ve karşılaşılan zorluklar', cevap: 'Örnek: Yenilenebilir kaynakların sürdürülebilirlik ve dışa bağımlılık açısından katkısını; fosil yakıtların sera gazı etkisini öğrendim. Bölgedeki kaynakların gerçek üretim potansiyelini merak ettim. Farklı kaynakların artı-eksi yönlerini karşılaştırarak ve güvenilir verileri kontrol ederek zorlandığım noktaları aştım.', ornekCevap: true },
    ]),
    soruSayfasi(150, 'Enerji kaynakları', [
      { no: '2.24', soru: 'Yenilenebilir ve yenilenemeyen kaynakların küresel ısınmaya etkisini değerlendiriniz.', cevap: 'Kömür, petrol ve doğal gazın yakılması CO₂ ve başka sera gazları çıkararak küresel ısınmayı artırır. Güneş, rüzgâr ve hidrolik gibi kaynaklar işletme sırasında genellikle çok daha düşük sera gazı salımına sahiptir; ancak üretim, kurulum ve yaşam sonu etkileri vardır. Nükleer enerji işletmede düşük karbonludur fakat atık ve güvenlik riskleri ayrıca değerlendirilir.' },
      { no: '2.25', soru: 'Enerji kaynaklarını çevresel ve toplumsal etkiler tablosunda karşılaştırınız.', cevap: 'Örnek değerlendirmede fosil yakıtlarda iklim değişikliği/sera gazı, hava-su-toprak kirliliği ve istihdam-teknoloji etkileri vardır; güneş ve rüzgârın işletme sera gazı etkisi düşüktür, ancak arazi, malzeme ve üretim kaynaklı etkileri olabilir. Hidroelektrik ekosistem ve su kullanımını, jeotermal su/kimyasal salım risklerini, biyokütle yakma kaynaklı salımları, hidrojenin ise üretim yöntemine bağlı etkileri taşır. Nükleerde işletme sera gazı düşük olmakla birlikte radyoaktif atık ve güvenlik etkileri vardır. Gürültü, istihdam ve teknoloji etkileri de tesisin konum ve türüne göre değişir; bu nedenle tabloda kaynak özelindeki koşullar esas alınmalıdır.', ornekCevap: true },
    ]),
    soruSayfasi(151, 'Enerji sınıfı etiketi performans görevi', [
      { no: 'Performans görevi', soru: 'Elektrikli cihazların enerji sınıfı ve tüketimine yönelik broşür/poster', cevap: 'Örnek çalışma; en az beş cihazın etiketindeki enerji sınıfı ve gücü, ortalama günlük kullanım süresi, aylık enerji tüketimi E(kWh)=P(kW)·t(h) ve maliyeti E·tarife ile karşılaştırılır. Daha verimli cihaz seçimi, kullanılmayanları kapatma ve LED aydınlatma tasarruf sağlar. Kaynak olarak cihaz etiketleri ve güncel resmî tarife belirtilir; sayısal sonuçlar seçilen cihazlara göre doldurulur.', ornekCevap: true },
    ]),
  ];
