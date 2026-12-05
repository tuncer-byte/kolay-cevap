import type { CevapSayfasi } from '../types';

/**
 * 6. Sınıf Matematik 1. Kitap, 4. Tema: İstatistiksel araştırma süreci (sayfa 164-181).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 */
const G = '2026-12-06';

export const sayfalar164_181: CevapSayfasi[] = [
  {
    slug: 'sayfa-164', sayfalar: [164], guncelleme: G,
    konu: '4. Tema Hazır mıyız: Araştırma sorusu ve sütun grafiği',
    giris: 'Sayfa 164’teki hazırlık sorularında okul gezisi için araştırma sorusu yazıyor, veri toplama ve görselleştirme aracını seçiyor, bilimsel alanlara ilgiyi gösteren sütun grafiğini yorumluyoruz.',
    etkinlikler: [{
      tur: 'Hazır mıyız?', baslik: 'Hazırlık soruları', sayfa: 164,
      sorular: [
        { no: '1a', soru: 'Okul gezisiyle ilgili bir araştırma sorusu yazınız.', ornekCevap: true,
          cevap: '“6. sınıf öğrencileri okul gezisinde en çok hangi yeri görmek istiyor?”' },
        { no: '1b', soru: 'Veri toplamak için hangi araçları kullanırsınız?',
          cevap: 'Anket formu, sınıfta el kaldırma ile oylama, görüşme veya çevrim içi form kullanılabilir.' },
        { no: '1c', soru: 'Kategorik verileri hangi araçla gösterirsiniz?', ornekCevap: true,
          cevap: '<strong>Sütun grafiği</strong> veya sıklık tablosu. Her gezi yeri bir sütun olur; hangi yerin en çok tercih edildiği sütun boylarından hemen anlaşılır.' },
        { no: '2', soru: 'Grafiğe göre gelecekte hangi bilimsel alan daha çok ilgi görür?', ornekCevap: true,
          cevap: 'Grafikte en çok ilgi <strong>uzay ve astronomiye</strong> (yaklaşık 18 000 öğrenci) gösterilmiş; onu biyoloji (15 000) ve mühendislik (14 000) izliyor. Bu yüzden uzay ve astronominin ilgi görmeye devam etmesi beklenebilir. Ancak tek bir yılın verisiyle kesin tahmin yapılamaz; birkaç yılın verisine bakmak gerekir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-165', sayfalar: [165], guncelleme: G,
    konu: '4. Tema Başlayalım: Türkiye nüfus raporu',
    giris: 'Sayfa 165’te TÜİK’in nüfus öngörüsü raporunu inceliyor, verinin türünü, uygun araştırma sorularını ve görselleştirme aracını tartışıyoruz.',
    etkinlikler: [{
      tur: 'Başlayalım', baslik: 'Nüfus raporu', sayfa: 165,
      sorular: [
        { no: '1', soru: 'Türkiye nüfusunun yıllara göre değişimi hakkında ne düşünüyorsunuz?', ornekCevap: true,
          cevap: 'Nüfusun 2050’lerin ortasına kadar artması (85,4 milyondan yaklaşık 93,8 milyona), sonra azalması ve 2100’de 77 milyonun altına düşmesi bekleniyor. Bu da doğum oranlarının azaldığını ve nüfusun yaşlanacağını gösterir.' },
        { no: '2', soru: 'Rapordaki veriler kategorik midir?',
          cevap: '<strong>Hayır.</strong> Nüfus sayıları sayılabilen değerlerdir; bu yüzden <strong>nicel (kesikli)</strong> veridir.' },
        { no: '3', soru: 'Rapora uygun araştırma soruları yazınız.', ornekCevap: true,
          cevap: '“2023-2050 yılları arasında Türkiye’nin nüfusu kaç kişi artacaktır?” · “Türkiye nüfusu hangi yıldan sonra azalmaya başlayacaktır?”' },
        { no: '4', soru: 'Bu veriler hangi görselleştirme aracıyla gösterilmeli?', ornekCevap: true,
          cevap: 'Yıllara göre değişim gösterildiği için <strong>sütun grafiği</strong> (veya çizgi grafiği) uygundur; artış ve azalış kolayca görülür.' },
      ],
    }],
  },
  {
    slug: 'sayfa-166-167', sayfalar: [166, 167], guncelleme: G,
    konu: 'Kategorik ve nicel (kesikli) veri: Araştırma sorusu oluşturma',
    giris: 'Sayfa 166 ve 167’de yaşlı bireylere sunulan hizmetlerle ilgili kategorik ve nicel araştırma soruları yazıyor, dokuz sorunun verisini “N” (nicel) veya “K” (kategorik) olarak sınıflandırıyoruz.',
    konuOzeti: ['Göz rengi, tür, çeşit gibi niteliksel cevaplar kategorik veridir.', 'Sayılabilen değerler (kişi, kitap, öğrenci sayısı) nicel (kesikli) veridir.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 1', baslik: 'Nicel mi yoksa Kategorik mi?', sayfa: 166,
        sorular: [
          { no: 'a', soru: 'Yaşlılara sunulan hizmet türlerini araştıran soru ne olurdu?', ornekCevap: true,
            cevap: '“2022 ve 2023 yıllarında Türkiye’de yaşlı bireylere hangi türde hizmetler sunulmuştur?”' },
          { no: 'b', soru: 'Bu hizmetlerden yararlanan kişi sayısını araştıran soru ne olurdu?', ornekCevap: true,
            cevap: '“2022 ve 2023 yıllarında Türkiye’de yaşlı bireylere sunulan hizmetlerden kaç kişi yararlanmıştır?”' },
          { no: 'c', soru: 'Hangisi kategorik veriye yöneliktir? Sınırlılığı nedir?',
            cevap: '<strong>a</strong> sorusu kategoriktir (cevaplar hizmet türleridir: evde bakım, huzurevi, sağlık hizmeti vb.).',
            aciklama: 'Kategorik veriyle yalnızca türler ve sıklıkları karşılaştırılabilir; toplama, ortalama alma gibi hesaplar yapılamaz.' },
          { no: 'ç', soru: 'Hangi veri daha ayrıntılı incelenebilir?',
            cevap: '<strong>Nicel veri</strong> (b sorusu). Kişi sayılarıyla yıllar arasındaki artış, toplam, ortalama ve yüzde değişim hesaplanabilir.' },
        ],
      },
      {
        tur: 'Etkinlik 2', baslik: 'Nicel mi yoksa Kategorik mi?', sayfa: 167,
        sorular: [
          { no: '1', soru: 'Soruların verisini N veya K olarak işaretleyiniz.',
            cevap: 'a) <strong>N</strong> b) <strong>N</strong> c) <strong>K</strong> ç) <strong>N</strong> d) <strong>K</strong> e) <strong>K</strong> f) <strong>K</strong> g) <strong>N</strong> ğ) <strong>N</strong>',
            aciklama: '“Kaç?” ile sayı soran sorular nicel; meyve, kitap türü, müzik türü ve yağış çeşidi gibi isim/tür soran sorular kategoriktir. ğ’de her çalışanın bildiği dil sayısı sorulduğu için veri nicedir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-168-169', sayfalar: [168, 169], guncelleme: G,
    konu: 'Karşılaştırma gerektiren araştırma soruları',
    giris: 'Sayfa 168 ve 169’da İhsan ile Büşra’nın kardeş sayısı sorularını karşılaştırıyor, karşılaştırma gerektiren araştırma sorularını belirliyoruz.',
    konuOzeti: ['Bir araştırma sorusu iki veya daha fazla veri grubunu (kız-erkek, 2022-2023, 6-A ve 6-B gibi) karşılaştırmayı gerektiriyorsa karşılaştırma gerektiren araştırma sorusudur.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 3', baslik: 'Karşılaştırma Gerektiren Araştırma Soruları Oluşturuyorum', sayfa: 168,
        sorular: [
          { no: 'a', soru: 'İki sorunun benzer yönleri nelerdir?',
            cevap: 'İkisi de 6-A sınıfındaki öğrencilerin kardeş sayısını araştırır ve ikisinin verisi de nicel (kesikli) veridir.' },
          { no: 'b', soru: 'Farklı yönleri nelerdir?',
            cevap: 'İhsan toplam kardeş sayısını sorar (tek veri grubu). Büşra kız ve erkek kardeş sayılarını ayrı sorar; bu yüzden iki veri grubunu <strong>karşılaştırmayı</strong> gerektirir.' },
          { no: 'c', soru: 'Karşılaştırma gerektiren başka bir soru yazınız.', ornekCevap: true,
            cevap: '“6-A sınıfındaki kız ve erkek öğrencilerin kardeş sayıları kaçtır?”' },
          { no: 'ç', soru: 'Sorunuzu diğer iki soruyla karşılaştırınız.', ornekCevap: true,
            cevap: 'Benim sorum da kardeş sayısını araştırır ve nicel veri üretir. Büşra’nınki gibi karşılaştırma gerektirir; ancak ben kardeşlerin değil, öğrencilerin cinsiyetine göre karşılaştırma yapıyorum. İhsan’ın sorusu ise karşılaştırma gerektirmez.' },
        ],
      },
      {
        tur: 'Etkinlik 4', baslik: 'Karşılaştırma Gerektiren Araştırma Sorularını Belirliyorum', sayfa: 169,
        sorular: [
          { no: '1', soru: 'Karşılaştırma gerektirenleri işaretleyiniz.',
            cevap: '✓ olanlar: <strong>a, c, ç, e, g</strong>. İşaretlenmeyenler: b, d, f.',
            aciklama: 'a’da 6-A ve 6-B, c ve g’de 2022 ve 2023, ç’de alınan ve satılan ürünler (yıllara göre), e’de kız ve erkek öğrenciler karşılaştırılır. b, d ve f tek bir veri grubunu inceler.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-170-172', sayfalar: [170, 171, 172], guncelleme: G,
    konu: 'Araştırma sorularında sağlanması gereken ölçütler',
    giris: 'Sayfa 170-172’de bir araştırma sorusunun amacının net, değişkenlerinin belirlenebilir, veriyle cevaplanabilir ve verisinin değişebilir olması gerektiğini öğreniyor, dört soruyu bu ölçütlere göre değerlendiriyoruz.',
    konuOzeti: ['Ölçütler: Amaç net olmalı, değişkenler belirlenebilir olmalı, soru veri toplanarak cevaplanabilmeli, veri değişebilir olmalı.'],
    etkinlikler: [
      {
        tur: 'Etkinlik 5', baslik: 'Ölçütlere Uygun Araştırma Sorusu', sayfa: 170,
        sorular: [
          { no: 'a', soru: 'Okulumuzda sınıflara göre uzun boylu öğrenci sayısı kaçtır?',
            cevap: '<strong>Araştırma sorusu değildir.</strong> “Uzun boylu” kişiden kişiye değişen belirsiz bir ifadedir; değişken belirlenemez.',
            aciklama: '“Boyu 150 cm’den uzun olan öğrenci sayısı” denirse uygun hâle gelir.' },
          { no: 'b', soru: 'Türkiye’de illere göre kayak merkezi sayısı kaçtır?',
            cevap: '<strong>Araştırma sorusudur.</strong> Amaç nettir, sayı resmî kaynaklardan toplanabilir ve iller arasında farklılık gösterir.' },
          { no: 'c', soru: '6-A’daki öğrencilerin bir haftada çözdüğü matematik sorusu sayısı kaçtır?',
            cevap: '<strong>Araştırma sorusudur.</strong> Her öğrenciden sayı toplanabilir ve öğrenciden öğrenciye değişir.' },
          { no: 'ç', soru: 'İzmir’in nüfusu en fazla olan ilçesi hangisidir?',
            cevap: '<strong>Araştırma sorusu değildir.</strong> Cevabı tek bir bilgidir; veri toplayıp dağılım incelemeyi gerektirmez, değişebilirlik ölçütü sağlanmaz.' },
        ],
      },
      {
        tur: 'Etkinlik 6', baslik: 'Arkadaşımızı Değerlendirelim', sayfa: 171,
        sorular: [
          { no: '1', soru: 'Bir araştırma sorusu yazıp akran değerlendirme formuyla puanlayınız.', ornekCevap: true,
            cevap: 'Soru: “6. sınıf öğrencileri bir günde kaç dakika ekran karşısında vakit geçiriyor?” Amaç net (25), değişken belirlenebilir (25), anketle cevaplanabilir (25), veri öğrenciden öğrenciye değişir (25): <strong>100 puan</strong>.' },
        ],
      },
      {
        tur: 'Etkinlik 7-8', baslik: 'Temiz Çevre ve Gerçek Yaşam Problemleri', sayfa: 172,
        sorular: [
          { no: '7', soru: 'Evlerde plastik kullanımına yönelik araştırma soruları yazınız.', ornekCevap: true,
            cevap: '“Okulumuzdaki öğrencilerin evlerinde bir günde kaç plastik ambalaj çöpe atılıyor?” · “Ailelerin alışverişte bez çanta yerine kullandığı plastik poşet sayısı haftada kaçtır?”' },
          { no: '8', soru: 'Günlük hayattan bir problem seçip araştırma soruları yazınız.', ornekCevap: true,
            cevap: 'Problem: Okul kantininde uzun kuyruk oluşması. Sorular: “Teneffüslerde kantinden alışveriş yapan öğrenci sayısı kaçtır?” · “Öğrenciler kantin sırasında kaç dakika bekliyor?”' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-173-174', sayfalar: [173, 174], guncelleme: G,
    konu: 'İstatistiksel araştırma sürecinde planlama',
    giris: 'Sayfa 173 ve 174’te kitap okuma süreleri araştırmasının planını yapıyor, genç nüfus verisinin çevreden, ilden ve ülke genelinden hangi kaynaklarla toplanacağını belirliyoruz.',
    etkinlikler: [
      {
        tur: 'Etkinlik 1', baslik: 'Kitap Okuma Sürelerini Araştırıyorum', sayfa: 173,
        sorular: [
          { no: 'a', soru: 'Araştırmanın amacı nedir?', cevap: '6-A sınıfındaki öğrencilerin günde ortalama kaç dakika kitap okuduğunu belirlemek.' },
          { no: 'b', soru: 'Araştırma sorusu ne olabilir?', ornekCevap: true, cevap: '“6-A sınıfındaki öğrenciler günde kaç dakika kitap okuyor?”' },
          { no: 'c', soru: 'Hedef kitle kimdir?', cevap: '6-A sınıfındaki öğrenciler; veriler doğrudan öğrencilerden toplanır.' },
          { no: 'ç', soru: 'Hangi veri toplama araçları kullanılır?', cevap: 'Anket formu ve bir hafta boyunca doldurulan okuma takip çizelgesi.' },
          { no: 'd', soru: 'Veri toplamaya ne kadar zaman ayrılmalı?', ornekCevap: true, cevap: 'Günler arası farkı dengelemek için en az 1 hafta.' },
          { no: 'e', soru: 'Verileri kaydetmek ve görselleştirmek için hangi araçlar kullanılır?', ornekCevap: true, cevap: 'Not defteri veya elektronik tablo programı; sonuçlar sütun grafiği ya da kök-yaprak gösterimiyle özetlenebilir.' },
          { no: 'f', soru: 'Planınızın güçlü ve zayıf yönleri nelerdir?', ornekCevap: true, cevap: 'Güçlü yön: Bir hafta takip yapıldığı için veri güvenilirdir. Zayıf yön: Öğrenciler okuma süresini tam hatırlamayabilir veya yuvarlayarak yazabilir.' },
        ],
      },
      {
        tur: 'Etkinlik 2', baslik: 'Genç Nüfusu Araştırıyorum', sayfa: 174,
        sorular: [
          { no: 'a', soru: 'Çevrenizdeki genç nüfus verisini nereden toplarsınız?', cevap: 'Aile, akraba, komşu ve tanıdıklardan anket veya görüşmeyle; hedef kitle çevremizdeki 15-24 yaş arasındaki kişilerdir.' },
          { no: 'b', soru: 'İlinizdeki genç nüfus verisini nereden toplarsınız?', cevap: 'İl nüfus müdürlüğü, valilik ve TÜİK’in il bazında yayımladığı verilerden; hedef kitle ildeki 15-24 yaş grubudur.' },
          { no: 'c', soru: 'Türkiye’nin genç nüfus verisini nereden toplarsınız?', cevap: 'Resmî kaynak olan <strong>TÜİK</strong> verilerinden; hedef kitle Türkiye’deki tüm 15-24 yaş grubudur. Bu kadar büyük bir grup için tek tek veri toplamak mümkün değildir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-175-177', sayfalar: [175, 176, 177], guncelleme: G,
    konu: 'Anket sorusu hazırlama: Sağlıklı yaşam ve dijital hizmetler',
    giris: 'Sayfa 175-177’de sağlıklı yaşam anketine uygun araştırma sorusu yazıyor, E-Devlet’te kişisel verilerin korunmasıyla ilgili anket soruları hazırlıyor ve kendi anket formumuzu oluşturuyoruz.',
    etkinlikler: [
      {
        tur: 'Etkinlik 1', baslik: 'Sağlıklı Yaşam', sayfa: 175,
        sorular: [
          { no: '1', soru: 'Anket formuna uygun araştırma sorusu yazınız.', ornekCevap: true,
            cevap: '“Bireyler bir haftada kaç gün sağlıklı yaşamı destekleyen alışkanlıkları (yürüyüş, ev yemeği, spor, yeterli su, uyku, kahvaltı) uyguluyor?”' },
        ],
      },
      {
        tur: 'Etkinlik 2', baslik: 'Dijital Hizmetler', sayfa: 176,
        sorular: [
          { no: 'a', soru: 'Kişisel verilerin gizlilik ihlalleri ve sonuçları nelerdir?', ornekCevap: true,
            cevap: 'Şifrelerin çalınması, kimlik bilgileriyle dolandırıcılık, izinsiz reklam mesajları ve özel bilgilerin herkese açılması gibi sonuçlar doğabilir.' },
          { no: 'b', soru: 'Farkındalık düzeyini ölçen anket soruları yazınız.', ornekCevap: true,
            cevap: '1) E-Devlet şifrenizi kaç ayda bir değiştiriyorsunuz? 2) E-Devlet’e ortak kullanılan bilgisayarlardan giriş yapıyor musunuz? 3) Şifrenizi başka biriyle paylaştınız mı? 4) Çift aşamalı doğrulamayı kullanıyor musunuz? 5) İşiniz bitince oturumu kapatıyor musunuz?' },
          { no: 'c', soru: 'Anketi uygulayıp sonuçları yorumlayınız.', ornekCevap: true,
            cevap: 'Örnek sonuç: 20 kişiden 14’ü oturumu her zaman kapattığını, 6’sı şifresini hiç değiştirmediğini söyledi. Katılımcıların adları gizli tutularak yalnızca toplam sayılar paylaşılmalıdır.' },
        ],
      },
      {
        tur: 'Etkinlik 3', baslik: 'Anket Formu Hazırlıyorum', sayfa: 177,
        sorular: [
          { no: '1', soru: 'Bir araştırma sorusu ve buna uygun anket soruları hazırlayınız.', ornekCevap: true,
            cevap: 'Araştırma sorusu: “6. sınıf öğrencileri bir haftada kaç saat spor yapıyor?” Anket: 1) Hafta içi kaç gün spor yapıyorsunuz? 2) Bir spor etkinliği kaç dakika sürüyor? 3) Hafta sonu kaç saat spor yapıyorsunuz? Sorular kısa, açık ve yönlendirmesiz olmalıdır.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-178-179', sayfalar: [178, 179], guncelleme: G,
    konu: 'Verileri görselleştirme: Otobüs yolcu sayıları',
    giris: 'Sayfa 178 ve 179’daki Etkinlik 1’de saat başı alınan yolcu sayıları tablosunu iki saatlik aralıkları gösteren sütun grafiğiyle karşılaştırıyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 1', baslik: 'Yolcu Sayısı', sayfa: 179,
      sorular: [
        { no: 'a', soru: 'Tablodaki veriler grafikte doğru gösterilmiş mi?',
          cevap: '<strong>Evet.</strong> Her sütun iki seferin toplamıdır: 34 + 30 = 64, 22 + 20 = 42, 12 + 15 = 27, 20 + 20 = 40, 20 + 35 = 55, 26 + 18 = 44.' },
        { no: 'b', soru: 'Grafikten tek seferde alınan yolcu sayısı bulunabilir mi?',
          cevap: '<strong>Hayır.</strong> Grafik iki seferin toplamını gösterir; örneğin 64’ün 34 + 30’dan mı 40 + 24’ten mi oluştuğu anlaşılamaz.' },
        { no: 'c', soru: 'Grafikten kaç kez aynı sayıda yolcu alındığı bulunabilir mi?',
          cevap: '<strong>Hayır.</strong> Tek tek sefer verileri görünmez. Tabloya bakınca 20 yolcunun 4 kez alındığı görülür (11.00, 14.00, 15.00, 16.00).' },
        { no: 'ç', soru: 'Veriler bu soruları cevaplayabilecek başka bir gösterimle özetlenebilir mi?',
          cevap: '<strong>Evet,</strong> <strong>kök-yaprak gösterimiyle:</strong> 1 | 2 5 · 2 | 0 0 0 0 2 6 · 3 | 0 4 5. Her veri ayrı ayrı görünür ve tekrar eden değerler kolayca sayılır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-180-181', sayfalar: [180, 181], guncelleme: G,
    konu: 'Verileri görselleştirme: Otel odaları numaralandırma',
    giris: 'Sayfa 180 ve 181’deki Etkinlik 2’de dolu oda numaralarını kat ve sıra numarasına ayıran gösterimi (kök-yaprak benzeri) tabloyla karşılaştırıyor, boş odaları aynı yöntemle özetliyoruz.',
    etkinlikler: [{
      tur: 'Etkinlik 2', baslik: 'Otel Odalarını Numaralandırma Sistemi', sayfa: 181,
      sorular: [
        { no: 'a', soru: 'Ayşe Hanım bu gösterimi neden tercih etmiştir?',
          cevap: 'Her katta hangi odaların dolu olduğu tek bakışta görülür; hem oda numaraları kaybolmaz hem de kat başına dolu oda sayısı sayılabilir.' },
        { no: 'b', soru: 'İki gösterim arasındaki fark nedir? Hangisini tercih edersiniz?', ornekCevap: true,
          cevap: 'Fatih Bey’in tablosu yalnızca kat başına dolu oda <strong>sayısını</strong> verir (1. kat 4, 2. kat 3, 3. kat 6, 4. kat 0, 5. kat 2). Ayşe Hanım’ın gösterimi hangi odaların dolu olduğunu da gösterir. Oda takibi için Ayşe Hanım’ın gösterimini tercih ederim.' },
        { no: 'c', soru: 'Boş oda numaralarını aynı gösterimle özetleyiniz.',
          cevap: '1 | 5 6 7 8 9 · 2 | 1 3 5 6 8 9 · 3 | 1 4 8 · 4 | 1 2 3 4 5 6 7 8 9 · 5 | 1 2 4 6 7 8 9',
          aciklama: 'Otelde 5 x 9 = 45 oda var; 15’i dolu, 30’u boş (5 + 6 + 3 + 9 + 7 = 30).' },
      ],
    }],
  },
];
