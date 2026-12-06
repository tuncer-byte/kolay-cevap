import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT1: CevapSayfasi[] = [
  {
    slug: 'sayfa-9-16', sayfalar: Array.from({ length: 8 }, (_, i) => i + 9), guncelleme: G,
    konu: 'School Life',
    giris: 'Okul kuralları, okuldaki kişiler ve sorumlulukları, okul rutinleri ve özel günler.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'School life practice', sayfa: 10,
      sorular: [
        {
          no: '1-3', soru: 'Fiilleri bulmacada bulunuz; okul çalışanlarını tanımlarıyla ve özel günleri görsellerle eşleştiriniz.',
          cevap: '<p>Bulmacadaki fiiller: <em>arrive, borrow, check, clean, enter, follow, go, help, leave, play, take, stand, turn, use, walk, study</em>. Meslek eşleştirmeleri: <strong>1-g, 2-a, 3-f, 4-e, 5-d, 6-c</strong> (açıkta kalan tanım b). Özel günler: <em>23 April National Sovereignty and Children’s Day; Eid-al Fitr; 19 May Commemoration of Atatürk, Youth and Sports Day; Eid-al Adha.</em></p>',
        },
        {
          no: '4-7', soru: 'Tekil/çoğul isimlerle, okul kuralları ve yönergelerle ilgili alıştırmaları tamamlayınız.',
          cevap: '<p>Kurallarda zorunluluk için <em>must</em>, yasak için <em>can’t / mustn’t</em> kullanılır. Örnek: <em>Students must follow the school rules. You can’t make noise in the library. You mustn’t bully others.</em> Görsel yönergelerinde resme uygun komut seçilir.</p>',
          ornekCevap: true,
        },
        {
          no: '8-11', soru: 'Okul rutinleriyle ilgili olumlu, olumsuz ve soru cümleleri kurunuz.',
          cevap: '<p>Örnekler: <em>Students arrive at school at eight o’clock. We don’t eat in the classroom. Does your school celebrate 23 April?</em> Rutinler geniş zamanla; eylemi yapan belirtilmediğinde edilgen yapı kullanılabilir.</p>',
          ornekCevap: true,
        },
        {
          no: '12-14', soru: 'Okul yaşamı metinlerini okuyup başlık, doğru/yanlış ve metin sorularını cevaplayınız.',
          cevap: '<p>Metin sorularında okul çalışanlarının görevleri, öğrencilerin günlük rutinleri ve kutlamaların tarihleri aranır. Yanlış ifadeler metindeki bilgiyle düzeltilir. Örnek: <em>National Sovereignty and Children’s Day is on 23 April.</em></p>',
        },
      ],
    }],
  },
];
