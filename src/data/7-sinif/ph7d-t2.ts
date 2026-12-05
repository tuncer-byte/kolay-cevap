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
  giris: `${konu} etkinliklerinin cevapları; kişisel çalışmalarda örnek yanıtlar sunulmuştur.`,
  guncelleme: G,
  etkinlikler: [{ tur, baslik: konu, sayfa: n, sorular }],
});

export const peygamberimizinHayati7Tema2: CevapSayfasi[] = [
  kayit(53, 'Peygamberimizin Mekkeli Arkadaşları', 'Üniteye Başlarken', [
    { no: '1', soru: 'Öyküdeki iletişim örneğini kendi iletişim alışkanlıklarınızla karşılaştırınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Karşımdakini sözünü kesmeden dinlemeye çalışırım. Anlamadığımda nazikçe sorar, farklı görüşleri saygıyla karşılarım.' },
    { no: '2', soru: 'Günlük iletişimde dikkat ettiğiniz noktaları paylaşınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Doğru ve açık konuşur, ses tonuma dikkat eder, karşımdakine saygılı davranır ve özel bilgileri izinsiz paylaşmam.' },
  ]),
  kayit(54, 'Peygamberimizin Mekkeli Sahabilerle İletişimi', 'Konuya Başlarken', [
    { no: '1', soru: 'Güvenin etkili iletişimle ilişkisini ve önemini açıklayınız.', cevap: 'Güven, insanların kendilerini rahatça ifade etmesini ve birbirini doğru anlamasını sağlar. Dürüst ve tutarlı iletişim ilişkileri sağlamlaştırır.' },
  ]),
  kayit(57, 'Peygamberimizin Mekkeli Sahabilerle İletişimi', 'Yazalım', [
    { no: '1', soru: 'Peygamberimizin sahabilerle iletişiminden örnek alınabilecek davranışları yazınız.', cevap: 'Muhatabını dikkatle dinler, nazik ve anlaşılır konuşur, selam verir, güler yüz gösterir, soruları cevaplar ve kişilerin durumunu gözetirdi.' },
  ]),
  kayit(58, 'Peygamberimizin Mekkeli Sahabilerle İletişimi', 'Etkinlik - 1', [
    { no: '1', soru: 'Peygamberimizin sahabilerle iletişimi hakkında üç araştırma sorusu oluşturunuz.', ornekCevap: true, cevap: '<strong>Örnek sorular:</strong> Sahabileri nasıl dinlerdi? Konuşmalarında hangi üslubu kullanırdı? Önemli bilgilerin anlaşılmasını nasıl sağlardı?' },
    { no: '2', soru: 'Güvenilir kaynaklardan edindiğiniz bilgileri ve çıkarımları özetleyiniz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Hz. Peygamber sade, yumuşak ve güven veren bir üslup kullanır; gerektiğinde tekrar eder ve beden dilinden yararlanırdı. Bu tutumları mesajın anlaşılmasını ve insanlar arasındaki bağı güçlendirirdi.' },
  ]),
  kayit(59, 'Peygamberimizin Mekkeli Sahabilerle İletişimi', 'Öğrenme Günlüğüm ve Kontrol Noktası', [
    { no: '1', soru: 'Öğrendiklerinizi ve bunları günlük hayata aktarmanın faydasını açıklayınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Güzel iletişimde dinleme, doğruluk, nezaket ve anlayışın önemli olduğunu öğrendim. Bunları uygularsam anlaşmazlıklar azalır, güven ve arkadaşlık güçlenir.' },
  ]),
  kayit(60, 'Muhacirlerin Dilinden Peygamberimiz', 'Konuya Başlarken', [
    { no: '1', soru: 'Peygamberimize bağlılık ve ona uymanın anlamını düşünerek açıklayınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Ona bağlılık, sevgisini taşımakla birlikte öğütlerini ve güzel ahlakını hayatımıza yansıtmaktır. Bu bağlılık davranışlarda dürüstlük, merhamet ve sorumluluk olarak görülür.' },
  ]),
  kayit(61, 'Muhacirlerin Dilinden Peygamberimiz', 'Etkinlik - 2', [
    { no: '1', soru: 'Peygambere bağlılıkla ilgili ayet ve hadislerden hareketle tutumunuzu yazınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Peygamberimizin doğru ve güzel davranışlarını örnek alır, öğütlerini imkânım ölçüsünde uygularım. Onu sevmenin davranışlarımda da karşılığı olmalıdır.' },
  ]),
  kayit(65, 'Muhacirlerin Dilinden Peygamberimiz', 'Yazalım', [
    { no: '1', soru: 'Mekkeli sahabilerin Peygamberimize bağlılığını anlatan kısa bir şiir yazınız.', ornekCevap: true, cevap: '<strong>Örnek şiir:</strong><br>Sevgiyle izinden gittiler,<br>Zor günde sözlerinden dönmediler.<br>Doğrulukla destek oldular,<br>Güven ve kardeşlikle yol aldılar.' },
  ]),
  kayit(66, 'Muhacirlerin Dilinden Peygamberimiz', 'Sıra Sizde', [
    { no: '1', soru: 'Anahtar kavramları kullanarak tebliğ dönemindeki arkadaşlık ve dayanışmayı anlatan kısa metin yazınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Arkadaşlık ve güven, tebliğ sürecinde Müslümanları birbirine bağladı. Sahabiler sadakatle Peygamberimizi destekledi; zorluklarda yardımlaşıp kardeşliklerini korudu.' },
  ]),
  kayit(67, 'Muhacirlerin Dilinden Peygamberimiz', 'Kontrol Noktası', [
    { no: '1', soru: 'Çıkış kartındaki sahabilerin bağlılığı ve davranışlarıyla ilgili alanları doldurunuz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Bağlılıklarının kaynağı: Peygamberimize duydukları sevgi ve güven. Örnek davranış: Zor zamanlarda onu yalnız bırakmamak. Çıkarım: İnanç ve kardeşlik, fedakârlığı güçlendirir.' },
  ]),
  kayit(68, 'Peygamberimizin Mekke’deki Yakın Arkadaşları', 'Konuya Başlarken', [
    { no: '1', soru: 'Peygamberimizin arkadaşlık ve dostluk anlayışını çağrıştıran özellikleri yazınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Güven, sadakat, vefa, merhamet, paylaşma ve zor zamanda destek olma.' },
  ]),
  kayit(70, 'Peygamberimizin Mekke’deki Yakın Arkadaşları', 'Paylaşalım', [
    { no: '1', soru: 'Peygamberimize saygının günlük yaşamdaki davranış örneklerini veriniz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Onun güzel ahlakını örnek alır, doğru sözlü ve merhametli davranır, insanlara adaletle yaklaşır ve öğütlerine uygun yaşamaya çalışırım.' },
  ]),
  kayit(71, 'Peygamberimizin Mekke’deki Yakın Arkadaşları', 'Etkinlik - 3', [
    { no: '1', soru: 'Hadis mesajından yola çıkarak kısa bir hikâye yazınız ve sahabilerin bağlılığını yorumlayınız.', ornekCevap: true, cevap: '<strong>Örnek hikâye:</strong> Bir sahabi, zor bir zamanda Peygamberimizin yanında durup elinden gelen yardımı yaptı. Çünkü onun güvenilirliğine ve getirdiği mesaja yürekten inanıyordu. <strong>Çıkarım:</strong> Sahabilerin bağlılığı sevgi, sadakat ve fedakârlığa dayanıyordu.' },
  ]),
  kayit(73, 'Peygamberimizin Mekke’deki Yakın Arkadaşları', 'Yazalım', [
    { no: '1', soru: 'Hz. Ömer’le ilgili verilen bilgilerden hareketle sahabilerin özelliklerini yorumlayınız.', cevap: 'Sahabiler cesaretli, adaletli, fedakâr ve sorumluluk sahibiydi. İnançlarını davranışlarına yansıtır, toplumun iyiliği için çalışırlardı.' },
  ]),
  kayit(75, 'Peygamberimizin Mekke’deki Yakın Arkadaşları', 'Kontrol Noktası', [
    { no: '1', soru: 'Hz. Osman’ın kişisel özelliklerini bilgi kartına yazınız.', cevap: 'Hayâ sahibi, cömert, yumuşak huylu ve yardımseverdi; İslam’a ve Müslümanlara maddi desteğiyle tanındı.' },
  ]),
  kayit(76, 'Peygamberimizin Mekke’deki Yakın Arkadaşları', 'Performans Görevi', [
    { no: '1', soru: 'Mekkeli sahabilerin Peygamberimize bağlılığını anlatan kısa bir metin hazırlayınız.', ornekCevap: true, cevap: '<strong>Örnek metin:</strong> Mekkeli sahabiler Hz. Peygamber’in doğruluğuna ve getirdiği mesaja güvenmiş, baskılar karşısında onu yalnız bırakmamıştır. Hz. Ebu Bekir’in yakın desteği, Hz. Ömer’in adaleti ve Hz. Osman’ın cömertliği bu bağlılığın farklı örnekleridir. Onların hayatı, inançta sadakat ve arkadaşlıkta vefanın önemini gösterir.' },
  ]),
  kayit(77, 'Peygamberimizin Mekkeli Arkadaşları: Ölçme ve Değerlendirme', 'Dallanmış Ağaç', [
    { no: '1', soru: 'İletişim ve sahabilerin bağlılığı hakkındaki önermeleri doğru veya yanlış değerlendiriniz.', cevap: 'Sırasıyla: <strong>Yanlış, Doğru, Doğru, Doğru, Doğru, Yanlış, Yanlış.</strong> Peygamberimiz sohbeti haftanın her günü yapmaz, beden dilini kullanır, nazikçe uyarır, sade konuşur, sabırlı ve anlayışlı davranır; sahabiler onun sözlerini esas alır ve önemli konuları tekrar ederdi.' },
  ]),
  kayit(78, 'Peygamberimizin Mekkeli Arkadaşları: Ölçme ve Değerlendirme', 'Boşluk Doldurma ve Eşleştirme', [
    { no: '2–6', soru: 'İletişimle ilgili cümlelerdeki boşlukları tamamlayınız.', cevap: '<strong>2. sabır; 3. itaat; 4. sade; 5. istişare; 6. dostluk.</strong>' },
    { no: '7–10', soru: 'Açıklamaları uygun kavramlarla eşleştiriniz.', cevap: '<strong>7-C, 8-A, 9-Ç, 10-D.</strong> İletişim, ashap, istişare ve Selman Farisi.' },
  ]),
  kayit(79, 'Peygamberimizin Mekkeli Arkadaşları: Ölçme ve Değerlendirme', 'Kavramları Sınıflandırma', [
    { no: '11–16', soru: 'İletişimi olumlu ve olumsuz etkileyen ifadeleri, beden dili ve tekrar kavramlarını sınıflandırınız.', cevap: '<ul><li>11: A, B, D, E</li><li>12: C, G</li><li>13: E</li><li>14: A, B, D, E</li><li>15: C, G</li><li>16: D, E</li></ul>' },
  ]),
  kayit(80, 'Peygamberimizin Mekkeli Arkadaşları: Ölçme ve Değerlendirme', 'Metne Dayalı Sorular', [
    { no: '17–19', soru: 'Ayet ve hadislerde vurgulanan iletişim ilkelerini ve nazik davranışın önemini yazınız.', cevap: '<ol><li>Güzel söz, yumuşaklık ve affedicilik.</li><li>Doğruluk, sabır, empati, samimiyet ve iyi niyet; yalandan kaçınma.</li><li>Nazik iletişim güveni ve iş birliğini artırır, kırgınlık ve çatışmaları azaltır.</li></ol>' },
  ]),
  kayit(81, 'Peygamberimizin Mekkeli Arkadaşları: Ölçme ve Değerlendirme', 'Çoktan Seçmeli', [
    { no: '20–22', soru: 'Peygamberimizin sahabilerle iletişimi ve sahabilerin bağlılığı hakkındaki soruları cevaplayınız.', cevap: '<strong>20-C, 21-A, 22-D.</strong>' },
  ]),
  kayit(82, 'Peygamberimizin Mekkeli Arkadaşları: Ölçme ve Değerlendirme', 'Çoktan Seçmeli', [
    { no: '23–24', soru: 'Sahabilerin bağlılığı ve istişare ayeti hakkındaki soruları cevaplayınız.', cevap: '<strong>23-B, 24-C.</strong>' },
  ]),
];
