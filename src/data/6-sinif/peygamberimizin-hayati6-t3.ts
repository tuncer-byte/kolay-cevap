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

export const peygamberimizinHayati6Tema3: CevapSayfasi[] = [
  kayit(80, 81, 'Allah’a bağlılık ve namaz', 'Üniteye Başlarken', [
    { no: '1', soru: 'Allah’a bağlılığın günlük hayattaki davranışlara nasıl yansıyabileceğini açıklayınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> İbadetleri içtenlikle yapmak, nimetlere şükretmek, sorumlulukları yerine getirmek ve insanlara merhametli davranmak Allah’a bağlılığın günlük yaşamdaki yansımalarıdır.' },
    { no: '2', soru: 'Namazın cennetin anahtarı olarak nitelenmesiyle ilgili düşüncenizi paylaşınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Namaz, insanı Allah’a yaklaştıran temel ibadetlerden biridir; kişiye kulluk bilinci ve iyi davranışları sürdürme sorumluluğu kazandırır.' },
  ]),
  kayit(82, 87, 'Peygamberimizin Allah’a bağlılığı', 'Etkinlikler', [
    { no: '1', soru: 'Peygamberimizin Allah’a bağlılığını gösteren davranışları açıklayınız.', cevap: 'Allah’a inanıp güvenmiş, ibadetlerini içtenlikle yerine getirmiş, her durumda dua ve hamtla O’na yönelmiştir. İhlası ve ihsan bilinciyle davranmış; insanlara, hayvanlara ve çevreye merhamet göstermiştir.' },
    { no: '2', soru: 'İhlas ve ihsan kavramlarını açıklayınız.', cevap: '<strong>İhlas</strong>, ibadet ve davranışlarda Allah’ın rızasını gözetmektir. <strong>İhsan</strong>, Allah’ın huzurunda olduğunu bilerek güzel ve özenli davranmaktır.' },
    { no: '3', soru: 'Allah’a bağlılıkla ilgili hadis ve davranışlardan çıkarım yapınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Peygamberimizin duaları Allah’a sevgi ve güvenini gösterir. Ben de nimetler için şükreder, sorumluluklarımı içtenlikle yerine getirir ve davranışlarımda iyiliği gözetirim.' },
  ]),
  kayit(88, 94, 'Peygamberimizin hayatında namaz', 'Etkinlikler', [
    { no: '1', soru: 'Namazın Peygamberimizin hayatındaki yerini ve önemini açıklayınız.', cevap: 'Namaz onun için Allah’a kulluğun, bağlılığın ve şükrün temel yollarındandı. Zor zamanlarında namazla Allah’a yönelir, ibadeti huzur ve arınma vesilesi olarak görürdü. Müslümanlara beş vakit namazı düzenli kılmayı öğütlemiştir.' },
    { no: '2', soru: 'Namazı günlük zaman planına yerleştiren bir eylem planı hazırlayınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Sabah namazından sonra hazırlanıp okula giderim; öğle namazını okul ve ders düzenime göre kılarım; ikindi sonrası ödev ve dinlenmeye zaman ayırırım; akşam namazından sonra ailemle vakit geçiririm; yatsıdan sonra ertesi günü planlayıp dinlenirim. Vakitler mevsim ve bulunduğum yere göre değişir.' },
    { no: '3', soru: 'Beş vakit namazın arınmaya benzetilmesinden çıkarım yapınız.', cevap: 'Düzenli namaz, kişinin gün içinde Allah’ı hatırlamasına, davranışlarını gözden geçirmesine ve hatalardan uzak durmaya çalışmasına yardımcı olur.' },
  ]),
  kayit(95, 103, 'Peygamberimizin hayatında şükür', 'Etkinlikler', [
    { no: '1', soru: 'Şükrün anlamını ve Peygamberimizin şükür örneklerini açıklayınız.', cevap: 'Şükür, nimetlerin Allah’tan geldiğini bilip O’na hamdetmek ve nimetleri doğru kullanmaktır. Hz. Peygamber yemek ve uyanmak gibi günlük nimetler için hamdetmiş; zorlukta da Allah’a yönelmiş, iyilik ve ibadeti sürdürmüştür.' },
    { no: '2', soru: 'Şükür günlüğüne ve nimete karşı davranış örneklerine cevap veriniz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Sağlık için bedenime iyi bakıp şükrederim; ailem için sevgi ve saygı gösteririm; eğitim imkânı için düzenli çalışır, öğrendiklerimi yararlı işler için kullanırım. Nimetleri israf etmemeye çalışırım.' },
    { no: '3', soru: 'İnsanlara teşekkür etmek ile Allah’a şükretmek arasındaki ilişkiyi açıklayınız.', cevap: 'İnsanların emeğini takdir edip teşekkür etmek, nimetin bize ulaşmasında onların katkısını görmektir. Bu tutum Allah’ın verdiği nimetleri ve vesileleri fark etmeyi destekler.' },
    { no: '4', soru: 'Kare bulmacadaki temel kavramları belirtiniz.', cevap: 'Namaz anlamındaki kavram <strong>salat</strong>; yalnız Allah’ın rızasını gözetmek <strong>ihlas</strong>; övgü ve yüceltme <strong>hamt</strong>; nimeti fark edip karşılığını güzelce vermek <strong>şükür</strong>tür.' },
  ]),
  kayit(104, 110, '3. ünite ölçme ve değerlendirme', 'Ünite Sonu', [
    { no: '1-5', soru: 'Şükür, Allah’a bağlılık, namaz ve insanlara teşekkür etme hakkında açıklama yapınız.', ornekCevap: true, cevap: '<ol><li><strong>Örnek:</strong> Hamdetmek, nimetleri doğru kullanmak, ibadet etmek ve iyilik yapmak şükür yollarıdır.</li><li>Peygamberimiz dua, ibadet, tevekkül ve güzel ahlakla Allah’a bağlılığını göstermiştir.</li><li>Allah’a bağlılığı namaza önem vermesine ve ibadeti düzenli kılmasına yansımıştır.</li><li>İnsanlara teşekkür etmek, nimetin ulaştırılmasında emeği olanı takdir etmektir; Allah’a şükrü tamamlayan güzel bir davranıştır.</li><li>Namaz öz denetim, düzen, huzur ve Allah’ı hatırlama bilinci kazandırır.</li></ol>' },
    { no: '6-15', soru: 'Doğru-yanlış, boşluk doldurma ve kavram eşleştirme sorularını tamamlayınız.', cevap: 'Kavramlar: <strong>amel</strong> (iş ve davranışlar bütünü), <strong>ihlas</strong> (yalnız Allah rızası), <strong>ihsan</strong> (Allah’ın huzurunda olma bilinci), <strong>riya</strong> (gösteriş), <strong>hamt</strong>, <strong>şükür secdesi</strong> ve <strong>salat</strong>. Peygamberimiz sıkıntıda şikâyet yerine Allah’a hamdetmiş, namaza önem vermiştir. Riya, ibadeti yalnız Allah rızası için yapmak değil, gösteriş için yapmaktır.' },
    { no: '18-30', soru: 'Şükür, ibadet, ihlas ve kavram bilgisi çoktan seçmeli sorularını cevaplayınız.', cevap: '<p>18: <strong>D</strong> — Zorluklara sabretmek de şükrün bir parçasıdır. 19: <strong>C</strong> — Sürekli şikâyet etmek şükreden kul özelliği değildir.</p><p>Kavram kutusu: cennetin anahtarı olarak nitelenen amel <strong>namaz</strong>; insanlara teşekkür yolları ikram, hediye ve hayırla yâd etmektir; Allah’a yöneliş hamt, şükür ve duayla gösterilir; ihlas ve ihsan ibadetlerde önemlidir; riya gösteriştir.</p>' },
  ]),
];
