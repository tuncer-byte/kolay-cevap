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

export const peygamberimizinHayati6Tema2: CevapSayfasi[] = [
  kayit(45, 45, 'Peygamberimizin çevresindeki gençler', 'Üniteye Başlarken', [
    { no: '1', soru: 'Genç sahabilerin Peygamberimize saygı ve sevgilerini nasıl gösterdiklerini açıklayınız.', cevap: 'Onu dikkatle dinler, sözünü kesmez, yanında edep ve nezaketle davranır ve öğütlerini önemserlerdi. Saygılarını davranışlarıyla da gösterirlerdi.' },
    { no: '2', soru: 'Gençlerin büyükleriyle iletişiminde hangi tutumlar önemlidir?', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Karşılıklı saygı, açık ve nazik konuşma, dikkatle dinleme ve görüşleri uygun biçimde paylaşma önemlidir.' },
  ]),
  kayit(46, 53, 'Peygamberimizin gençlerle iletişimi', 'Konuya Başlarken ve Etkinlikler', [
    { no: '1', soru: 'Peygamberimizin gençlerle iletişiminde öne çıkan özellikleri açıklayınız.', cevap: 'Gençleri dikkatle dinler, onlara değer verir ve güvenirdi. Merhametli, sabırlı ve anlayışlı davranır; yaşlarına uygun sorumluluklar verir, danışır ve hatalarını incitmeden düzeltirdi.' },
    { no: '2', soru: 'Gençlerle etkili iletişim kurmak için örnek davranışlar yazınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Karşımdakini sözünü kesmeden dinler, göz teması kurar, saygılı bir dil kullanır ve farklı düşüncelere anlayış gösteririm.' },
    { no: '3', soru: 'Bir genç sahabi ile ilgili etkinlik veya örnek olaydan çıkarım yapınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Peygamberimizin gençlere güvenip görev vermesi onların yeteneklerini geliştirmiştir. Gençlere fırsat vermek, onları dinlemek ve rehberlik etmek özgüvenlerini artırır.' },
  ]),
  kayit(54, 59, 'Gençlerin dünyasında Peygamberimiz', 'Okuma ve Değerlendirme', [
    { no: '1', soru: 'Peygamberimizin gençlerin duygu ve ihtiyaçlarına yaklaşımını açıklayınız.', cevap: 'Gençleri küçümsemeden dinler, sorularını önemser ve hatalarında yol gösterirdi. Onlara sevgi ve şefkatle yaklaşır; sorumluluk almalarını, ilim öğrenmelerini ve güzel ahlaklı olmalarını desteklerdi.' },
    { no: '2', soru: 'Gençlerin Peygamberimize duyduğu sevgi ve saygıyı gösteren davranışlara örnek veriniz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Sözünü dikkatle dinlemeleri, yanında edep ve nezaketle davranmaları, verdiği öğütleri uygulamaya çalışmaları sevgi ve saygılarını gösterir.' },
  ]),
  kayit(60, 72, 'Peygamberimizin yanında yetişen gençler', 'Etkinlikler', [
    { no: '1', soru: 'Peygamberimizin yanında yetişen genç sahabilerden örnek verip görevlerini belirtiniz.', cevap: 'Hz. Ali çocuk yaşta İslam’ı kabul eden ve hicret gecesi Peygamberimizin yatağında kalan sahabidir. Enes bin Malik, Medine’de uzun süre onun hizmetinde bulunup hadis rivayet etmiştir. Musab bin Umeyr Medine’de İslam’ı anlatmış; Üsame bin Zeyd genç yaşta ordu komutanlığına getirilmiştir. Bilal Habeşi ezan okumasıyla tanınır.' },
    { no: '2', soru: 'Gençlere görev verilmesinin ve onlara danışılmasının önemini açıklayınız.', cevap: 'Güven ve sorumluluk gençlerin yeteneklerini geliştirmesine, topluma katkı sunmasına ve özgüven kazanmasına yardımcı olur. Yaşları nedeniyle dışlanmamaları, görüşlerinin dinlenmesi gerekir.' },
    { no: '3', soru: 'Peygamberimizin gençlerle iletişimini bugünkü okul ve aile yaşamıyla ilişkilendiriniz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Öğretmenler ve aileler gençleri dikkatle dinleyip onlara uygun sorumluluklar vermelidir. Hata yaptıklarında kişiliklerini incitmeden davranışı açıklamak, çözüm bulmalarına destek olur.' },
  ]),
  kayit(73, 78, '2. ünite ölçme ve değerlendirme', 'Ünite Sonu', [
    { no: '1-15', soru: 'Doğru-yanlış, boşluk doldurma ve kavram eşleştirme sorularını tamamlayınız.', cevap: 'Peygamberlerin vahyi eksiksiz duyurma görevi <strong>tebliğ</strong>; görüş alışverişi <strong>istişare</strong>; Allah’ın birliğini ve Hz. Muhammed’in elçiliğini dile getirme <strong>şehadet</strong>tir. Genç sahabilerle ilgili adlar: Hz. Ali, Enes bin Malik, Bilal Habeşi, Cafer bin Ebu Talib, Musab bin Umeyr, İbni Abbas ve Üsame bin Zeyd. Eşleştirmelerde <strong>asr-ı saadet</strong> Hz. Peygamber’in yaşadığı dönem; <strong>istişare</strong> danışıp fikir almaktır.' },
    { no: '16-20', soru: 'İletişim, genç sahabiler ve örnek davranışlarla ilgili çoktan seçmeli soruları yanıtlayınız.', cevap: '<p>İslam’ın benimsenmesinde Peygamberimizin etkili, güven veren ve merhametli iletişimi önemlidir. Enes bin Malik genç yaşta hizmetinde bulundu. İslam’ı Medine’de anlatan sahabi Musab bin Umeyr’dir. Habeşistan’a hicret eden Müslümanların sözcülüğünü Cafer bin Ebu Talib yapmıştır. Gençlere görev verilmesi, yeteneklerine güvenildiğini ve toplumsal sorumluluğa katıldıklarını gösterir.</p>' },
    { no: '21-30', soru: 'Genç sahabileri verilen özellikleriyle eşleştiriniz.', cevap: 'Peygamberimizin hizmetinde bulunan genç sahabi — <strong>Enes bin Malik</strong>; ezan okuyan sahabi — <strong>Bilal Habeşi</strong>; Medine’de öğretmenlik ve tebliğ yapan — <strong>Musab bin Umeyr</strong>; genç komutan — <strong>Üsame bin Zeyd</strong>; hicret gecesi Peygamberimizin yatağına yatan — <strong>Hz. Ali</strong>. Görüş alışverişi ve fikir alma — <strong>istişare</strong>.' },
  ]),
];
