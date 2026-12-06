import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const theme1: CevapSayfasi[] = [
  {
    slug: 'sayfa-9-15', sayfalar: Array.from({ length: 7 }, (_, i) => i + 9), guncelleme: G,
    konu: 'School Life: Roles, routines and celebrations',
    giris: 'School Life teması için okul sorumlulukları, günlük rutinler, sıklık zarfları ve okuma etkinliklerinin cevapları.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'School routines and responsibilities', sayfa: 9,
      sorular: [
        { no: '1-4', soru: 'Resim kelimelerini eşleştirip bulmacayı ve cümleleri tamamlayınız.', cevap: '<p>Resimlerdeki kelimeler: <strong>a parade, national anthem, an interview, a speech, an assembly, a flag, a school ceremony, to follow, to pack, to greet</strong> (bir kelime artar).</p><p>Bulmaca: 1) carefully 2) follow 3) leader 4) regularly 5) support 6) pass 7) soon 8) respect 9) manner 10) volunteer. Cümlelerde kesin eşleşmeler: 1) follow 2) regularly 3) pass 4) leader 6) support 7) manner 8) soon 9) volunteer 10) carefully. 5. cümle: <em>I am responsible for my assignments.</em></p>' },
        { no: '5-9', soru: 'Articles, soru kelimeleri, kelime sıralama ve zamir alıştırmalarını tamamlayınız.', cevap: '<p>Articles: a) a b) an c) a d) an e) the f) the g) the h) an i) a j) the.</p><p>Question words: a) When b) Where c) What time d) What e) Who f) Where g) When h) Who i) What j) When k) Where.</p><p>Örnek sıralama: <em>Students usually listen to the teacher carefully. We always celebrate national festivals at school. He never leaves his homework at home.</em></p><p>Subject pronouns: a) She b) We c) It d) They e) it f) You g) I h) They i) He j) you.</p>' },
        { no: '10-15', soru: 'Zamirleri, Hasan’ın okul günü metnini ve sıklık çizelgesini cevaplayınız.', cevap: '<p>Subject pronouns (Activity 8): a) She b) We c) It d) They e) it f) You g) I h) They i) He j) you. Object pronouns (Activity 9): a) us b) me c) him d) her e) it f) you g) them h) me i) him j) us.</p><p>Hasan’ın en sevdiği ders <strong>English</strong>tir. Doğru/yanlış: a) F b) T c) F d) F e) F. Okula gitmeden önce erken kalkar, kahvaltı eder ve hazırlanır. Arkadaşlarıyla konuşup güldüğü için yürümeyi sever. Bazen babası bırakır. Millî marşı pazartesi ve cuma söylerler. Ödevini evde yapar; akşam ailesiyle yemek yer ve kitap okur. Ertesi gün erken kalkacağı için geç yatmaz. Sıklık çizelgesinin sütunları okula yürüme, basketbol oynama, kütüphanede kitap okuma ve okuldan sonra satranç oynamadır; örnek: <em>Kenan always walks to school. He sometimes plays basketball.</em></p>' },
      ],
    }],
  },
  {
    slug: 'sayfa-16', sayfalar: [16], guncelleme: G,
    konu: 'School Life: Theme review',
    giris: 'Birinci temanın dil bilgisi ve kelime değerlendirme soruları.',
    etkinlikler: [{
      tur: 'Review', baslik: 'Theme 1 answer key', sayfa: 16,
      sorular: [
        { no: '1-7', soru: 'Doğru seçeneği işaretleyiniz.', cevap: '<strong>1-c, 2-a, 3-b, 4-c, 5-b, 6-c, 7-c.</strong>' },
      ],
    }],
  },
];
