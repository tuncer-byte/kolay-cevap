import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT11: CevapSayfasi[] = [
  {
    slug: 'sayfa-25-32', sayfalar: Array.from({ length: 8 }, (_, i) => i + 25), guncelleme: G,
    konu: 'Personal Life & Well-Being',
    giris: 'Vücut bölümleri, hastalıklar, sağlık alışkanlıkları ve tavsiye verme.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Illnesses and keeping healthy', sayfa: 26,
      sorular: [
        {
          no: '1-3', soru: 'Vücut bölümlerini görsellerle eşleştiriniz; farklı kelimeleri ve hastalıkları bulunuz.',
          cevap: '<p>Farklı kelimeler: <strong>1) COVID-19, 2) hand, 3) lips, 4) treatment, 5) happiness, 6) support, 7) backache, 8) work out.</strong> Hastalık adları görsellere göre eşleştirilir: <em>the flu, cough, headache, stomach ache, sore throat</em> ve diğer verilen seçenekler.</p>',
        },
        {
          no: '4-6', soru: 'Sağlıklı yaşam, geçmiş alışkanlıklar ve karşılaştırma cümlelerini tamamlayınız.',
          cevap: '<p>Geçmişte artık yapılmayan alışkanlık: <em>People used to ...</em> Geçmiş edilgen yapı: <em>The patient was examined by the doctor.</em> Karşılaştırma örneği: <em>Yesterday I felt worse than today.</em> Sağlıkla ilgili tavsiye <em>should/shouldn’t</em> ile verilir.</p>',
          ornekCevap: true,
        },
        {
          no: '7-9', soru: 'Hastalıkları belirtilerle eşleştirip uygun önerileri yazınız.',
          cevap: '<p>Örnek öneriler: <em>If you have the flu, you should rest. If you have a stomach ache, you should avoid heavy food. You should see a doctor if you feel very sick.</em> Belirtiler ve hastalık eşleştirmeleri sayfadaki görsellere göre yapılır.</p>',
          ornekCevap: true,
        },
        {
          no: '10-11', soru: 'Sağlık sorunları ve iyi olma hâli üzerine metin sorularını cevaplayınız.',
          cevap: '<p>Okuma sorularında hastalık, tedavi ve sağlıklı alışkanlıklara ilişkin bilgiler metinden bulunur. Öneri örneği: <em>We should exercise regularly and take breaks from screens.</em></p>',
        },
      ],
    }],
  },
];
