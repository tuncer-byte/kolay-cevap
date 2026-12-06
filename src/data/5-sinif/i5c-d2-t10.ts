import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT10: CevapSayfasi[] = [
  {
    slug: 'sayfa-31-46', sayfalar: Array.from({ length: 16 }, (_, i) => i + 31), guncelleme: G,
    konu: 'Classroom Life & Learning',
    giris: 'Sınıftaki teknolojik araçlar, öğrenme etkinlikleri ve kardinal/sıra sayıları.',
    etkinlikler: [{
      tur: 'Coursebook activities', baslik: 'Classroom technology and learning', sayfa: 34,
      sorular: [
        {
          no: '1-3', soru: 'Dijital hikâyedeki sınıf araçlarını ve öğrenme etkinliklerini gruplandırınız.',
          cevap: '<p>Teknolojik araçlar: <em>a laptop, a printer, a server, a screen, a website, a webcam, a connection</em>. Öğrenme etkinlikleri arasında assignment, pair work, brainstorming, discussion, group work, role-play ve question-answer session bulunur. Sınıftaki etkinlik ve kullanılan araçlar görsellere göre eşleştirilir.</p>',
        },
        {
          no: '4-6', soru: 'Dijital oyunun yönergelerini sıralayınız; kardinal ve sıra sayılarını doğru kullanınız.',
          cevap: '<p>Öğrenciler önce bilgisayarlarını açıp internete bağlanır, sonra akıllı tahtadaki web sitesine erişir ve dijital oyuna katılır. İkinci görevde kardinal ve sıra sayısı içeren bir cümle bulunur. Örnek: <em>There are three laptops. This is the first task.</em></p>',
          ornekCevap: true,
        },
        {
          no: '7-9', soru: 'Sınıf sunumu ve öğrenme etkinlikleri metinlerini cevaplayınız.',
          cevap: '<p>Metinlerde öğrenciler sınıfta dijital araçları kullanarak grup çalışması yapar; bilgisayar sorunu yaşayan öğrenciye yardım edilir. Gelecekte yapılacak işi veya işten etkilenen nesneyi vurgularken gelecek zaman edilgen kullanılır: <em>The presentation will be prepared by the group.</em></p>',
        },
        {
          no: '10-11', soru: 'Sınıf teknolojileri ve öğrenme tercihleri hakkında kısa örnekler yazınız.',
          cevap: '<p>Örnek: <em>We use a laptop and a smartboard in our classroom. Group work will be organised for the next lesson.</em> Kişisel cevaplar sınıfın kullandığı araçlara göre değişir.</p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
