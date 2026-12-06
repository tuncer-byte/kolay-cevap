import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarU7: CevapSayfasi[] = [
  {
    slug: 'sayfa-137-160', sayfalar: Array.from({ length: 24 }, (_, i) => i + 137), guncelleme: G,
    konu: 'Evsel atıklar ve geri dönüşüm',
    giris: 'Atıkları türlerine göre ayırma, geri dönüşüm ve sürdürülebilir yaşam alışkanlıkları için örnek cevaplar.',
    etkinlikler: [{
      tur: 'Ünite etkinlikleri', baslik: 'Sürdürülebilir yaşam', sayfa: 137,
      sorular: [
        {
          no: '1', soru: 'Evsel atıklara ve uygun sınıflandırmalarına örnek veriniz.',
          cevap: 'Kâğıt ve karton, cam, metal ve uygun plastik ambalajlar geri dönüşüm için ayrılabilir. Yemek artıkları organik atık; pil ve bazı elektronik eşyalar ise özel toplama noktalarına verilmesi gereken atıklardır.',
        },
        {
          no: '2', soru: 'Geri dönüşümün çevreye ve kaynaklara katkısını açıklayınız.',
          cevap: 'Kullanılmış malzemelerin yeniden üretime katılması ham madde ihtiyacını ve çöpe giden atık miktarını azaltır. Enerji ve doğal kaynak tasarrufuna katkı sağlayabilir.',
        },
        {
          no: '3', soru: 'Atık yönetiminde azaltma, yeniden kullanma ve geri dönüşüme örnek veriniz.',
          cevap: 'Tek kullanımlık ürünleri azaltmak, sağlam bir eşyayı yeniden kullanmak ve ambalajı uygun kutuda toplamak bu üç yaklaşıma örnektir. Öncelik, mümkün olduğunda atık oluşmasını azaltmaktır.',
        },
        {
          no: '4', soru: 'Okulda geri dönüşümü artırmak için uygulanabilir bir öneri yazınız.',
          cevap: 'Sınıflara etiketli ayrıştırma kutuları koyup öğrencilerin kullanımını takip edebiliriz. Toplanan miktarları düzenli kaydeder, yanlış kutuya atılanları azaltmak için bilgilendirici afiş hazırlarız.',
          ornekCevap: true,
        },
        {
          no: '5', soru: 'Atık pil ve elektronik eşyalar neden normal çöpe atılmamalıdır?',
          cevap: 'Bu ürünlerde çevreye ve canlılara zarar verebilecek maddeler bulunabilir. Yetkili toplama noktalarına verilerek güvenli biçimde işlenmeleri gerekir.',
        },
      ],
    }],
  },
];
