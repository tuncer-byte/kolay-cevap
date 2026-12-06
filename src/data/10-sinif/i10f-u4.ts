import type { CevapSayfasi } from '../types';
import { G, dalgaCizim, rezonansCizim, olustur, soruSayfasi } from './i10f-ortak';

export const sayfalar: CevapSayfasi[] = [
    olustur(
      236,
      239,
      'Dalgalar Ünitesine Giriş',
      'Dalga, bir kaynaktaki titreşimin ortamda yayılmasıyla enerji aktarır; ortam tanecikleri genellikle denge konumları çevresinde hareket eder. Periyot ve frekans kaynağın titreşimini, dalga boyu ve yayılma sürati ortamda ilerleyişi tanımlar. Dalganın türünü belirlerken titreşim yönü ile yayılma yönü karşılaştırılır.',
    ),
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
    soruSayfasi(306, 'Dalgalar ünitesi değerlendirmesi', [
      { no: '1a', soru: 'Aynı yayla salınan Hayri ve Şükran’ın periyotları', cevap: 'Yay sabitken T=2π√(m/k); Hayri’nin kütlesi daha büyük olduğundan periyodu daha büyüktür.' },
      { no: '1b', soru: 'Şükran’ın daha sert yayla salınamamasının nedeni', cevap: 'Daha sert yayın yay sabiti büyük ve aynı uzama için gereken geri çağırıcı kuvvet daha fazladır. Şükran’ın kütlesi/ağırlığı bu yayı yeterince uzatıp salınımı başlatmaya yetmiyor olabilir.' },
      { no: '1c', soru: 'Yaylı trambolinle ilgili doğru ifade', cevap: 'E doğrudur. İdeal yay-kütle sisteminde genlik değiştirilmesi periyodu değiştirmez; T=2π√(m/k).' },
    ]),
    soruSayfasi(307, 'Dalgalar ünitesi değerlendirmesi', [
      { no: '2a', soru: 'Dalga boyu ve genliğin şekilde gösterimi', cevap: 'Dalga boyu ardışık iki tepe (A–B, B–C, C–Ç, Ç–D) arasındaki yatay uzaklıktır; genlik denge çizgisinden tepeye olan dikey uzaklıktır.' },
      { no: '2b', soru: 'Dalga nicelikleri', cevap: 'Destekler arası 1,5 m ve ardışık tepeler arası bir destek aralığı olduğundan λ=1,5 m. Bir tepenin bir aralık ilerlemesi 10 s sürdüğünden T=10 s, f=0,1 Hz, c=λ/T=0,15 m/s.' },
      { no: '2c', soru: 'Dalga boyu 2λ olursa yayılma sürati', cevap: 'Kaynak frekansı aynı tutulursa c=fλ olduğundan dalga boyu iki katına çıkınca sürat de iki katına çıkar. Aynı ortamda sürat değişmiyorsa bunun yerine frekans yarıya düşmelidir.' },
    ]),
    soruSayfasi(308, 'Dalgalar ünitesi değerlendirmesi', [
      { no: '3', soru: 'Dalga çeşitlerinin sınıflandırılması', cevap: 'Ses: mekanik, boyuna. Yay: mekanik; titreşim yönüne göre enine veya boyuna olabilir. Işık ve X ışını: elektromanyetik, enine. Deprem dalgaları: mekanik; P dalgaları boyuna, S dalgaları eninedir. Su yüzeyi dalgaları: mekanik, enine ve boyuna özellikler birlikte.' },
      { no: '4a', soru: 'Ses süratinin ortama göre değişme nedeni', cevap: 'Sesin sürati ortamın esnekliğine ve yoğunluğuna, dolayısıyla tanecikler arası etkileşim ve titreşim aktarımına bağlıdır.' },
      { no: '4b', soru: 'Ses süratinin en büyük ve en küçük olduğu ortamlar', cevap: 'Tabloya göre en büyük kayada (5000–7000 m/s), en küçük çamurda (100–250 m/s) olur.' },
      { no: '4c', soru: 'Ses sürati ölçümünün zemin etüdüne katkısı', cevap: 'Katmanların türü ve mekanik özellikleri hakkında bilgi verir; zemin dayanımı ve olası farklı tabakalar belirlenerek temel tasarımına girdi sağlar.' },
    ]),
    soruSayfasi(309, 'Dalgalar ünitesi değerlendirmesi', [
      { no: '4ç', soru: 'Telsizle haberleşmede ortamın etkisi', cevap: 'Telsiz ses değil elektromanyetik dalga iletir. Sinyalin yayılma hızı ortamın elektromanyetik özelliklerine bağlı olarak değişir; binalar sinyali zayıflatabilir veya yansıtabilir, ancak havadaki ses hızını belirlemez.' },
      { no: '4d', soru: 'Ses ve elektromanyetik dalgaların sürat karşılaştırması', cevap: 'Ses katılarda (bu tabloda kaya) en hızlı, daha az esnek ortamda (çamur) en yavaştır. Elektromanyetik dalgalar boşlukta en hızlı, madde içinde daha yavaş yayılır.' },
      { no: '5a', soru: 'P bölgesindeki dalganın yönü ve dalga boyu', cevap: 'Şekilde P bölgesi kıyıya daha yakın ve sığdır. Dalga R’den sığ P’ye geçerken sürati ve dalga boyu azalır, frekans değişmez; doğrultusu normale yaklaşacak biçimde kırılır.' },
      { no: '5b', soru: 'Gelme ve kırılma açısı', cevap: 'Açılar sınıra çizilen normale göre ölçülür; eşit olmak zorunda değildir. Kırılma yönü, iki ortamda dalga süratlerinin oranına bağlıdır.' },
      { no: '5c', soru: 'Gelme ve yansıma açıları', cevap: 'Düz engele göre değil, normale göre ölçüldüğünde gelme açısı yansıma açısına eşittir.' },
    ]),
    soruSayfasi(310, 'Dalgalar ünitesi değerlendirmesi', [
      { no: '5ç', soru: 'Kırılma ve yansıma ile ilgili yanlış genelleme', cevap: 'D yanlıştır. Sığ ortamdan derin ortama geçen dalga normalden uzaklaşarak kırılır; normale yaklaşmaz.' },
      { no: '6a', soru: 'Deprem görselindeki numaralı kavramlar', cevap: '1: merkez üssü (odağın yeryüzündeki izdüşümü); 2: fay hattı; 3: odak/hiposantr (kırılmanın başladığı yer içi nokta); 4: deprem dalgaları.' },
      { no: '6b', soru: 'Rezonans ve depremle ilgili merak edilebilecek sorular', cevap: 'Örnek: Yapıların doğal frekansı nasıl ölçülür? Zemin koşulları deprem dalgalarının genliğini nasıl değiştirir? Sismik izolatörler binaya aktarılan enerjiyi nasıl azaltır?', ornekCevap: true },
      { no: '6c', soru: 'Rezonansın binalara etkisi ve azaltma yöntemleri', cevap: 'Deprem zorlayıcı frekansı binanın doğal frekansına yaklaşırsa titreşim genliği büyüyüp hasar riski artabilir. Sönümleyiciler, sismik izolatörler, uygun rijitlik/duktilite ve zemin etüdüne dayalı tasarım rezonans etkisini azaltmaya yardımcı olur.' },
    ]),
    soruSayfasi(311, 'Dalgalar ünitesi değerlendirmesi', [
      { no: '6ç', soru: 'Deprem ifadelerinin doğru/yanlış değerlendirmesi', cevap: 'I–VIII: Y, Y, D, D, Y, D, D, Y. Deprem büyüklüğü kaynağın açığa çıkardığı enerjiyle belirlenir; odak yer içindedir, merkez üssü yüzey izdüşümüdür; merkez üssünden uzaklaştıkça şiddet genellikle azalır; zeminin sertliği arttığında sismik dalga sürati çoğunlukla artar.' },
      { no: '6d', soru: 'Rezonans örnekleri', cevap: '1 VAR (salıncağı uygun aralıklarla itme), 2 VAR (ses frekansı bardağın doğal frekansına yaklaşır), 3 YOK, 4 VAR (belirli hızda teker titreşimi), 5 VAR (akustik geri besleme uygun koşulda rezonansla büyüyebilir).' },
    ]),
    soruSayfasi(312, 'Dalgalar ünitesi değerlendirmesi', [
      { no: '6e', soru: 'Deprem terimleri boşluk doldurma', cevap: 'I. sismoloji; II. sismograf; III. sismolog; IV. sismogram; V. sismik izolatör.' },
      { no: '7a', soru: '48 cm leğenlerde dalga boyları', cevap: 'λ=leğen uzunluğu/tam dalga sayısı. Şekil 1: 48/4=12 cm; Şekil 2: 48/1=48 cm; Şekil 3: 48/2=24 cm; Şekil 4: 48/8=6 cm.' },
    ]),
    soruSayfasi(313, 'Dalgalar ünitesi değerlendirmesi', [
      { no: '7b', soru: 'Periyotları sıralama', cevap: 'Aynı derinlikte sürat aynı kabul edilirse T=λ/c olduğundan T₂>T₃>T₁>T₄.' },
      { no: '7c', soru: 'Frekansları sıralama', cevap: 'f=1/T olduğundan f₄>f₁>f₃>f₂.' },
      { no: '7ç', soru: 'Aynı derinlikte dalga süratlerini karşılaştırma', cevap: 'Aynı ortamda dalga sürati ortam koşullarına bağlıdır; kaynak frekansları değişse de dört dalganın sürati eşittir. c=λf.' },
      { no: '7d', soru: 'Dalga boyu, periyot ve frekans tanımları', cevap: 'Dalga boyu ardışık eş fazlı iki nokta arasındaki uzaklık; periyot bir tam titreşim için geçen süre; frekans bir saniyedeki titreşim sayısıdır. f=1/T.' },
    ]),
    soruSayfasi(314, 'Dalgalar ünitesi değerlendirmesi', [
      { no: '8a', soru: 'Üç bölgede dalga boyu, sürat ve periyot sıralaması', cevap: 'Şekilde dalga cepheleri λ₁ bölgesinde en sık, λ₂’de daha seyrek, λ₃’te en seyrek olduğundan λ₃>λ₂>λ₁. Aynı kaynağın frekansı sabit olduğundan c₃>c₂>c₁; T₁=T₂=T₃.' },
      { no: '8b', soru: 'Dalganın ortam değişiminde doğrultusunu değiştirmemesi', cevap: 'Dalga sınıra normale dik geldiğinde sınırın iki yanına eş zamanlı geçer ve kırılma doğrultusu değişmez.' },
      { no: '8c', soru: 'Havuzun ve dalgaların yandan görünüşü', cevap: 'Kesitte su derinliği değişen iki bölgeyi, sınır çizgisini ve bu sınıra dik doğrultuda ilerleyen dalga cephelerini gösteriniz. Dalga boyu/sürat derin bölgede daha büyük; kaynak frekansı iki bölgede aynıdır.' },
      { no: '8ç', soru: 'Su dalgalarının kırılması hakkındaki önermeler', cevap: 'I ve III doğrudur; II yanlıştır çünkü derin ortamda dalgalar daha hızlı yayılır. Doğru seçenek D.' },
    ]),
    soruSayfasi(315, 'Dalgalar ünitesi değerlendirmesi', [
      { no: '9a', soru: 'Deprem dayanımı için model önerisi', cevap: 'Ölçekli bir yapı modeli; tabanına sismik izolatör, yapısına çapraz destek/duktil bağlantı ve uygun sönümleyici eklenerek tasarlanabilir. Sarsma tablasında farklı frekans ve genliklerde sınanır.' , ornekCevap: true },
      { no: '9b', soru: 'Modelin uygulanabilirliğini değerlendirme ve geliştirme', cevap: 'Ölçek, malzeme ve bağlantılar gerçek yapıyı yeterince temsil etmeli; farklı zemin ve deprem koşulları denenmeli, ölçülen salınım/hasar verileriyle model iyileştirilmelidir. Gerçek yapı tasarımı yürürlükteki mühendislik standartları ve zemin etüdüne göre uzmanlarca yapılır.' , ornekCevap: true },
    ]),
  ];
