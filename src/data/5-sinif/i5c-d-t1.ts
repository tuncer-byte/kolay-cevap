import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT1: CevapSayfasi[] = [
  {
    slug: 'sayfa-27-42', sayfalar: Array.from({ length: 16 }, (_, i) => i + 27), guncelleme: G,
    konu: 'School Life',
    giris: 'Okul kuralları, okuldaki kişiler ve sorumluluklar, okul rutinleri ve millî bayramlar.',
    etkinlikler: [{
      tur: 'Coursebook activities', baslik: 'School rules and routines', sayfa: 30,
      sorular: [
        {
          no: '1-3', soru: 'Dijital hikâyeyi dinleyip konularını ve okulda çalışan kişilerin görevlerini belirleyiniz.',
          cevap: '<p>Hikâyede okul kuralları, okuldaki kişiler ve sorumluluklar, okul rutinleri ile millî bayram kutlamaları anlatılır. Örnek görevler: <em>A librarian helps students find books. A headteacher manages the school. A cleaner keeps the school clean.</em></p>',
          ornekCevap: true,
        },
        {
          no: '4-6', soru: 'Okul kuralları ve izin isteme/komut cümleleri etkinliklerini tamamlayınız.',
          cevap: '<p>Kuralları anlatırken <em>must / mustn’t</em>, izin isterken <em>Can I ...?</em> kullanılır. Örnekler: <em>You must follow the instructions. You mustn’t chew gum in class. Can I join the school club?</em> Sınıf komutları: <em>Look at the screen, please. Listen carefully, please. Talk with your peers, please. Sit down, please. Write this, please. Check your answers, please.</em></p>',
          ornekCevap: true,
        },
        {
          no: '7-8', soru: 'Sarah’nın kendini tanıttığı metni ve Zeynep ile Ceren’in okul rutinleri hakkındaki e-postaları cevaplayınız.',
          cevap: '<p><strong>Sarah:</strong> 1-b (short and thin), 2-a (kind and friendly), 3-a (a coat, boots, and gloves), 4-b (make a snowman), 5-b (a dress, sandals, and sunglasses).</p><p><strong>E-postalar:</strong> National Sovereignty and Children’s Day 23 April’dedir; çocuklar oyun oynar ve gösteriler yapar. Ceren İstanbul’da yaşar. Zeynep öğle yemeğinde kantine gider. Ceren ve arkadaşları 19 Mayıs’ta Atatürk’ü Anma, Gençlik ve Spor Bayramı’nı kutlar.</p>',
        },
        {
          no: '9-10', soru: 'Farklı ülkelerdeki kuralları okuyup ülke ve kural eşleştirmelerini yapınız; 29 Ekim Cumhuriyet Bayramı hikâyesini cevaplayınız.',
          cevap: '<p>Metindeki kurallar: Kanada’nın Oshawa kentinde ağaçlara tırmanılmaz veya eşya bağlanmaz; İtalya’da tarihî yerlerin yakınında yemek yenmez ve güvercinler beslenmez; Yunanistan’daki antik kentlerde yüksek topuklu ayakkabı giyilmez; Singapur’da halka açık yerlerde sakız çiğnenmez; Tayland’da tapınaklarda şort veya parmak arası terlik giyilmez.</p><p>Hikâyede öğrenciler 29 Ekim Cumhuriyet Bayramı kutlamasını planlar. Komite haftada üç kez toplanır; bir sonraki toplantı çarşambadır. Öğrenciler o zamana kadar şiir ve şarkı aramalı, farklı etkinlik fikirleri hazırlamalıdır.</p>',
        },
      ],
    }],
  },
];
