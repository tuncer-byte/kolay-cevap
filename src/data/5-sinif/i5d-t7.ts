import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT7: CevapSayfasi[] = [
  {
    slug: 'sayfa-111-124', sayfalar: Array.from({ length: 14 }, (_, i) => i + 111), guncelleme: G,
    konu: 'Life in Nature: animals and habitats',
    giris: 'Hayvanların özelliklerini, yapabildiklerini ve yaşam alanlarını can, must ve karşılaştırma yapılarıyla açıklıyoruz.',
    etkinlikler: [{
      tur: 'Theme activities', baslik: 'Animals and habitats', sayfa: 111,
      sorular: [
        {
          no: '1', soru: 'Bir hayvanın yeteneklerini can/can’t ile anlatınız.',
          cevap: '<em>A bird can fly. A fish can swim, but it can’t walk on land.</em>',
        },
        {
          no: '2', soru: 'Bir hayvanın yaşadığı yeri where ile sorup cevaplayınız.',
          cevap: '<em>Where does a penguin live? It lives in cold regions and near the sea.</em>',
        },
        {
          no: '3', soru: 'Hayvanları karşılaştırma ve üstünlük sıfatlarıyla anlatınız.',
          cevap: '<em>An elephant is bigger than a deer. The cheetah is one of the fastest land animals.</em> Kısa sıfatlarda karşılaştırma için -er, üstünlük için the + -est kullanılır.',
        },
        {
          no: '4', soru: 'Hayvanat bahçesi veya doğal alanlarda uyulması gereken kuralları must ile yazınız.',
          cevap: '<em>We must keep the area clean. We mustn’t feed wild animals. We must follow the signs.</em>',
        },
      ],
    }],
  },
];
