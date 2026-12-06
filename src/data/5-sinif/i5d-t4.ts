import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT4: CevapSayfasi[] = [
  {
    slug: 'sayfa-69-82', sayfalar: Array.from({ length: 14 }, (_, i) => i + 69), guncelleme: G,
    konu: 'Family Life: jobs, hobbies and actions now',
    giris: 'Aile üyelerinin meslekleri, alışkanlıkları ve o anda yaptıkları etkinlikleri geniş ve şimdiki zamanla karşılaştırıyoruz.',
    etkinlikler: [{
      tur: 'Theme activities', baslik: 'Family life', sayfa: 69,
      sorular: [
        {
          no: '1', soru: 'Aile üyelerinin mesleklerini ve rutinlerini anlatınız.',
          cevap: '<em>My mother is a doctor. She works at a hospital. My father is a teacher and he reads books every evening.</em>',
          ornekCevap: true,
        },
        {
          no: '2', soru: 'Present continuous ile şu anda yapılan işleri ifade ediniz.',
          cevap: '<em>I am doing my homework. My brother is playing a game. They are listening to music.</em> Yapı: <strong>am/is/are + fiil-ing</strong>.',
        },
        {
          no: '3', soru: 'Geniş zaman ile şimdiki zamanı karşılaştırınız.',
          cevap: '<em>She usually walks to work</em> düzenli alışkanlık; <em>She is taking the bus today</em> bugün/şu anda olan geçici durumdur.',
        },
        {
          no: '4', soru: 'Devam eden bir eylem için question tag kullanınız.',
          cevap: '<em>They are watching a film, aren’t they? He isn’t sleeping, is he?</em>',
        },
      ],
    }],
  },
];
