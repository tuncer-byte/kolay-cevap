import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf Matematik 1. Kitap, 3. Tema: İstatistiksel Araştırma Süreci (sayfa 160-172).
 * Araştırma sorusu, evren-örneklem, veri toplama ve çizgi grafiği. Çoğu soru açık uçlu: örnek cevap verilir.
 */
const G = '2026-12-05';

export const sayfalar160_172: CevapSayfasi[] = [
  {
    slug: 'sayfa-160', sayfalar: [160], guncelleme: G,
    konu: 'Neler Biliyoruz? Okunan sayfa sayıları ve merkezî eğilim ölçüleri',
    giris: "Sayfa 160'ta 26 öğrencinin bir haftada okuduğu sayfa sayıları için araştırma sorusu yazıyor, uygun grafiği seçiyor ve Nehir, Beril ile Mert'in seçtiği ortanca, tepe değer ve aritmetik ortalamayı karşılaştırıyoruz.",
    etkinlikler: [{
      tur: 'Neler Biliyoruz?', baslik: 'Okunan sayfa sayıları', sayfa: 160,
      sorular: [
        { no: 'a', soru: 'Bu araştırmaya uygun bir araştırma sorusu oluşturunuz.', ornekCevap: true,
          cevap: '“Sınıfımızdaki öğrencilerin bir haftada okudukları sayfa sayıları nasıl bir dağılım göstermektedir?”' },
        { no: 'b', soru: 'Verileri hangi görselleştirme aracıyla analiz edersiniz? Gerekçelendiriniz.', ornekCevap: true,
          cevap: '<strong>Histogram</strong> uygundur. Veriler nicel ve çok çeşitlidir; tabloda zaten 100\'erlik eşit aralıklara (0-100, 101-200, …) ayrılmıştır. Her aralıktaki öğrenci sayısı (2, 7, 9, 4, 4) sütunlarla gösterilerek dağılım kolayca görülür.' },
        { no: 'c', soru: 'Nehir, Beril ve Mert\'in seçtiği veri özetleme araçları hakkında ne düşünüyorsunuz? Siz hangisini seçerdiniz?', ornekCevap: true,
          cevap: `<ul>
<li>Ortanca: veriler sıralanınca 13. ve 14. değerler 225 ve 236; ortanca <strong>230,5</strong>.</li>
<li>Tepe değer: <strong>225</strong> (3 kez tekrar ediyor). 26 veride 3 tekrar azdır; tepe değer veriyi tam temsil etmeyebilir.</li>
<li>Aritmetik ortalama: 6392 ÷ 26 ≈ <strong>245,8</strong>.</li>
</ul>
Veri setinde çok uç değer yok; ortalama ile ortanca birbirine yakındır. Ben <strong>aritmetik ortalamayı</strong> seçerdim: tüm verileri hesaba katar ve "bir öğrenci haftada ortalama yaklaşık 246 sayfa okuyor" yorumunu sağlar. Ortanca da kabul edilebilir bir seçimdir; tepe değer bu veri için en zayıf seçenektir.` },
        { no: 'ç', soru: 'Araştırma sorunuza yönelik çıkarımlarınızı yazınız.', ornekCevap: true,
          cevap: 'Öğrencilerin çoğu (9 kişi) haftada 201-300 sayfa okumuştur. En az 88, en çok 438 sayfa okunmuştur; açıklık 438 − 88 = 350 sayfadır. Bir öğrenci haftada ortalama yaklaşık 246 sayfa, günde yaklaşık 35 sayfa okumaktadır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-161', sayfalar: [161], guncelleme: G,
    konu: 'Başlayalım: Alperen Şengün\'ün asist, ribaunt ve sayı ortalamaları',
    giris: "Sayfa 161'de Alperen Şengün'ün son üç sezondaki maç başına asist, ribaunt ve sayı ortalamalarını gösteren sütun grafiğini inceleyip araştırma sorusunu, temsil değerini ve grafiğin uygunluğunu tartışıyoruz.",
    etkinlikler: [{
      tur: 'Başlayalım', baslik: 'Basketbol istatistikleri', sayfa: 161,
      sorular: [
        { no: '1', soru: 'Grafiğe göre araştırma sorusu ne olabilir?', ornekCevap: true,
          cevap: '“Alperen Şengün\'ün son üç sezondaki maç başına asist, ribaunt ve sayı ortalamaları nasıl değişmiştir?”' },
        { no: '2', soru: 'Bu veriler tepe değer veya ortancayla temsil edilebilir miydi? Edilseydi ne değişirdi?', ornekCevap: true,
          cevap: 'Edilebilirdi; çünkü her sezon için maç maç tutulan sayı, asist ve ribaunt verileri vardır. Ancak tepe değer ve ortanca, oyuncunun veri setinde gerçekten olan değerler olurdu (ör. 20 sayı, 9 ribaunt gibi tam sayılar). Aritmetik ortalama ise tüm maçları hesaba katar ve 14,8 gibi ondalıklı değerler verir. Bir maçta çok yüksek ya da çok düşük oynaması ortalamayı etkiler; ortanca bu uç maçlardan etkilenmez, bu yüzden değerler biraz farklı çıkabilirdi.' },
        { no: '3', soru: 'Sütun grafiği bu veriler için uygun mu?', ornekCevap: true,
          cevap: 'Evet. Üç sezonu ve üç farklı istatistiği yan yana karşılaştırmak için gruplandırılmış sütun grafiği uygundur: ör. sayı ortalamasının 14,8\'den 21,1\'e çıkıp 19,1\'e düştüğü, ribauntun 9 → 9,3 → 10,4 diye arttığı hemen görülür. Zamana bağlı değişimi daha açık görmek için çizgi grafiği de kullanılabilirdi.' },
      ],
    }],
  },
  {
    slug: 'sayfa-162', sayfalar: [162], guncelleme: G,
    konu: 'Öğrenelim: Sınıf arkadaşlarının uyku süreleri araştırması',
    giris: "Sayfa 162'de yaş gruplarına göre önerilen uyku sürelerinden yola çıkarak sınıf arkadaşlarımızın günlük uyku süreleriyle ilgili bir araştırma planlıyoruz. Veriler sınıftan toplanacağı için örnek cevaplar verdik.",
    konuOzeti: ['6-13 yaş için önerilen günlük uyku 9-11 saat, 14-17 yaş için 8-10 saattir.'],
    etkinlikler: [{
      tur: 'Öğrenelim', baslik: 'Uyku süreleri', sayfa: 162,
      sorular: [
        { no: '1', soru: 'Uyku süreleriyle ilgili araştırma sorusu oluşturunuz.', ornekCevap: true,
          cevap: '“Sınıfımızdaki öğrencilerin gün içindeki toplam uyku süreleri nasıl bir eğilim göstermektedir?”' },
        { no: '2', soru: 'Anket sorusuyla topladığınız veri setini düzenli biçimde yazınız.', ornekCevap: true,
          cevap: 'Anket sorusu: “Dün gece ve gündüz toplam kaç saat uyudunuz?” Örnek veri seti (saat, küçükten büyüğe): 7; 7,5; 8; 8; 8,5; 8,5; 9; 9; 9; 9,5; 9,5; 10; 10,5. Kendi sınıfınızın verilerini aynı biçimde sıralayarak yazın.' },
        { no: '3', soru: 'Veri seti için uygun bir görselleştirme aracı seçip gerekçelendiriniz.', ornekCevap: true,
          cevap: '<strong>Histogram</strong> ya da tekrar eden değerler çoksa <strong>nokta grafiği</strong>. Uyku süresi sürekli bir veridir; 7-8, 8-9, 9-10 gibi aralıklara ayırıp histogramla göstermek dağılımı açıkça gösterir.' },
        { no: '4', soru: 'Veri setini temsil etmek için hangi özetleme aracını seçersiniz?', ornekCevap: true,
          cevap: 'Uç değer yoksa <strong>aritmetik ortalama</strong>; çok az ya da çok fazla uyuyan birkaç öğrenci varsa <strong>ortanca</strong>. Örnek veride ortalama yaklaşık 8,8 saat, ortanca 9 saattir.' },
        { no: '5', soru: 'Sonuçları görseldeki önerilen uyku süreleriyle karşılaştırınız.', ornekCevap: true,
          cevap: '7. sınıf öğrencileri 12-13 yaşındadır; önerilen süre 9-11 saattir. Örnek veride öğrencilerin yaklaşık yarısı 9 saatin altında uyuyor; bu öğrenciler önerilen süreden az uyumaktadır. Sınıfın ortalaması önerilen aralığın alt sınırına yakındır.' },
        { no: '6', soru: 'Uyku süresi verileri hangi veri türüne uygundur?',
          cevap: '<strong>Nicel (sürekli) veri.</strong> Uyku süresi ölçülerek bulunur ve iki değer arasında (ör. 8 ile 9 saat arasında 8,5 ya da 8 saat 20 dakika gibi) sınırsız değer alabilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-163-164', sayfalar: [163, 164], guncelleme: G,
    konu: 'Nicel (sürekli) veriler ve istatistiksel araştırma süreci adımları',
    giris: "Sayfa 163'te humuslu ve kumlu toprakta yetişen bitkilerin boy uzunluklarını ve Türkiye'nin geri kazanım oranlarını yorumluyoruz. Sayfa 164'te istatistiksel araştırma sürecinin dört adımı özetleniyor.",
    konuOzeti: [
      'Nicel veriler sayılarla ifade edilir. Kesikli veriler iki ölçüm arasında başka değer alamaz (kardeş sayısı, gol sayısı); sürekli veriler iki ölçüm arasında sınırsız değer alabilir (boy uzunluğu, sıcaklık, fiyat).',
      'İstatistiksel araştırma süreci 4 adımdır: 1) Araştırma sorusunu belirleme (evren ve örneklem), 2) Verileri toplama ve analize hazırlama, 3) Veri analizi (görselleştirme ve özetleme), 4) Veriyi yorumlama ve karar verme.',
    ],
    etkinlikler: [{
      tur: 'Öğrenelim', baslik: 'Sürekli verileri yorumlama', sayfa: 163,
      sorular: [
        { no: '1', soru: 'Humuslu ve kumlu toprakta yetişen bitkilerin büyüme hızları hakkında ne söylenebilir?',
          cevap: 'Humuslu topraktaki bitki <strong>çok daha hızlı büyümüştür</strong>. 4 haftada 2,0 cm\'den 10,0 cm\'ye çıkmış, yani 8 cm uzamıştır. Kumlu topraktaki bitki ise 0,8 cm\'den 2,3 cm\'ye çıkmış, yalnızca 1,5 cm uzamıştır. İki bitki de her hafta uzamıştır ama humuslu toprak büyümeyi yaklaşık 5 kat hızlandırmıştır.' },
        { no: '2', soru: '2021-2024 geri kazanım değerleri hakkında ne söylenebilir?',
          cevap: 'Geri kazanım oranı <strong>her yıl artmıştır</strong>: %27,20 → %30,13 → %34,92 → %36,08. Dört yılda yaklaşık 8,9 puan artmıştır. En büyük artış 2022-2023 arasındadır (4,79 puan); 2023-2024 arasında artış yavaşlamıştır (1,16 puan).' },
        { no: '3', soru: 'Bu iki etkinliğin verileri kategorik veya nicel (kesikli) veri midir?',
          cevap: 'Hayır. Boy uzunlukları ve yüzde değerleri ölçmeyle elde edilir ve ondalıklı değerler alabilir; bu yüzden <strong>nicel (sürekli) veridir</strong>.' },
      ],
    }],
  },
  {
    slug: 'sayfa-165', sayfalar: [165], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 1: Uygun araştırma sorusunu seçme',
    giris: "Sayfa 165'te Defne'nin sınıfın su tüketimiyle ilgili yazdığı altı sorudan hangilerinin araştırma sorusu olarak uygun olduğunu gerekçeleriyle belirliyoruz. Ayrıca evren ve örneklem kavramlarını öğreniyoruz.",
    konuOzeti: ['Evren, verilerin toplanabileceği en geniş gruptur. Evrenin tamamına ulaşmak zor olduğunda evreni temsil eden daha küçük bir grup seçilir; bu gruba örneklem denir.', 'Araştırma sorusunun amacı net olmalı, değişkenleri belirlenebilmeli, veri toplamaya uygun olmalı ve cevapları kişiden kişiye değişebilmelidir.'],
    etkinlikler: [{
      tur: 'Katıl-Uygula-Keşfet 1', baslik: 'Defne\'nin soruları', sayfa: 165,
      sorular: [
        { no: '1', soru: 'Su içmeyi sever misiniz?', cevap: '<strong>Uygun değil.</strong> Su tüketim miktarını değil, bir tercihi sorar; evet/hayır cevabı araştırmanın amacına yanıt vermez.' },
        { no: '2', soru: 'Bir günde toplam kaç litre su içersiniz?', cevap: '<strong>Araştırma sorusu olarak uygun değil.</strong> Tek bir kişiye yöneltilen bir soru olduğu için <strong>anket sorusu</strong> olarak kullanılabilir.' },
        { no: '3', soru: 'Günde 2,5 litreden az mı su içersiniz?', cevap: '<strong>Uygun değil.</strong> Cevabı evet/hayırdır; miktardaki değişimi ve eğilimi göstermez.' },
        { no: '4', soru: '7/A sınıfı öğrencilerinin günlük su tüketimlerinin eğilimi nasıldır?', cevap: '<strong>Uygun.</strong> Grubu (7/A) ve değişkeni (günlük su tüketimi) bellidir; veriler toplanabilir ve öğrenciden öğrenciye değişir.' },
        { no: '5', soru: '7/A sınıfındaki erkek öğrencilerin su tüketimlerinin eğilimi nasıldır?', cevap: '<strong>Uygun.</strong> Daha dar bir grubu (erkek öğrenciler) inceler; amaç ve değişken nettir.' },
        { no: '6', soru: '7/A sınıfındaki kız ve erkek öğrencilerin su tüketimlerinin eğilimi nasıl değişmektedir?', cevap: '<strong>Uygun.</strong> İki grubu karşılaştırır; değişkenler (cinsiyet ve su tüketimi) bellidir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-166', sayfalar: [166], guncelleme: G,
    konu: 'Uygulayalım 1: Ekran kullanım süresi araştırması',
    giris: "Sayfa 166'da öğrencilerin ekran kullanım süreleri için araştırma sorusu, anket sorusu, evren ve örneklem belirliyoruz. Kantin sırası örneği, hangi örneklemin evreni temsil ettiğini gösteriyor.",
    etkinlikler: [{
      tur: 'Uygulayalım 1', baslik: 'Ekran kullanım süreleri', sayfa: 166,
      sorular: [
        { no: 'a', soru: 'Uygun bir araştırma sorusu oluşturunuz.', ornekCevap: true,
          cevap: '“Okulumuzdaki öğrencilerin günlük ekran kullanım süreleri nasıl bir eğilim göstermektedir?”' },
        { no: 'b', soru: 'Araştırma sorusuna uygun anket sorusu yazınız.', ornekCevap: true,
          cevap: '“Bir günde telefon, tablet, bilgisayar ve televizyon karşısında toplam kaç saat geçiriyorsunuz?”' },
        { no: 'c', soru: 'Uygun evren ve örneklem belirleyiniz.', ornekCevap: true,
          cevap: '<b>Evren:</b> Okulumuzdaki tüm öğrenciler. <b>Örneklem:</b> Her sınıf düzeyinden (5, 6, 7 ve 8. sınıflar) rastgele seçilen birer şube.' },
        { no: 'ç', soru: 'Örneklemin evreni temsil edip etmediğini tartışınız.', ornekCevap: true,
          cevap: 'Örneklem her sınıf düzeyinden öğrenci içerdiği için evreni temsil eder. Yalnızca bir sınıf ya da yalnızca 8. sınıflar seçilseydi temsil etmezdi; çünkü yaş ilerledikçe ekran süresi değişebilir ve sonuç yanlış yorumlanabilirdi.' },
      ],
    }],
  },
  {
    slug: 'sayfa-167', sayfalar: [167], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 1: TÜİK kentsel ve kırsal nüfus grafiği',
    giris: "Sayfa 167'de TÜİK'in 2022 yılı kentsel ve kırsal nüfusun yaş gruplarına göre dağılımı grafiği için araştırma sorusu ve evren yazıyor, TÜİK'in bu verilere hangi kurumdan ulaştığını tartışıyoruz.",
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 1', baslik: 'Kentsel ve kırsal nüfus', sayfa: 167,
      sorular: [
        { no: '1', soru: 'Grafiğe uygun bir araştırma sorusu yazıp evreni belirleyiniz.', ornekCevap: true,
          cevap: '<b>Araştırma sorusu:</b> “2022 yılında Türkiye\'de yoğun kent, orta yoğun kent ve kırsal alanlarda yaşayan nüfusun yaş gruplarına göre dağılımı nasıldır?” <b>Evren:</b> 2022 yılında Türkiye\'de yaşayan nüfusun tamamı.' },
        { no: '2', soru: 'TÜİK bu verilere hangi devlet kurumundan ulaşabilir?', ornekCevap: true,
          cevap: '<strong>İçişleri Bakanlığı Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü</strong> kayıtlarından (Adrese Dayalı Nüfus Kayıt Sistemi). Herkesin yaşı ve adresi bu sistemde kayıtlı olduğu için TÜİK örneklem seçmeden evrenin tamamına ulaşabilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-168', sayfalar: [168], guncelleme: G,
    konu: 'Uygulayalım 2 ve Düşün-Tartış-Açıkla 2: Glütensiz makarna fiyatları, vücut sıcaklığı',
    giris: "Sayfa 168'de Betül'ün glütensiz makarna fiyatları araştırması için soru, evren ve örneklem belirliyor; bebeklerin vücut sıcaklıklarındaki farkların nedenlerini (kişiden kişiye değişim ve ölçüm aracı farkı) tartışıyoruz.",
    etkinlikler: [
      {
        tur: 'Uygulayalım 2', baslik: 'Glütensiz makarna fiyatları', sayfa: 168,
        sorular: [
          { no: 'a', soru: 'Uygun bir araştırma sorusu oluşturunuz.', ornekCevap: true,
            cevap: '“Muğla\'daki marketlerde satılan glütensiz makarnaların 100 gram fiyatları nasıl bir dağılım göstermektedir?”' },
          { no: 'b', soru: 'Evreni belirleyiniz.', ornekCevap: true,
            cevap: 'Muğla\'da glütensiz makarna satan tüm marketler.' },
          { no: 'c', soru: 'Evreni temsil edecek örneklemin nitelikleri neler olmalı? Marketlerin özellikleri neden dikkate alınmalı?', ornekCevap: true,
            cevap: 'Örneklemde farklı ilçelerden; büyük zincir market, yerel market ve sağlıklı yaşam (organik) mağazası gibi farklı türde ve büyüklükte marketler bulunmalıdır. Fiyatlar marketin türüne ve büyüklüğüne göre değişebilir. Yalnızca büyük zincir marketler seçilirse fiyatlar olduğundan düşük ya da yüksek görünür ve sonuç evreni temsil etmez.' },
        ],
      },
      {
        tur: 'Düşün-Tartış-Açıkla 2', baslik: 'Bebeklerin vücut sıcaklığı', sayfa: 168,
        sorular: [
          { no: 'a', soru: 'Alya ile Elif\'in vücut sıcaklıklarının farklı olmasının temel sebebi nedir?',
            cevap: '<strong>Kişiden kişiye (doğal) değişim.</strong> İki farklı bebek ölçülmüştür ve Alya hastadır. Fark, bebeklerin sağlık durumlarının farklı olmasından kaynaklanır.' },
          { no: 'b', soru: 'Aras\'ın vücut sıcaklığı ölçümlerinin farklı olmasının temel sebebi nedir?',
            cevap: '<strong>Ölçüm aracından kaynaklanan değişim.</strong> Aynı bebek iki farklı marka termometreyle ölçülmüştür. 38,7 °C ile 39,0 °C arasındaki fark termometrelerin hassasiyetinden ya da ölçüm biçiminden kaynaklanır.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-169', sayfalar: [169], guncelleme: G,
    konu: 'Katıl-Uygula-Keşfet 2 ve Uygulayalım 3: Veri toplama planı, hazır veri',
    giris: "Sayfa 169'da sınıftaki öğrencilerin boy uzunlukları için bir veri toplama planı hazırlıyor ve orman yangını verilerine ulaşılabilecek güvenilir bir resmî internet adresi buluyoruz.",
    etkinlikler: [
      {
        tur: 'Katıl-Uygula-Keşfet 2', baslik: 'Boy uzunlukları için veri toplama planı', sayfa: 169,
        sorular: [
          { no: '1a', soru: 'Toplanacak veriler araştırma sorusunun amacına uygun mu?', ornekCevap: true,
            cevap: 'Evet. Amaç sıraları öğrencilerin boylarına uygun seçmektir; bunun için sınıftaki her öğrencinin boy uzunluğu toplanır.' },
          { no: '1b', soru: 'Anket sorusu, evren ve örneklemi açıklayınız.', ornekCevap: true,
            cevap: '<b>Anket sorusu:</b> “Boy uzunluğunuz kaç santimetredir?” <b>Evren:</b> Sınıfımızdaki tüm öğrenciler. <b>Örneklem:</b> Sınıf küçük olduğu için evrenin tamamına ulaşılabilir; ayrı bir örneklem gerekmez.' },
          { no: '1c', soru: 'Verileri nerede, ne zaman, nasıl toplayıp kaydedeceksiniz?', ornekCevap: true,
            cevap: 'Veriler sınıfta, beden eğitimi dersinde, öğretmen gözetiminde aynı mezura ile ayakkabılar çıkarılarak ölçülür. Ölçümler isim yazılmadan numara ile bir tabloya ya da hesap tablosuna kaydedilir.' },
          { no: '2', soru: 'Sınıfınızdan veri toplayıp veri setini yazınız.', ornekCevap: true,
            cevap: 'Bu kısım sınıfınızda ölçülen gerçek boy uzunluklarıyla doldurulur. Örnek: 148, 151, 152, 155, 155, 157, 158, 160, 161, 163, 165 cm.' },
        ],
      },
      {
        tur: 'Uygulayalım 3', baslik: 'Orman yangını verileri', sayfa: 169,
        sorular: [
          { no: '1', soru: 'Mustafa Bey hazır veriye hangi güvenilir internet adresinden ulaşabilir?',
            cevap: '<strong>ogm.gov.tr</strong> (Tarım ve Orman Bakanlığı Orman Genel Müdürlüğü). Orman yangını istatistiklerini yıllara ve illere göre yayımlar. TÜİK\'in sitesi (tuik.gov.tr) de kullanılabilir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-170', sayfalar: [170], guncelleme: G,
    konu: 'Uygulayalım 4 ve 5: Ankette kişisel verilerin korunması',
    giris: "Sayfa 170'te anket hazırlarken katılımcıların mahremiyetini korumak için dikkat edilmesi gerekenleri ve izinsiz paylaşılan kişisel verilerin yol açabileceği olumsuz sonuçları yazıyoruz.",
    konuOzeti: ['Sağlık, kimlik, banka, adres ve günlük yaşam bilgileri kişisel verilerdir.'],
    etkinlikler: [
      {
        tur: 'Uygulayalım 4', baslik: 'Anket ve mahremiyet', sayfa: 170,
        sorular: [
          { no: '1', soru: 'Anket hazırlarken katılımcıların mahremiyetini korumak için nelere dikkat edilmelidir?', ornekCevap: true,
            cevap: `<ul>
<li>Ad, soyad, adres gibi kimliği belli eden bilgiler istenmemeli; anket isimsiz olmalıdır.</li>
<li>Yalnızca araştırma için gerekli olan sorular sorulmalıdır.</li>
<li>Katılımcıya verilerin neden toplandığı açıklanmalı, izni alınmalıdır.</li>
<li>Cevaplar güvenli biçimde saklanmalı ve izin alınmadan kimseyle paylaşılmamalıdır.</li>
</ul>` },
      ],
    },
      {
        tur: 'Uygulayalım 5', baslik: 'İzinsiz paylaşılan anket verileri', sayfa: 170,
        sorular: [
          { no: '1', soru: 'Buse\'nin verileri izinsiz paylaşmasının olumsuz sonuçları nelerdir?', ornekCevap: true,
            cevap: 'Ankette ad-soyad ile birlikte kilo ve boy istendiği için arkadaşlarının sağlık bilgileri kimlikleriyle birlikte yayılmıştır. Bu durum arkadaşlarının alay ya da zorbalığa uğramasına, üzülmesine ve kendini güvensiz hissetmesine yol açabilir. Arkadaşlarının Buse\'ye ve sonraki anketlere güveni azalır. Kişisel verileri izinsiz paylaşmak hukuka da aykırıdır (KVKK). Ad-soyad sorusu hiç sorulmamalıydı.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-171-172', sayfalar: [171, 172], guncelleme: G,
    konu: 'Düşün-Tartış-Açıkla 3: Gram altın fiyatları ve çizgi grafiği',
    giris: "Sayfa 171-172'de bir gram altının 11 günlük alış fiyatlarını inceliyor, verinin türünü belirliyor, sütun grafiği ile çizgi grafiğini karşılaştırıyor ve nokta grafiğinin neden uygun olmadığını açıklıyoruz.",
    konuOzeti: ['Çizgi grafiğinde veriler noktalarla gösterilir ve noktalar çizgiyle birleştirilir. Zamana bağlı artış ve azalışı göstermek için en uygun grafiktir.'],
    etkinlikler: [{
      tur: 'Düşün-Tartış-Açıkla 3', baslik: 'Gram altının alış fiyatları', sayfa: 171,
      sorular: [
        { no: 'a', soru: 'Tablodaki veriler hangi veri türüyle temsil edilir?',
          cevap: '<strong>Nicel (sürekli) veri.</strong> Fiyatlar kuruş düzeyinde ondalıklıdır ve iki fiyat arasında sınırsız değer alabilir.' },
        { no: 'b', soru: 'Alış fiyatları hakkında hangi sonuçlara ulaşılabilir?',
          cevap: 'En düşük fiyat 28.10.2025\'te <strong>5257,73 TL</strong>, en yüksek fiyat 11.11.2025\'te <strong>5624,27 TL</strong>\'dir. Fiyat 28 Ekim\'de düştükten sonra birkaç gün 5370-5450 TL arasında dalgalanmış, son iki günde hızla artmıştır. Genel eğilim artış yönündedir.' },
        { no: 'c', soru: 'Bu veri seti için nokta grafiği neden uygun değildir?',
          cevap: 'Nokta grafiği aynı değerlerin kaç kez tekrar ettiğini, noktaları üst üste yığarak gösterir. Burada her gün farklı ve tekrar etmeyen tek bir fiyat vardır; ayrıca amaç fiyatın <strong>zamana bağlı değişimini</strong> görmektir. Nokta grafiği tarihleri ve artış-azalışı göstermez.' },
        { no: 'ç', soru: 'Sütun ve çizgi grafiğinden çıkarılabilecek sonuçları karşılaştırınız.',
          cevap: 'Sütun grafiğinde eksen 0\'dan başladığı için sütunlar neredeyse aynı boydadır; günler arasındaki farklar ve değişim zor görülür. Çizgi grafiğinde eksen 5200-5700 TL arasındadır ve noktalar çizgiyle birleştirilmiştir. 28 Ekim\'deki düşüş, sonraki dalgalanma ve son günlerdeki hızlı yükseliş açıkça görülür. Bu veriler için çizgi grafiği daha uygundur.' },
      ],
    }],
  },
];
