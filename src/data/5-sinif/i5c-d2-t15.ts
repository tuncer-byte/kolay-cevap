import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT15: CevapSayfasi[] = [
  {
    slug: 'sayfa-111-126', sayfalar: Array.from({ length: 16 }, (_, i) => i + 111), guncelleme: G,
    konu: 'Life in Nature',
    giris: 'Doğal kaynaklar, hayvanlar ve yaşam alanları; çevre sorunları ve koruma yolları.',
    etkinlikler: [{
      tur: 'Coursebook activities', baslik: 'Natural resources and environmental problems', sayfa: 114,
      sorular: [
        {
          no: '1-3', soru: 'Doğal kaynakları, küresel sorunları, nesli tehlikedeki hayvanları ve yaşam alanlarını sınıflandırınız.',
          cevap: '<p>Kaynak örnekleri: <em>groundwater, wood, geothermal energy, natural gas, farmland, river</em>. Hayvan ve yaşam alanı örnekleri: <em>pandas—forests and grasslands; whales—cold ocean waters</em>. Doğal kaynakları korumak için suyu dikkatli kullanmak ve geri dönüşüm yapmak gerekir.</p>',
        },
        {
          no: '4-6', soru: 'Küresel çevre sorunlarını ve sonuçlarını anlatan metindeki boşlukları tamamlayınız.',
          cevap: '<p>Metindeki anlam ilişkileri: şehirde çöp ve litter birikmesi; çöl koşullarının iklim değişikliğiyle ağırlaşması; balina, yunus ve deniz kaplumbağalarının aşırı avlanma ve deniz kirliliği nedeniyle tehlikeye girmesi; ormansızlaşmanın heyelan ve sellere yol açması; kentleşmenin ormansızlaşmayı artırması; gelecekte kıtlık ve yoksulluk riski. Plastik kullanımını azaltmak ve kaynakları yeniden kullanmak önemlidir.</p>',
        },
        {
          no: '7-9', soru: 'Geçmişte tamamlanan ve sürmekte olan eylemleri, geçmişten aktarılan çevre bilgilerini cevaplayınız.',
          cevap: '<p>Bir geçmiş eylemden önce tamamlanmış olan olay <em>Past Perfect</em> ile anlatılır; geçmişte sürerken başka bir olayla kesilen eylem <em>Past Continuous</em> kullanır. Dolaylı aktarımda zaman uyumu yapılır. Örnek: <em>She said that pollution had been increasing.</em></p>',
          ornekCevap: true,
        },
        {
          no: '10-11', soru: 'Doğal kaynakları ve nesli tehlikedeki hayvanları korumaya yönelik öneriler yazınız.',
          cevap: '<p><em>We should recycle more, reuse materials, and reduce the use of plastics. We should save freshwater and protect animal habitats.</em> Ülkenizdeki çevre sorunlarına verilecek örnekler öğrenciye göre değişebilir.</p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
