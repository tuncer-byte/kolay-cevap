import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT15: CevapSayfasi[] = [
  {
    slug: 'sayfa-57-64', sayfalar: Array.from({ length: 8 }, (_, i) => i + 57), guncelleme: G,
    konu: 'Life in Nature',
    giris: 'Doğal kaynaklar, çevre sorunları, hayvanlar ve yaşam alanlarının korunması.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Protecting nature and wildlife', sayfa: 58,
      sorular: [
        {
          no: '1-4', soru: 'Farklı kelimeleri bulunuz; doğa cümlelerini kelime kutusuyla tamamlayıp çevre sorunlarını olası etkileriyle eşleştiriniz.',
          cevap: '<p>Farklı kelimeler: <strong>1) rainforest, 2) landslide, 3) rubbish, 4) cheetah.</strong> Boşluklar: <strong>1) whale, 2) recycle, 3) pollution, 4) endangered, 5) rainforest.</strong> Sorun-etki eşleştirmeleri: <strong>Overfishing—loss of marine species; deforestation—less oxygen and loss of animal homes; climate change—melting ice caps and weather changes; pollution—dirty air, water and land.</strong></p>',
        },
        {
          no: '5-7', soru: 'Olumlu/olumsuz çevre davranışlarını sınıflandırıp doğal kaynaklar ve hayvanlar hakkında öneriler yazınız.',
          cevap: '<p>Olumlu eylemler: <em>recycle, protect, reuse, raise awareness</em>. Olumsuz eylemler: <em>hunt, pollute, cut down, overfish</em>. Örnek: <em>We should recycle more because it reduces rubbish. A cheetah is endangered because its habitat is shrinking. I can protect nature by saving water.</em></p>',
          ornekCevap: true,
        },
        {
          no: '8-10', soru: 'Miktar bildiren ifadeleri ve geçmişte tamamlanmış/sürmekte olan olayları kullanarak cümleleri tamamlayınız.',
          cevap: '<p>Sayılabilen isimlerle <em>many/few</em>, sayılamayanlarla <em>much/little</em> kullanılır. Geçmişte başka bir olaydan önce tamamlanan eylem <em>Past Perfect</em> ile; devam eden eylem <em>Past Continuous</em> ile anlatılır.</p>',
        },
      ],
    }],
  },
];
