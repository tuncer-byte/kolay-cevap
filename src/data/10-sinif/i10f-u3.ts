import type { CevapSayfasi } from '../types';
import { G, devreCizim, olustur, soruSayfasi } from './i10f-ortak';

export const sayfalar: CevapSayfasi[] = [
    olustur(
      162,
      165,
      'Elektrik Ünitesine Giriş',
      'Elektrik devresinde yüklerin düzenli hareketi için iletken bir kapalı yol ve enerji sağlayan bir üreteç gerekir. Devre elemanları sembollerle gösterilir; akım, gerilim ve direnç farklı niceliklerdir. Güvenli çalışma için devre enerjisizken kurulur, yalıtım ve bağlantılar kontrol edilir ve açık elektrik donanımına müdahale edilmez.',
    ),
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
    soruSayfasi(225, 'Elektrik ünitesi değerlendirmesi', [
      { no: '1a', soru: 'Su kaydırağı ile basit elektrik devresinin benzerlik ve farklılıkları', cevap: 'Pompa üretece, su akışı elektrik akımına, yükseklik farkı potansiyel farka benzetilebilir. Kaydırakların farklı uzunluk/eğimi akışa karşı gösterilen etkiyle direnç benzetmesi sağlar. Ancak su makroskobik olarak akar; devrede hareket eden yüklerdir ve benzetme devreyi bütünüyle temsil etmez.' },
      { no: '1b', soru: 'Potansiyel fark, akım ve direnç tanımları', cevap: 'Potansiyel fark iki nokta arasındaki birim yük başına enerji değişimidir (V=W/q). Akım bir kesitten birim zamanda geçen yük miktarıdır (I=Δq/Δt). Direnç, iletkenin akıma karşı gösterdiği etkidir (R=V/I).' },
    ]),
    soruSayfasi(226, 'Elektrik ünitesi değerlendirmesi', [
      { no: '2a', soru: 'Su akış hızı ve vana açık kalma süresi artınca biriken su', cevap: 'Debi artarsa aynı sürede daha fazla su; süre artarsa aynı debide yine daha fazla su birikir. Biriken miktar debi ile zamanın çarpımına bağlıdır.' },
      { no: '2b', soru: 'Su modelinde akım, yük ve zaman ilişkisi', cevap: 'Bir kesitten geçen yük Q, akım I ve süre t için I=Q/t’dir; Q=It. Aynı süre içinde daha çok yük geçmesi daha büyük akım demektir.' },
      { no: '3a', soru: 'Birinci devrenin V-I grafiği', cevap: 'Noktalar (I,V)=(0,0), (0,02 A,2 V), (0,04 A,4 V), (0,06 A,6 V), (0,08 A,8 V), (0,10 A,10 V); orijinden geçen doğru.' },
    ]),
    soruSayfasi(227, 'Elektrik ünitesi değerlendirmesi', [
      { no: '3b', soru: 'İkinci devrenin V-I grafiği', cevap: 'Tablonun tutarlı ilk dört satırı (0,0), (0,01 A,2 V), (0,02 A,4 V), (0,03 A,6 V), (0,04 A,8 V) noktalarını verir. Son satır PDF metninde 10 V ve 0,5 A görünür; bu değer önceki doğrusal dizilimle çelişir, 0,05 A olması halinde aynı doğruya oturur.' },
      { no: '3c', soru: 'İki V-I grafiğinin karşılaştırılması', cevap: 'İki grafikte de gerilim akımla doğru orantılı olduğunda orijinden geçen doğrudur. İkinci direnç daha büyük olduğundan V-I grafiğinin eğimi daha büyüktür.' },
      { no: '3ç', soru: 'Ohm yasası ve tabloya göre dirençler', cevap: 'Ohm yasası V=IR’dir. Birinci devrede R=2/0,02=100 Ω; ikinci devrede ilk satıra göre R=2/0,01=200 Ω. İkinci devrenin tabloda görünen son 10 V–0,5 A çifti bu sonuçla çelişen bir baskı/veri hatasıdır.' },
    ]),
    soruSayfasi(228, 'Elektrik ünitesi değerlendirmesi', [
      { no: '4a', soru: 'Dört devredeki bağlantı türleri', cevap: 'Şekil a: üç direnç seri. Şekil b: üç direnç paralel. Şekil c: R₁ ve R₂ paralel, bu birleşim R₃ ile seri. Şekil ç: R₂ ve R₃ paralel, bu birleşim R₁ ile seri.' },
      { no: '4b', soru: 'Devrelerin eşdeğer dirençleri', cevap: 'a) 3+6+6=15 Ω. b) 1/(1/3+1/6+1/6)=1,5 Ω. c) (3·6)/(3+6)+6=8 Ω. ç) (6·6)/(6+6)+3=6 Ω.' },
      { no: '4c', soru: 'Eşdeğer dirençle ilgili yanlış çıkarım', cevap: 'D yanlıştır; seri bağlı dirençlerin eşdeğeri dirençlerin toplamıdır ve devredeki en büyük dirençten büyüktür.' },
      { no: '4ç', soru: 'Ütüde şekil c ve ç devrelerinden hangisi daha hızlı ısıtır?', cevap: 'Aynı 15 V üreteçte P=V²/Rₑş. Şekil c için P=225/8 W, şekil ç için P=225/6 W olduğundan şekil ç daha yüksek güç aktarır ve ideal koşullarda daha hızlı ısıtır.' },
    ]),
    soruSayfasi(229, 'Elektrik ünitesi değerlendirmesi', [
      { no: '5a', soru: 'Altı pil şemasının üreteç gerilimi, ana kol ve pil akımı', cevap: 'Şekil 1: iki seri pil ile üç paralel pil grubu seri; Vₜ=3V, I=3V/R. Seri pillerin her birinden 3V/R, paralel koldaki her pilden V/R geçer. Şekil 2: bir pil seri, dört pil paralel; Vₜ=2V, I=2V/R; seri pil 2V/R, paralel pillerin her biri V/(2R) taşır. Şekil 3: beş pil aynı yönde seri; Vₜ=5V, I=5V/R ve her pil akımı 5V/R. Şekil 4: beş pil paralel; Vₜ=V, I=V/R ve her pil akımı V/(5R). Şekil 5: üç pil seri, ardından iki paralel pil seri; Vₜ=4V, I=4V/R; seri pillerden 4V/R, paralel kollardaki her pilden 2V/R geçer. Şekil 6: beş hücre seri, üçü bir yönde ve ikisi ters yönde; Vₜ=(3−2)V=V, I=V/R; her hücreden akım büyüklüğü V/R geçer.' },
      { no: '5b', soru: 'En uzun süre ışık veren pil bağlantısı', cevap: 'Beş pilin paralel bağlandığı şekil 4’te her bir pil en küçük akımı (V/5R) sağlar; özdeş pillerin toplam kapasitesi en yüksek olduğundan sistem en uzun süre ışık verir.' },
    ]),
    soruSayfasi(230, 'Elektrik ünitesi değerlendirmesi', [
      { no: '6a', soru: 'Elektrik güvenliği için güvenilir bilgi kaynakları', cevap: 'Resmî kamu kurumlarının (AFAD, ilgili bakanlıklar), elektrik dağıtım kuruluşlarının ve üniversitelerin güncel güvenlik rehberleri tercih edilir; yetkin uzmanlık, kaynakça ve birbiriyle tutarlı doğrulama aranır.' },
      { no: '6b', soru: 'Aşınmış kablo ve kıvılcım tehlikesine karşı önlemler', cevap: 'Şarj cihazı derhâl güvenli biçimde prizden çıkarılmalı; hasarlı kablo/cihaz kullanılmamalı, yetkili servisçe değiştirilmelidir. Kıvılcım veya yangın riskinde prize/iletken kısma dokunmadan enerjiyi güvenli noktadan kesip acil yardım istenmelidir.' },
      { no: '6c', soru: 'Güvenlik bilgisinin doğruluğunu sınama', cevap: 'Bilginin resmî ve uzman bir kaynaktan yayımlandığı, tarihi, kanıtları ve kaynakçası kontrol edilir; birden fazla bağımsız güvenilir kaynakla karşılaştırılır.' },
    ]),
    soruSayfasi(231, 'Elektrik ünitesi değerlendirmesi', [
      { no: '6ç', soru: 'Elektrik kazası önlemleri için doğru/yanlış dizisi', cevap: 'I–VI sırasıyla D, Y, D, Y, D, D. II’de ortam nemli de olmamalı; IV’te çıplak tele dokunulmamalı.' },
      { no: '7a', soru: 'Van de Graaff jeneratörüne dokununca saçların dikilmesi', cevap: 'Yükler vücuda ve saç tellerine geçer. Teller aynı tür yükle yüklenip birbirini ittiğinden saçlar dikilir.' },
      { no: '7b', soru: 'Yüklü öğrenci metal nesneye veya toprağa dokunursa', cevap: 'Yük farkı iletken üzerinden boşalır ve öğrenci nötrlenmeye yaklaşır; ani boşalma kıvılcım/çarpılma oluşturabileceğinden deney yalnızca kontrollü, güvenli düzenekte yapılmalıdır.' },
    ]),
    soruSayfasi(232, 'Elektrik ünitesi değerlendirmesi', [
      { no: '7c', soru: 'Kapı koluna dokunurken çarpılma ve kuru hava', cevap: 'Vücutta biriken statik yük ile metal arasındaki potansiyel fark, dokunma anında hızlı yük boşalmasına ve küçük bir elektrik çarpması hissine yol açar. Kuru havada yükler nemli havaya göre daha zor sızarak birikir.' },
      { no: '8a', soru: 'Akımın bağlı olduğu değişkenler', cevap: 'Elektrik akımı bir kesitten geçen yük miktarının bu yükün geçiş süresine oranıdır: I=Δq/Δt.' },
      { no: '8b', soru: 'Aynı sürede geçen yük iki katına çıkarsa akım', cevap: 'Süre sabitse yük iki katına çıkınca akım da iki katına çıkar.' },
      { no: '8c', soru: 'Aynı yük 2t sürede geçerse akım', cevap: 'I=Q/(2t) olur; aynı yükün t süresinde geçmesine kıyasla akım yarıya iner.' },
    ]),
    soruSayfasi(233, 'Elektrik ünitesi değerlendirmesi', [
      { no: '9a', soru: 'Ohm yasası tablosunun doldurulması', cevap: 'İlk ölçümde V_R=1 V ve I=1 A olduğundan R=1 Ω. Ampulü sabit direnç kabul ederek kaynak 3 V olduğunda toplam direnç 1,5 Ω, akım 2 A ve dirençteki gerilim 2 V; kaynak 4,5 V olduğunda akım 3 A ve direnç gerilimi 3 V olur. Model V_R=IR.' },
      { no: '9b', soru: 'Ampul devreden çıkarılırsa ölçü aletlerinin değerleri', cevap: 'Ampulün çıkarılması seri devreyi açar; akım sıfır olur. Direnç üzerinden akım geçmediğinden direncin uçlarındaki gerilim de 0 V, ampermetre 0 A gösterir.' },
      { no: '9c', soru: 'Devrenin doğru şematik gösterimi', cevap: 'A seçeneği: ampermetre devreye seri, voltmetre ölçülecek dirence paralel bağlanmıştır.' },
    ]),
    soruSayfasi(234, 'Elektrik ünitesi değerlendirmesi', [
      { no: '10a', soru: 'İkinci lambanın sönme nedeni ve ilk ampermetre değeri', cevap: 'Ampermetre ideal olup ikinci lambaya paralel bağlandığından onu kısa devre eder; ikinci lambanın uçları arasındaki gerilim sıfır olur. Akım yalnız birinci 2 Ω lambadan geçer: I=12/2=6 A.' },
      { no: '10b', soru: 'İki lambayı yakacak ampermetre ve voltmetre bağlantısı', cevap: 'Ampermetreyi iki lambayla seri, voltmetreyi lambalardan birinin uçlarına paralel bağlayınız; paralel ölçü aleti lamba yolunu kısa devre etmemelidir.' },
      { no: '10c', soru: 'Düzeltilmiş devrede ölçü aletlerinin göstergesi', cevap: 'İki 2 Ω lamba seri olduğundan Rₜ=4 Ω ve I=12/4=3 A. Voltmetre bir lambaya paralel bağlanırsa onun gerilimi V=IR=3·2=6 V olur.' },
      { no: '10ç', soru: 'İlk hatalı devrede kaynak 8 V olursa ölçü değerleri', cevap: 'Ampermetre yine ikinci lambayı kısa devre eder; akım birinci 2 Ω lambadan geçer ve I=8/2=4 A olur. Kısa devre edilen ikinci lambanın uçlarındaki voltmetre 0 V gösterir.' },
    ]),
    soruSayfasi(235, 'Elektrik ünitesi değerlendirmesi', [
      { no: '10d', soru: 'Ohm Yasası önermeleri', cevap: 'I doğrudur; sabit gerilimde R artarsa I=V/R azalır. II yanlıştır, ampermetre seri bağlanır. III yanlıştır; voltmetrenin iç direnci çok büyük seçilir. Doğru seçenek A (yalnız I).' },
      { no: '11a', soru: 'Üç pil bağlantısında ana kol akımı ve tükenme süresi', cevap: 'Sekiz özdeş pil ve şekildeki yük için seri satırında I=2V/R ve tükenme süresi t verilmiştir; buradan eşdeğer yük direnci 4R olur. Sekiz pil paralel bağlanırsa toplam gerilim V, ana kol akımı V/(4R), her pil akımı V/(32R) ve çalışma süresi 64t olur. Dört seri pilin oluşturduğu iki paralel kol biçimindeki birleşik bağlantıda toplam gerilim 4V, ana kol akımı V/R, her pil akımı V/(2R) ve çalışma süresi 4t olur.' },
      { no: '11b', soru: 'Uzun süre aydınlatma için pil bağlama tercihi', cevap: 'Uygun çalışma gerilimi yeterliyse paralel bağlantı pillerin akımı paylaşmasını ve daha uzun süre enerji vermesini sağlar. Birleşik bağlantı ise gerilimi seri gruptan, kapasiteyi paralel kollardan artırarak parlaklık ve çalışma süresi arasında denge kurar.' },
    ]),
    soruSayfasi(239, 'Dalgalar ünitesi ön değerlendirmesi', [
      { no: 'A1–3', soru: 'Görsellerdeki hareketleri sınıflandırma ve karşılaştırma', cevap: 'Örnek sınıflandırma: öteleme a, c, d; dönme b; titreşim/salınım ç, e. Bisiklet ve otomobil tekerlekleri ayrıca döner; taşıtların bütünü öteleme yapar. Türk bayrağının hareketine örnek olarak rüzgârda sallanan perde verilebilir. b’deki vantilatör sürekli bir eksen çevresinde döner; e’deki sarkaç denge konumu çevresinde ileri-geri salınır.', ornekCevap: true },
      { no: 'B1–2', soru: 'Kanyon yankısından uzaklığı bulma ve sıcak havanın etkisi', cevap: 'Sesin gidip dönme süresi 2 s olduğundan tek yön süresi 1 s’dir. Uzaklık d=340·1=340 m. Daha sıcak havada ses daha hızlı yayıldığı için aynı uzaklıktaki yankı daha kısa sürede geri döner.' },
    ]),
    soruSayfasi(240, 'Periyodik hareketler etkinliği', [
      { no: '1', soru: 'Periyodun zamanı ölçmedeki işlevi', cevap: 'Bir salınımın periyodu sabit kaldığında her çevrim eşit bir zaman aralığı sağlar. Çevrimleri sayıp periyotla çarparak geçen süre ölçülebilir; sarkaçlı saat bu düzenli tekrarı zaman ölçümünde kullanır.' },
    ]),
    soruSayfasi(241, 'Basit sarkaç ve yay sarkacı etkinliği', [
      { no: '2', soru: 'Görsellerdeki hareketlerin özellikleri ve benzerlikleri', cevap: 'Örnek yanıt: salıncaktaki çocuk, saat sarkacı, trambolinde tekrarlı sıçrama ve pogo çubuğuyla zıplama denge konumu çevresinde yinelenirse periyodik harekettir. Salıncak ve saat sarkacı salınım bakımından; trambolin ve pogo çubuğu ise yay/esneklik etkisiyle tekrarlı hareket bakımından benzer. Günlük benzerlere saat sarkacı, salıncak ve yaylı oyuncak örnek verilebilir.', ornekCevap: true },
      { no: '5–6', soru: 'Sarkaç deneyinde ölçüm yöntemi', cevap: 'Her düzenekte 10 tam titreşimin süresini kronometreyle ölçüp 10’a bölerek periyodu bulun; üç ölçümün ortalamasını alın. Farklı uzunluk/kütle ve yay sertliği/kütle durumlarını aynı yöntemle karşılaştırın. Tabloya gerçek deney ölçümleri yazılmalı; PDF’de bu gruba ait sayısal sonuç verilmediğinden değer uydurulmaz.' },
    ]),
    soruSayfasi(242, 'Periyot deneyinin değerlendirilmesi', [
      { no: '7–10; Değerlendirme 1–2', soru: 'Basit ve yay sarkaçlarında periyodu etkileyen değişkenler', cevap: 'Küçük açılı basit sarkaçta T=2π√(L/g): ip uzunluğu artınca periyot artar; kütle periyodu değiştirmez. Yay sarkacında T=2π√(m/k): kütle artınca periyot artar, yay sabiti (sertlik) artınca azalır. Deney verileri bu eğilimlerle karşılaştırılmalı; ölçülmemiş periyot değerleri yazılmamalıdır. Doğal titreşim frekansı, dış zorlayıcı etki yokken sistemin salınım frekansıdır.' },
    ]),
    soruSayfasi(244, 'Sarkaçlı saat örneği', [
      { no: 'a–b', soru: 'Sarkaç kütlesi veya uzunluğu değişirse saatin doğruluğu', cevap: 'Kütle artışı küçük salınımlı basit sarkacın periyodunu değiştirmez; saat doğru çalışmayı sürdürür. Çubuğun kısalması periyodu azaltır, sarkaç daha sık salınır ve saat ileri gider; zamanı doğru ölçmez.' },
    ]),
    soruSayfasi(245, 'Periyodik hareket sorusu', [
      { no: '4.1a–b', soru: 'Yay-kütle sistemiyle hızlı ve yavaş metronom ritmi', cevap: 'T=2π√(m/k) olduğundan en hızlı ritim için en sert yay (1. yay) ve en küçük kütle (3. kütle); en yavaş ritim için en yumuşak yay (3. yay) ve en büyük kütle (1. kütle) seçilir.' },
      { no: '4.1c', soru: '1. yay ve 2. kütleyle benzer periyotlu ikinci düzenek', cevap: 'Periyot eşitliği için m/k oranı eşit olmalıdır. Yalnızca yayların ve kütlelerin büyük-orta-küçük sıralaması verildiğinden kesin eşleşme hesaplanamaz; örnek bir seçim 2. yay ile 3. kütledir. Gerçek eşleşme, yay sabitleri ve kütlelerin sayısal değerleriyle kontrol edilir.', ornekCevap: true },
    ]),
    soruSayfasi(246, 'Basit ve yay sarkacı soruları', [
      { no: '4.2a–b', soru: 'Basit sarkaçta ip uzunluğu ve kütlenin etkisi', cevap: 'Tabloda ip 10 cm’den 50 cm’ye uzadıkça periyot 0,63 s’den 1,40 s’ye yükseliyor; uzunluk artışı periyodu artırır. İp 40 cm sabitken kütle 50–250 g arasında değişse de periyot 1,2 s kalır; küçük açılarda kütle etkili değildir.' },
      { no: '4.3', soru: 'Yay sarkacı kronometresini beş dakikalık videoya ayarlama', cevap: 'Kronometre 300 s gerçek sürede 260 s gösterdiğinden yavaş çalışıyor. Yay sarkacının periyodu azaltılarak saat hızlandırılmalıdır: kütleyi azaltmak veya yayı daha sert (k’sı büyük) seçmek T=2π√(m/k)’yi düşürür. Ölçüm aralığı daha sonra gerçek zamanla kalibre edilir; mevcut sayım aralığı 1 s kabul edilirse hedef yaklaşık 0,867 s olur.' },
    ]),
    soruSayfasi(247, 'Periyot ve frekans soruları', [
      { no: '4.4a–b', soru: 'Salıncak sürati ve çocukların yer değiştirmesi', cevap: 'Ayşe’nin birim zamanda daha çok salınım yapması frekansının daha büyük olmasıyla ilişkilidir. Yer değiştirince periyotları kütleye göre değil ip uzunluğuna göre değişir: Ahmet uzun ipten kısa ipe geçtiği için periyodu azalır; Ayşe kısa ipten uzun ipe geçtiği için periyodu artar.' },
      { no: '4.5', soru: 'Basit/yay sarkacı genellemelerindeki boşluklar', cevap: '1) ip uzunluğu; 2) yay sabiti; 3) periyot; 4) genlik; 5) frekans.' },
    ]),
    soruSayfasi(248, 'Periyodik hareket kavramlarını eşleştirme', [
      { no: '4.6', soru: 'İfadeleri terimlerle eşleştirme', cevap: 'I–a (ip uzunluğu), II–c (basit sarkaç), III–e (kütle), IV–d (periyodik hareket), V–b (doğal titreşim frekansı).' },
    ]),
    soruSayfasi(249, 'Dalgaların temel özellikleri etkinliği', [
      { no: 'Konuya başlarken', soru: 'Meksika dalgası ve su dalgasının farkları; dalga örnekleri', cevap: 'İkisinde de bir bozuntu/ritim ilerler ve enerji aktarımı olur; Meksika dalgasında kişiler yerlerinde ayağa kalkıp oturur, su dalgasında su tanecikleri denge çevresinde hareket eder. Bir Meksika dalgası az kişiyle de başlatılabilir, ancak yayılma daha kısa bir mesafede gerçekleşir. Ses, yay, su ve ışık dalgaları günlük örneklerdir; ışık elektromanyetik, diğerleri mekaniktir.', ornekCevap: true },
      { no: '1', soru: 'Dönme, öteleme ve titreşim hareketleri', cevap: 'Dönme: cismin bir eksen çevresinde açısal hareketi. Öteleme: cismin bütün noktalarının aynı yönde eşit yer değiştirmesi. Titreşim: denge konumu çevresinde tekrarlı ileri-geri hareket.' },
    ]),
    soruSayfasi(250, 'Dalgalardaki temel nicelikler etkinliği', [
      { no: '3; 5–7', soru: 'Dalga şekilleri, tepe-çukur, dalga boyu ve genlik', cevap: 'Örnek çizimlerde Meksika dalgası yan yana insanlarla ilerleyen bir atım; su dalgası merkezden dışa yayılan halkalar; bayrak dalgası ip/şerit boyunca ilerleyen enine biçim olarak gösterilebilir. Dalga boyu, ardışık iki tepe veya iki çukur arasındaki uzaklıktır. Tepe ve çukur denge konumuna göre en büyük uzanımlardır; bu uzaklığın büyüklüğü genliktir.', ornekCevap: true },
    ]),
    soruSayfasi(251, 'Dalga nicelikleri etkinliği', [
      { no: '8–12; Değerlendirme 1', soru: 'Dalga boyu, frekans, periyot ve sürat', cevap: 'Dalga boyu λ ardışık aynı fazdaki noktalar arası uzaklık (m), frekans f bir saniyedeki titreşim/dalga sayısı (Hz), periyot T bir tam titreşim süresi (s) olup f=1/T’dir. λ cetvelle, T kronometreyle; f ise belirli süredeki çevrimler sayılarak ölçülebilir. Dalga sürati v=λf=λ/T’dir. Aynı ip/ortam ve gerilmede daha hızlı sallamak f’yi artırıp T’yi azaltır; ortam sürati sabit olduğundan λ küçülür. Animasyondan okunacak sayısal değerler ölçülmelidir, burada verilmediğinden uydurulmaz.' },
    ]),
    soruSayfasi(252, 'Dalgaların temel kavramları değerlendirmesi', [
      { no: '2–4', soru: 'Sabit frekans, farklı dalga görünümleri ve notalar', cevap: 'Frekans sabitse periyot T=1/f değişmez; aynı ortamda dalga boyu artarsa v=λf gereği yayılma sürati artar. K, L ve M aynı ortamda olduğundan hızları eşittir; grafikten λ_L>λ_K>λ_M, bu nedenle f_M>f_K>f_L. Aynı havada ses sürati sabittir; f_sol>f_mi olduğundan λ_sol<λ_mi.' },
    ]),
    soruSayfasi(254, 'Dalga boyu ve frekans örneği', [
      { no: 'Örnek', soru: 'Özdeş yaylarda verilen dalga boyları ve frekans oranı', cevap: 'K yayında 12 cm’de 3 tam dalga olduğundan λ_K=4 cm; L yayında 12 cm’de 1,5 dalga olduğundan λ_L=8 cm. Yaylar özdeş ve gerilmeleri aynı olduğundan hızları eşittir; f_K/f_L=λ_L/λ_K=2.' },
    ]),
    soruSayfasi(255, 'Dalga boyu ve yayılma sürati soruları', [
      { no: '4.7a–b', soru: 'Eş derinlikte dalga boyunun K-L arasında değişmesi', cevap: 'Ortam derinliği aynı olduğundan dalga sürati yaklaşık sabittir. Şekilde K’den L’ye doğru dalga boyu büyüyorsa kaynağın titreşim frekansı zamanla azalmıştır (v=λf). K→L sıralamasında ilk dalganın λ’sı beşinciden küçük, süratleri eşit, ilk dalganın frekansı daha büyüktür.' },
      { no: '4.8', soru: 'Genlik-konum ve genlik-zaman grafiğinden dalga sürati', cevap: 'Konum grafiğinde ardışık tepeler arası λ=8 cm; zaman grafiğinde iki ardışık tepe arası T=10 s. v=λ/T=8/10=0,8 cm/s.' },
    ]),
    soruSayfasi(256, 'Dalga hareketi çalışma yaprağı', [
      { no: '1a–ç', soru: 'K-L aralığı 30 cm olan dalga', cevap: 'K bir tepe, L sonraki ikinci çukur olduğundan aralarında 1,5 dalga boyu vardır: 30=1,5λ ve λ=20 cm. v=8 cm/s için f=v/λ=0,4 Hz. Genlik 4 cm’dir. Kaynak f=0,5 Hz olursa aynı ortamda v sabit kalır ve λ=v/f=8/0,5=16 cm olur; çizim genliği 4 cm, dalga boyu 16 cm olan sinüs dalgasıdır.' },
      { no: '2', soru: 'La notasının havadaki dalga boyu', cevap: 'λ=v/f=340/440≈0,773 m (yaklaşık 0,77 m).' },
    ]),
    soruSayfasi(257, 'Osiloskop dalga grafiği çalışma yaprağı', [
      { no: '3', soru: 'Grafikteki dalga ifadelerinin doğru-yanlış değerlendirmesi', cevap: 'Sırasıyla D, Y, D, D, Y. Genlik 0,75 V’tur; 1,5 cm ifadesi yanlıştır çünkü genlik dikey gerilim ekseninde ölçülür. Bir tam dalganın yatay uzunluğu 8 cm’dir. Periyot 2 s olduğundan f=1/T=0,5 Hz, 2 Hz değildir.' },
    ]),
    soruSayfasi(258, 'Dalgaların sınıflandırılması etkinliği', [
      { no: 'Konuya başlarken', soru: 'Yağmur damlasının oluşturduğu su dalgası ve konuşma sesi', cevap: 'İkisi de enerji taşıyan mekanik dalgalardır ve yayılmak için maddesel ortama ihtiyaç duyar. Su yüzeyinde tanecik hareketi hem enine hem boyuna bileşenler içerirken havadaki ses dalgası boyunadır; yayılma süratleri de ortam özelliklerine göre farklıdır. Günlük dalgaların tüm özellikleri aynı değildir: ışık elektromanyetiktir ve boşlukta da yayılır.' },
      { no: '2', soru: 'Görsellerdeki dalga örneklerini tanıma', cevap: 'Örnek sınıflandırma: a) deniz/su dalgası, b) ses, c) yayda boyuna sıkışma dalgası, ç) deprem dalgası, d) termal kamerada kızılötesi, e) yayda enine dalga, f) lazer ışığı, g) su yüzeyinde halka dalgaları, h) mikrodalga. a, b, c, ç, e ve g mekanik; d, f ve h elektromanyetiktir.', ornekCevap: true },
    ]),
    soruSayfasi(259, 'Dalga türlerini sınıflandırma etkinliği', [
      { no: '3–5', soru: 'Örnekleri sınıflandırma ve doğru-yanlış tablosu', cevap: 'Titreşim doğrultusuna göre b ve c boyuna, e enine, a ve g yüzey dalgası olarak hem enine hem boyuna; deprem (ç) hem enine hem boyuna, d/f/h elektromanyetik enine dalgadır. Enerjiye göre a/b/c/ç/e/g mekanik, d/f/h elektromanyetiktir. Örnek D/Y dizisi: 1 Y (enine-boyuna titreşim doğrultusuna göre sınıflanır), 2 D, 3 Y (ultrasonik ses dalgası kullanılır), 4 D, 5 D, 6 Y, 7 D.' },
    ]),
    soruSayfasi(260, 'Mekanik ve elektromanyetik dalgalar', [
      { no: '2', soru: 'Dalgaları ortam gereksinimine göre sınıflandırma', cevap: 'Ses ve deprem dalgaları mekaniktir; enerji aktarımı ortam taneciklerinin titreşimiyle olduğundan maddesel ortama ihtiyaç duyar ve boşlukta yayılmaz. Elektromanyetik dalgalar (ör. ışık) boşlukta da yayılabildiğinden maddesel ortam gerektirmez.' },
    ]),
    soruSayfasi(263, 'Dalga türü ve titreşim doğrultusu sorusu', [
      { no: '4.9', soru: 'Günlük olaylarda oluşan dalgaların tür ve doğrultuları', cevap: 'Oda lambası: görünür ışık, elektromanyetik-enine. Bahçedeki çocuğa seslenme: ses, mekanik-boyuna. Havuzda suyu hareketlendirme: su dalgası, mekanik ve hem enine hem boyuna bileşenli. Zemin hareketiyle binanın titreşmesi: deprem dalgaları, mekanik; enine ve boyuna bileşenler içerebilir.' },
    ]),
    soruSayfasi(264, 'Dalga türleri çalışma yaprağı', [
      { no: '1', soru: 'Dalga kavramlarıyla boşluk doldurma', cevap: 'I radyo dalgaları; II gama ışınları; III görünür bölge; IV mekanik; V radyo; VI su ve deprem; VII uzanım; VIII titreşim.' },
      { no: '2', soru: 'Mekanik ve elektromanyetik dalgaların farkları', cevap: 'Yıldız ışığı elektromanyetik dalgadır ve uzay boşluğunda yayılır. Fanustaki zilin sesi mekanik dalgadır, boşlukta yayılamaz; telefon ekranından gelen ışık elektromanyetiktir ve boşlukta ilerleyebilir. Her iki tür dalga enerji taşır; mekanik dalga ortam taneciklerinin titreşimini gerektirir.' },
    ]),
    soruSayfasi(265, 'Dalga türleri eşleştirme çalışma yaprağı', [
      { no: '3–4', soru: 'Günlük olayları ve dalga özelliklerini eşleştirme', cevap: 'I Mekanik: b,c,f,g. II Elektromanyetik: a,ç,d,e. III Enine: elektromanyetik örnekler a,ç,d,e ile su ve deprem örnekleri c,f (bunlar aynı zamanda boyuna bileşen de içerir). IV Boyuna: ses örnekleri b,g ve su/deprem dalgalarının boyuna bileşenleri c,f. Tabloda: yay enine veya boyuna, mekanik; su enine ve boyuna, mekanik; deprem enine ve boyuna, mekanik; ses boyuna, mekanik; radyo, mikrodalga, kızılötesi, görünür, morötesi, X ve gama dalgaları enine ve elektromanyetiktir.' },
    ]),
    soruSayfasi(267, 'Dalgaların yayılma sürati etkinliği', [
      { no: '2a–c', soru: 'Tekne sesinin su altında yakından duyulması', cevap: 'Ses suda havaya göre daha hızlı yayıldığından teknenin sesi su altındaki kişiye daha erken ulaşır ve tekne daha yakınmış gibi algılanabilir. Ses sürati kaynağa değil, yayıldığı ortamın özelliklerine bağlıdır; bu sonuç bütün dalga türleri için aynı şekilde genellenemez.' },
      { no: '3–5', soru: 'Su, ses ve elektromanyetik dalga süratini araştırma planı', cevap: 'Örnek deney planında tek değişkeni (su derinliği, ipin gerilimi ya da sesin yayıldığı ortam) değiştirip kaynak ve ölçüm koşullarını sabit tutun; bilinen uzaklıkta geçen süreyi ölçerek v=d/t hesaplayın. Ölçülmemiş sonuç değerleri yazmayın. Elektromanyetik dalgalar boşlukta yaklaşık 3·10⁸ m/s ile yayılır; maddesel ortama girdiklerinde hızları genellikle azalır. Su dalgasında derinlik, seste ortamın esnekliği/yoğunluğu ve sıcaklık etkilidir.', ornekCevap: true },
    ]),
    soruSayfasi(269, 'Dalga sürati etkinliği değerlendirmesi', [
      { no: '1–5', soru: 'Dalga sürati, ortam etkisi, teleskoplar ve slogan', cevap: 'Dalga sürati, dalga biçiminin birim zamanda aldığı yoldur; v=λf=d/t. Günlük gözlemlerde farklı ortamlar farklı sürat doğurur. Morötesi, X ve gama ışınlarının önemli bir bölümü atmosferde soğurulduğundan bunları inceleyen teleskoplar uzaya kurulur. Ses katılarda tanecikler arası etkileşim güçlü ve tanecikler yakın olduğu için genellikle daha hızlı yayılır. Örnek slogan: “Ortam değişirse dalganın hızı da değişir.”', ornekCevap: true },
    ]),
    soruSayfasi(270, 'Ses dalgalarının farklı ortamlarda yayılması', [
      { no: 'Örnek', soru: 'Bardak-telefon düzeneğinde sesin daha net duyulduğu durum', cevap: 'İp gerginken sesi bardak-telefon düzeneğinde daha net duyar; titreşim ipteki katı ortam boyunca havaya göre daha hızlı/etkili aktarılır.' },
    ]),
    soruSayfasi(271, 'Sesin yayılma sürati soruları', [
      { no: '4.10', soru: 'Tren sesinin rayda havadan daha hızlı yayılmasının nedeni', cevap: 'Ses mekanik dalgadır; yayılma sürati ortamın esnekliği, yoğunluğu ve tanecik etkileşimine bağlıdır. Raydaki katı madde titreşimleri havaya göre daha hızlı ilettiğinden ses ray boyunca yaklaşık 14 kat hızlı ulaşır.' },
      { no: 'Örnek', soru: 'Suda derinlik arttıkça ses süratinin artması', cevap: 'Derinlikte basınç artışı su taneciklerini daha yakın hâle getirip sesin iletimini hızlandırabilir; yoğunluk ve sıcaklık da sürati etkiler. Sorudaki ölçümde basınç/yoğunluk etkisi baskın olduğu için dibe yakın noktada ses daha hızlıdır; sıcaklık etkisi ayrı değerlendirilmelidir.' },
    ]),
    soruSayfasi(272, 'Dalga sürati ve dalga türleri soruları', [
      { no: '4.11', soru: 'Kıyı bölgelerinde dalga süratlerinin farklı olması', cevap: 'Kıyı dalgalarının sürati su derinliğine bağlıdır. Daha derin olan 3. bölgede süratin en büyük, daha sığ olan 2. bölgede en küçük olması c₃>c₁>c₂ sıralamasını açıklar.' },
      { no: '4.12', soru: 'Mekanik ve elektromanyetik dalga örnekleri', cevap: 'Şimşek ışığı elektromanyetik, gök gürültüsü sesi mekaniktir. Fanustaki zil sesi mekanik, lamba ışığı elektromanyetiktir. Cep telefonu-baz istasyonu ve uydu telefonu bağlantıları elektromanyetik radyo dalgalarıyla sağlanır. Mekanik dalgalar maddesel ortam gerektirir; elektromanyetik dalgalar boşlukta da yayılır.' },
    ]),
    soruSayfasi(274, 'Su dalgalarında yansıma ve kırılma kavram haritası', [
      { no: 'Kavram haritası', soru: 'Yansıma ve kırılma kavramlarını ilişkilendirme', cevap: 'Örnek bağlantılar: Yansımada gelme açısı yansıma açısına eşittir; aynı ortamda hız, frekans ve dalga boyu değişmez. Kırılmada frekans değişmez; ortamın derinliği değiştiğinde hız ve dalga boyu değişir, dalga doğrultusu genellikle normale göre bükülür. Sığlaşırken hız ve dalga boyu azalır, derinleşirken artar.', ornekCevap: true },
    ]),
    soruSayfasi(275, 'Su dalgalarında yansıma ve kırılma etkinliği', [
      { no: '4.1', soru: 'Dalgakıranların dalga etkisini azaltması', cevap: 'Örnek yanıt: Dalgakıran, kıyıya ulaşan dalga enerjisini azaltacak biçimde kıyıdan uygun uzaklık ve doğrultuda yerleştirilir. Dalga yönü, kıyı şekli, su derinliği, erozyon ve ekosistem etkileri birlikte değerlendirilmelidir; tek bir yerleşim her kıyı için uygun değildir.', ornekCevap: true },
      { no: '4.2', soru: 'Yansıyan ve kırılan su dalgalarının çizimi ve karşılaştırılması', cevap: 'Yansımada ışın normale göre simetrik çizilir (gelme açısı=yansıma açısı); aynı ortamda sürat, frekans ve dalga boyu değişmez. Kırılmada frekans korunur; sığ bölgeye geçen dalganın sürati ve dalga boyu azalır, ışın normale yaklaşır. Çizim, verilen dalga cephesi aralıkları ve geliş doğrultusuna göre yapılmalıdır.' },
    ]),
    soruSayfasi(276, 'Su dalgalarında kırılma etkinliği', [
      { no: '4.3–4.4', soru: 'Sığ ve derin bölge sınırında dalga cephesi çizimi', cevap: 'Sığdan derine geçişte dalga sürati ve dalga boyu artar; frekans aynı kaldığından dalga cephesi aralıkları büyür ve ışın normalden uzaklaşır. Derinden sığa geçişte bunun tersi olur. Verilen geliş açısına göre ışın ve ona dik dalga cepheleri çizilir.' },
      { no: '4.5', soru: 'Su derinliği değişince dalga özelliklerinin değişimi', cevap: 'Kaynak frekansı değişmediği için sınırın iki tarafında frekans aynıdır. Derinlik arttıkça su dalgasının sürati ve dalga boyu artar; derinlik azalınca ikisi de azalır.' },
    ]),
    soruSayfasi(277, 'Su dalgalarında yansıma ve kırılma değerlendirmesi', [
      { no: '4.6–4.8', soru: 'Yansıma-kırılma çizimleri ve su-hava ses dalgalarının karşılaştırılması', cevap: 'Yansımada gelme ve yansıma açıları normale göre eşittir; kırılmada frekans korunur, hız ve dalga boyu değişir. Sığdan derine geçen su dalgası hızlanıp normalden uzaklaşır. Ses havadan suya geçerken daha hızlı yayılır; frekans değişmeden dalga boyu artar, eğik gelişte doğrultu değişebilir. Çizimlerde dalga cepheleri yayılma ışınına dik olmalıdır.', ornekCevap: true },
    ]),
    soruSayfasi(280, 'Su dalgalarının engellerden yansıması', [
      { no: '4.13', soru: 'İki engele çarpan su dalgasının yansıma açısı', cevap: 'İlk engelden yansıdıktan sonra dalga ikinci, yatay engele 30° gelme açısıyla ulaşır; normale göre yansıma açısı da 30° olur. Şekilde yüzeyle yapılan açı isteniyorsa karşılığı 60°’dir.' },
      { no: '4.14', soru: 'XY dalga cephesinin 6t sonraki konumunu çizme', cevap: 'Izgarada her t aralığında dalga cephesini bir kare köşegeni kadar ilerletip, yatay sonra düşey engelde normale göre simetrik yansıtın. Başlangıç noktaları X=(3,3), Y=(5,1) ve birim kare koordinatları kullanıldığında 6t sonraki cephe X′=(3,3) ile Y′=(1,5) arasındadır; çizim engellerdeki yansımaları izlemelidir.' },
    ]),
    soruSayfasi(281, 'Su dalgalarının süratini araştırma etkinliği', [
      { no: '4.15', soru: 'Dalga leğenlerinde dalga sayısı, kaynak aralığı ve su derinliği', cevap: 'Daha derin su dalgasının sürati daha büyüktür; kaynak frekansı veya üretilen dalga sayısı tek başına aynı ortamda yayılma süratini değiştirmez. Bu nedenle öğrencilerin fiziksel yorumları (Onur, Elis ve Ecem) doğrudur. Ancak ilk dalganın karşı uca varışıyla son dalganın varışı arasındaki süre, tek bir dalganın yol alma süresi değildir; sürati güvenilirce karşılaştırmak için belirli bir dalga cephesinin bilinen mesafeyi geçme süresi ölçülmelidir.' },
      { no: 'b', soru: 'Üçüncü leğendeki su derinliğini değiştirme önerisi', cevap: 'Üçüncü leğenin derinliği birinciyle eşitlenirse, aynı frekans ve aynı ortam koşullarında süratleri karşılaştırılabilir. Alternatif olarak yalnızca derinlik değiştirilip tek dalga cephesinin yol alma süresi ölçülmelidir.' },
    ]),
    soruSayfasi(284, 'Su dalgalarının kırılmasına örnek', [
      { no: '4.16', soru: 'Sığ ve derin su ortamları arasındaki dalga cephesi ve hız ilişkisi', cevap: 'Sığ sudan derin suya geçerken frekans sabit kalır; hız ve dalga boyu artar. Kırılan ışın normalden uzaklaşır. Kırılan ışının yönü şekil üzerindeki normal ve geliş açısı kullanılarak çizilir.' },
    ]),
    soruSayfasi(285, 'Su dalgalarında derinliğin dalga süratine etkisi', [
      { no: '4.17', soru: 'X, Y ve Z bölgelerindeki doğrusal su dalgalarını karşılaştırma', cevap: 'Şekilde dalga boyu X’ten Y’ye, Y’den Z’ye artar. Aynı kaynağın frekansı her bölgede sabit olduğundan v=fλ bağıntısıyla sürat sıralaması vZ>vY>vX olur; buna karşılık su derinliği de Z’de en fazla, X’te en azdır.' },
    ]),
    soruSayfasi(286, 'Su dalgalarının kırılma çizimi', [
      { no: '4.18', soru: 'Cam levha üzerindeki sığ bölgede doğrusal dalga cephesi', cevap: 'Cam levhanın üstündeki sığ bölgede dalga yavaşlar ve dalga boyu küçülür; frekans sabit kalır. Dalga doğrultusu eğik gelişte normale yaklaşır, levhadan çıkıp derin suya geçerken hızlanarak normalden uzaklaşır. Çizimde cephe aralıkları sığ kısımda daha küçük olmalıdır.', ornekCevap: true },
    ]),
    soruSayfasi(287, 'Su dalgalarında yansıma ve kırılma şekillerini yorumlama', [
      { no: '4.19', soru: 'Şekillerdeki gelme/kırılma açıları, hız değişimi, ortam ve doğrultu', cevap: 'a) 2 ve 8. b) 2. c) 2 ve 5. ç) 1–9’un tümünde frekans değişmez. d) 2 ve 5 (sığdan derine). e) 1 ve 4 (derinden sığa). f) 3 ve 9; 3’te kırılma doğrultuyu saptırmaz, 9’da normal doğrultusunda yansıma aynı çizgi üzerinde gerçekleşir.' },
    ]),
    soruSayfasi(288, 'Su dalgalarında kırılma karar ağacı', [
      { no: '4.20', soru: 'Karar ağacında doğru çıkış yolunu bulma', cevap: 'İzlenen yol 4 numaralı çıkışa ulaşır. Derinden sığa geçişte dalga normale yaklaşır; sığdan derine geçişte normalden uzaklaşır. Frekans sınırda değişmediğinden frekansa ilişkin “değişir” önermesi yanlıştır.' },
    ]),
    soruSayfasi(290, 'Deprem ve rezonans konusu giriş etkinliği', [
      { no: 'Konuya başlarken', soru: 'Kuşların, salıncağın ve binaların titreşimlerini rezonansla ilişkilendirme', cevap: 'Bir salıncağı doğal frekansına yakın aralıklarla itmek genliği artırır; uygun olmayan fazda itmek salınımı azaltabilir. Kuşun kanat çırpma ritmi uçuş koşullarına uyum sağlamazsa enerji verimi düşebilir. Binaların deprem tepkisi doğal frekans, sönüm, yapı yüksekliği, zemin ve malzemeye bağlıdır; rezonans riski yapının zorlayıcı titreşim frekansına yaklaşmasıyla artar.', ornekCevap: true },
    ]),
    soruSayfasi(291, 'Deprem kavramları ve güvenli yaşam etkinliği', [
      { no: '4.21', soru: 'Odak, merkez üssü, büyüklük ve şiddet kavramları', cevap: 'Odak (hiposantr), kırılmanın yer içinde başladığı noktadır; merkez üssü, odağın yeryüzündeki izdüşümüdür. Büyüklük kaynağın açığa çıkardığı enerjiyi, şiddet ise belirli bir yerde gözlenen etkileri ve hasarı anlatır. Şiddet uzaklık, zemin ve yapı dayanımına göre değişir; büyüklük aynı deprem için tek kaynak değeridir.' },
      { no: 'Araştırma ve güvenlik', soru: 'Deprem öncesi, sırası ve sonrasında yapılacaklar', cevap: 'Örnek: Eşyaları sabitlemek, aile acil durum planı ve toplanma yeri belirlemek; sarsıntıda çök-kapan-tutun yapıp pencerelerden ve devrilebilecek eşyalardan uzak durmak; sarsıntı bitince gaz/elektrik tehlikesine dikkat ederek güvenli biçimde binadan çıkmak ve resmî duyuruları izlemek.', ornekCevap: true },
    ]),
    soruSayfasi(292, 'Deprem kavram haritası', [
      { no: 'Kavram haritası', soru: 'Deprem, fay, odak, merkez üssü, büyüklük ve şiddet kavramlarını ilişkilendirme', cevap: 'Örnek bağlantılar: Fay kırılması deprem dalgaları üretir; kırılmanın başladığı nokta odak, yüzeydeki izdüşümü merkez üssüdür. Büyüklük kaynağın enerjisiyle, şiddet ise belirli konumdaki gözlenen etkiyle ilgilidir. Zemin ve yapı özellikleri şiddeti etkiler.', ornekCevap: true },
    ]),
    soruSayfasi(295, 'Deprem ve rezonans örnek sorusu', [
      { no: 'Örnek', soru: 'Zorlayıcı frekans ile doğal frekansın eşleşmesi', cevap: 'Zorlayıcı frekans sistemin doğal frekansına yaklaştığında rezonans oluşur ve titreşim genliği büyüyebilir. Genliğin ne kadar artacağı sönüme ve dış kuvvetin özelliklerine de bağlıdır.' },
    ]),
    soruSayfasi(296, 'Deprem büyüklüğü ve şiddeti', [
      { no: '4.22', soru: 'Haritadaki A ve C noktalarındaki deprem değerlerini açıklama', cevap: 'Büyüklük, tek bir deprem için kaynağın açığa çıkardığı enerjiyi belirtir ve aynı olayda konuma göre değişmez. Haritadaki A ve C değerleri aynı deprem için farklı görünüyorsa bunlar büyüklük değil yerel şiddet/etki değerleri olmalı ya da farklı olaylara ait olmalıdır. Merkez üssünden uzaklaştıkça, diğer koşullar eşitken sarsıntı ve hasar genellikle azalır; derin odakta yüzeye ulaşan sarsıntı da çoğunlukla daha zayıf olur.' },
    ]),
    soruSayfasi(297, 'Rezonans örneklerini sınıflandırma', [
      { no: '4.22', soru: 'Günlük yaşam ve teknoloji rezonans örneklerinin türünü belirleme', cevap: 'Salıncak, köprü titreşimi, opera sanatçısının sesinin bardağı titreştirmesi, araç titreşimi ve vurulan camın titreşmesi mekanik/ses rezonansı örnekleridir. Mikrodalgada su moleküllerinin elektromanyetik alanla etkileşmesi dielektrik ısınmadır; bunu mekanik rezonansla özdeşleştirmemek gerekir. MR cihazında atom çekirdeklerinin rezonansı nükleer manyetik rezonanstır; belirli frekanstaki radyo devresi ise elektriksel rezonanstır.' },
    ]),
    soruSayfasi(298, 'Türkiye’de deprem riski ve sismik boşluklar', [
      { no: 'Harita yorumu', soru: 'Deprem tehlikesi yüksek bölgelerle sismik boşlukları karşılaştırma', cevap: 'Sismik boşluklar, etkin fay üzerindeki geçmişte kırılmış çevre kesimlere rağmen görece uzun süredir büyük deprem üretmemiş bölümlerdir; haritada tehlikeli faylarla örtüşmeleri hazırlık ve risk azaltma çalışmalarına öncelik verilmesini destekler. Bu durum depremin zamanını veya kesin yerini öngörmez; yapı güvenliği ve yerel tehlike verileri esas alınmalıdır.', ornekCevap: true },
    ]),
    soruSayfasi(299, 'Deprem ve rezonans doğru-yanlış değerlendirmesi', [
      { no: 'Doğru/Yanlış', soru: 'Deprem, büyüklük, şiddet ve rezonans önermeleri', cevap: 'Sırasıyla: Y, D, Y, D, Y, D, Y, D. Odak yer içindedir, merkez üssü yüzey izdüşümüdür; büyüklük kaynak enerjisidir, şiddet yerel etkiyi tanımlar. Rezonans zorlayıcı ve doğal frekanslar birbirine yaklaştığında belirginleşir; sadece zorlayıcı frekansın doğal frekanstan büyük olması rezonans koşulu değildir.' },
    ]),
    soruSayfasi(302, 'Deprem etkilerini azaltmaya yönelik STEM tasarımı', [
      { no: 'Tasarım görevi', soru: 'Deprem kaynaklı hasarı azaltan model/çözüm tasarlama', cevap: 'Örnek çözüm: Yapı maketi ile tabanı arasına yatay yönde esneyebilen ve enerjinin bir kısmını sönümleyen izolatör katmanı ekleyin; düşey yükü taşıyacak rijit elemanları koruyun. Aynı sarsma koşullarında izolatörlü ve izolatörsüz maketin hareketini karşılaştırıp gözlemleri kaydedin. Sonuçlar deney yapılmadan sayısal değer olarak verilmemelidir.', ornekCevap: true },
    ]),
    soruSayfasi(303, 'Deprem yalıtımı ve çözüm önerileri', [
      { no: 'Tasarım sunumu', soru: 'Deprem yalıtım modelini açıklama ve geliştirme', cevap: 'Örnek sunum: Taban yalıtımı zeminin yatay hareketinin üst yapıya aktarımını azaltıp yapının salınım periyodunu uzatabilir; sönümleyiciler enerji dağıtır. Tasarım; düşey yük taşıma, yatay yer değiştirme boşluğu, dayanıklılık, bakım ve maliyet ölçütleriyle değerlendirilir. Modelde gözlenmeyen performans veya ölçüm sonucu iddia edilmemelidir.', ornekCevap: true },
    ]),
    soruSayfasi(304, 'Deprem yalıtım sistemleri', [
      { no: '4.23', soru: 'Deprem izolatörlerinin çevreye ve yapıya etkisi', cevap: 'Örnek yanıt: Kauçuk ve çelik izolatörler yapının yatay hareketini artırıp üst yapıya aktarılan ivme/kuvvetleri azaltabilir; böylece hasar ve onarım atığı azalabilir. Üretim, nakliye, bakım ve kullanım ömrü sonunda geri dönüşüm etkileri de değerlendirilmelidir. Sistem doğru tasarım ve düzenli denetim gerektirir.', ornekCevap: true },
      { no: '4.24', soru: 'Kauçuk ve çelik levhalı izolatörün işlevi', cevap: 'Kauçuk katman yatay esneklik ve enerji sönümleme sağlarken çelik levhalar düşey yük taşıma kapasitesini ve biçim kararlılığını artırır. Katmanlı sistem deprem hareketinin üst yapıya iletimini azaltacak biçimde çalışır.' },
    ]),
    soruSayfasi(166, 'Basit elektrik devresi etkinliği', [
      { no: 'Konuya başlarken', soru: 'Su ısıtıcısında basit devre elemanları ve arıza kontrolü', cevap: 'Isıtıcının devresinde şebeke/üreteç, bağlantı iletkenleri, anahtar-termostat ve ısıtıcı direnç bulunur. Bir eleman eksik veya açık devreyse akım kesilir. Isıtıcı çalışmıyorsa önce enerji beslemesi, fiş-kablo, anahtar/termostat ve rezistans bağlantısı güvenli biçimde kontrol edilir; cihaz açılmadan önce fiş çekilir.', ornekCevap: true },
    ]),
    soruSayfasi(167, 'Su tesisatı ile elektrik devresini karşılaştırma etkinliği', [
      { no: '1–4', soru: 'Pompa, boru, vana, daralmış boru ve su akışının devre benzetmeleri', cevap: 'Pompa üretece (gerilim kaynağına), boru iletken tele, vana anahtara, kireçle daralmış boru dirence, su akışı elektrik akımına benzetilir. Vana açılınca/anahtar kapanınca akış başlar; daralma akışı azaltır, direnç akımı sınırlar. Benzetme, yüklerin devredeki davranışını birebir açıklamaz.' },
    ]),
    soruSayfasi(168, 'Su tesisatı ile elektrik devresini karşılaştırma etkinliği', [
      { no: '6–9', soru: 'Akım, potansiyel fark ve direnç çıkarımları', cevap: 'Suyun akışı elektrik akımı benzetimidir. Pompa basıncı arttıkça debi artar; devrede üreteç gerilimi artınca, direnç sabitken akım artar (I=V/R). Borunun kesit alanı, uzunluğu ve maddesi direnci etkiler: dar/uzun boru daha çok, geniş/kısa boru daha az direnç gösterir; iletkende bu, telin kesit alanı, uzunluğu ve özdirencine karşılık gelir. Akım I=Δq/Δt, potansiyel fark V=ΔE/q, direnç R=V/I olarak tanımlanır.' },
      { no: 'Değerlendirme 1', soru: 'Üreteç gerilimi artınca akım ve direnç nasıl değişir?', cevap: 'Ohmik devrede sıcaklık ve diğer koşullar sabitse direnç değişmez. Üreteç gerilimi artarsa Ohm yasasına göre akım aynı oranda artar.' },
    ]),
    soruSayfasi(170, 'Su kaydırağı ve elektrik devresi benzetmesi', [
      { no: 'a–c', soru: 'Kayan kişiler, kıvrımlı kaydırak ve yükseklik benzetmeleri', cevap: 'Kayan kişiler elektrik akımına; kıvrımlı kaydırak akıma karşı koyan dirence; kaydırağın yüksekliği ise potansiyel farka karşılık gelir. Kıvrımlı yol hareketi zorlaştırdığı gibi direnç de akımı sınırlar.' },
    ]),
    soruSayfasi(171, 'Otoyol ve elektrik akımı benzetmesi', [
      { no: 'a–ç', soru: 'Enerji kaynağı, yol, iletken özellikleri ve gişe benzetmeleri', cevap: 'Araçlara enerji sağlayan yakıt/enerji kaynağı üretece; otoyol iletken tele; yolun uzunluğu, genişliği ve yapısı iletkenin uzunluk, kesit alanı ve özdirencine; bariyerli gişe ise akımı açıp kapatan anahtara benzetilir. Daha kalın ve kısa iletkenin direnci daha küçüktür; özdirenç de iletken maddesine bağlıdır.' },
    ]),
    soruSayfasi(172, 'Su tesisatı ve basit devre çalışma yaprağı', [
      { no: '1a–ç', soru: 'Su deposu, vana ve sayacın devre karşılıkları', cevap: 'Su deposu üretece; yüksek konumu suya potansiyel enerji kazandırdığı için iki nokta arasındaki yükseklik farkı potansiyel farka benzetilir. Vana anahtar, su sayacı ise devrede geçen akımın ölçümünü yapan ampermetreye karşılık gelir.' },
    ]),
    soruSayfasi(173, 'Enerji ve su döngüsü benzetmeleri', [
      { no: '2a–b', soru: 'Tren öyküsündeki devre elemanları ve şeması', cevap: 'I’deki enerji kaynağı üreteç, II’deki raylar iletken tel, III’teki hareket engelleri direnç, IV’teki makinistin kontrolü anahtar benzetmesidir; lokomotif motoru devredeki alıcıya (ör. lamba) karşılık gelir. Şemada üreteç, kapalı anahtar, alıcı ve iletken teller tek bir kapalı çevrim oluşturmalıdır.' },
      { no: '3', soru: 'Su tesisatı parçalarını elektrik devresiyle eşleştirme', cevap: 'Pompa–üreteç (b), su boruları–iletken tel (a), vana–anahtar (f), akan su–elektrik akımı (ç), borunun akışı etkileyen fiziksel özelliği–direnç (c) olarak eşleştirilir.' },
    ]),
    soruSayfasi(175, 'Elektrik akımı etkinliği', [
      { no: '2', soru: 'K ve L musluklarının debilerinin karşılaştırılması', cevap: 'Aynı sürede özdeş kaplarda biriken su miktarı K’de daha fazla olduğundan K musluğunun debisi L’den büyüktür.' },
      { no: '3a–b', soru: 'Su debisi ile elektrik akımının ilişkisi', cevap: 'Boru kesitinden birim zamanda geçen su miktarı debidir ve elektrik akımına benzer. Birim zamanda kesitten geçen yük arttıkça akım artar: I=Δq/Δt.' },
    ]),
    soruSayfasi(176, 'Elektrik akımı çalışma yaprağı', [
      { no: '3', soru: 'Farklı kesit alanlarından geçen yük miktarlarının karşılaştırılması', cevap: 'Durağan akımda aynı sürede iletkenin K, L ve M kesitlerinden geçen toplam yük aynıdır; kesit alanı (2A, A veya 3A) bu toplam yükü değiştirmez. Geniş kesitte yük taşıyıcıları daha düşük sürüklenme hızıyla, dar kesitte daha yüksek sürüklenme hızıyla geçebilir.' },
      { no: 'Değerlendirme 1–2', soru: 'Su analojisinde akım, yük ve zaman', cevap: 'Akım suyun debisine, yük belirli sürede akan toplam su miktarına, zaman ise akışın sürdüğü süreye benzer. I=q/t bağıntısına göre aynı sürede daha çok yük geçmesi akımı artırır; aynı yük daha uzun sürede geçerse akım azalır.' },
    ]),
    soruSayfasi(178, 'Sıvılarda elektrik akımı örneği', [
      { no: 'Örnek', soru: 'A-D tüplerindeki iyon akımlarının karşılaştırılması', cevap: 'Kesitten geçen yüklerin işaretleri değil, büyüklükleri toplanır. A’da 1 pozitif+2 negatif, B’de 3 negatif, C’de 2 pozitif+2 negatif ve D’de 2 pozitif+1 negatif iyon hareketi olduğundan akım oranı I_C>I_A=I_B=I_D olur.' },
    ]),
    soruSayfasi(179, 'Aküde yük hareketi ve akım yönü', [
      { no: 'a–b', soru: 'Elektron ve pozitif iyon hareketinden akım yönü', cevap: 'Elektron 2 yönünde, pozitif iyon 1 yönünde hareket ettiğinden geleneksel akım her ikisinin oluşturduğu yönde, 1 yönündedir. Elektronlar akünün pozitif kutbuna doğru ilerler; iletkendeki elektronların düzenli hareketi elektrik akımını oluşturur.' },
    ]),
    soruSayfasi(180, 'Elektrik akımının oluşumu', [
      { no: '3.3', soru: 'Anahtar kapanınca lambanın hemen yanması', cevap: 'Anahtar kapanınca devrenin tamamında elektrik alan çok hızlı biçimde kurulur; iletken boyunca zaten bulunan serbest elektronlar eşzamanlı olarak sürüklenmeye başlar. Tek bir elektronun lambaya kadar gitmesi beklenmediğinden, elektronların küçük sürüklenme hızına rağmen lamba hemen ışık verir.' },
    ]),
    soruSayfasi(181, 'Ohm Yasası etkinliği', [
      { no: 'Konuya başlarken', soru: 'Elektrikli cihazlarda ölçüm aletlerinin yararı', cevap: 'Ampermetre ve voltmetre akım ile potansiyel farkı güvenli biçimde ölçerek devrenin doğru çalışıp çalışmadığını, aşırı akım/gerilim olup olmadığını ve arızanın nerede aranacağını belirlemeye yardım eder. Ölçüm aletleri doğru aralıkta ve uygun bağlantıyla kullanılmalıdır.' },
      { no: '1a–c', soru: 'Isınan kabloda akım, düşük şebeke gerilimi ve direnç', cevap: 'Direnç sabitse kablodan geçen akım arttıkça Joule ısısı/gücü (P=I²R) artar ve kablo daha çok ısınır. Direnç sabitken şebeke geriliminin düşmesi akımı azaltır; makine gereken gücü alamayıp düzgün çalışmayabilir. Gerilim sabitken devre direncini artırmak akımı azaltır (I=V/R).' },
      { no: '2', soru: 'V, I ve R arasındaki ilişki için hipotez', cevap: 'Sabit sıcaklıkta bir direnç için uçlarındaki gerilim arttıkça akım aynı oranda artar; direnç arttığında aynı gerilimde akım azalır. Bu ilişki V=IR ile ifade edilir.', ornekCevap: true },
    ]),
    soruSayfasi(182, 'Ohm Yasası ölçüm etkinliği', [
      { no: '4–6', soru: 'Dirençli devrede ölçüm bağlantıları ve tablo', cevap: 'Direnç değeri ve güç kaynağına bağlı ölçümler deneydeki gerçek bileşenlere göre kaydedilir. Voltmetre direncin uçlarına paralel, ampermetre devreye seri bağlanır. Her gerilim ayarında aynı direnç için I=V/R kullanılır; direnç belirtilmediğinden sayısal tablo ölçümle doldurulmalıdır.', ornekCevap: true },
    ]),
    soruSayfasi(183, 'Ohm Yasası grafiği ve değerlendirme', [
      { no: '7–10', soru: 'V-I grafiği, eğim ve matematiksel model', cevap: 'Sabit dirençte V-I grafiği orijinden geçen doğrudur; V/I oranı ve grafiğin eğimi R’yi verir. Gerilim ve akım doğru orantılıdır: V=IR.' },
      { no: '11', soru: 'Direnç veya kesit alanı iki katına çıkarılırsa akım', cevap: 'Sabit gerilimde direnç iki katına çıkarsa I=V/R gereği akım yarıya iner. Telin uzunluğu ve maddesi sabitken kesit alanı iki katına çıkarsa R=ρL/A gereği direnç yarıya iner ve akım iki katına çıkar.' },
      { no: 'Değerlendirme 1–2', soru: 'Trafik benzetmesi ve deney tasarımı', cevap: 'Potansiyel fark trafiği harekete geçiren itici etkiye, akım birim zamanda geçen araç sayısına, direnç yolun akışı zorlaştıran özelliğine benzetilebilir. Deneyde direnci sabit tutup gerilimi birkaç değerde değiştirin; her seferinde V ve I’yi ölçüp V-I grafiği çizin. Sonra gerilimi sabit tutarak farklı dirençlerle karşılaştırın.' },
    ]),
    soruSayfasi(185, 'Ohm Yasası çalışma sorusu', [
      { no: '3.4a–b', soru: 'Apollo 13 cihazlarının akım sınırı', cevap: 'Haberleşme cihazı I=28/2=14 A, yaşam destek sistemi I=12/1=12 A çeker; birlikte 26 A ile 20 A sınırını aşarlar. Cihazlar aynı anda çalıştırılmamalı, yaşam desteği öncelenerek haberleşme gerektiğinde kısa süreyle kullanılmalıdır. Haberleşme gerilimi 16 V olduğunda akım 16/2=8 A olur.' },
    ]),
    soruSayfasi(186, 'Ohm Yasası çalışma yaprağı', [
      { no: '1a–ç', soru: 'İki devrede ve değiştirilen bileşenlerde ampermetre okumaları', cevap: 'Zeynep: I=10/2=5 A. Hasan: I=20/5=4 A. 10 V üreteç ve 5 Ω dirençle I=2 A; 20 V üreteç ve 2 Ω dirençle I=10 A.' },
      { no: '1d', soru: 'Direnç uçlarındaki potansiyel farkı ölçme', cevap: 'Voltmetre ölçülecek direncin iki ucuna paralel bağlanır; devreyi kesip seri bağlanmaz.' },
    ]),
    soruSayfasi(187, 'Ohm Yasası ve reosta soruları', [
      { no: '2', soru: 'V-I grafiğinden vücut dirençlerinin oranı', cevap: 'Eğim R=V/I’dir. Grafikte Burak için R_B=0,5 V/(0,5 mA)=1000 Ω, Erdinç için R_E=0,5 V/(2,5 mA)=200 Ω; R_B/R_E=5.' },
      { no: '3', soru: 'Dimmer reostasında akımların oranı', cevap: 'A-C aralığının toplam direnci 10 Ω, lamba direnci de 10 Ω’dur. Sürgü A’dayken etkin reosta direnci 10 Ω ve I₁=20/20=1 A; B orta noktadayken etkin kısım 5 Ω, I₂=20/15=4/3 A olur. Dolayısıyla I₁/I₂=3/4.' },
    ]),
    soruSayfasi(189, 'Dirençlerin bağlanması etkinliği', [
      { no: 'Konuya başlarken', soru: 'Mahya lambaları ve ev sigortalarında bağlantı türlerinin rolü', cevap: 'Mahya lambaları paralel kollara bağlanırsa bir lambanın kopması diğer kolların yanmasını engellemez; seri bağda tek arıza tüm diziyi söndürür. Ev tesisatında cihazların bağımsız çalışması için paralel bağlantı kullanılır. Aşırı akımda sigorta devreyi keserek kabloların ısınmasını ve yangın riskini azaltır.' },
      { no: '1', soru: 'Seri, paralel ve birleşik bağlantı deneyi için hipotez', cevap: 'Örnek hipotez: aynı üreteçte seri direnç eklemek eşdeğer direnci artırıp ana kol akımını azaltır; paralel kol eklemek eşdeğer direnci azaltıp ana kol akımını artırır. Birleşik devrenin eşdeğeri her seri/paralel bölüm sadeleştirilerek bulunur.', ornekCevap: true },
    ]),
    soruSayfasi(190, 'Direnç bağlantıları deney etkinliği', [
      { no: '2–8', soru: 'Dört direnç için bağlantı olasılıkları ve eşdeğer direnç öngörüleri', cevap: 'Örnek bağlantılar: dördünü seri, dördünü paralel, iki seri kolu paralel veya seri-paralel karma düzen. Seri direnç eklemek eşdeğer direnci artırır ve aynı kaynakta ana kol akımını azaltır. Paralel kol eklemek eşdeğer direnci azaltır ve ana kol akımını artırır. Karma devre, önce paralel alt gruplar sonra seri bölümler sadeleştirilerek hesaplanır.', ornekCevap: true },
    ]),
    soruSayfasi(192, 'Direnç bağlantıları deney soruları', [
      { no: '1–4', soru: 'Seri, paralel ve birleşik dirençlerde akım, gerilim ve eşdeğer direnç', cevap: 'Seride Rₑş=ΣR, akım her dirençte aynıdır ve kaynak gerilimi direnç gerilimlerinin toplamıdır. Paralelde 1/Rₑş=Σ(1/R), her kolun gerilimi kaynak gerilimine eşit, ana kol akımı kol akımlarının toplamıdır. Birleşik devrede alt gruplar sırayla sadeleştirilir; her bölümde seri/paralel kuralları uygulanır.' },
    ]),
    soruSayfasi(196, 'Dirençlerin eşdeğerini hesaplama', [
      { no: '3.5', soru: 'Üç eş direnç düzeninin eşdeğerlerini sıralama', cevap: '1. devrede beş direnç seri olduğundan R₁=5R; 2. devrede üç direnç seri olduğundan R₂=3R. 3. devrede uçlar arasında iki paralel R yolu ve bunlarla seri iki R bulunur; R₃=R+(R∥R)+R=2,5R. Büyükten küçüğe sıralama R₁>R₂>R₃ olur.' },
    ]),
    soruSayfasi(198, 'Seri bağlı dirençler sorusu', [
      { no: '3.6a–ç', soru: '3 Ω, 4 Ω ve 5 Ω dirençli seri devre', cevap: '5 Ω dirençte 30 V ölçüldüğünden seri akım I=30/5=6 A’dır. 3 Ω üzerindeki gerilim 18 V, 4 Ω üzerindeki gerilim 24 V; üreteç gerilimi bunların ve 30 V’un toplamı olan 72 V’tur.' },
    ]),
    soruSayfasi(202, 'Paralel bağlı dirençler sorusu', [
      { no: '3.8a–b', soru: 'R₃ ve farklı kaynak gerilimlerinde kol akımları', cevap: 'İlk durumda 8 Ω’luk R₁’den 3 A geçtiğinden paralel kolların gerilimi 24 V’tur. R₂=8 Ω kolundan da 3 A geçer; ana akım 8 A olduğuna göre R₃ kolu 2 A taşır ve R₃=24/2=12 Ω’dur. V=48 V için (I₁,I₂,I₃; I)=(6,6,4;16) A; V=96 V için (12,12,8;32) A.' },
    ]),
    soruSayfasi(204, 'Birleşik direnç devresi sorusu', [
      { no: '3.9', soru: 'Isıtıcının iki bölümündeki akımların oranı', cevap: 'İlk paralel bölümün eşdeğer direnci 2 Ω, ikinci bölümdeki iki 6 Ω paralel direncin eşdeğeri 3 Ω’dur. Bölümler seri ve ana akım 10 A olduğundan ilk bölümdeki gerilim 20 V, A₁ kol akımı 20/4=5 A’dır. İkinci bölümdeki gerilim 30 V, A₂ kol akımı 30/6=5 A’dır; I₁/I₂=1.' },
    ]),
    soruSayfasi(205, 'Bahçe aydınlatmasında seri-paralel lambalar', [
      { no: '3.10a–c', soru: '15 özdeş lambalı iki paralel kolun gerilimi ve arıza durumu', cevap: 'Şekildeki iki paralel dizide M’nin bulunduğu beş lambalı kolda her lamba seri olduğundan kaynak gerilimi 5·(0,5 A·40 Ω)=100 V’tur. Diğer kolda on lamba seri olduğundan kol akımı 100/(10·40)=0,25 A; ana kol akımı 0,5+0,25=0,75 A olur. K üstteki on lambalı dizide olduğundan K arızası bu kolu açar: L ve N söner, ayrı paralel koldaki M yanmaya devam eder.' },
    ]),
    soruSayfasi(206, 'Direnç bağlantı türleri sorusu', [
      { no: '3.11a–c', soru: 'Seri, paralel ve birleşik lamba devrelerinin eşdeğerleri ve arıza etkisi', cevap: '6 Ω’luk üç lamba için seri devrede Rₑş=18 Ω, I=36/18=2 A; paralelde Rₑş=2 Ω, I=18 A; M lambası seri, diğer ikisi paralel olan birleşik devrede Rₑş=6+3=9 Ω, I=4 A’dır. Özdeş lambalarda en büyük gerilim seri devrede her birine eşit (12 V), paralelde her birine kaynak gerilimi (36 V), birleşik devrede M’ye (24 V) düşer. Seri koldaki bir lamba koparsa tüm devre söner; paralelde diğer kollar yanar; birleşikte M koparsa tümü söner, paralel lambalardan biri koparsa öteki kol çalışır.' },
    ]),
    soruSayfasi(207, 'Anahtarlı devre ve ölçü aletleri sorusu', [
      { no: '3.12', soru: 'K anahtarı kapatıldığında ampermetre ve voltmetre', cevap: 'K açıkken üstteki R ile sağdaki R seri olduğundan I=V/(2R), voltmetre R uçlarında V/2 okur. K kapatılınca üstteki R ile 2R paralel olur; birleşim 2R/3 ve sağdaki R ile toplam 5R/3’tür. Ampermetre akımı 3V/(5R)’ye yükselir; üstteki R üzerindeki gerilim 2V/5’e düşer.' },
    ]),
    soruSayfasi(208, 'Üreteçlerin bağlanması performans görevi', [
      { no: 'Konuya başlarken', soru: 'Pillerin kutupları ve seri-paralel bağlama amaçları', cevap: 'Seri düz bağlantıda üreteçlerin zıt kutupları birleştirilir ve gerilimler toplanır; seri ters bağlantıda aynı kutuplar birleşir ve net gerilim farkların farkıdır. Paralelde aynı kutuplar birleştirilir; ideal özdeş pillerde gerilim tek pilinki kadar kalır, akım paylaşımı ve çalışma süresi artar. Seri bağlama daha yüksek gerilim, paralel bağlama daha uzun kullanım süresi sağlar.' },
      { no: 'Elektrositler', soru: 'Elektrikli yılan balığındaki hücrelerin ardışık dizilmesinin avantajı', cevap: 'Hücreler birinin artı ucu diğerinin eksi ucuna gelecek biçimde seri çalıştığında hücrelerin potansiyel farkları toplanır; böylece balık kısa süreli savunma/avlanma için yüksek toplam gerilim üretebilir.' },
    ]),
    soruSayfasi(209, 'Üreteç bağlantıları deney etkinliği', [
      { no: '5–9', soru: 'Tek, seri düz, seri ters ve paralel pil deney sonuçları', cevap: 'Özdeş pil gerilimi V, yük direnci R ise bir pilde akım V/R; iki pil seri düz bağda 2V/R; seri ters bağda ideal özdeş pillerin net gerilimi ve akımı 0; iki pil paralelde toplam akım V/R, piller eşit paylaşır ve her birinden V/(2R) geçer. Paralel bağlantı daha uzun çalışma süresi; seri düz bağlantı daha yüksek gerilim ve akım sağlar. Gerçek pillerin iç direnci ve lamba karakteristiği ölçüm sonuçlarını etkileyebilir.' },
    ]),
    soruSayfasi(211, 'Pil tutucuda üreteçlerin bağlanması', [
      { no: '3.13a–b', soru: 'İki pilin pil tutucuya yerleştirilmesi ve bağlantının artı-eksi yönleri', cevap: 'İki pil, birinin pozitif ucu diğerinin negatif ucuna bağlanacak biçimde seri yerleştirilmelidir; tutucudaki metal yay ve iletkenler bu bağlantıyı tamamlar. Seri bağlama gerilimleri toplar; tek pilin sağlayamayacağı gerilim elde edilir. Pil sayısı artınca devre daha kısa sürede enerji tüketebilir ve pillerden biri bozulursa devre çalışmaz.' },
    ]),
    soruSayfasi(212, 'Üreteçlerin seri ve paralel bağlanması', [
      { no: '3.14', soru: 'USB fan için uygun kaynak ve devre', cevap: 'Fan üzerinden 0,5 A geçirmek için 80 Ω dirençte gereken gerilim V=IR=0,5·80=40 V’tur. 40 V üreteç fanla doğrudan seri devreye bağlanabilir; 65 V seçilirse fanla seri 50 Ω ek direnç gerekir. 15 V kaynak tek başına istenen akımı sağlayamaz.' },
    ]),
    soruSayfasi(213, 'Paralel üreteçler sorusu', [
      { no: 'a–c', soru: 'İki ve üç paralel üreteçte yük gerilimi, pil akımları ve tükenme', cevap: 'Özdeş ideal üreteçler paralel bağlandığında direnç uçlarındaki gerilim her iki düzende de bir pilin V gerilimine eşittir. Aynı yük akımı iki pil arasında eşit, üç pil arasında üçe bölünür; üç pilin her birinden daha az akım çekildiğinden üçlü düzenek daha geç tükenir.' },
    ]),
    soruSayfasi(214, 'Üreteç ve dirençlerin bağlanması soruları', [
      { no: '3.15a–b', soru: 'Tek, seri ve paralel dirençli devrelerde akım ve pil ömrü', cevap: 'Tek R direncinde I₁=V/R. İki özdeş üreteç seri düz bağlandığında I₂=2V/R; iki R direnci paraleldeyken I₃=2V/R. Dolayısıyla I₂=I₃>I₁. Aynak hücreleri ve ideal kapasite varsayımında her pilin çekilen akımı iki katına çıktığı için t₂=t₃=t₁/2; tek dirençli devre en uzun süre dayanır.' },
      { no: '3.16', soru: 'Paralel pil gruplarıyla 12 Ω ve 6 Ω dirençlerden geçen akım', cevap: 'Soldaki üç paralel pilin eşdeğer gerilimi 45 V, sağdaki iki paralel pil grubununki de 45 V’tur; gruplar seri ve aynı yönde olduğundan toplam gerilim 90 V olur. Dirençler seri: Rₜ=12+6=18 Ω. Ana akım I=90/18=5 A.' },
    ]),
    soruSayfasi(216, 'Elektrik akımının tehlikeleri etkinliği', [
      { no: 'Konuya başlarken; 1', soru: 'Elektrik kullanımındaki tehlikeler ve güvenlik önlemleri', cevap: 'Elektrik çarpması sinir, kas ve kalbe zarar verebilir; ayrıca yanık, yangın ve düşmeye bağlı yaralanma oluşturabilir. Risk, vücuttan geçen akımın büyüklüğüne ve süresine ve akım yoluna bağlıdır. Islak elle/prizle temas edilmemeli, hasarlı kablo kullanılmamalı, tesisat topraklanmalı ve onarım enerjisi kesilip yetkili kişiye bırakılmalıdır. Güvenlik afişi ve kaynak araştırması açık, güncel ve resmî kaynaklara dayanmalıdır.' },
    ]),
    soruSayfasi(217, 'Elektrik akımının tehlikeleri değerlendirmesi', [
      { no: '2', soru: 'Elektrik akımından korunma önlemleri', cevap: 'Islak elle elektrikli aletlere/prizlere dokunmayın; ıslak zeminde cihaz kullanmayın; topraklı priz ve uygun sigorta kullanın; kablo, fiş veya priz hasarlıysa kullanımı durdurup yetkili servise başvurun. Sigorta kapatılmadan elektrik tesisatına müdahale edilmemeli, elektrik çarpmasında önce enerji güvenle kesilmeli ve 112 aranmalıdır.' },
    ]),
    soruSayfasi(219, 'Elektrik güvenliği senaryosu', [
      { no: '3.17', soru: 'Islak zeminde saç kurutma makinesi kullanımını güvenli hâle getirme', cevap: 'Deniz duştan sonra elektrikli cihaz kullanmamalı; önce kuru ve güvenli bir yerde giyinip ellerini ve zemini kurutmalıdır. Saç kurutma makinesi kuru bir ortamda, sağlam ve yalıtımı hasarsız kabloyla, topraklı prizde kullanılmalıdır. Kablo soyulmuşsa cihaz prize takılmamalı; fişi güvenli biçimde çekilip yetkili servise verilmelidir.' },
    ]),
    soruSayfasi(220, 'Topraklama etkinliği', [
      { no: 'Konuya başlarken', soru: 'Elektrik kaçağı ve topraklı priz', cevap: 'Kaçak akım metal gövdeyi gerilimli hâle getirip çarpılma ve yangın riski doğurabilir. Topraklı priz, cihazın iletken gövdesini düşük dirençli koruma iletkenine bağlar; kaçak akımın insan yerine toprak hattından akmasını sağlayarak sigortanın/kaçak akım koruma anahtarının devreyi kesmesine yardım eder.' },
    ]),
    soruSayfasi(221, 'Topraklama etkinliği değerlendirmesi', [
      { no: '1–3', soru: 'Topraklama, paratoner ve koruma önemi', cevap: 'Topraklama, biriken veya kaçak elektrik yüklerinin iletken yol üzerinden güvenle toprağa aktarılmasıdır. Paratoner yıldırım akımına kontrollü bir iniş yolu sağlar; topraklı priz cihaz gövdesindeki kaçağı koruma hattına yönlendirir. Bu sistemler elektrik çarpması ve yangın riskini azaltır; paratoner, tesisat topraklamasının yerine geçmez.' },
    ]),
    soruSayfasi(222, 'Kaçak akım ve topraklama hesabı', [
      { no: '4', soru: '2000 Ω vücut direncinde kaçak akımın etkisi', cevap: '220 V gerilimli topraklanmamış cihazda kişiden geçen akım I=V/R=220/2000=0,11 A=110 mA olur; bu tehlikeli düzeydedir. Cihaz uygun biçimde topraklanmışsa kaçak akım düşük dirençli koruma yoluna yönelir ve kişiden geçen akım ideal durumda çok azalır; koruma düzeni yine de kontrol edilmelidir.' },
    ]),
    soruSayfasi(224, 'Topraklama sisteminin bileşenleri', [
      { no: '3.18', soru: 'Görselde topraklamanın uygulandığı yerler', cevap: 'Görselde elektrik dağıtım trafosu/şebeke nötrü, servis ve sayaç-panoya gelen koruma-topraklama iletkenleri, paratonerin iniş iletkeni, elektrik prizinin toprak ucu ve binanın topraklama çubukları/topraklama iletkenleri gösterilmiştir. Paratoner ile cihaz kaçaklarına karşı yapılan tesisat topraklaması farklı koruma görevleri üstlenir.' },
    ]),
  ];
