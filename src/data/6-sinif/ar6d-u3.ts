import type { CevapSayfasi } from '../types';

const G = '2026-12-06';
const sayfalar = (ilk: number, son: number) => Array.from({ length: son - ilk + 1 }, (_, i) => ilk + i);

export const unite3: CevapSayfasi[] = [
  {
    slug: 'sayfa-102-120', sayfalar: sayfalar(102, 120), guncelleme: G,
    konu: 'الوحدة الثالثة: جسمي — Vücudum',
    giris: 'Vücut bölümleri, duyular ve bu duyularla yapılan eylemler için cevaplar.',
    etkinlikler: [{
      tur: 'المفردات والتدريبات', baslik: 'Vücut bölümleri ve duyular', sayfa: 102,
      sorular: [
        { no: '1-6', soru: 'Vücut bölümlerini ve duyularla ilişkili fiilleri eşleştiriniz.', cevap: 'Vücut: <strong>رَأْسٌ</strong> baş, <strong>عَيْنٌ</strong> göz, <strong>أُذُنٌ</strong> kulak, <strong>أَنْفٌ</strong> burun, <strong>فَمٌ</strong> ağız, <strong>يَدٌ</strong> el, <strong>قَدَمٌ</strong> ayak. Eylemler: <strong>أَرَى</strong> görürüm, <strong>أَسْمَعُ</strong> duyarım, <strong>أَشُمُّ</strong> koklarım, <strong>أَلْمِسُ</strong> dokunurum, <strong>أَمْشِي</strong> yürürüm.' },
        { no: '7-9', soru: 'Cümleleri doğru/yanlış işaretleyip soruları evet/hayır ile cevaplayınız.', cevap: '<p>Sayfa 107: عائشة سعيدة (doğru); العين أرى بها (doğru); القدم أمشي بها (doğru); اليد أشم بها (yanlış; doğrusu اليد ألمس بها); الأذن أسمع بها (doğru); الأنف ألمس بها (yanlış; doğrusu الأنف أشم بها).</p><p>Sayfa 108: هل الأنف في الرأس؟ <strong>نعم</strong>. هل اليد في الجسم؟ <strong>نعم</strong>. هل القدم في الرأس؟ <strong>لا</strong>. هل العين في الرأس؟ <strong>نعم</strong>. هل عائشة سعيدة؟ <strong>نعم</strong>.</p>' },
      ],
    }],
  },
  {
    slug: 'sayfa-121-140', sayfalar: sayfalar(121, 140), guncelleme: G,
    konu: 'الوحدة الثالثة: الحواس والمشاعر — Duyular ve duygular',
    giris: 'Duyular, hisler ve kişilerin kendini tanıtmasıyla ilgili örnek yanıtlar.',
    etkinlikler: [{
      tur: 'الحوار والكتابة', baslik: 'Duygu ve hisler', sayfa: 121,
      sorular: [
        { no: '1-5', soru: 'Duygu bildiren kelimeleri ve duyularla ilgili cümleleri yazınız.', cevap: 'Duygular: <strong>سَعِيدٌ / سَعِيدَةٌ</strong> mutlu, <strong>حَزِينٌ / حَزِينَةٌ</strong> üzgün, <strong>مُتْعَبٌ / مُتْعَبَةٌ</strong> yorgun, <strong>مَرِيضٌ / مَرِيضَةٌ</strong> hasta. Örnek: <strong>أَنَا سَعِيدٌ اليَوْمَ. أَسْمَعُ بِأُذُنِي وَأَرَى بِعَيْنِي.</strong>' },
        { no: '6-10', soru: 'Kişinin görünüşü ve hisleri hakkında kısa diyalog kurunuz.', cevap: 'Örnek: <strong>كَيْفَ حَالُكَ؟ — أَنَا بِخَيْرٍ، أَنَا سَعِيدٌ. هَلْ أَنْتَ مُتْعَبٌ؟ — لَا، أَنَا نَشِيطٌ.</strong> (Nasılsın? İyiyim, mutluyum. Yorgun musun? Hayır, enerjik/aktifim.) Kadın konuşmacı için sıfatlar dişil biçimde kullanılır.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-141-155', sayfalar: sayfalar(141, 155), guncelleme: G,
    konu: 'الوحدة الثالثة: مراجعة — Ünite tekrarı',
    giris: 'Vücut bölümleri ve duyular ünitesi değerlendirme cevapları.',
    etkinlikler: [{
      tur: 'مراجعة', baslik: 'Vücut ve duyular', sayfa: 141,
      sorular: [
        { no: '1-4', soru: 'Vücut bölümü ile uygun duyu/eylem çiftini yazınız.', cevap: '<strong>عَيْنٌ — أَرَى</strong> (göz—görürüm); <strong>أُذُنٌ — أَسْمَعُ</strong> (kulak—duyarım); <strong>أَنْفٌ — أَشُمُّ</strong> (burun—koklarım); <strong>يَدٌ — أَلْمِسُ</strong> (el—dokunurum); <strong>قَدَمٌ — أَمْشِي</strong> (ayak—yürürüm).' },
        { no: '5-8', soru: 'Kendinizi Arapça tanıtıp nasıl hissettiğinizi yazınız.', cevap: 'Örnek: <strong>اِسْمِي عَلِيٌّ. أَنَا طَالِبٌ فِي الصَّفِّ السَّادِسِ. هَذَا رَأْسِي وَهَذِهِ عَيْنِي. أَنَا نَشِيطٌ وَسَعِيدٌ اليَوْمَ.</strong> (Adım Ali. Altıncı sınıf öğrencisiyim. Bu başım ve bu gözüm. Bugün enerjik ve mutluyum.)', ornekCevap: true },
      ],
    }],
  },
];
