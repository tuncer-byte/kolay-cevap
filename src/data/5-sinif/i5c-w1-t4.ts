import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT4: CevapSayfasi[] = [
  {
    slug: 'sayfa-33-40', sayfalar: Array.from({ length: 8 }, (_, i) => i + 33), guncelleme: G,
    konu: 'Family Life',
    giris: 'Aile üyelerinin meslekleri ve iş yerleri, günlük rutinleri, ev türleri ve gelecek planları.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Jobs, routines and homes', sayfa: 34,
      sorular: [
        {
          no: '1-4', soru: 'Meslekleri bulmacada bulunuz; meslekleri iş yerleri ve tanımlarıyla eşleştiriniz.',
          cevap: '<p>Meslek-iş yeri örnekleri: <em>a farmer—a farm; a footballer—a stadium; a receptionist—a hotel; a musician—a concert hall; a mechanic—a garage; a teacher—a school; a nurse—a clinic; an engineer—a construction site.</em> Bir iş yerinde birden fazla meslek çalışabilir. Tanımlar mesleğin yaptığı işe göre eşleştirilir.</p>',
          ornekCevap: true,
        },
        {
          no: '5-8', soru: 'Ev bölümleri ve ev işleriyle ilgili görsel ipuçlarını çözünüz; will/won’t ile gelecek cümlelerini tamamlayınız.',
          cevap: '<p>Geleceğe dair tahmin veya sözlerde <em>will/won’t + fiilin yalın hâli</em> kullanılır. Örnek: <em>I will help my parents at home. My brother won’t clean the garage.</em> Ev işleri metninde boşluklar aile bireylerinin yaptığı görevlere göre doldurulur.</p>',
          ornekCevap: true,
        },
        {
          no: '9-11', soru: 'Şimdiki zaman ve uçuş çizelgesini kullanarak cümleler ve “where” soruları yazınız.',
          cevap: '<p>Şu anda gerçekleşen eylemler <em>am/is/are + verb-ing</em> ile anlatılır. Çizelgeye göre örnek: <em>The plane to Paris is leaving at 10 a.m.</em> Yer sorusu: <em>Where is the plane going?</em> — <em>It is going to Paris.</em></p>',
          ornekCevap: true,
        },
        {
          no: '12-17', soru: 'Aile rutinleri ve evler hakkındaki okuma metinlerini başlık, doğru/yanlış, kelime anlamı ve metin sorularıyla tamamlayınız.',
          cevap: '<p>Metin sorularında aile üyelerinin meslekleri, günlük görevleri, ev türleri ve taşınma planları kullanılır. Doğru/yanlış ifadeleri metindeki bilgilerle kontrol edilir; meslek ve ev sözcükleri tanımlarıyla eşleştirilir.</p>',
        },
      ],
    }],
  },
];
