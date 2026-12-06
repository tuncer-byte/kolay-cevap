import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT7: CevapSayfasi[] = [
  {
    slug: 'sayfa-45-50', sayfalar: [45, 46, 47, 48, 49, 50], guncelleme: G,
    konu: 'Life in Nature: animals and habitats',
    giris: 'Hayvan türleri, yaşam alanları, yetenekleri ve karşılaştırmaları üzerine örnek cevaplar.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Animals in nature', sayfa: 45,
      sorular: [
        {
          no: '1', soru: 'Bir hayvanın yaşadığı yer, besini ve yeteneklerini açıklayınız.',
          cevap: '<em>A sea turtle lives in the ocean and on sandy beaches. It eats sea plants and small animals. It can swim, but it can’t fly.</em>',
          ornekCevap: true,
        },
        {
          no: '2', soru: 'Hayvanları karşılaştırma ve üstünlük sıfatlarıyla anlatınız.',
          cevap: '<em>A dolphin is faster than a turtle. The cheetah is one of the fastest land animals.</em>',
        },
        {
          no: '3', soru: 'Ülkenizde yaşayan özel bir hayvanı tanıtan paragraf yazınız.',
          cevap: '<em>The Anatolian leopard is a wild animal. It lives in mountainous areas. It eats other animals and it can run fast. It is endangered, so we must protect its habitat.</em>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
