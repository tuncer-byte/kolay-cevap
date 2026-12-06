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

export const peygamberimizinHayati6Tema1: CevapSayfasi[] = [
  kayit(12, 20, 'Gençlik yıllarında Peygamberimizin ahlaki özellikleri', 'Konuya Başlarken ve Etkinlikler', [
    { no: '1-2', soru: 'Peygamberimizin gençlik özelliklerini ve gençlik davranışlarının geleceğe etkisini açıklayınız.', cevap: 'Hz. Muhammed (sav) genç yaşlarından itibaren dürüst, güvenilir, adaletli, çalışkan ve merhametliydi; haksızlıklara karşı duyarlılık gösterdi. Gençlikte kazanılan sorumluluk, doğruluk ve öz denetim alışkanlıkları kişinin sonraki yaşamını ve çevresiyle ilişkilerini etkiler.' },
    { no: '3', soru: 'Hilfülfudul’a katılmasının ve Kâbe Hakemliği’nin önemini açıklayınız.', cevap: 'Hilfülfudul’a katılması haksızlığa uğrayanların hakkını savunma ve toplumsal adaleti destekleme anlayışını gösterir. Hacerülesved’i yerine koyma anlaşmazlığında kabile temsilcilerini birlikte görevlendirerek tarafların uzlaşmasını sağladı; adil ve uzlaştırıcı davrandı.' },
    { no: '4', soru: 'Kâbe Hakemliği olayını günlük hayatta adaleti sağlama örneğiyle ilişkilendiriniz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Bir anlaşmazlıkta herkesin görüşünü dinlemek, taraf tutmamak ve ortak bir çözüm aramak gerekir. Okulda grup çalışmasında görevleri adil biçimde paylaşmak bu tutuma örnektir.' },
    { no: '5', soru: '“Tarihî Günlük” etkinliğinde Kâbe Hakemliği’ni gözlemleyen biri olarak çıkarım yazınız.', ornekCevap: true, cevap: '<strong>Örnek günlük:</strong> Kabileler taşın kimin tarafından yerine konacağı konusunda anlaşamamıştı. Hz. Muhammed (sav) herkese sorumluluk vererek anlaşmazlığı çözdü. Bu olay, adaletli ve yaratıcı bir çözümün toplumsal huzuru koruyabileceğini gösterdi.' },
    { no: '6', soru: 'Basketbol takımındaki zorbalık olayına Peygamberimizin ahlakı doğrultusunda nasıl yaklaşılmalıdır?', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Zorbalığa uğrayanların yanında durup onları yalnız bırakmamak, davranışı sakin ve açık biçimde durdurmak, öğretmenden destek istemek gerekir. Herkese adil ve saygılı davranılmalı; sorun şiddete başvurmadan çözülmelidir.' },
  ]),
  kayit(21, 21, 'Vahyin gelişi öncesinde düşünme', 'Konuya Başlarken', [
    { no: '1', soru: 'Atalardan gelen inançları sorgulamadan sürdürme ve doğru bilgiye ulaşma hakkında düşüncenizi paylaşınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Bir düşünceyi yalnızca geçmişten geldiği için kabul etmemeli; akıl, güvenilir bilgi ve doğru kaynaklarla değerlendirmeliyiz. Hz. Peygamber’in Hira’da tefekkür etmesi, düşünmeye ve hakikati aramaya önem verdiğini gösterir.' },
  ]),
  kayit(22, 25, 'Vahyin gelişi ve tefekkür', 'Etkinlikler', [
    { no: '1', soru: 'Hira’daki tefekkür sürecini ve ilk vahyin gelişini özetleyiniz.', cevap: 'Hz. Muhammed (sav), Mekke’deki toplumsal sorunlar üzerine düşünmek için Hira’da tefekkür ederdi. 610 yılında Ramazan ayında Cebrail (as) kendisine “Oku!” emriyle geldi; Alak suresinin ilk beş ayeti vahyedildi. Hz. Hatice onu destekledi; Varaka bin Nevfel de yaşananların vahiy olduğunu belirterek teselli etti.' },
    { no: '2', soru: 'Öğrenme günlüğündeki ön bilgi ve yeni öğrenme alanlarını doldurunuz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Önceden: Hz. Muhammed’in (sav) Hira’da bulunduğunu biliyordum. Yeni öğrendiklerim: İlk vahiy 610’da Ramazan ayında geldi; Cebrail (as) “Oku!” dedi ve Alak suresinin ilk beş ayeti indirildi.' },
  ]),
  kayit(26, 35, 'Vahyin ardından yaşananlar ve Peygamberimizin hayatından dönüm noktaları', 'Konu Özeti ve Etkinlikler', [
    { no: '1', soru: 'Peygamberliğin ilk yıllarından hicrete ve Mekke’nin fethine uzanan olayları sıralayınız.', cevap: 'İlk vahiy 610’da geldi; Hz. Hatice, Hz. Ali, Zeyd bin Harise ve Hz. Ebu Bekir ilk Müslümanlar arasındaydı. İlk Müslümanlar baskı gördü; 616–619 arasında boykot yaşandı. Hz. Hatice ve Ebu Talib’in vefat ettiği yıl Hüzün Yılı olarak anılır. Akabe görüşmelerinin ardından 622’de Medine’ye hicret edildi. Bedir (624), Uhud (625) ve Hendek (627) savaşları yaşandı; Hudeybiye Antlaşması 628’de yapıldı, Mekke 630’da fethedildi.' },
    { no: '2', soru: 'Hicret gecesi emanetlerin teslimi ve yolculukta alınan tedbirleri açıklayınız.', cevap: 'Hz. Peygamber emanetleri sahiplerine teslim etmesi için Hz. Ali’yi görevlendirdi; Hz. Ali onun yatağında kaldı. Hz. Muhammed (sav) ve Hz. Ebu Bekir, izlerini gizlemek için Mekke’den farklı yönde bulunan Sevr Mağarası’nda üç gün kaldı, ardından Medine yoluna çıktı.' },
    { no: '3', soru: 'Peygamberimizin Mekke’nin fethindeki tutumunu açıklayınız.', cevap: 'Mekke’yi fethettikten sonra geçmişte kendisine ve Müslümanlara kötülük edenlere karşı geniş bir bağışlayıcılık ve merhamet gösterdi; intikam yerine affı ve toplumsal barışı önceledi.' },
  ]),
  kayit(36, 42, '1. ünite ölçme ve değerlendirme', 'Ünite Sonu', [
    { no: '1-5', soru: 'Hz. Hatice ile evlilik, Hilfülfudul, Kâbe Hakemliği, Veda Hutbesi ve liderlik hakkında açıklama yapınız.', ornekCevap: true, cevap: '<ol><li><strong>Örnek:</strong> Hz. Hatice ile evliliği sevgi, güven ve karşılıklı desteğe dayalı örnek bir aile hayatı oluşturdu; Hz. Hatice ilk vahiyde de ona destek oldu.</li><li>Hilfülfudul, haksızlığa uğrayanın kim olduğuna bakmadan hakkını korumayı amaçladı.</li><li>Kâbe Hakemliği, tarafsız dinleme ve herkesi çözüme ortak etmenin önemini gösterir.</li><li>Veda Hutbesi’ndeki can, mal ve onur dokunulmazlığı mesajı şiddet ve ayrımcılığın önlenmesine katkı sunabilir.</li><li>Örnekleri: istişare, adalet, sabır, emanete bağlılık, merhamet ve bağışlayıcılık.</li></ol>' },
    { no: '6-15', soru: 'Doğru-yanlış ve boşluk doldurma sorularını tamamlayınız.', cevap: 'Yanlış ifadeler düzeltilerek okunmalıdır: ilk kızının adı Zeyneb’dir; Taifliler ilk ziyarette İslam’ı kabul etmemiştir. Temel kavramlar: <strong>Cahiliye, boykot, Hüzün Yılı, Hz. Ali, Hz. Ebu Bekir, Mekke, Medine ve Veda Hutbesi.</strong> Hicret Mekke’den Medine’ye yapılmıştır; Mekke 630’da fethedilmiştir.' },
    { no: '18-30', soru: 'Ünite sonu çoktan seçmeli, kavram eşleştirme ve kısa cevap sorularını cevaplayınız.', cevap: '<p>18: <strong>A</strong>. 19: <strong>D</strong>. Hira’ya gitme ve ilk vahiy ile ilgili sorularda Hira Mağarası, Cebrail (as) ve Alak suresinin ilk ayetleri doğru kavramlardır. Savaşlar: Bedir, Uhud ve Hendek. Ebülkasım ilk oğlunun adı Kasım’dan gelen künyedir; Muhammedülemin güvenilir anlamındadır; Sevr hicret sırasında saklanılan mağaradır; Hira tefekkür yeridir.</p><p>Kavram eşleştirmeleri: güvenilir ve sözünde duran — <strong>emin</strong>; vahiyleri insanlara ulaştırma görevi — <strong>tebliğ</strong>; Cahiliye — İslam öncesi dönemdeki inanç ve toplumsal uygulamalar.</p>' },
  ]),
];
