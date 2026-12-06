import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const theme4: CevapSayfasi[] = [
  {
    slug: 'sayfa-33-39', sayfalar: Array.from({ length: 7 }, (_, i) => i + 33), guncelleme: G,
    konu: 'Family Life: Jobs, homes and future arrangements',
    giris: 'Aile üyeleri, meslekler, ev yaşamı ve gelecek planlarıyla ilgili çalışma kitabı cevapları.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Jobs and family plans', sayfa: 33,
      sorular: [
        { no: '1-9', soru: 'Meslekleri, iş yerlerini ve meslek rutinlerini sınıflandırıp etkinlikleri tamamlayınız.', cevap: '<p>Jobs: <strong>a lawyer, a cook, a painter, a journalist, an author, an employer, a boss</strong>. Job routines: <strong>to paint, to report, to employ, to write, to cook</strong>. Job places: <strong>a factory, a restaurant, an office, a company</strong>.</p><p>Odd one out: a) a report b) employ c) a factory d) earn e) a detective f) an apartment g) a refrigerator h) strict i) an assistant j) a soldier. Kelime bulmacasından örnekler: <strong>soldier, employ, earn, strict</strong>. Cümleler: a) report b) factory c) apartment d) soldier e) refrigerator.</p>' },
        { no: '10-13', soru: 'Diyalog ve bilet bilgilerine göre gelecek planlarını yazınız.', cevap: 'Haz­an <strong>wants</strong> to be a designer; she <strong>is meeting</strong> her father’s friend next week. The opening ceremony <strong>starts</strong> at 11 next Saturday. Arzu <strong>does</strong> want to be an author; she <strong>is visiting</strong> the book festival and <strong>is attending</strong> a talk. Saatli biletlerde kalkış/başlangıç saati ticket üzerindeki saatle yazılır; örnek: <em>The plane leaves at 8:00.</em>' },
        { no: '14-20', soru: 'Bağlaçları, dönüşlü zamirleri ve Hakan’ın ailesinin yapılacaklar listesini tamamlayınız.', cevap: '<p>Örnek birleştirme: <em>I will wait for you outside while you are in the meeting. When my grandpa is in the garden, we are designing our apartment. Where are you staying when you are in London?</em> Reflexives: a) herself b) themselves c) myself d) itself e) ourselves f) himself.</p><p>To-do list: (1) <strong>designing the party room</strong> (2) <strong>buying drinks and food</strong> (3) <strong>cooking delicious meals</strong> (4) <strong>organising the presents</strong>. Jobs: reporter, pilot, manager, cooks, designer. Hakan’ın ailesi yeni işleri ve yeni dairelerini kutluyor; teyzesinin işi gelecek hafta başlıyor; uçak 9:20 p.m.’de kalkıyor; babası market yöneticisi; büyükanne ve büyükbabası restoranda çalışıyor.' },
      ],
    }],
  },
  {
    slug: 'sayfa-40', sayfalar: [40], guncelleme: G,
    konu: 'Family Life: Theme review',
    giris: 'Dördüncü temanın gelecek planları ve zaman bağlaçları değerlendirme cevapları.',
    etkinlikler: [{
      tur: 'Review', baslik: 'Theme 4 answer key', sayfa: 40,
      sorular: [
        { no: '1-7', soru: 'Doğru seçeneği işaretleyiniz.', cevap: '<strong>1-c, 2-b, 3-a, 4-b, 5-a, 6-c, 7-a.</strong>' },
      ],
    }],
  },
];
