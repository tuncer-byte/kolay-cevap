import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT2: CevapSayfasi[] = [
  {
    slug: 'sayfa-43-58', sayfalar: Array.from({ length: 16 }, (_, i) => i + 43), guncelleme: G,
    konu: 'Classroom Life',
    giris: 'Sınıf kuralları ve yönergeler, günlük ve ders çalışma rutinleri, sınıf etkinlikleri ve sayılar.',
    etkinlikler: [{
      tur: 'Coursebook activities', baslik: 'Classroom instructions and study routines', sayfa: 46,
      sorular: [
        {
          no: '1-3', soru: 'Dijital hikâyenin ana konularını; sınıf kurallarını, sorumlulukları ve rutinleri belirleyiniz.',
          cevap: '<p>Hikâye sınıf yaşamı ve sınıf teknolojileri hakkındadır. Öğrenciler sınıf eşyalarına özen göstermeli ve sınıfı düzenli tutmalıdır. Grup çalışmalarında bir öğrenci grup sözcüsü olur; sunum sırasında not alınır ve soru sorulur. Örnek: <em>We have to take care of the classroom objects.</em></p>',
        },
        {
          no: '4-6', soru: 'Sınıf eşyalarını ve yönergeleri eşleştiriniz; verilen kelimeleri doğru sıraya koyup emir cümleleri oluşturunuz.',
          cevap: '<p>Komutlar: <em>Look at the screen, please. Listen carefully, please. Talk with your peers, please. Sit down, please. Write this, please. Check your answers, please.</em> Sınıf kurallarında <em>have to</em> zorunluluk, <em>can</em> izin/yetenek, <em>don’t</em> olumsuz komut bildirir.</p>',
        },
        {
          no: '7-9', soru: 'Zaman, sıklık bildiren ifadeler, sınıf sorumlulukları ve zamirlerle ilgili alıştırmaları tamamlayınız.',
          cevap: '<p>Saat sorularında <em>What time does ...?</em>, sıklık sorularında <em>How often ...?</em> kullanılır. Örnek: <em>The robotic coding lesson starts at ten o’clock.</em> Tekil isimlerin yerine <em>it</em>, çoğul isimlerin yerine <em>them</em> gelir; insanları nesne olarak belirtirken <em>him/her/us</em> kullanılır. Sıklık zarfları çoğunlukla ana fiilden önce gelir: <em>We usually wear uniforms.</em></p>',
          ornekCevap: true,
        },
        {
          no: '10-11', soru: 'Ders çalışma ve sınıf alışkanlıklarıyla ilgili tekrar, sayı ve kişisel rutin etkinliklerini cevaplayınız.',
          cevap: '<p>Kitaptaki örnek cümle: <em>We usually wear uniforms, don’t we?</em> Benzer soru etiketleri: <em>You listen to your teacher, don’t you?</em> ve <em>She never takes notes, does she?</em> Kişisel rutin cevapları öğrencinin günlük programına göre değişir.</p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
