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
  giris: `${konu} etkinlikleri için özgün kısa cevaplar ve kişisel çalışmalara örnekler.`,
  guncelleme: G,
  etkinlikler: [{ tur, baslik: konu, sayfa: n, sorular }],
});

export const peygamberimizinHayati7Tema4: CevapSayfasi[] = [
  kayit(116, 'Peygamberimizin İlme Verdiği Önem', 'Konuya Başlarken', [
    { no: '1', soru: 'Peygamberimizin ilme yaklaşımı hakkında bildiklerinizi yazınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> İlim öğrenmeyi teşvik etmiş, öğrenen ve öğreten kişilere değer vermiş, faydalı bilginin hayata geçirilmesini istemiştir.' },
    { no: '2', soru: 'İlmin önemini vurgulayan hadislerden bildiklerinizi paylaşınız.', ornekCevap: true, cevap: '<strong>Örnek hadis:</strong> “İlim öğrenmek her Müslümana farzdır.” Ayrıca öğrenen, öğreten ve ilmi destekleyen kimselerin değerini vurgulayan hadisler vardır.' },
  ]),
  kayit(117, 'Peygamberimizin İlme Verdiği Önem', 'Yazalım', [
    { no: '1', soru: 'İlim öğrenme ve öğretme faaliyetlerinin niçin desteklenmesi gerektiğini açıklayınız.', cevap: 'İlim, insanın doğruyu öğrenmesine ve faydalı işler yapmasına yardımcı olur. Öğrenen bilgisini geliştirir; öğreten bilgiyi başkalarına aktarır. Böylece birey ve toplum ilerler.' },
  ]),
  kayit(120, 'Peygamberimizin İlme Verdiği Önem', 'Etkinlik - 1', [
    { no: '1', soru: 'Güvenilir kaynaklardan Peygamberimizin ilme verdiği önem hakkında bilgi derleyiniz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Hz. Peygamber ilk vahyin “Oku” emriyle başlamasını önemsemiş, ilim öğrenmeyi teşvik etmiş, kadın ve erkeklerin öğrenmesine değer vermiş, öğrendiği bilgiyi yararlı biçimde kullanmayı öğütlemiştir.' },
    { no: '2', soru: 'Araştırma bilgilerinizi inceleyip istenen alana kısa sonuç yazınız.', ornekCevap: true, cevap: '<strong>Örnek sonuç:</strong> Peygamberimizin ilim anlayışı; öğrenme, öğretme, düşünme ve faydalı bilgiyi uygulama ilkelerine dayanır.' },
  ]),
  kayit(121, 'Peygamberimizin İlme Verdiği Önem', 'Sıra Sizde', [
    { no: '1', soru: 'Öğretim yöntem ve ilkelerini açıklamalarıyla eşleştiriniz.', cevap: '<strong>1-E, 2-D, 3-Ç, 4-A, 5-C.</strong> Temsil, tebşir, tebliğ, inzar ve soru-cevap.' },
  ]),
  kayit(123, 'Peygamberimizin İlme Verdiği Önem', 'Yazalım', [
    { no: '1', soru: 'Eğitim ve öğretimde dinlemenin önemini kendi deneyiminizden hareketle açıklayınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Dikkatle dinlemek konuyu doğru anlamamı, eksik bilgilerimi fark edip soru sormamı sağlar. Sınıfta öğretmeni ve arkadaşlarımı dinlediğimde öğrenme daha verimli olur.' },
  ]),
  kayit(124, 'Peygamberimizin İlme Verdiği Önem', 'Etkinlik - 2', [
    { no: '1', soru: 'Yahya’nın hikâyesini Peygamberimizin ilim anlayışıyla ilişkilendirerek tamamlayınız.', ornekCevap: true, cevap: '<strong>Örnek devam:</strong> “Peygamberimiz de ilme ve öğrenmeye önem vermiş; insanları öğrenmeye teşvik etmiş, faydalı bilgiyi yaşamda uygulamayı öğütlemiştir. Yahya, öğrendiklerini davranışlarına yansıtmaya ve bilgilerini arkadaşıyla paylaşmaya devam etti. Böylece hem kendisinin hem çevresinin gelişmesine katkıda bulundu.”' },
  ]),
  kayit(125, 'Peygamberimizin İlme Verdiği Önem', 'Kontrol Noktası', [
    { no: '1', soru: 'Peygamberimizin ilme verdiği önem hakkında bildiklerinizi ve öğrendiklerinizi tabloya yazınız.', ornekCevap: true, cevap: '<strong>Örnek doldurma:</strong><ul><li><strong>Bildiklerim:</strong> İlk vahiy “Oku” emriyle başladı; Hz. Peygamber ilmi önemserdi.</li><li><strong>Öğrendiklerim:</strong> Öğrenen ve öğretenleri destekledi; farklı kişilerin öğrenme ihtiyacını gözetti; faydalı bilgiyi uygulamayı teşvik etti.</li></ul>' },
  ]),
  kayit(126, 'Peygamberimizin İlme Verdiği Önem', 'Performans Görevi', [
    { no: '1', soru: 'Peygamberimizin eğitim-öğretim ilkelerini araştırıp kısa bir metinde ilişkilendiriniz.', ornekCevap: true, cevap: '<strong>Örnek metin:</strong> Hz. Peygamber öğrenmeyi ve öğretmeyi teşvik etmiş, muhataplarını dikkatle dinlemiş ve anlayabilecekleri bir dil kullanmıştır. Örnekleme, soru-cevap ve tekrar gibi yollarla bilgiyi anlaşılır kılmıştır. Bu yaklaşım, eğitimin güvene ve öğrenci ihtiyacına dayanması gerektiğini gösterir.' },
  ]),
  kayit(127, 'Peygamberimizin İlme Teşvik Ettiği Sahabiler', 'Konuya Başlarken', [
    { no: '1', soru: 'İlim ve sahabiler kavramlarının çağrıştırdığı sözcükleri yazınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Öğrenme, araştırma, Kur’an, hadis, öğretmen, öğrenci, merak, emek ve paylaşma.' },
  ]),
  kayit(130, 'Peygamberimizin İlme Teşvik Ettiği Sahabiler', 'Yazalım', [
    { no: '1', soru: 'Şiire uygun bir başlık bulunuz ve ilimle ilgili çıkarımlarınızı sıralayınız.', ornekCevap: true, cevap: '<strong>Örnek başlık:</strong> “Bilginin Işığı”. <strong>Çıkarımlar:</strong> İlim insanı düşünmeye yöneltir; öğrenmek emek ve süreklilik ister; bilgi insanlığa yarar sağlayacak biçimde kullanılmalıdır.' },
  ]),
  kayit(131, 'Peygamberimizin İlme Teşvik Ettiği Sahabiler', 'Yazalım', [
    { no: '1', soru: 'Bilgi sahibi olmak istediğiniz alanı ve bu alana ilginizin nedenini açıklayınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Bilgisayar bilimiyle ilgileniyorum; çünkü teknolojinin nasıl çalıştığını öğrenmek ve yararlı uygulamalar geliştirmek istiyorum.' },
    { no: '2', soru: 'İlgi duyduğunuz alanda kendinizi geliştirmek için yapabileceklerinizi yazınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Güvenilir kitap ve kaynaklardan düzenli çalışır, öğretmenlerime danışır, uygulama yapar ve öğrendiklerimi küçük projelerle pekiştiririm.' },
  ]),
  kayit(132, 'Peygamberimizin İlme Teşvik Ettiği Sahabiler', 'Bilgi Grafiği', [
    { no: '1', soru: 'Bilgi grafiğindeki ilmî özellikleri sahabilerle eşleştiriniz.', cevap: '<ul><li><strong>Hz. Aişe:</strong> Dinî ve dünyevi ilimlere değer verdi; bilmediği konuları araştırdı ve kadın sahabilerin öğrenmesine öncülük etti.</li><li><strong>Abdullah bin Mesud:</strong> Özellikle dinî ilimleri öğrenmeye önem verdi, yeni meselelerin çözümüne katkı sağladı ve öğrenciler yetiştirdi.</li><li><strong>Zeyd bin Sabit:</strong> Âlim olarak tanındı; Mushaf’ın toplanması ve çoğaltılması çalışmalarına başkanlık etti; birden fazla dil öğrenip tercümanlık yaptı.</li><li><strong>Abdullah bin Zübeyr:</strong> Âlim olarak nitelendirildi, Mushaf’ı çoğaltma komisyonunda görev aldı; şiir ve edebiyatla ilgilendi.</li><li><strong>Abdullah bin Amr bin As:</strong> Tevrat’ı anlayacak düzeyde İbranice biliyor, hadisleri yazıyor ve çok hadis rivayet ediyordu.</li></ul>' },
  ]),
  kayit(133, 'Peygamberimizin İlme Teşvik Ettiği Sahabiler', 'Etkinlik - 3', [
    { no: '1', soru: 'Sahabilerin ilme değer verdiğini gösteren davranış ve çalışmalarını yazınız.', cevap: 'Kur’an ve hadisleri öğrendiler, yeni bilgiler için çaba gösterdiler, mescit ve Suffe’de eğitim aldılar, uzmanlaştıkları alanlarda çalışıp öğrenci yetiştirdiler ve bilgiyi sonraki kuşaklara aktardılar.' },
    { no: '2', soru: 'İlme yönelik tutum ile yapılan çalışmalar arasındaki ilişkiyi açıklayınız.', cevap: 'İlme verilen değer öğrenme isteğini artırdı; bu istek eğitim, araştırma, öğretme ve bilgiyi koruma çalışmalarına dönüştü.' },
  ]),
  kayit(134, 'Peygamberimizin İlme Teşvik Ettiği Sahabiler', 'Yazalım', [
    { no: '1', soru: 'Sahabilerin ilim öğrenme çabasının altında yatan nedenleri açıklayınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Peygamberimizin teşviki, dinî bilgiyi doğru öğrenme isteği, öğrendiklerini uygulama ve sonraki kuşaklara aktarma sorumluluğu onları öğrenmeye yöneltmiştir.' },
  ]),
  kayit(135, 'Peygamberimizin İlme Teşvik Ettiği Sahabiler', 'Kontrol Noktası', [
    { no: '1', soru: 'Çıkış kartındaki öğrendikleriniz, merak ettikleriniz ve paylaşmak istediklerinizi doldurunuz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong><ul><li><strong>Üç bilgi:</strong> Sahabiler mescitlerde öğrendi; uzmanlaştıkları alanlarda çalıştı; bilgiyi sonraki nesillere aktardı.</li><li><strong>İki soru:</strong> Sahabiler hangi kaynaklardan yararlanıyordu? Öğrenilen bilgiler nasıl korunuyordu?</li><li><strong>Bir paylaşım:</strong> Öğrenilen bilgiyi topluma fayda sağlayacak biçimde kullanmak gerekir.</li></ul>' },
  ]),
  kayit(136, 'Peygamberimizin İlme Teşvik Ettiği Sahabiler', 'Yazalım', [
    { no: '1', soru: 'Bilgi ve birikiminizle yaşadığınız çevreye nasıl katkı sağlayabileceğinizi örnekleyiniz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Okulda anlamadığım konularda arkadaşlarıma yardımcı olabilir, öğrendiğim güvenilir bilgileri paylaşabilir ve çevre temizliği gibi ortak çalışmalara katılabilirim. Böylece bilgimi toplum yararına kullanırım.' },
  ]),
  kayit(137, 'İlim Hayatında Peygamberimiz: Ölçme ve Değerlendirme', 'Dallanmış Ağaç', [
    { no: '1', soru: 'İlim ve sahabilerle ilgili önermeleri doğru veya yanlış değerlendiriniz.', cevap: 'Sırasıyla: <strong>Doğru, Doğru, Doğru, Yanlış, Yanlış, Doğru, Doğru.</strong> Hz. Peygamber öğrenmeyi teşvik etmiş, sorulara zaman ayırmıştır; kadınlara ayrıcalık tanımamıştır. Mushaf komisyonuna Abdullah bin Mesud değil Zeyd bin Sabit başkanlık etmiştir.' },
  ]),
  kayit(138, 'İlim Hayatında Peygamberimiz: Ölçme ve Değerlendirme', 'Boşluk Doldurma ve Eşleştirme', [
    { no: '2–6', soru: 'Kavramları cümlelerdeki boşluklara yerleştiriniz.', cevap: '<strong>2. Mushaf; 3. ilim; 4. tebşir; 5. inzar; 6. Suffe.</strong>' },
    { no: '7–10', soru: 'Açıklamaları uygun yöntem ve kavramlarla eşleştiriniz.', cevap: '<strong>7-Ç, 8-A, 9-B, 10-E.</strong> Fiilî sünnet, Abdullah bin Amr bin As, Darülerkâm ve temsil.' },
  ]),
  kayit(139, 'İlim Hayatında Peygamberimiz: Ölçme ve Değerlendirme', 'Kavramları Sınıflandırma', [
    { no: '11–15', soru: 'Eğitim ilkeleri, sahabiler ve öğretim metotlarıyla ilgili soruları cevaplayınız.', cevap: '<ul><li>11: A — Hoşgörü.</li><li>12: Ğ — Abdullah bin Amr bin As (ra).</li><li>13: A ve E — hoşgörü; iyiliği emredip kötülükten sakındırmak.</li><li>14: G — Zeyd bin Sabit (ra).</li><li>15: B ve C — temsil ve soru-cevap.</li></ul>' },
  ]),
  kayit(140, 'İlim Hayatında Peygamberimiz: Ölçme ve Değerlendirme', 'Metne Dayalı Sorular', [
    { no: '16–18', soru: '“Oku” emri, ilmin önemi ve Peygamberimizin yaklaşımını günlük öğrenmeye uyarlayarak açıklayınız.', cevap: '<ol><li>Dinî bilginin yanı sıra insana ve topluma fayda sağlayan tüm alanlarda öğrenmeye teşvik eder.</li><li>İlim doğru karar vermeyi, kendini geliştirmeyi ve topluma yarar sağlamayı mümkün kılar.</li><li>Düzenli çalışmalı, merak edip soru sormalı, güvenilir kaynaklardan öğrenmeli ve bilgisini yararlı işlerde kullanmalıdır.</li></ol>' },
  ]),
  kayit(141, 'İlim Hayatında Peygamberimiz: Ölçme ve Değerlendirme', 'Çoktan Seçmeli', [
    { no: '19–21', soru: 'Peygamberimizin ilim anlayışı ve ilim sahibi sahabiler hakkındaki soruları cevaplayınız.', cevap: '<strong>19-A, 20-D, 21-D.</strong>' },
  ]),
  kayit(142, 'İlim Hayatında Peygamberimiz: Ölçme ve Değerlendirme', 'Çoktan Seçmeli', [
    { no: '22–23', soru: 'Hadisteki öğretim yöntemini ve sahabilerle ilgili eşleştirmeyi cevaplayınız.', cevap: '<strong>22-D, 23-A.</strong>' },
  ]),
];
