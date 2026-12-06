import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT4: CevapSayfasi[] = [
  {
    slug: 'sayfa-75-90', sayfalar: Array.from({ length: 16 }, (_, i) => i + 75), guncelleme: G,
    konu: 'Family Life',
    giris: 'Aile üyeleri, meslekler ve iş rutinleri, iş yerleri, ev türleri ve gelecek planları.',
    etkinlikler: [{
      tur: 'Coursebook activities', baslik: 'Family members, jobs and future plans', sayfa: 78,
      sorular: [
        {
          no: '1-3', soru: 'Dijital hikâyedeki aile üyelerinin mesleklerini, çalışma rutinlerini ve iş yerlerini eşleştiriniz.',
          cevap: '<p>İş ve iş yeri örnekleri: <em>A receptionist works at a hotel. A nurse works at a hospital. A musician works in a music studio. A pilot flies planes. A farmer works on a farm.</em> Meslekleri tanımlarken <em>What does he/she do?</em>, iş yerini sorarken <em>Where does he/she work?</em> kullanılır.</p>',
          ornekCevap: true,
        },
        {
          no: '4-6', soru: 'Aile bireylerinin günlük rutinleri ve farklı ev türleri hakkındaki metinleri cevaplayınız.',
          cevap: '<p>Ev türleri arasında <em>caravan, bungalow, cave house</em> ve <em>skyscraper</em> bulunur. Okuma metnindeki Maya ailesi bir dairede yaşamaktan sıkılmıştır; yeni evlerinde Maya için ders çalışma ve dinlenme odası, babası için bahçede bir alan, ikiz kardeşi için bodrumda oyun odası planlanır. Metindeki plan ve oda eşleştirmeleri bu bilgilere göre yapılır.</p>',
        },
        {
          no: '7-9', soru: 'Gelecek zaman, plan ve niyet bildiren cümleleri; aile planları hakkındaki e-posta ve konuşmaları tamamlayınız.',
          cevap: '<p>Planlanmış eylem için <em>be going to</em>, tahmin, söz veya anlık karar için <em>will</em> kullanılır. Örnek: <em>Maya is going to design a room. Her family will move into the new house next month.</em> Zaman bağlaçlarında <em>when</em> ve <em>before</em> ile gelecek anlamı verilse de yan cümlede geniş zaman kullanılır.</p>',
          ornekCevap: true,
        },
        {
          no: '10-11', soru: 'Kişisel aile ve gelecek planı etkinliklerini tamamlayınız.',
          cevap: '<p>Örnek: <em>My mother is a teacher. She works at a school. We are going to visit my grandparents this weekend.</em> Açık uçlu aile tanıtımı ve oda tasarımı cevapları öğrenciye göre değişir.</p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
