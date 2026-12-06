/**
 * Rehber yazıları: Maarif Modeli, yeni müfredat, LGS, okul takvimi gibi çok aranan konularda bilgi sayfaları.
 * Ana menüde yer almaz; footer'daki "Rehberler" sütunundan ve /rehberler/ sayfasından bağlanır.
 * Tarih ve sayılar resmî duyurulardan doğrulanır; belirsiz olan bilgi metinde açıkça belirtilir.
 * `html` alanlarındaki iç bağlantılar yalnızca içeriği olan (index'lenen) sınıf sayfalarına verilir.
 */
export interface Rehber {
  slug: string;
  /** H1 ve sayfa başlığı. */
  baslik: string;
  /** <title> için kısa sürüm (site adı otomatik eklenir). */
  seoBaslik: string;
  aciklama: string;
  /** Liste kartında görünen kısa tanıtım. */
  kisa: string;
  yayin: string;
  guncelleme: string;
  /** Sayfa başındaki "Kısaca" kutusu: alıntılanabilir, düz cümleler. */
  ozet: string[];
  bolumler: { id: string; baslik: string; html: string }[];
  sss: { s: string; c: string }[];
  kaynaklar: { ad: string; url: string }[];
  /** Yazının sonunda önerilen site içi bağlantılar. */
  baglantilar: { ad: string; url: string }[];
}

export const rehberler: Rehber[] = [
  {
    slug: 'turkiye-yuzyili-maarif-modeli-nedir',
    baslik: 'Türkiye Yüzyılı Maarif Modeli Nedir? Amacı, Temel Kavramları ve Neleri Değiştirdi?',
    seoBaslik: 'Türkiye Yüzyılı Maarif Modeli Nedir? Amacı ve Temel Kavramları',
    aciklama: 'Türkiye Yüzyılı Maarif Modeli nedir, ne amaçlar? Erdem-Değer-Eylem çerçevesi, beceriler, öğrenme çıktıları ve tema yapısı; eski müfredattan farkları sade bir dille.',
    kisa: 'Yeni müfredatın amacı, Erdem-Değer-Eylem çerçevesi, beceri yapısı ve eski programdan farkları.',
    yayin: '2026-12-06',
    guncelleme: '2026-12-06',
    ozet: [
      'Türkiye Yüzyılı Maarif Modeli, Millî Eğitim Bakanlığının okul öncesinden 12. sınıfa kadar tüm öğretim programlarını yenileyen müfredat çerçevesidir.',
      'Model 2024-2025 eğitim öğretim yılında okul öncesi, 1, 5 ve 9. sınıflarda başladı; her yıl yeni sınıf düzeylerine yayılıyor.',
      'Programların merkezinde Erdem-Değer-Eylem çerçevesi, beceri çerçevesi ve "kazanım" yerine kullanılan "öğrenme çıktıları" vardır.',
      'Ders kitapları ünite yerine temalarla düzenlenir ve etkinliklerde açık uçlu, beceri odaklı sorular ağırlıktadır.',
    ],
    bolumler: [
      {
        id: 'tanim',
        baslik: 'Türkiye Yüzyılı Maarif Modeli ne demek?',
        html: `<p><b>Türkiye Yüzyılı Maarif Modeli</b> (kısaca TYMM ya da "Maarif Modeli"), Millî Eğitim Bakanlığının okul öncesi, ilkokul, ortaokul ve lise programlarını tek bir felsefe etrafında yeniden yazdığı müfredat modelidir. Kamuoyunda "yeni müfredat" olarak da anılır. Taslak programlar 2024 baharında görüşe açıldı, aynı yılın Eylül ayında okullarda uygulanmaya başlandı.</p>
<p>Modelin resmî kaynak sitesi <a href="https://tymm.meb.gov.tr" rel="noopener">tymm.meb.gov.tr</a>'dir. Öğretim programları, ders kitaplarının PDF'leri ve tanıtım broşürleri bu adreste yayımlanır.</p>`,
      },
      {
        id: 'amac',
        baslik: 'Maarif Modelinin amacı nedir?',
        html: `<p>Modelin açıklanan amacı, bilgiyi ezberleyen değil; bildiğini kullanabilen, değerlerini davranışa dönüştüren ve öğrenmeye istekli bireyler yetiştirmektir. Bakanlık bu hedefi "yetkin ve erdemli insan" ifadesiyle özetler. Bunun için programlar üç noktaya odaklanır:</p>
<ul>
<li><b>Sadeleşme:</b> Konu yükünü azaltıp her derste temel kavramlara daha fazla zaman ayırmak.</li>
<li><b>Beceri odağı:</b> Akıl yürütme, sorgulama, iş birliği gibi becerileri her dersin içine yerleştirmek.</li>
<li><b>Değer eğitimi:</b> Değerleri ayrı bir konu olarak değil, derslerin tamamına yayılmış biçimde işlemek.</li>
</ul>`,
      },
      {
        id: 'kavramlar',
        baslik: 'Temel kavramlar: Erdem-Değer-Eylem, beceriler ve öğrenme çıktıları',
        html: `<h3>Erdem-Değer-Eylem çerçevesi</h3>
<p>Modelin merkezindeki çerçevedir. Erdemlerin alt boyutları olan değerler (adalet, saygı, sorumluluk, merhamet, vatanseverlik gibi) ve bu değerlerin günlük hayattaki karşılığı olan eylemler, bütün derslerin ortak bileşeni olarak tanımlanır. Böylece bir matematik ya da fen etkinliğinde de değerlerle ilişkili davranışlar hedeflenebilir.</p>
<h3>Beceri çerçevesi</h3>
<p>Programlar, öğrencinin okul öncesinden liseye kadar geliştirmesi beklenen becerileri katmanlar hâlinde tanımlar:</p>
<ul>
<li><b>Kavramsal beceriler:</b> Temel, bütünleşik ve üst düzey düşünme becerileri (karşılaştırma, sınıflandırma, eleştirel düşünme, problem çözme vb.).</li>
<li><b>Alan becerileri:</b> Her derse özgü beceriler; örneğin matematikte matematiksel akıl yürütme, fen bilimlerinde bilimsel sorgulama.</li>
<li><b>Eğilimler:</b> Merak, azim, sorumluluk gibi öğrenmeye yön veren tutumlar.</li>
<li><b>Sosyal-duygusal öğrenme becerileri:</b> Öz farkındalık, iletişim, iş birliği ve uyum becerileri.</li>
<li><b>Okuryazarlık becerileri:</b> Bilgi, dijital, finansal, görsel, kültür, sanat, sürdürülebilirlik, vatandaşlık ve veri okuryazarlığı.</li>
</ul>
<h3>Öğrenme çıktıları</h3>
<p>Eski programlardaki "kazanım" kavramının yerini <b>öğrenme çıktıları</b> aldı. Öğrenme çıktısı, öğrencinin konunun sonunda neyi yapabileceğini beceriyle birlikte tarif eder. Örneğin yalnızca "kesirleri bilir" değil, "kesirlerle ilgili bir problemi çözer ve çözümünü açıklar" gibi.</p>`,
      },
      {
        id: 'farklar',
        baslik: 'Eski müfredattan farkı ne?',
        html: `<ul>
<li><b>Ünite yerine tema:</b> Ders kitapları temalara ayrılır; her tema bir giriş, öğrenme etkinlikleri ve tema değerlendirmesiyle ilerler.</li>
<li><b>Daha çok açık uçlu soru:</b> Kitaplardaki etkinliklerin önemli bir kısmında tek doğru cevap yoktur; öğrenciden düşüncesini gerekçesiyle yazması beklenir.</li>
<li><b>Süreç odaklı değerlendirme:</b> Yalnızca sınav notu değil; performans görevleri, öz değerlendirme ve akran değerlendirmesi de kullanılır.</li>
<li><b>Farklılaştırma:</b> Programlarda konuyu hızlı kavrayan öğrenciler için zenginleştirme, desteğe ihtiyaç duyanlar için destekleme önerileri yer alır.</li>
<li><b>Disiplinler arası bağlantı:</b> Bir derste öğrenilen kavram diğer derslerle ilişkilendirilir.</li>
</ul>`,
      },
      {
        id: 'siniflar',
        baslik: 'Hangi sınıflarda uygulanıyor?',
        html: `<p>Model kademeli olarak yayılıyor. 2026-2027 eğitim öğretim yılında <b>1, 2, 3, 5, 6, 7, 9, 10 ve 11. sınıflar</b> yeni programla okurken 4, 8 ve 12. sınıflar önceki programla devam ediyor. Ayrıntılı tablo için <a href="/rehberler/yeni-mufredat-hangi-siniflarda/">Yeni müfredat hangi sınıflarda uygulanıyor?</a> yazımıza bakabilirsin.</p>
<p>Maarif Modeli kitaplarının sayfa sayfa cevapları için: <a href="/5-sinif/">5. sınıf</a>, <a href="/6-sinif/">6. sınıf</a>, <a href="/7-sinif/">7. sınıf</a>, <a href="/9-sinif/">9. sınıf</a>, <a href="/10-sinif/">10. sınıf</a> ve <a href="/11-sinif/">11. sınıf</a> sayfalarımızı kullanabilirsin.</p>`,
      },
    ],
    sss: [
      { s: 'Türkiye Yüzyılı Maarif Modeli ne zaman başladı?', c: 'Model 2024-2025 eğitim öğretim yılında okul öncesi, 1, 5 ve 9. sınıflarda uygulanmaya başladı. Sonraki yıllarda diğer sınıf düzeylerine kademeli olarak yayıldı.' },
      { s: 'Maarif Modeli ile yeni müfredat aynı şey mi?', c: 'Evet. "Yeni müfredat" ifadesi günlük dilde Türkiye Yüzyılı Maarif Modeli öğretim programları için kullanılır.' },
      { s: 'Kazanım ile öğrenme çıktısı arasındaki fark nedir?', c: 'Öğrenme çıktısı, öğrencinin konunun sonunda neyi yapabileceğini bir beceriyle birlikte tanımlar. Kazanım daha çok bilgi hedefini anlatırken öğrenme çıktısı bilginin nasıl kullanılacağını da belirtir.' },
      { s: 'Maarif Modeli ders kitaplarına nereden ulaşılır?', c: 'Kitapların resmî PDF sürümleri tymm.meb.gov.tr adresindeki Ders Kitapları bölümünde, sınıf ve ders seçilerek açılabilir.' },
    ],
    kaynaklar: [
      { ad: 'Türkiye Yüzyılı Maarif Modeli resmî sitesi', url: 'https://tymm.meb.gov.tr' },
      { ad: 'MEB, Erdem-Değer-Eylem Çerçevesi broşürü', url: 'https://tymm.meb.gov.tr/upload/brosur/Meb%20Bro%C5%9F%C3%BCr%202%20-%20Erdem-De%C4%9Fer-Eylem%20%C3%87er%C3%A7evesi.pdf' },
    ],
    baglantilar: [
      { ad: '7. sınıf Maarif Modeli kitap cevapları', url: '/7-sinif/' },
      { ad: '9. sınıf Maarif Modeli kitap cevapları', url: '/9-sinif/' },
      { ad: 'Tüm ders kitabı cevapları', url: '/siniflar/' },
    ],
  },
  {
    slug: 'yeni-mufredat-hangi-siniflarda',
    baslik: 'Yeni Müfredat 2026-2027: Maarif Modeli Hangi Sınıflarda Uygulanıyor?',
    seoBaslik: 'Yeni Müfredat Hangi Sınıflarda? 2026-2027 Maarif Modeli Sınıfları',
    aciklama: '2026-2027 eğitim öğretim yılında yeni müfredat (Türkiye Yüzyılı Maarif Modeli) hangi sınıflarda uygulanıyor? Yıllara göre geçiş tablosu ve 4, 8, 12. sınıfların durumu.',
    kisa: 'Yıl yıl geçiş tablosu: hangi sınıf yeni programla, hangisi eski programla okuyor?',
    yayin: '2026-12-06',
    guncelleme: '2026-12-06',
    ozet: [
      '2026-2027 eğitim öğretim yılında yeni müfredat 1, 2, 3, 5, 6, 7, 9, 10 ve 11. sınıflarda uygulanıyor.',
      '4, 8 ve 12. sınıflar bu yıl önceki öğretim programıyla devam ediyor.',
      'Kademeli geçiş aynı şekilde sürerse 4, 8 ve 12. sınıflar 2027-2028 eğitim öğretim yılında yeni programa geçecek.',
    ],
    bolumler: [
      {
        id: 'tablo',
        baslik: 'Yıllara göre geçiş tablosu',
        html: `<p>Türkiye Yüzyılı Maarif Modeli tüm sınıflarda aynı anda değil, yıl yıl uygulamaya alındı. Bir sınıf yeni programa geçtiğinde o sınıfın ders kitapları da yenilenir.</p>
<div class="tablo-sar"><table>
<thead><tr><th>Eğitim öğretim yılı</th><th>Yeni programa geçen sınıflar</th></tr></thead>
<tbody>
<tr><td>2024-2025</td><td>Okul öncesi, 1, 5 ve 9. sınıflar</td></tr>
<tr><td>2025-2026</td><td>2, 3, 6, 7 ve 10. sınıflar</td></tr>
<tr><td>2026-2027</td><td>11. sınıflar (ortaöğretimde hazırlık, 9 ve 10. sınıflarda uygulama sürüyor)</td></tr>
<tr><td>2027-2028 (beklenen)</td><td>4, 8 ve 12. sınıflar</td></tr>
</tbody></table></div>`,
      },
      {
        id: 'bu-yil',
        baslik: '2026-2027\'de hangi sınıf hangi programla okuyor?',
        html: `<div class="tablo-sar"><table>
<thead><tr><th>Kademe</th><th>Yeni müfredat (Maarif Modeli)</th><th>Önceki program</th></tr></thead>
<tbody>
<tr><td>İlkokul</td><td>1, 2 ve 3. sınıf</td><td>4. sınıf</td></tr>
<tr><td>Ortaokul</td><td>5, 6 ve 7. sınıf</td><td>8. sınıf</td></tr>
<tr><td>Lise</td><td>Hazırlık, 9, 10 ve 11. sınıf</td><td>12. sınıf</td></tr>
</tbody></table></div>
<p>Yani bu yıl 4, 8 ve 12. sınıftaki öğrenciler, eski programa göre yazılmış kitaplarla devam ediyor. Bu durum 8. sınıflar için özellikle önemlidir: 2027 LGS soruları da 8. sınıfın mevcut programına göre hazırlanır. Ayrıntılar için <a href="/rehberler/lgs-2027-ne-zaman/">LGS 2027 rehberimize</a> bakabilirsin.</p>`,
      },
      {
        id: 'kitaplar',
        baslik: 'Yeni müfredat kitapları neye benziyor?',
        html: `<p>Yeni programla okuyan sınıfların kitapları temalara ayrılır; her tema hazırlık soruları, öğrenme etkinlikleri ve tema sonu değerlendirmesiyle ilerler. Matematik ve Türkçe gibi bazı derslerde kitap iki cilde bölünmüştür (1. kitap ve 2. kitap). Açık uçlu sorular ve "düşün, tartış, paylaş" tarzı etkinlikler eski kitaplara göre daha fazladır.</p>
<p>Yeni müfredat kitaplarının sayfa sayfa cevapları: <a href="/5-sinif/">5. sınıf</a>, <a href="/6-sinif/">6. sınıf</a>, <a href="/7-sinif/">7. sınıf</a>, <a href="/9-sinif/">9. sınıf</a>, <a href="/10-sinif/">10. sınıf</a>, <a href="/11-sinif/">11. sınıf</a>.</p>`,
      },
    ],
    sss: [
      { s: '2026-2027\'de yeni müfredat hangi sınıflarda var?', c: 'Yeni müfredat (Türkiye Yüzyılı Maarif Modeli) 2026-2027 eğitim öğretim yılında 1, 2, 3, 5, 6, 7, 9, 10 ve 11. sınıflarda uygulanıyor.' },
      { s: '8. sınıflar yeni müfredatla mı okuyor?', c: 'Hayır. 2026-2027 eğitim öğretim yılında 8. sınıflar önceki öğretim programıyla devam ediyor. Kademeli geçiş sürerse 8. sınıflar 2027-2028\'de yeni programa geçecek.' },
      { s: '4. sınıf yeni müfredata ne zaman geçecek?', c: 'Kademeli uygulama takvimine göre 4. sınıfın 2027-2028 eğitim öğretim yılında yeni programa geçmesi bekleniyor.' },
      { s: '12. sınıflarda Maarif Modeli var mı?', c: '2026-2027 eğitim öğretim yılında 12. sınıflar önceki programla devam ediyor; yeni programa geçişin 2027-2028\'de olması bekleniyor.' },
    ],
    kaynaklar: [
      { ad: 'TYMM, Taslak Çerçeve Planları (Temel Eğitim)', url: 'https://tymm.meb.gov.tr/taslak-cerceve-planlari/temel-egitim' },
      { ad: 'TYMM, Taslak Çerçeve Planları (Ortaöğretim)', url: 'https://tymm.meb.gov.tr/taslak-cerceve-planlari/ortaogretim' },
    ],
    baglantilar: [
      { ad: 'Türkiye Yüzyılı Maarif Modeli nedir?', url: '/rehberler/turkiye-yuzyili-maarif-modeli-nedir/' },
      { ad: '5. sınıf kitap cevapları', url: '/5-sinif/' },
      { ad: '10. sınıf kitap cevapları', url: '/10-sinif/' },
    ],
  },
  {
    slug: 'lgs-2027-ne-zaman',
    baslik: 'LGS 2027 Ne Zaman? Sınav Tarihi, Soru Sayısı ve Konular',
    seoBaslik: 'LGS 2027 Ne Zaman? Tarih, Soru Sayısı ve Konular',
    aciklama: '2027 LGS 13 Haziran 2027 Pazar günü yapılacak. Sözel ve sayısal oturumlar, ders ders soru sayıları, süreler ve 8. sınıf programıyla ilgili bilinmesi gerekenler.',
    kisa: 'Sınav tarihi, oturumlar, ders ders soru dağılımı ve 8. sınıf programı.',
    yayin: '2026-12-06',
    guncelleme: '2026-12-06',
    ozet: [
      '2027 LGS (Liselere Geçiş Sistemi merkezî sınavı) 13 Haziran 2027 Pazar günü yapılacak.',
      'Son uygulanan yapıda sınav iki oturumdur: sözel oturum 50 soru / 75 dakika, sayısal oturum 40 soru / 80 dakika.',
      'Sorular 8. sınıf öğretim programından gelir; 8. sınıflar 2026-2027\'de önceki programla okuyor.',
      'Başvuru tarihleri ve sınav kılavuzu henüz açıklanmadı; MEB duyurduğunda bu sayfa güncellenecek.',
    ],
    bolumler: [
      {
        id: 'tarih',
        baslik: 'LGS 2027 ne zaman yapılacak?',
        html: `<p>MEB'in 2027 yılı sınav uygulama takvimine göre <b>LGS kapsamındaki merkezî sınav 13 Haziran 2027 Pazar günü</b> yapılacak. 2026-2027 eğitim öğretim yılı 25 Haziran 2027'de sona ereceği için sınav, okulların kapanmasından yaklaşık iki hafta önceye denk geliyor.</p>
<p>Başvuru tarihleri, sınav giriş belgesi ve sonuç tarihi, MEB'in yayımlayacağı başvuru ve uygulama kılavuzunda yer alacak. Önceki yıllarda başvurular Mart sonu ile Nisan başı arasında okullar üzerinden alındı.</p>`,
      },
      {
        id: 'oturumlar',
        baslik: 'LGS kaç soru, kaç dakika?',
        html: `<p>Son uygulanan sınav yapısında LGS iki oturumda yapıldı. 2027 için resmî kılavuz yayımlanana kadar aynı yapının sürmesi bekleniyor:</p>
<div class="tablo-sar"><table>
<thead><tr><th>Oturum</th><th>Ders</th><th>Soru</th><th>Süre</th></tr></thead>
<tbody>
<tr><td rowspan="4">Sözel</td><td>Türkçe</td><td>20</td><td rowspan="4">75 dakika</td></tr>
<tr><td>T.C. İnkılap Tarihi ve Atatürkçülük</td><td>10</td></tr>
<tr><td>Din Kültürü ve Ahlak Bilgisi</td><td>10</td></tr>
<tr><td>Yabancı Dil</td><td>10</td></tr>
<tr><td rowspan="2">Sayısal</td><td>Matematik</td><td>20</td><td rowspan="2">80 dakika</td></tr>
<tr><td>Fen Bilimleri</td><td>20</td></tr>
</tbody></table></div>
<p>Toplamda 90 soru ve 155 dakikadır. Sorular çoktan seçmeli ve dört seçeneklidir; yanlış cevaplar doğru cevap sayısını etkiler (üç yanlış bir doğruyu götürür).</p>`,
      },
      {
        id: 'konular',
        baslik: 'LGS 2027 konuları ve müfredat',
        html: `<p>LGS soruları, sınavın yapıldığı yıl 8. sınıfta okutulan öğretim programından hazırlanır. Yeni müfredat (Türkiye Yüzyılı Maarif Modeli) 2026-2027'de 8. sınıfta henüz uygulanmadığı için <b>2027 LGS, 8. sınıfın mevcut programına göre</b> yapılacak. Sınava girecek öğrenciler 7. sınıfı yeni müfredatla okumuş olsa da sorular 8. sınıf konularından gelir.</p>
<p>MEB, her yıl dönem içinde ders ders örnek sorular yayımlar. Bu örnek soru kitapçıkları, soruların hangi konulardan ve hangi tarzda geleceğini görmek için en güvenilir kaynaktır.</p>
<p>8. sınıf ders kitabı cevaplarımız için <a href="/8-sinif/">8. sınıf sayfamıza</a> bakabilirsin.</p>`,
      },
      {
        id: 'puan',
        baslik: 'LGS puanı nasıl hesaplanır?',
        html: `<p>Her dersin net sayısı (doğru sayısından yanlışların üçte biri çıkarılarak) ders ağırlık katsayısıyla çarpılır. Türkçe, matematik ve fen bilimlerinin katsayısı diğer derslerden yüksektir. Ağırlıklı toplam puan, sınava giren tüm öğrencilerin ortalaması ve standart sapması kullanılarak 100 ile 500 arasında bir puana dönüştürülür. Yerleştirmede bu merkezî sınav puanı kullanılır.</p>`,
      },
    ],
    sss: [
      { s: 'LGS 2027 hangi gün yapılacak?', c: '2027 LGS, MEB\'in 2027 sınav takvimine göre 13 Haziran 2027 Pazar günü yapılacak.' },
      { s: 'LGS kaç soru?', c: 'Son uygulanan yapıda LGS toplam 90 sorudur: sözel oturumda 50 soru (75 dakika), sayısal oturumda 40 soru (80 dakika).' },
      { s: '2027 LGS yeni müfredattan mı çıkacak?', c: 'Hayır. 8. sınıflar 2026-2027\'de önceki öğretim programıyla okuyor; 2027 LGS soruları da 8. sınıfın mevcut programına göre hazırlanır.' },
      { s: 'LGS başvuruları ne zaman?', c: 'Başvuru tarihleri MEB\'in yayımlayacağı başvuru ve uygulama kılavuzunda açıklanacak. Önceki yıllarda başvurular Mart sonu ile Nisan başı arasında alındı.' },
    ],
    kaynaklar: [
      { ad: 'MEB, LGS kapsamındaki merkezî sınava ilişkin sıkça sorulan sorular', url: 'https://www.meb.gov.tr/lgs-kapsamindaki-merkezi-sinava-iliskin-sikca-sorulan-sorular-yanitlandi/haber/36796/tr' },
      { ad: 'MEB Ölçme, Değerlendirme ve Sınav Hizmetleri Genel Müdürlüğü', url: 'https://odsgm.meb.gov.tr' },
    ],
    baglantilar: [
      { ad: '8. sınıf kitap cevapları', url: '/8-sinif/' },
      { ad: '7. sınıf kitap cevapları', url: '/7-sinif/' },
      { ad: '2026-2027 okul takvimi', url: '/rehberler/2026-2027-okul-takvimi/' },
    ],
  },
  {
    slug: '2026-2027-okul-takvimi',
    baslik: '2026-2027 Okul Takvimi: Ara Tatil, Karne ve Yarıyıl Tatili Tarihleri',
    seoBaslik: '2026-2027 Okul Takvimi: Ara Tatil, Karne ve Yarıyıl Tatili',
    aciklama: '2026-2027 eğitim öğretim yılı takvimi: okulların açılışı, 1. ve 2. dönem ara tatilleri, karne günleri, yarıyıl (15 tatil) ve yaz tatili tarihleri tek tabloda.',
    kisa: 'Okul açılışı, ara tatiller, karne günleri ve yarıyıl tatili tek tabloda.',
    yayin: '2026-12-06',
    guncelleme: '2026-12-06',
    ozet: [
      '2026-2027 eğitim öğretim yılı 14 Eylül 2026 Pazartesi başladı.',
      '1. dönem ara tatili 16-20 Kasım 2026, 2. dönem ara tatili 8-12 Mart 2027 tarihleri arasındadır.',
      '1. dönem karnesi 22 Ocak 2027 Cuma günü verilir; yarıyıl tatili 25 Ocak - 5 Şubat 2027 arasıdır.',
      'Ders yılı 25 Haziran 2027 Cuma günü yıl sonu karnesiyle sona erer.',
    ],
    bolumler: [
      {
        id: 'takvim',
        baslik: '2026-2027 eğitim öğretim yılı takvimi',
        html: `<p>Millî Eğitim Bakanlığı 2026-2027 çalışma takvimini Haziran 2026'da genelgeyle duyurdu. Önemli tarihler şöyle:</p>
<div class="tablo-sar"><table>
<thead><tr><th>Ne?</th><th>Tarih</th></tr></thead>
<tbody>
<tr><td>Öğretmenlerin mesleki çalışması</td><td>1 Eylül 2026 Salı başlar</td></tr>
<tr><td>Derslerin başlaması</td><td>14 Eylül 2026 Pazartesi</td></tr>
<tr><td>1. dönem ara tatili</td><td>16-20 Kasım 2026</td></tr>
<tr><td>1. dönem sonu (karne günü)</td><td>22 Ocak 2027 Cuma</td></tr>
<tr><td>Yarıyıl tatili (15 tatil)</td><td>25 Ocak - 5 Şubat 2027</td></tr>
<tr><td>2. dönemin başlaması</td><td>8 Şubat 2027 Pazartesi</td></tr>
<tr><td>2. dönem ara tatili</td><td>8-12 Mart 2027</td></tr>
<tr><td>LGS merkezî sınavı</td><td>13 Haziran 2027 Pazar</td></tr>
<tr><td>Ders yılı sonu (karne günü)</td><td>25 Haziran 2027 Cuma</td></tr>
</tbody></table></div>
<p>Birinci dönem 88,5, ikinci dönem 92 iş günü olmak üzere ders yılı toplam 180,5 iş günü sürer. Resmî ve dinî bayramlar ile il bazında ilan edilen tatiller bu tabloya ek olarak uygulanır.</p>`,
      },
      {
        id: 'ara-tatil',
        baslik: 'Ara tatiller ne zaman?',
        html: `<p>Bu yıl da iki ara tatil var. <b>Birinci dönem ara tatili 16 Kasım 2026 Pazartesi başlayıp 20 Kasım 2026 Cuma bitti.</b> <b>İkinci dönem ara tatili 8 Mart 2027 Pazartesi başlar, 12 Mart 2027 Cuma biter</b>; dersler 15 Mart Pazartesi yeniden başlar. Hafta sonlarıyla birlikte her ara tatil dokuz gün sürer.</p>`,
      },
      {
        id: 'karne',
        baslik: 'Karne günü ve yarıyıl tatili',
        html: `<p>Birinci dönemin karneleri 22 Ocak 2027 Cuma günü verilir. Ardından gelen iki haftalık yarıyıl tatili (halk arasında "15 tatil") 25 Ocak 2027 Pazartesi başlar, 5 Şubat 2027 Cuma biter. Hafta sonlarıyla birlikte öğrenciler 16 gün tatil yapar. Yıl sonu karneleri 25 Haziran 2027 Cuma günü dağıtılır.</p>
<p>Dönem sonu yazılılarına hazırlanırken kitabındaki etkinlikleri kontrol etmek için <a href="/siniflar/">ders kitabı cevapları</a> sayfalarımızı kullanabilirsin.</p>`,
      },
    ],
    sss: [
      { s: '2026-2027 ara tatil ne zaman?', c: '1. dönem ara tatili 16-20 Kasım 2026, 2. dönem ara tatili 8-12 Mart 2027 tarihleri arasındadır.' },
      { s: '2027 yarıyıl tatili ne zaman başlıyor?', c: 'Yarıyıl tatili 25 Ocak 2027 Pazartesi başlar ve 5 Şubat 2027 Cuma biter. Karneler 22 Ocak 2027 Cuma günü verilir.' },
      { s: 'Okullar ne zaman kapanacak?', c: '2026-2027 eğitim öğretim yılı 25 Haziran 2027 Cuma günü sona erer; yıl sonu karneleri aynı gün verilir.' },
      { s: '2026-2027 eğitim yılı kaç gün sürüyor?', c: 'Birinci dönem 88,5, ikinci dönem 92 iş günü olmak üzere toplam 180,5 iş günüdür.' },
    ],
    kaynaklar: [
      { ad: 'MEB, 2026-2027 Eğitim Öğretim Yılı Takvimi Açıklandı', url: 'https://www.meb.gov.tr/2026-2027-egitim-ogretim-yili-takvimi-aciklandi/haber/41057/tr' },
    ],
    baglantilar: [
      { ad: 'LGS 2027 ne zaman?', url: '/rehberler/lgs-2027-ne-zaman/' },
      { ad: 'Son eklenen cevaplar', url: '/son-eklenenler/' },
      { ad: 'Tüm ders kitabı cevapları', url: '/siniflar/' },
    ],
  },
  {
    slug: 'meb-ders-kitabi-pdf-indir',
    baslik: 'MEB Ders Kitapları PDF Nasıl İndirilir? (2026-2027)',
    seoBaslik: 'MEB Ders Kitapları PDF İndir: Resmî Kaynaktan Adım Adım (2026-2027)',
    aciklama: '2026-2027 MEB ders kitaplarının PDF\'ine resmî tymm.meb.gov.tr sitesinden nasıl ulaşılır? 1-12. sınıf ders ve çalışma kitapları için adım adım anlatım.',
    kisa: 'Resmî tymm.meb.gov.tr sitesinden sınıf ve derse göre kitap PDF\'ine adım adım ulaşma.',
    yayin: '2026-12-06',
    guncelleme: '2026-12-06',
    ozet: [
      'MEB ders kitaplarının resmî PDF\'leri ücretsizdir ve tymm.meb.gov.tr/ders-kitaplari adresinde yayımlanır.',
      'Sayfada kademe (temel eğitim veya ortaöğretim), sınıf ve ders seçilerek kitaba ulaşılır; kitap sayfasındaki "PDF\'i aç" düğmesi dosyayı açar.',
      'İki ciltli kitaplarda (1. kitap ve 2. kitap) her cilt ayrı PDF\'tir.',
      'Cevap anahtarı resmî PDF\'lerde yer almaz; sayfa sayfa cevaplar için Kolay Cevap\'taki kitap sayfaları kullanılabilir.',
    ],
    bolumler: [
      {
        id: 'adimlar',
        baslik: 'Adım adım: ders kitabı PDF\'ine ulaşma',
        html: `<ol>
<li><a href="https://tymm.meb.gov.tr/ders-kitaplari" rel="noopener">tymm.meb.gov.tr/ders-kitaplari</a> sayfasını aç.</li>
<li>Kademeyi seç: ilkokul ve ortaokul için <b>Temel Eğitim</b>, lise için <b>Ortaöğretim</b>.</li>
<li>Sınıfını ve dersini seçerek listeyi daralt.</li>
<li>Kitabın kapağına tıkla. Kitap sayfasında kitabın adı, yayınevi ve güncelleme tarihi yer alır.</li>
<li><b>"PDF'i aç"</b> düğmesine tıkla. PDF tarayıcıda açılır; buradan cihazına kaydedebilirsin. Bazı kitaplar için etkileşimli kitap seçeneği de bulunur.</li>
</ol>
<p>Kitap sayfasındaki güncelleme tarihini kontrol etmekte fayda var: MEB, dönem içinde düzeltilmiş baskıları aynı adreste günceller.</p>`,
      },
      {
        id: 'hangi-kitap',
        baslik: 'Hangi kitabı indirmeliyim?',
        html: `<ul>
<li><b>Ders kitabı ve çalışma kitabı:</b> Bazı derslerde (örneğin yabancı dil) ders kitabının yanında ayrı bir çalışma kitabı vardır. Öğretmenin hangisinden ödev verdiğine dikkat et.</li>
<li><b>1. kitap / 2. kitap:</b> Yeni müfredat kitaplarından bazıları iki cilttir. Genellikle 1. kitap birinci dönemi, 2. kitap ikinci dönemi kapsar.</li>
<li><b>Yayınevi:</b> Aynı ders için birden fazla kitap okutuluyorsa okulunun dağıttığı kitabın yayınevini kapaktan kontrol et; sayfa numaraları kitaptan kitaba değişir.</li>
</ul>`,
      },
      {
        id: 'cevaplar',
        baslik: 'Kitapların cevap anahtarı nerede?',
        html: `<p>Resmî PDF'ler yalnızca kitabın kendisini içerir; etkinliklerin cevap anahtarı yayımlanmaz. Kitabındaki bir sayfanın cevaplarını kontrol etmek için Kolay Cevap'ta sınıfını, dersini ve kitabını seçip sayfa numarasını açabilirsin. Her kitap sayfasının cevapları ayrı bir sayfadadır ve resmî PDF'in sayfa numaralarıyla birebir eşleşir.</p>
<p>Örnek: <a href="/7-sinif/matematik/">7. sınıf matematik ders kitabı cevapları</a>, <a href="/9-sinif/">9. sınıf kitap cevapları</a>, <a href="/siniflar/">tüm sınıflar</a>.</p>`,
      },
    ],
    sss: [
      { s: 'MEB ders kitapları PDF ücretli mi?', c: 'Hayır. MEB ders kitaplarının resmî PDF sürümleri ücretsizdir ve tymm.meb.gov.tr adresinden açılabilir.' },
      { s: 'Ders kitabı PDF\'leri hangi sitede?', c: 'Türkiye Yüzyılı Maarif Modeli ve diğer güncel MEB ders kitapları tymm.meb.gov.tr/ders-kitaplari sayfasında sınıf ve derse göre listelenir.' },
      { s: 'PDF\'teki sayfa numarası basılı kitapla aynı mı?', c: 'Aynı baskı için evet. Basılı kitapla PDF farklı görünüyorsa kitap sayfasındaki güncelleme tarihini kontrol et; dönem içinde düzeltilmiş bir baskı yayımlanmış olabilir.' },
      { s: 'Ders kitabının cevap anahtarı PDF\'te var mı?', c: 'Hayır, resmî PDF\'lerde cevap anahtarı yoktur. Sayfa sayfa cevaplar için Kolay Cevap\'taki kitap sayfaları kullanılabilir.' },
    ],
    kaynaklar: [
      { ad: 'TYMM, Ders Kitapları', url: 'https://tymm.meb.gov.tr/ders-kitaplari' },
    ],
    baglantilar: [
      { ad: 'Ders kitabı cevapları nasıl bulunur?', url: '/rehberler/ders-kitabi-cevaplari-nasil-bulunur/' },
      { ad: 'Tüm ders kitabı cevapları', url: '/siniflar/' },
      { ad: 'Son eklenen cevaplar', url: '/son-eklenenler/' },
    ],
  },
  {
    slug: 'ders-kitabi-cevaplari-nasil-bulunur',
    baslik: 'Ders Kitabı Cevapları Nasıl Bulunur? Sayfa Numarasıyla Cevap Anahtarı',
    seoBaslik: 'Ders Kitabı Cevapları Nasıl Bulunur? Sayfa Numarasıyla Cevap Anahtarı',
    aciklama: 'MEB ders kitabı ve çalışma kitabı cevaplarına sayfa numarasıyla nasıl ulaşılır? Doğru kitabı seçme, sayfa numarası eşleştirme ve açık uçlu soruların cevapları.',
    kisa: 'Doğru kitabı seçme, sayfa numarasıyla cevaba gitme ve açık uçlu sorular.',
    yayin: '2026-12-06',
    guncelleme: '2026-12-06',
    ozet: [
      'Bir ders kitabının cevabını bulmak için sınıf, ders, kitap (yayınevi ve cilt) ve sayfa numarası yeterlidir.',
      'Kolay Cevap\'ta her kitap sayfasının cevapları ayrı bir adrestedir: /sınıf/ders/kitap/sayfa-numara/.',
      'Açık uçlu sorularda tek doğru cevap yoktur; verilen cevaplar örnek cevaptır.',
    ],
    bolumler: [
      {
        id: 'adimlar',
        baslik: 'Sayfa numarasıyla cevaba ulaşma',
        html: `<ol>
<li><b>Kitabını tanı:</b> Kapakta sınıf, ders, kitap türü (ders kitabı ya da çalışma kitabı), yayınevi ve varsa cilt numarası (1. kitap / 2. kitap) yazar.</li>
<li><b>Sınıfını seç:</b> <a href="/siniflar/">Tüm sınıflar</a> sayfasından ya da üst menüdeki Sınıflar listesinden sınıfına git.</li>
<li><b>Kitabını seç:</b> Ders başlığının altındaki kapaklardan seninkine tıkla. Kapak resmî MEB kapağıyla aynıdır.</li>
<li><b>Sayfa numarasını aç:</b> Kitap sayfasındaki sayfa listesinden numarana tıkla. Ana sayfadaki "Hızlı Cevap Bul" kutusuna ya da arama kutusuna "7. sınıf matematik sayfa 45" gibi yazarak da doğrudan gidebilirsin.</li>
</ol>`,
      },
      {
        id: 'sayfa-yapisi',
        baslik: 'Bir cevap sayfasında neler var?',
        html: `<ul>
<li><b>Hızlı bakış:</b> Sayfanın konusu, etkinlik ve soru sayısı ile kısa cevaplar en üstte yer alır.</li>
<li><b>Etkinlik etkinlik cevaplar:</b> Kitaptaki sıraya göre her sorunun cevabı ve kısa bir açıklaması.</li>
<li><b>Önceki / sonraki sayfa:</b> Kitapta ilerlerken sayfalar arasında geçiş bağlantıları.</li>
<li><b>Resmî PDF bağlantısı:</b> Kitabın tymm.meb.gov.tr'deki resmî sayfasına bağlantı.</li>
</ul>`,
      },
      {
        id: 'acik-uclu',
        baslik: 'Açık uçlu sorular ve örnek cevaplar',
        html: `<p>Yeni müfredat (Türkiye Yüzyılı Maarif Modeli) kitaplarında "Sen olsaydın ne yapardın?", "Görüşünü gerekçesiyle yaz" gibi açık uçlu sorular çoktur. Bu soruların tek bir doğru cevabı yoktur. Bu tür sorularda verdiğimiz cevaplar <b>örnek cevaptır</b> ve sayfada açıkça belirtilir; farklı ama gerekçeli cevaplar da doğrudur.</p>`,
      },
      {
        id: 'hata',
        baslik: 'Cevap bulamazsam ya da hata görürsem?',
        html: `<p>Kitabın bir sayfası henüz eklenmediyse sayfa listesinde görünmez; yeni eklenen sayfaları <a href="/son-eklenenler/">son eklenenler</a> listesinden takip edebilirsin. Hatalı bir cevap gördüysen cevap sayfasının altındaki "Bize yaz" bağlantısından bildirebilirsin; düzelttiğimiz cevaplar <a href="/duzeltmeler/">düzeltme kaydında</a> listelenir.</p>`,
      },
    ],
    sss: [
      { s: 'Ders kitabı cevap anahtarı nerede?', c: 'MEB, ders kitaplarının cevap anahtarını yayımlamaz. Kolay Cevap\'ta sınıf, ders, kitap ve sayfa numarası seçilerek her sayfanın cevaplarına ulaşılabilir.' },
      { s: 'Çalışma kitabı cevapları da var mı?', c: 'Evet. Çalışma kitabı olan derslerde ders kitabı ve çalışma kitabı ayrı kitaplar olarak listelenir; her birinin sayfaları ayrıdır.' },
      { s: 'Sayfa numaraları kitabımla aynı mı?', c: 'Evet. Cevap sayfaları kitabın resmî PDF\'indeki sayfa numaralarıyla birebir eşleşir. Aynı dersin farklı yayınevlerine ait kitaplarında sayfa numaraları farklıdır; kapaktaki yayınevine dikkat et.' },
    ],
    kaynaklar: [
      { ad: 'TYMM, Ders Kitapları', url: 'https://tymm.meb.gov.tr/ders-kitaplari' },
    ],
    baglantilar: [
      { ad: 'Tüm ders kitabı cevapları', url: '/siniflar/' },
      { ad: 'MEB ders kitapları PDF nasıl indirilir?', url: '/rehberler/meb-ders-kitabi-pdf-indir/' },
      { ad: 'Hakkımızda: cevapları nasıl hazırlıyoruz?', url: '/hakkimizda/' },
    ],
  },
];

export const rehberYolu = (r: Rehber) => `/rehberler/${r.slug}/`;
