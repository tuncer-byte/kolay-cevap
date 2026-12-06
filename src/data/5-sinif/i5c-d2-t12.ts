import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT12: CevapSayfasi[] = [
  {
    slug: 'sayfa-63-78', sayfalar: Array.from({ length: 16 }, (_, i) => i + 63), guncelleme: G,
    konu: 'Family Life & Home',
    giris: 'Aile üyelerinin becerileri ve hobileri, farklı ev türleri ve gelecekteki planlar.',
    etkinlikler: [{
      tur: 'Coursebook activities', baslik: 'Family hobbies, skills and homes', sayfa: 66,
      sorular: [
        {
          no: '1-3', soru: 'Aile üyelerinin hobilerini ve becerilerini belirleyiniz; etkinlikleri yapıldıkları yerlerle eşleştiriniz.',
          cevap: '<p>Etkinlik-yer örnekleri: <em>swim—in the sea; read a book—in the library; play a video game—in a gaming café; camp—in the forest; fly a kite—in the sky.</em> Aile üyelerinin beceri ve hobileri hikâyede verilen bilgilere göre eşleştirilir.</p>',
          ornekCevap: true,
        },
        {
          no: '4-6', soru: 'Farklı ev türlerini ve ailelerin yaşam biçimlerini anlatan metinleri cevaplayınız.',
          cevap: '<p>Ev türleri: <em>an attached house, a detached house, a terraced house, a semi-detached house, a block of flats, a flat, a villa, an igloo, a bungalow, a cottage, a farmhouse, a treehouse</em>. Örnek: <em>I would like to live in a farmhouse because I enjoy nature.</em></p>',
          ornekCevap: true,
        },
        {
          no: '7-9', soru: 'Gelecekte devam edecek veya belirli bir zamana kadar tamamlanmış eylemleri içeren cümleleri tamamlayınız.',
          cevap: '<p>Gelecekte belirli bir anda sürmekte olacak eylem <em>will be + -ing</em>; o ana kadar tamamlanmış eylem <em>will have + past participle</em> ile kurulur. Metindeki örnekler: <em>Mum and grandma will be cooking in the kitchen. We’ll have gone to the beach by 8 o’clock.</em> Anlık karar veya önerilerde <em>will</em> ve <em>could</em> kullanılır.</p>',
        },
        {
          no: '10-11', soru: 'Aile üyelerinizin hobilerini, becerilerini ve tercih edeceğiniz evi anlatınız.',
          cevap: '<p>Örnek: <em>My dad enjoys fishing. My sister is good at drawing. I would like to live in a detached house with a garden.</em> Kişisel cevaplar öğrencinin ailesine ve tercihlerine göre değişir.</p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
