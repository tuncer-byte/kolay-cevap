import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT13: CevapSayfasi[] = [
  {
    slug: 'sayfa-41-48', sayfalar: Array.from({ length: 8 }, (_, i) => i + 41), guncelleme: G,
    konu: 'Life in the Neighbourhood & City & Social Life',
    giris: 'Şehirdeki kültürel yerler, festivaller, etkinlikler ve ulaşım.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'City places, events and transport', sayfa: 42,
      sorular: [
        {
          no: '1-3', soru: 'Cümleleri anlamlarına göre doğru/yanlış işaretleyiniz; bulmacayı şehir ve etkinlik kelimeleriyle tamamlayınız.',
          cevap: '<p>Doğru/yanlış: <strong>1-F, 2-T, 3-F, 4-T, 5-F.</strong> “Gather” bir araya gelmek, “theatre” oyun izlenen yerdir; heykel bina türü değildir, “romantic” gürültülü anlamına gelmez, “booking” festivalde yemek satın almak değildir. Bulmacada görsellerdeki kültürel yer ve etkinlik adları kullanılır.</p>',
        },
        {
          no: '4-6', soru: 'Varsayımsal durum, dilek/pişmanlık ve kibar öneri bildiren ifadeleri tamamlayınız.',
          cevap: '<p>Örnek varsayım: <em>If I had more time, I would visit the museum.</em> Şimdiki zamana yönelik dilek: <em>I wish I could attend the festival.</em> Kibar öneri: <em>We could take the train to the city centre.</em> Şehir içi ulaşım ve etkinlik sözcükleri bağlama uygun seçilir.</p>',
          ornekCevap: true,
        },
        {
          no: '7-10', soru: 'Şehirdeki yerleri ve ulaşım araçlarını kullanarak cümle kurunuz; diyalog ve okuma sorularını cevaplayınız.',
          cevap: '<p>Örnek: <em>If we had enough time, we would visit the old town. We travelled by underground to the museum.</em> Okuduğunu anlama soruları metindeki yer, etkinlik ve ulaşım bilgilerine göre yanıtlanır.</p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
