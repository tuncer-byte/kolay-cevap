import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT11: CevapSayfasi[] = [
  {
    slug: 'sayfa-47-62', sayfalar: Array.from({ length: 16 }, (_, i) => i + 47), guncelleme: G,
    konu: 'Personal Life & Well-Being',
    giris: 'Vücut bölümleri, hastalıklar ve belirtiler, sağlıklı yaşam ve öneriler.',
    etkinlikler: [{
      tur: 'Coursebook activities', baslik: 'Health, illnesses and advice', sayfa: 50,
      sorular: [
        {
          no: '1-3', soru: 'Vücut bölümlerini ve hastalıkları görsellerle eşleştiriniz; dijital hikâyedeki sağlık önerilerini belirleyiniz.',
          cevap: '<p>Vücut bölümleri: <em>forehead, neck, shoulder, chest, knee, ankle, stomach, tongue</em>. Sağlık önerilerinde dinlenmek, ağır yiyeceklerden kaçınmak, bol su içmek, sakin bir yerde uzanmak ve gerektiğinde doktora başvurmak yer alır.</p>',
          ornekCevap: true,
        },
        {
          no: '4-6', soru: 'Hastalıkları uygun önerilerle eşleştiriniz ve hastalıklar hakkındaki kısa metni cevaplayınız.',
          cevap: '<p>Öneri seçerken hastalık ve belirtiye uygun çözüm bulunur: mide ağrısında dinlenip ağır yiyeceklerden kaçınmak; COVID belirtilerinde evde kalıp test yaptırmak; baş dönmesinde oturup dinlenmek; doktorun önerdiği ilaçları kullanmak. Kendini iyi hissetmeyen kişi için örnek: <em>You should rest and drink plenty of water.</em></p>',
          ornekCevap: true,
        },
        {
          no: '7-9', soru: 'Geçmiş alışkanlıkları, karşılaştırma cümlelerini ve sağlıklı yaşamla ilgili önerileri tamamlayınız.',
          cevap: '<p>Geçmişte artık yapılmayan alışkanlıklar <em>used to + fiil</em> ile anlatılır: <em>People used to drink herbal tea for colds.</em> Karşılaştırma örneği: <em>My temperature is higher than yesterday.</em> Tavsiye vermek için <em>should/shouldn’t</em> kullanılır: <em>You should take breaks and stay active.</em></p>',
        },
        {
          no: '10-11', soru: 'Hastalık, belirti ve sağlıklı yaşam önerileriyle ilgili kısa cevaplar yazınız.',
          cevap: '<p>Örnek: <em>If I have a toothache, I should see a dentist. I should eat healthy food and exercise regularly.</em> Kişisel sağlık önerileri sorunun bağlamına göre değişebilir.</p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
