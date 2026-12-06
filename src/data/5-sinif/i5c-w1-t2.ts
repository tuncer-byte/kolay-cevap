import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT2: CevapSayfasi[] = [
  {
    slug: 'sayfa-17-24', sayfalar: Array.from({ length: 8 }, (_, i) => i + 17), guncelleme: G,
    konu: 'Classroom Life',
    giris: 'Sınıf kuralları ve yönergeler, dersler, günlük rutinler, sayılar ve sınıf etkinlikleri.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Classroom rules and routines', sayfa: 18,
      sorular: [
        {
          no: '1-3', soru: 'Sınıf kurallarını ve ders adlarını görsellerle eşleştirip her gruptaki farklı kelimeyi bulunuz.',
          cevap: '<p>Farklı kelimeler: <strong>1) stand, 2) board, 3) ten, 4) give, 5) repeat, 6) twentieth, 7) study.</strong> Kurallar için uygun eylem: <em>Listen to the teacher. Pack your things. Raise your hand. Take notes. Copy from the board. Present your work.</em></p>',
        },
        {
          no: '4-8', soru: 'Fiilleri bulmacada bulunuz; there is/are, sınıf yönergeleri ve kelime kutusundaki sözcükleri kullanınız.',
          cevap: '<p><em>There is</em> tekil isim ve sayılamayan isimlerle, <em>there are</em> çoğul isimlerle kullanılır. Sınıf yönergelerini görsele göre eşleştiriniz. Cümlelerde kelime kutusundaki sınıf eşyası, rol ve rutin ifadeleri bağlama uygun yerleştirilir.</p>',
          ornekCevap: true,
        },
        {
          no: '9-14', soru: 'Have to/has to, nesne zamirleri, sıklık zarfları, saatler ve soru etiketleri alıştırmalarını tamamlayınız.',
          cevap: '<p><em>I/you/we/they have to</em>; <em>he/she/it has to</em> kullanılır. Nesne zamirleri: <em>me, you, him, her, it, us, them</em>. Örnek soru etiketi: <em>We usually wear uniforms, don’t we?</em> Sıklık zarfları çoğunlukla ana fiilden önce gelir: <em>She always takes notes.</em></p>',
        },
        {
          no: '15-19', soru: 'Sınıf rutini metinlerini ve söz varlığı etkinliklerini cevaplayınız.',
          cevap: '<p>Okuma soruları sınıftaki sorumluluklara, ders araçlarına ve öğrencilerin rutinlerine göre yanıtlanır. Doğru/yanlış ifadeleri metne göre düzeltiniz; kelime-anlam eşleştirmelerinde tanımın işaret ettiği sınıf rolü veya etkinliği seçiniz.</p>',
        },
      ],
    }],
  },
];
