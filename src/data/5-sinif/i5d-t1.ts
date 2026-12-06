import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT1: CevapSayfasi[] = [
  {
    slug: 'sayfa-15-26', sayfalar: Array.from({ length: 12 }, (_, i) => i + 15), guncelleme: G,
    konu: 'Revision: routines, preferences and descriptions',
    giris: 'Tekrar çalışmalarında geniş zaman, like/love + -ing, geçmiş durumlar, could ve kişisel özellikleri anlatma örnekleri.',
    etkinlikler: [{
      tur: 'Revision', baslik: 'Language review', sayfa: 15,
      sorular: [
        {
          no: '1', soru: 'Günlük rutinleri geniş zamanda olumlu cümlelerle yazınız.',
          cevap: '<em>I get up at seven. She goes to school by bus. We have lunch at school.</em> He/She/It öznelerinde fiile genellikle <strong>-s/-es</strong> eklenir.',
        },
        {
          no: '2', soru: 'Beğeni ve ilgi alanlarını like/love + -ing ile anlatınız.',
          cevap: '<em>I like reading stories. My sister loves drawing pictures.</em> Like veya love sonrasında eylem <strong>-ing</strong> eki alır.',
        },
        {
          no: '3', soru: 'Geçmişteki bir yeteneği could ile ifade ediniz.',
          cevap: '<em>When I was six, I could ride a bike, but I couldn’t swim.</em> Could tüm öznelerle aynı biçimde kullanılır.',
        },
        {
          no: '4', soru: 'Bir kişinin görünüşünü ve kıyafet tercihini tanıtan kısa bir örnek yazınız.',
          cevap: '<em>My friend has short brown hair. She usually wears comfortable clothes. She likes wearing trainers.</em>',
          ornekCevap: true,
        },
      ],
    }],
  },
  {
    slug: 'sayfa-27-40', sayfalar: Array.from({ length: 14 }, (_, i) => i + 27), guncelleme: G,
    konu: 'School Life: school rules and clubs',
    giris: 'Okul yaşamı, okul kuralları, kulüpler ve kutlamalar için articles, geniş zaman ve emir cümlelerini örnekliyoruz.',
    etkinlikler: [{
      tur: 'Theme activities', baslik: 'School life', sayfa: 27,
      sorular: [
        {
          no: '1', soru: 'A, an ve the artikellerinin kullanımını örnekleyiniz.',
          cevap: '<em>a classroom</em> (ünsüz sesle başlayan tekil isim), <em>an English lesson</em> (ünlü sesle başlayan tekil isim), <em>the library</em> (söz edilen/belirli yer).',
        },
        {
          no: '2', soru: 'Okul kulübü tercihlerinizi geniş zamanla anlatınız.',
          cevap: '<em>I like the music club because I enjoy singing. My friend prefers the science club.</em> He/She/It ile fiile -s gelir: <em>She joins the art club.</em>',
          ornekCevap: true,
        },
        {
          no: '3', soru: 'Okul kurallarını olumlu ve olumsuz emirlerle yazınız.',
          cevap: '<em>Listen to your teacher. Be kind to your classmates. Don’t run in the corridor. Don’t use your phone during the lesson.</em>',
        },
        {
          no: '4', soru: 'Yasak ve zorunluluk bildiren okul kurallarını tamamlayınız.',
          cevap: '<em>You mustn’t run in the classroom. You can’t use a phone during the exam. You must bring your notebook.</em> Mustn’t/can’t yasak, must ise zorunluluk bildirir.',
        },
      ],
    }],
  },
];
