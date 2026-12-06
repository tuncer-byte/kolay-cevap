import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const kayit = (
  ilk: number,
  son: number,
  konu: string,
  tur: string,
  sorular: CevapSayfasi['etkinlikler'][number]['sorular'],
): CevapSayfasi => ({
  slug: `sayfa-${ilk}-${son}`,
  sayfalar: Array.from({ length: son - ilk + 1 }, (_, i) => ilk + i),
  konu,
  giris: `${konu} etkinlikleri ve değerlendirme soruları için cevaplar.`,
  guncelleme: G,
  etkinlikler: [{ tur, baslik: konu, sayfa: ilk, sorular }],
});

export const peygamberimizinHayati6Tema4: CevapSayfasi[] = [
  kayit(113, 113, 'Toplumsal ilişkiler ve komşuluk', 'Üniteye Başlarken', [
    { no: '1', soru: 'Akraba ve komşuluk ilişkilerinde dikkat edilmesi gerekenleri açıklayınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Akrabalarla bağı sürdürmek, komşuya zarar vermemek, ihtiyaçta destek olmak ve karşılıklı saygı göstermek gerekir.' },
  ]),
  kayit(114, 124, 'Peygamberimizin toplumsal ilişkileri', 'Konuya Başlarken ve Etkinlikler', [
    { no: '1', soru: 'Akraba, sılayırahim, komşuluk ve vefa kavramlarını açıklayınız.', cevap: '<strong>Akraba</strong>, soy veya kan bağı bulunan kişidir. <strong>Sılayırahim</strong>, akrabaları ziyaret edip onlarla iyi ilişkileri sürdürmektir. <strong>Komşuluk</strong>, yakın çevrede birlikte yaşarken hak ve sorumluluklara saygı göstermektir. <strong>Vefa</strong>, sevgi ve bağlılığı sürdürüp yapılan iyiliği unutmamaktır.' },
    { no: '2', soru: 'Peygamberimizin toplumsal ilişkilerinde öne çıkan tutumları yazınız.', cevap: 'Selamlaşmayı, tebessümü ve hâl hatır sormayı yaygınlaştırdı; akrabaları gözetti, komşulara iyilik etti, insanlara yardım etti ve haklarını korudu. Güvenilir, merhametli ve vefalı davrandı; toplumda ayrım yapmadan insan onuruna saygı gösterdi.' },
    { no: '3', soru: 'Komşuluk hadisi doğrultusunda günlük hayatta nasıl davranılmalıdır?', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Komşumu rahatsız edecek gürültüden kaçınır, ihtiyacı olduğunda imkânım ölçüsünde yardım eder, ortak alanları temiz tutar ve iyi dileklerimi onunla paylaşırım.' },
    { no: '4', soru: 'Enes bin Malik’in aktardığı örnekten Peygamberimizin iletişim tarzını değerlendiriniz.', cevap: 'Hz. Peygamber Enes’e öfkelenip onu azarlamamış, yumuşak ve anlayışlı davranmıştır. Bu örnek çocuk ve gençlerle iletişimde sabır, nezaket ve kişiyi incitmemenin önemini gösterir.' },
    { no: '5', soru: 'Aile, akraba ve komşulara vefa gösteren davranışlara örnek veriniz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Akrabalarımı arayıp ziyaret eder, ihtiyaçlarında destek olurum. Komşumun özel alanına ve dinlenme hakkına saygı gösterir, zor durumda kaldığında yardım ederim. Bana yapılan iyiliği hatırlar ve teşekkür ederim.' },
  ]),
  kayit(125, 136, 'Peygamberimiz ve çevre bilinci', 'Etkinlikler ve Performans Görevi', [
    { no: '1', soru: 'Peygamberimizin çevre ve canlılara karşı duyarlılığını örneklerle açıklayınız.', cevap: 'Suyu ölçülü kullanmayı, çevreyi temiz tutmayı, hayvanlara merhametle davranmayı, gereksiz yere ağaç kesmemeyi ve toprağı verimli kullanmayı öğütledi. Canlılara eziyeti yasakladı; ağaç dikmeyi ve insanlara yarar sağlayan kalıcı iyilikleri teşvik etti.' },
    { no: '2', soru: 'Doğal kaynakların sürdürülebilir kullanımı için alınabilecek tedbirleri yazınız.', ornekCevap: true, cevap: '<strong>Örnek öneriler:</strong> Musluğu gereksiz yere açık bırakmamak, atıkları ayrıştırıp geri dönüştürmek, tek kullanımlık ürünleri azaltmak, enerji tasarrufu yapmak, ağaç ve yeşil alanları korumak, hayvanların yaşam alanlarına zarar vermemek.' },
    { no: '3', soru: 'Kasva’nın hikâyesinden çıkarılacak hayvan hakları dersini açıklayınız.', cevap: 'Hayvanlara merhamet edilmeli, onlara taşıyabileceklerinden fazla yük yüklenmemeli, ihtiyaçları gözetilmeli ve gereksiz yere incitilmemelidir.' },
    { no: '4', soru: 'Konuşma balonları ve çevre etkinlikleri için çıkarım yazınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Ağaç dikmek, suyu korumak, toprağı verimli kullanmak ve hayvanlara iyi davranmak çevre sorumluluğudur. Küçük bireysel adımlar sınıf ve toplum çalışmalarıyla büyüyebilir.' },
    { no: '5', soru: 'Çevre ve canlıları korumaya yönelik bilgi görseli veya proje taslağı hazırlayınız.', ornekCevap: true, cevap: '<strong>Örnek taslak:</strong> Başlık: “Canlılara emanet, çevreye saygı”. Görselde su tasarrufu, ağaç dikimi, geri dönüşüm ve sokak hayvanlarına uygun destek önerileri yer alır. Uygulama: sınıfta atıkları ayrıştırma kutuları kurmak ve okul bahçesindeki bitkilere dönüşümlü bakım yapmak.' },
  ]),
  kayit(137, 143, '4. ünite ölçme ve değerlendirme', 'Ünite Sonu', [
    { no: '1-5', soru: 'Toplumsal ilişkiler, çevre bilinci, vefa ve komşuluk hakkında açıklama yapınız.', ornekCevap: true, cevap: '<ol><li><strong>Örnek:</strong> Selamlaşma, adalet, yardımseverlik, merhamet ve insan onuruna saygıyla örnek olmuştur.</li><li>Hayvanlara eziyet etmemiş, su ve kaynakları ölçülü kullanmayı, ağaç dikmeyi ve çevreyi korumayı teşvik etmiştir.</li><li>Selam, tebessüm ve hâl hatır sorma insanlar arasında güven, yakınlık ve olumlu iletişim kurar.</li><li>Vefalı kişi iyiliği unutmaz, sözünü tutar ve sevgisini sürdürülen davranışlarla gösterir.</li><li>İnsan kendisi için istediği iyilikleri başkaları için de istemeli; komşu ve çevresindekilere zarar vermemelidir.</li></ol>' },
    { no: '6-15', soru: 'Doğru-yanlış ve boşluk doldurma sorularını tamamlayınız.', cevap: 'Kavramlar: ağaçtan canlıların yararlanması dikene <strong>sadaka</strong> kazandırır; akraba ziyareti ve iyi ilişkiler <strong>sılayırahim</strong>dir. Kaynakları gereksiz tüketmek <strong>israf</strong>; yapılan iyiliği hatırlamak <strong>vefa</strong>; çevreyi koruma sorumluluğu ise <strong>emanet</strong> bilincidir. Ağaçların gereksiz yere kesilmesi doğru değildir; işlenebilir toprağın değerlendirilmesi teşvik edilir.' },
    { no: '18-21', soru: 'İnsan onuru ve çevre bilinciyle ilgili çoktan seçmeli soruları cevaplayınız.', cevap: '<p>18: <strong>B</strong> — İnsan onuruna saygı. 19: <strong>A</strong> — Çevreyi koruma sorumluluğu. Selamlaşmak toplumsal bağı güçlendirir; su tasarrufu, atıkları toplama ve geri dönüşüm çevreye duyarlılıktır.</p>' },
    { no: '22-30', soru: 'Kavram kutusu ve eşleştirme sorularını cevaplayınız.', cevap: '<ul><li>Birinin sevincini veya üzüntüsünü paylaşma: <strong>empati</strong>.</li><li>İyiliği ve iyilik yapanı unutmama: <strong>vefa</strong>.</li><li>Akrabaları ziyaret etme ve gözetme: <strong>sılayırahim</strong>.</li><li>Gereksiz su kullanımı ve kirletme: <strong>israf</strong>.</li><li>Sevgide içtenlik ve devamlılık: <strong>vefa</strong>.</li><li>Soy veya kan bağı bulunan kişiler: <strong>akraba</strong>.</li><li>Akrabalarla iyi ilişki kurma: <strong>sılayırahim</strong>.</li></ul>' },
  ]),
];
