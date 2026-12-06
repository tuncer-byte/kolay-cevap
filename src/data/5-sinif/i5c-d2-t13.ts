import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT13: CevapSayfasi[] = [
  {
    slug: 'sayfa-79-94', sayfalar: Array.from({ length: 16 }, (_, i) => i + 79), guncelleme: G,
    konu: 'Life in the Neighbourhood & City & Social Life',
    giris: 'Şehirdeki kültürel ve tarihî yerler, festivaller, etkinlikler ve ulaşım.',
    etkinlikler: [{
      tur: 'Coursebook activities', baslik: 'City culture, events and travel', sayfa: 82,
      sorular: [
        {
          no: '1-3', soru: 'Dijital hikâyedeki kültürel yerleri, festivalleri ve ulaşım araçlarını gruplandırınız.',
          cevap: '<p>Hikâyede Ryan, Lucy ve Summer seyahat acentesine gider. Görevli havaalanında yapılacakları açıklar; grup şehir içi ulaşım, görülecek yerler ve denemek istedikleri yemekler hakkında konuşur. Yer adları kültürel/tarihî yerler, etkinlikler veya ulaşım kategorisine göre sınıflandırılır.</p>',
        },
        {
          no: '4-6', soru: 'Yiyecekleri, turistik yerleri ve seyahat planlarını anlatan kelime etkinliklerini tamamlayınız.',
          cevap: '<p>Yemek kelimeleri: <em>cuisine, falafel, stew, kebab, noodles, soup, dessert, tacos, burger, curry, pasta</em>. Şehir gezisinde <em>theatre, art gallery, palaces, castles, fountain, towers, bridges, attractions</em> gibi yerler bulunabilir. Toplu taşımada otobüs veya trenle şehir merkezine ulaşılır.</p>',
          ornekCevap: true,
        },
        {
          no: '7-9', soru: 'Varsayımsal durum, dilek/pişmanlık ve kibar öneri bildiren ifadeleri kullanarak soruları cevaplayınız.',
          cevap: '<p>Gerçek dışı veya varsayımsal durum: <em>If we had enough time, we would visit the museum.</em> Şimdiki duruma yönelik dilek: <em>I wish I could stay longer.</em> Kibar öneri: <em>We could take the train to the city centre.</em> Bu yapıların cevapları verilen bağlama göre oluşturulur.</p>',
          ornekCevap: true,
        },
        {
          no: '10-11', soru: 'Ülkenizdeki üç tarihî yeri ve bir şehir gezisi planını yazınız.',
          cevap: '<p>Örnek: <em>Istanbul has many historical places. If we had a free day, we would visit Topkapı Palace and the museums. We could travel by tram.</em> Şehir ve gezi tercihleri kişiseldir.</p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
