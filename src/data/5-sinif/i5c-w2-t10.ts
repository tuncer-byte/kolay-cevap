import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT10: CevapSayfasi[] = [
  {
    slug: 'sayfa-17-24', sayfalar: Array.from({ length: 8 }, (_, i) => i + 17), guncelleme: G,
    konu: 'Classroom Life & Learning',
    giris: 'Sınıf teknolojileri, öğrenme etkinlikleri ve kardinal/sıra sayıları.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Technology and learning activities', sayfa: 18,
      sorular: [
        {
          no: '1-3', soru: 'Teknolojik sınıf araçlarını görsellerle eşleştiriniz; fiilleri uygun isimlerle birleştirip metni tamamlayınız.',
          cevap: '<p>Araçlar: <em>laptop, printer, smartphone, screen, webcam, keyboard, headset</em>. Fiil-isim eşleştirmeleri: <strong>download a file; label a document; switch on a PC; connect Wi-Fi; visit a homepage</strong> (artan seçenek: a screen). Metin: <em>pair work; brainstorming; compared; guessed; solve; shared.</em></p>',
        },
        {
          no: '4-6', soru: 'Sınıf kelime zincirindeki sözcükleri bulunuz; gelecek zaman edilgen cümlelerini ve kardinal/sıra sayılarını tamamlayınız.',
          cevap: '<p>Gelecekte yapılacak işin alıcısını vurgularken <em>will be + past participle</em> kullanılır: <em>The task will be completed by the students.</em> Kardinal sayılar miktarı, sıra sayıları sıralamayı anlatır: <em>three laptops; the first activity.</em></p>',
          ornekCevap: true,
        },
        {
          no: '7-9', soru: 'Öğrenme etkinlikleri, grup çalışması ve teknolojik araçlarla ilgili okuma sorularını cevaplayınız.',
          cevap: '<p>Öğrenciler çevre dostu bir ürün için fikir üretir, benzer ürünleri karşılaştırır, sorunu çözer ve fikirlerini sınıfla paylaşır. Bilgisayar ve akıllı tahta gibi araçlar grup çalışması ve sunumları destekler.</p>',
        },
        {
          no: '10-11', soru: 'Kendi sınıfınızda kullandığınız araçlar ve öğrenme etkinlikleri hakkında cümleler yazınız.',
          cevap: '<p>Örnek: <em>A laptop will be used for our group project. The answers will be shared with the class.</em></p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
