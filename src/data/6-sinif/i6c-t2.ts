import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const theme2: CevapSayfasi[] = [
  {
    slug: 'sayfa-17-23', sayfalar: Array.from({ length: 7 }, (_, i) => i + 17), guncelleme: G,
    konu: 'Classroom Life: Activities, numbers and routines',
    giris: 'Classroom Life teması için sınıf etkinlikleri, sayılar, şimdiki zaman ve çalışma rutinleri cevapları.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Classroom actions and present continuous', sayfa: 17,
      sorular: [
        { no: '1-8', soru: 'Sınıf etkinlikleri, metin, kelime bulmacası ve sayı adlarını tamamlayınız.', cevap: '<p>Resim kelimeleri: <strong>to recycle, learning activities, to brush, to remember, to mark, to rest, ordinal numbers, a diary, to count numbers, to read silently</strong> (bir kelime artar). Activity 3: 1) classroom 2) pairs 3) together 4) aloud 5) writing 6) learning 7) regular.</p><p>Kelime bulmacası: <strong>creative, level, focus, search, rest, review, revise, repeat, continue, habit, remember</strong>. Sayılar: 150 <strong>one hundred and fifty</strong>, 200 <strong>two hundred</strong>, 250 <strong>two hundred and fifty</strong>, 300 <strong>three hundred</strong>, 350 <strong>three hundred and fifty</strong>, 400 <strong>four hundred</strong>, 450 <strong>four hundred and fifty</strong>, 500 <strong>five hundred</strong>. Sıra sayıları: first, second, third, fourth, fifth, sixth, seventh, eighth, ninth.' },
        { no: '9-12', soru: 'Şimdiki zaman cümlelerini, soru eklerini ve kısa cevapları tamamlayınız.', cevap: '<p>a) usually <strong>read</strong>; today <strong>am reading</strong> b) usually <strong>work</strong>; today <strong>are working</strong> c) <strong>am not doing</strong> d) <strong>are not continuing</strong> e) <strong>is not resting</strong>.</p><p>Questions: a) Are you searching for your task now? b) Is he reading silently? c) How often do they review lessons? d) Is Sally counting her pencils now? e) How often do you write your diary?</p><p>Short answers kişisel duruma göre Yes/No + özne + yardımcı fiille verilir; örnek: <em>Yes, I am. / No, she isn’t.</em></p>' },
        { no: '14-21', soru: 'Merve’nin sınıf etkinliklerini ve günlük rutin metnini cevaplayınız.', cevap: 'Merve her gün okula yürür; günde altı dersi vardır. Sınıf yönergelerini dikkatle izler, derslerden sonra sıralarını toplar, bazen ikili veya grup çalışması yapar, metinleri sessiz ya da sesli okur. Genellikle ikili çalıştığı notları bugün beş kişilik grupta çalışmaktadır. Metinde bulunanlar: <strong>a, c, d, f, g, i</strong>. Possessives: a) my b) her c) their d) your e) its f) our g) his h) your. Question tags: a) aren’t you? b) isn’t she? c) don’t they? d) doesn’t he?' },
      ],
    }],
  },
  {
    slug: 'sayfa-24', sayfalar: [24], guncelleme: G,
    konu: 'Classroom Life: Theme review',
    giris: 'İkinci temanın şimdiki zaman, alışkanlık ve soru eki değerlendirme cevapları.',
    etkinlikler: [{
      tur: 'Review', baslik: 'Theme 2 answer key', sayfa: 24,
      sorular: [
        { no: '1-7', soru: 'Doğru seçeneği işaretleyiniz.', cevap: '<strong>1-a, 2-b, 3-c, 4-b, 5-c, 6-a, 7-b.</strong>' },
      ],
    }],
  },
];
