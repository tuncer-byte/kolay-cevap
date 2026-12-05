import type { CevapSayfasi } from '../types';

const G = '2026-12-05';

const kayit = (
  n: number,
  konu: string,
  tur: string,
  sorular: CevapSayfasi['etkinlikler'][number]['sorular'],
): CevapSayfasi => ({
  slug: `sayfa-${n}`,
  sayfalar: [n],
  konu,
  giris: `${konu} etkinliklerine yönelik özgün cevap ve örnek açıklamalar.`,
  guncelleme: G,
  etkinlikler: [{ tur, baslik: konu, sayfa: n, sorular }],
});

export const peygamberimizinHayati7Tema3: CevapSayfasi[] = [
  kayit(85, 'Rehberim Peygamberim', 'Üniteye Başlarken', [
    { no: '1', soru: 'Peygamberimizin karşılaştığı zorluklardan örnek veriniz.', cevap: 'Yetim büyümesi, Mekke’de müşriklerin baskısı, boykot, Taif’te gördüğü kötü muamele ve sevdiklerinin vefatı.' },
    { no: '2', soru: 'Hangi durumlarda onun sabrını örnek alacağınızı açıklayınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Derslerde zorlandığımda, bir anlaşmazlık yaşadığımda veya hedefime hemen ulaşamadığımda sabırlı, kararlı ve çözüm odaklı olmaya çalışırım.' },
  ]),
  kayit(86, 'Peygamberimizin Hayatında Sabır', 'Konuya Başlarken', [
    { no: '1', soru: 'Sabırlı olmanın anlamını kendi cümlelerinizle ifade ediniz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Sabır, güçlük karşısında umudu ve doğru davranışı korumak; aceleyle yanlış karar vermeden çaba göstermeyi sürdürmektir.' },
  ]),
  kayit(87, 'Peygamberimizin Hayatında Sabır', 'Yazalım', [
    { no: '1', soru: 'Peygamberimizin sabır örneklerini ve bunlardan çıkarılacak davranışları yazınız.', cevap: 'Mekke’deki baskılara rağmen tebliği sürdürmesi, Taif’te kendisini incitenlere beddua etmemesi ve yakınlarının kaybında Allah’a bağlılığını koruması örnektir. Sabır; kararlılık, merhamet ve tevekkülle birlikte görülür.' },
  ]),
  kayit(88, 'Peygamberimizin Hayatında Sabır', 'Etkinlik - 1', [
    { no: '1', soru: 'Örnek olayda vurgulanan değeri açıklayınız.', cevap: 'Zorluk karşısında sabır ve Allah’a güven vurgulanmaktadır.' },
    { no: '2', soru: 'Bir Müslümanın güçlük karşısındaki ilk tepkisini örnekleyiniz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Önce sakinleşir, durumu anlamaya çalışır ve haksızlığa başvurmadan çözüm ararım. Örneğin sınavdan düşük not alınca çalışmamı gözden geçirip öğretmenimden yardım isterim.' },
    { no: '3', soru: 'İlk tepki ile sonradan verilen tepki arasındaki farkı açıklayınız.', cevap: 'İlk tepki çoğu zaman ani duyguların etkisindedir. Kişi sakinleşip düşündüğünde daha ölçülü, adil ve işe yarar bir çözüm seçebilir.' },
  ]),
  kayit(90, 'Peygamberimizin Hayatında Sabır', 'Yazalım ve Paylaşalım', [
    { no: '1', soru: 'Peygamberimizin müşriklerle mücadelesinde sabrını gösteren tutumları yazınız.', cevap: 'Baskı ve alaylara rağmen tebliği sürdürdü; şiddete başvurmadı, insanlara merhametle yaklaştı ve Allah’a güvenini korudu.' },
    { no: '2', soru: 'Hedeflere ulaşmada sabrın önemini açıklayınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Sabır, başarısızlık veya gecikme karşısında vazgeçmemeyi sağlar. Hedefime ulaşmak için düzenli çalışır, hatalarımdan öğrenir ve gerektiğinde yöntemimi değiştiririm.' },
  ]),
  kayit(92, 'Peygamberimizin Hayatında Sabır', 'Kontrol Noktası', [
    { no: '1', soru: 'Peygamberimizin hayatından bir sabır örneğini açıklayınız.', cevap: 'Taif’te kötü muamele gördüğü hâlde halka beddua etmedi; onların doğru yolu bulmasını umdu ve tebliğ görevine devam etti.' },
    { no: '2', soru: 'Peygamberimiz sabır konusunda ashabına nasıl örnek olmuştur?', cevap: 'Güçlüklerde Allah’a güvenerek, öfkesini kontrol ederek, ibadet ve sorumluluklarını sürdürerek, insanlara merhametle davranarak örnek olmuştur.' },
  ]),
  kayit(93, 'Peygamberimizin Hayatında Sabır', 'Etkinlik - 2', [
    { no: '1', soru: 'Peygamberimizin sabrını örnek alan bir müminin davranışlarını yazınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Sorumluluklarını aksatmaz, zorlukta ümitsizliğe kapılmaz, öfkesini yönetir ve başkalarına haksızlık etmeden çözüm arar.' },
    { no: '2', soru: 'Onun sabır örneklerinin güçlüklerle mücadeleye katkısını açıklayınız.', cevap: 'İnsan, yaşadığı sıkıntının aşılabileceğini görür; umudunu ve çabasını korur. Böylece geçici bir güçlük yüzünden yanlış davranışlara yönelmez.' },
    { no: '3', soru: 'Günlük hayatta sabırlı davranmanın sonuçlarını belirtiniz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Sakin iletişim kurmak, ödevleri planlı tamamlamak ve sıraya uymak anlaşmazlıkları azaltır, güveni ve başarıyı artırır.' },
  ]),
  kayit(94, 'Peygamberimizin Hayatında Sabır', 'Paylaşalım', [
    { no: '1', soru: 'Okul ve toplu yaşamda sabırlı davranmanın yararlarını örnekleyiniz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Sınıfta söz sırası beklemek ve arkadaşın fikrini dinlemek tartışmaları önler. Toplu taşımada sıraya uymak ve öfkelenmeden davranmak herkesin güvenini ve huzurunu korur.' },
  ]),
  kayit(95, 'Peygamberimizin Hayatında Sabır', 'Kontrol Noktası', [
    { no: '1', soru: 'Çıkış kartındaki sabır bilgileri ve merak edilen sorular için örnek doldurma yapınız.', ornekCevap: true, cevap: '<strong>Örnek bilgiler:</strong> Sabır ibadetlerde devamlılık sağlar; güçlükte umudu korumaya yardımcı olur; Peygamberimiz Taif’te merhametli davranmıştır. <strong>Örnek sorular:</strong> Sabır ile tevekkül nasıl ilişkilidir? Günlük hayatta öfke nasıl kontrol edilir?' },
  ]),
  kayit(96, 'Peygamberimizin Hayatında Oruç', 'Konuya Başlarken', [
    { no: '1', soru: 'Oruçla ilgili cümlelerdeki temel kavramları tamamlayınız.', cevap: 'Oruç, tan yerinin ağarmasından güneş batıncaya kadar niyet ederek yeme, içme ve orucu bozan davranışlardan uzak durmaktır. Ramazan orucu farzdır; oruç insana irade ve takva bilinci kazandırır.' },
  ]),
  kayit(97, 'Peygamberimizin Hayatında Oruç', 'Yazalım', [
    { no: '1', soru: 'Ayet meallerinden hareketle oruç tutmanın önemini açıklayınız.', cevap: 'Oruç, önceki ümmetlere de emredildiği gibi müminlere farz kılınmıştır. İnsanı takvaya, öz denetime, sabra ve ihtiyaç sahiplerini anlamaya yöneltir.' },
  ]),
  kayit(98, 'Peygamberimizin Hayatında Oruç', 'Etkinlik - 3', [
    { no: '1', soru: 'Peygamberimizin oruçla ilgili uygulamalarından çıkarımlar yazınız.', cevap: 'Oruç ibadetine önem verdi; ramazan dışında da bazı günlerde oruç tuttu. Oruçlunun güzel sözlü, sabırlı ve kötü davranışlardan uzak olması gerektiğini öğretti.' },
    { no: '2', soru: 'Orucun bireysel ve toplumsal yararlarını sınıflandırınız.', cevap: '<ul><li><strong>Bireysel:</strong> İrade, sabır, öz denetim ve şükür bilinci geliştirir.</li><li><strong>Toplumsal:</strong> İhtiyaç sahiplerini anlamayı, paylaşmayı ve dayanışmayı güçlendirir.</li></ul>' },
    { no: '3', soru: 'Orucun birey ve toplum için önemini özetleyiniz.', cevap: 'Oruç kulluk bilincini ve güzel ahlakı güçlendirir; paylaşma ve yardımlaşmaya yönelterek toplumsal kardeşliğe katkı sağlar.' },
  ]),
  kayit(100, 'Peygamberimizin Hayatında Oruç', 'Kontrol Noktası', [
    { no: '1', soru: 'Oruçlu bir Müslümanın gününü nasıl geçirmesi gerektiğini açıklayınız.', cevap: 'İbadetlerini yerine getirir; sabırlı, dürüst ve yardımsever olur; kötü söz ve davranışlardan kaçınır, ihtiyaç sahiplerini gözetir.' },
    { no: '2', soru: 'Oruçlunun güzel davranışlarının çevresinde oluşturduğu izlenimi değerlendiriniz.', cevap: 'Çevresine öz denetim, nezaket ve merhamet örneği olur; oruç ibadetinin güzel ahlakla ilişkisini gösterir ve başkalarında olumlu bir izlenim bırakır.' },
  ]),
  kayit(101, 'Peygamberimizin Hayatında İnfak ve Sadaka', 'Konuya Başlarken', [
    { no: '1', soru: 'İnfak ve sadaka konusundaki metni temel kavramlarla tamamlayınız.', cevap: 'İnfak, Allah’ın rızasını gözeterek sahip olunan imkânlardan harcamaktır. Sadaka, maddi veya manevi her türlü iyilik ve yardımı kapsar. İmkânı olan herkes gücü ölçüsünde paylaşabilir.' },
  ]),
  kayit(103, 'Peygamberimizin Hayatında İnfak ve Sadaka', 'Yazalım', [
    { no: '1', soru: 'Şiirin ana fikrini ve sadakanın kapsamını açıklayınız.', cevap: 'Sadaka yalnızca para vermek değildir; güzel söz, yardım, tebessüm ve faydalı davranış da iyiliktir. İmkânı olmayan kişi de bu tür davranışlarla sadaka sevabı kazanabilir.' },
  ]),
  kayit(105, 'Peygamberimizin Hayatında İnfak ve Sadaka', 'Etkinlik - 4', [
    { no: '1', soru: 'Peygamberimizin infak ve sadaka tavsiyelerinden çıkarımlarınızı yazınız.', cevap: 'İyilik küçük veya büyük olabilir; imkânı paylaşmak, ihtiyaç sahibini gözetmek ve karşılık beklememek önemlidir. Sadakanın sürekliliği ve samimiyetle verilmesi teşvik edilir.' },
    { no: '2', soru: 'Müminlerin infak ve sadakaya yöneltilmesinin nedenlerini ve sorumluluklarını açıklayınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Paylaşma yoksulluğu azaltır, kardeşlik ve dayanışmayı güçlendirir. Müslüman, imkânını israf etmeden kullanmalı, ihtiyaç sahiplerine incitmeden destek olmalı ve iyiliği sürdürülebilir kılmalıdır.' },
  ]),
  kayit(106, 'Peygamberimizin Hayatında İnfak ve Sadaka', 'Kontrol Noktası', [
    { no: '1', soru: 'Sadaka-i cariye kavramını ve örneklerini açıklayınız.', cevap: 'Sadaka-i cariye, kişinin vefatından sonra da yararı ve sevabı sürmeye devam eden iyiliktir. Örnekleri: insanlara yararlı bilgi bırakmak, su kuyusu veya okul yaptırmak, ağaç dikmek.' },
  ]),
  kayit(107, 'Peygamberimizin Hayatında İnfak ve Sadaka', 'Performans Görevi', [
    { no: '1', soru: 'Peygamberimizin infak ve sadaka örneklerini günümüzdeki yardımlaşmayla karşılaştıran bir analiz yazınız.', ornekCevap: true, cevap: '<strong>Örnek metin:</strong> Hz. Peygamber paylaşmayı, ihtiyaç sahibini gözetmeyi ve iyiliği karşılık beklemeden yapmayı öğütlemiştir. Günümüzde gıda, eğitim ve afet yardımları bu anlayışın örnekleridir. Yöntemler değişse de amaç, insanların ihtiyacını gidermek ve kardeşlik bağını güçlendirmektir.' },
  ]),
  kayit(108, 'Rehberim Peygamberim: Ölçme ve Değerlendirme', 'Dallanmış Ağaç', [
    { no: '1', soru: 'Oruç, sadaka ve sabır önermelerini doğru veya yanlış değerlendiriniz.', cevap: 'Sırasıyla: <strong>Doğru, Yanlış, Yanlış, Doğru, Yanlış, Doğru, Doğru.</strong> Peygamberimiz pazartesi ve perşembe günleri oruç tutardı; oruçlu öfkesine hâkim olmalıdır; sadaka maddi yardımla sınırlı değildir; o zorlukta sabrederdi; her Müslüman imkânı ölçüsünde sadaka verebilir; aralıksız oruç uygun görülmez; sabır direnci artırır.' },
  ]),
  kayit(109, 'Rehberim Peygamberim: Ölçme ve Değerlendirme', 'Boşluk Doldurma ve Eşleştirme', [
    { no: '2–7', soru: 'Cümlelerdeki kavramları tamamlayınız.', cevap: '<strong>2. cömert; 3. sadaka; 4. infak; 5. imtihan; 6. oruç; 7. sabır.</strong>' },
    { no: '8–11', soru: 'Açıklamaları uygun kavramlarla eşleştiriniz.', cevap: '<strong>8-D, 9-E, 10-C, 11-A.</strong> Sabır, sadaka, infak ve cömertlik.' },
  ]),
  kayit(110, 'Rehberim Peygamberim: Ölçme ve Değerlendirme', 'Kavramları Sınıflandırma', [
    { no: '12–17', soru: 'Sabırla ilgili ibadetleri, toplumsal dayanışmayı ve oruç türlerini belirleyiniz.', cevap: '<ul><li>12: A, B, C, E — oruç ve oruç çeşitleri sabırla ilişkilidir.</li><li>13: G — sabırlı olmak.</li><li>14: C — Davud (as) orucu.</li><li>15: Ç, Ğ — sadaka ve infak.</li><li>16: A, E — pazartesi-perşembe ve Aşure oruçları.</li><li>17: C, F — cömertlik ve yardımlaşma-dayanışma.</li></ul>' },
  ]),
  kayit(111, 'Rehberim Peygamberim: Ölçme ve Değerlendirme', 'Metne Dayalı Sorular', [
    { no: '18–20', soru: 'Oruç, infak ve sadakanın dayanışma ve sabırla ilişkisini açıklayınız.', cevap: '<ol><li>Oruç açlığın nasıl bir durum olduğunu anlamayı sağlar; iftar ve paylaşma ihtiyaç sahiplerine destek olur.</li><li>İnfak ve sadaka yardımlaşmayı, kardeşlik bağlarını ve karşılıklı güveni güçlendirir.</li><li>Dayanışma, kişinin zorlukta yalnız olmadığını hissettirir; oruç da öz denetim ve sabır kazandırır.</li></ol>' },
  ]),
  kayit(112, 'Rehberim Peygamberim: Ölçme ve Değerlendirme', 'Çoktan Seçmeli', [
    { no: '21–24', soru: 'İnfak, sabır ve oruç hakkındaki çoktan seçmeli soruları cevaplayınız.', cevap: '<strong>21-D, 22-A, 23-C, 24-C.</strong>' },
  ]),
];
