import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const theme8: CevapSayfasi[] = [
  {
    slug: 'sayfa-65-71', sayfalar: Array.from({ length: 7 }, (_, i) => i + 65), guncelleme: G,
    konu: 'Life in the Universe & Future: Plans and predictions',
    giris: 'Gelecek planları, tahminler ve gelecek zaman soru ekleri için çalışma kitabı cevapları.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Future plans and predictions', sayfa: 65,
      sorular: [
        { no: '14-19', soru: '“Our Future World” metnini ve gelecek tahminlerini cevaplayınız.', cevap: '14) <strong>c. possible life on Earth in the future</strong>. Doğru/yanlış: a) T b) F c) F d) F e) F f) T g) T. Activity 16 kelimeleri: 1) alive 2) purpose 3) possibility 4) exist 5) source 6) invent 7) population 8) knowledge 9) visible 10) experience. Gelecek hakkındaki kişisel yazı örneği: <em>I think technology will improve our lives. Scientists are going to invent clean energy machines. We must protect the Earth for future generations.</em>', ornekCevap: true },
        { no: '1-13', soru: 'Gelecek planları ve tahminleri “be going to” ve “will” ile ifade ediniz.', cevap: '<p>Örnek: <em>I am going to study English tonight. They are going to visit the science centre. My father is going to save money for a car.</em></p><p>Anlık karar ve tahmin: <em>I’m cold. I will put on my jacket. I think she will like the present. One day, I will speak English fluently.</em> Gelecek zaman soru eklerinde olumlu cümleye olumsuz ek, olumsuz cümleye olumlu ek gelir.</p>' },
        { no: '20', soru: 'Gelecek zaman cümlelerini ve question tag seçeneklerini tamamlayınız.', cevap: '1) is going to 2) am going to 3) are going to 4) will 5) will 6) will 7) won’t you? 8) isn’t it? 9) will they?' },
      ],
    }],
  },
  {
    slug: 'sayfa-72', sayfalar: [72], guncelleme: G,
    konu: 'Life in the Universe & Future: Theme review',
    giris: 'Sekizinci temanın gelecek zaman ve soru eki değerlendirme cevapları.',
    etkinlikler: [{
      tur: 'Review', baslik: 'Theme 8 answer key', sayfa: 72,
      sorular: [
        { no: '1-9', soru: 'Doğru seçeneği işaretleyiniz.', cevap: '<strong>1-a, 2-c, 3-b, 4-b, 5-a, 6-c, 7-c, 8-b, 9-a.</strong>' },
      ],
    }],
  },
];
