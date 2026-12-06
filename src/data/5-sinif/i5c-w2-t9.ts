import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT9: CevapSayfasi[] = [
  {
    slug: 'sayfa-9-16', sayfalar: Array.from({ length: 8 }, (_, i) => i + 9), guncelleme: G,
    konu: 'School Life & Education',
    giris: 'Farklı ülkelerdeki okullar, okul kulüpleri ve ders dışı etkinlikler.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Schools and extracurricular activities', sayfa: 10,
      sorular: [
        {
          no: '1-3', soru: 'Kelimeleri tanımlarıyla eşleştiriniz; cümleleri tamamlayıp karışık harfleri düzeltiniz.',
          cevap: '<p>Tanım eşleştirmeleri: <strong>1-c, 2-f, 3-a, 4-d, 5-b</strong> (e artan tanımdır). Cümleler: <em>vocational school; graduate; research; facilities; year; diploma; university.</em> Karışık kelimeler: <em>lower secondary school, extracurricular, vocational school, college, register, university.</em></p>',
        },
        {
          no: '4-6', soru: 'Kelimeleri okul imkânları, etkinlikleri ve dersler kategorilerine yerleştiriniz; edilgen cümleleri ve soru etiketlerini tamamlayınız.',
          cevap: '<p>Okul imkânları: <em>cafeteria, courtyard, gym, conference room, teacher’s room, swimming pool, seminar room</em>. Etkinlikler: <em>classwork, exam, quiz, lecture, project, group work</em>. Dersler: <em>IT, physics, maths, geography, history, chemistry</em>. Edilgen yapıda eylemi yapan değil, etkilenen vurgulanır: <em>Students are given certificates.</em></p>',
          ornekCevap: true,
        },
        {
          no: '7-9', soru: 'Farklı ülkelerdeki okul sistemleri ve kulüplerle ilgili okuma metinlerini cevaplayınız.',
          cevap: '<p>Metinlerde okul türleri, eğitim programları, kulüpler ve ders dışı etkinlikler karşılaştırılır. Bilgi sorularında ülke, okul türü ve öğrencilerin katıldığı etkinlikler metne göre eşleştirilir; yanlış cümleler metindeki bilgiyle düzeltilir.</p>',
        },
        {
          no: '10-11', soru: 'Okul yaşamı ve katıldığınız bir kulüp hakkında kısa paragraf yazınız.',
          cevap: '<p>Örnek: <em>Our school has a science club and a swimming pool. I have registered for the art club. Students are encouraged to join extracurricular activities.</em></p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
