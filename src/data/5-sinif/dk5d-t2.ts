import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const dinKulturu5Tema2: CevapSayfasi[] = [
  {
    slug: 'sayfa-56-80', sayfalar: Array.from({ length: 25 }, (_, i) => i + 56), guncelleme: G,
    konu: 'Namaz ibadeti ve namazın kılınışı',
    giris: 'Namaz çeşitleri, hazırlık ve kılınış şartları ile namazın kişiye kazandırdıkları.',
    etkinlikler: [{
      tur: 'Etkinlikler',
      baslik: 'Namazın şartları ve uygulanışı',
      sayfa: 56,
      sorular: [
        { no: '1', soru: 'Namaz ibadetini ve Müslümanların hayatındaki yerini açıklayınız.', cevap: 'Namaz, belirli vakitlerde yerine getirilen temel ibadetlerden biridir. Allah’ı anmayı, düzenli olmayı, sorumluluk bilincini ve manevi bağlılığı destekler.' },
        { no: '2', soru: 'Namaz çeşitlerine örnekler veriniz.', cevap: 'Farz namazlara beş vakit namaz ve cuma namazı; vacip namazlara vitir namazı; nafile namazlara teravih ve kuşluk namazı örnek verilebilir.' },
        { no: '3', soru: 'Namazın hazırlık şartlarını sıralayınız.', cevap: 'Hadesten taharet (abdest/gusül), necasetten taharet, setr-i avret, kıbleye yönelme, vaktin girmesi ve niyet namazın hazırlık şartları arasındadır.' },
        { no: '4', soru: 'Namazın kılınış şartlarını sıralayınız.', cevap: 'İftitah tekbiri, kıyam, kıraat, rükû, secde ve son oturuş namazın temel kılınış şartlarıdır.' },
        { no: '5', soru: 'Namazın insana kazandırabileceği değerleri açıklayınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Namaz düzenli olmayı, sabretmeyi ve Allah’ı hatırlamayı destekler. İnsan, namazda öğrendiği sorumluluk ve güzel davranışları günlük yaşamına taşımaya çalışır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-81-93', sayfalar: Array.from({ length: 13 }, (_, i) => i + 81), guncelleme: G,
    konu: 'Tahiyyat duası ve 2. ünite değerlendirme',
    giris: 'Tahiyyat duasının anlamı, namaz konusu performans görevi ve ünite sonu değerlendirme.',
    etkinlikler: [{
      tur: 'Bir dua öğreniyorum ve ünite sonu ölçme',
      baslik: 'Tahiyyat duası ve namaz ünitesi',
      sayfa: 81,
      sorular: [
        { no: '1', soru: 'Tahiyyat duasında yer alan temel anlamları özetleyiniz.', cevap: 'Tahiyyat duasında selam ve güzel sözlerin Allah’a ait olduğu, Allah’ın selamının, rahmetinin ve bereketinin Peygamber’e ve salih kullara dilendiği; şehadetle Allah’ın birliği ve Hz. Muhammed’in elçiliğinin kabul edildiği ifade edilir.' },
        { no: '2', soru: 'Namazın hazırlık ve kılınış şartları arasındaki farkı belirtiniz.', cevap: 'Hazırlık şartları namaza başlamadan önce yerine getirilir; abdest, temizlik, örtünme, kıble, vakit ve niyet bunlardandır. Kılınış şartları namazın içindeki hareket ve okuyuşlardır; kıyam, kıraat, rükû, secde ve son oturuş bunlara örnektir.' },
        { no: '3', soru: 'Namazın günlük yaşama katkısıyla ilgili bir düşünce yazınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Namaz vakitleri günümü planlamama yardım eder. Düzenli ibadet, sorumluluklarımı zamanında yapmam gerektiğini hatırlatır.' },
      ],
    }],
  },
];
