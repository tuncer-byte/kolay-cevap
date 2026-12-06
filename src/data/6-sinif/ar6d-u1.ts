import type { CevapSayfasi } from '../types';

const G = '2026-12-06';
const sayfalar = (ilk: number, son: number) => Array.from({ length: son - ilk + 1 }, (_, i) => ilk + i);

export const unite1: CevapSayfasi[] = [
  {
    slug: 'sayfa-10-25', sayfalar: sayfalar(10, 25), guncelleme: G,
    konu: 'الوحدة الأولى: أقاربي — Akrabalarım',
    giris: 'Akrabalar, aile bireylerinin meslekleri ve temel tanışma cümleleri için örnek cevaplar.',
    etkinlikler: [{
      tur: 'المفردات والتدريبات', baslik: 'Aile ve meslekler', sayfa: 10,
      sorular: [
        { no: '1-8', soru: 'Akrabaları ve meslekleri adlandırıp dinleme cümlelerini tamamlayınız.', cevap: '<p>Aile kelimeleri: <strong>أَبٌ</strong> baba, <strong>أُمٌّ</strong> anne, <strong>جَدٌّ</strong> dede, <strong>جَدَّةٌ</strong> nine, <strong>عَمٌّ</strong> amca, <strong>عَمَّةٌ</strong> hala, <strong>خَالٌ</strong> dayı. Yasemin’in ailesini tanıtan metindeki boşluklar: جدّي فلاح، جدّتي زهرة متقاعدة، والدي أحمد طباخ، والدتي فاطمة معلمة. Resimli doğru cümleler: والدتي معلمة، جدي فلاح، جدتي متقاعدة، والدي طباخ.</p><p>Dinleme kaydına bağlı resim sıralama etkinliklerinde duyulan kelime sırası kayda göre seçilir; basılı sayfada sesin cevapları ayrıca verilmemiştir.</p>' },
        { no: '9-16', soru: 'Aile bireylerinin mesleklerini tanıtan kısa diyalog ve cümleler yazınız.', cevap: 'Ünitede geçen meslekler arasında <strong>مُحَامٍ</strong> avukat, <strong>مُمَرِّضَةٌ</strong> hemşire, <strong>فَلَّاحَةٌ</strong> kadın çiftçi, <strong>سَائِقٌ</strong> sürücü, <strong>طَبَّاخٌ</strong> aşçı ve <strong>مُعَلِّمَةٌ</strong> öğretmen bulunur. Örnek: <strong>هَذَا جَدِّي، وَهُوَ فَلَّاحٌ. هَذِهِ جَدَّتِي، وَهِيَ مُتَقَاعِدَةٌ. هَذَا وَالِدِي، وَهُوَ طَبَّاخٌ. هَذِهِ وَالِدَتِي، وَهِيَ مُعَلِّمَةٌ.</strong>', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-26-42', sayfalar: sayfalar(26, 42), guncelleme: G,
    konu: 'الوحدة الأولى: العائلة والمهن — Aile ve meslekler',
    giris: 'Aile üyelerini tanıtma, meslekleri sorma ve eril-dişil kelime uyumuna yönelik cevaplar.',
    etkinlikler: [{
      tur: 'الحوار والكتابة', baslik: 'Aile tanıtma ve meslek diyaloğu', sayfa: 26,
      sorular: [
        { no: '1-4', soru: 'Aile bireylerini meslekleriyle eşleştirip mesleklerini Arapça yazınız.', cevap: 'Metindeki meslekler: <strong>مُحَامٍ</strong> avukat, <strong>مُتَقَاعِدَةٌ</strong> emekli kadın, <strong>مُعَلِّمَةٌ</strong> kadın öğretmen, <strong>مُمَرِّضَةٌ</strong> hemşire, <strong>طَبَّاخٌ</strong> aşçı. Sayfa 14’teki resimli doğru cevaplar: والدتي معلمة، جدي فلاح، جدتي متقاعدة، والدي طباخ.' },
        { no: '5-12', soru: 'Aile üyelerinin meslekleriyle ilgili soru ve cevaplar yazınız.', cevap: 'Örnek: <strong>مَنْ هَذَا؟ — هَذَا جَدِّي. مَاذَا يَعْمَلُ؟ — هُوَ فَلَّاحٌ.</strong> <strong>مَنْ هَذِهِ؟ — هَذِهِ جَدَّتِي. مَاذَا تَعْمَلُ؟ — هِيَ مُتَقَاعِدَةٌ.</strong> Erkek kişi için هَذَا / هُوَ, kadın kişi için هَذِهِ / هِيَ kullanılır.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-43-55', sayfalar: sayfalar(43, 55), guncelleme: G,
    konu: 'الوحدة الأولى: مراجعة — Ünite tekrarı',
    giris: 'Akrabalar ve meslekler ünitesi için tekrar, kelime bulmacası ve öz değerlendirme cevapları.',
    etkinlikler: [{
      tur: 'مراجعة', baslik: 'Aile ve akraba kelimeleri', sayfa: 43,
      sorular: [
        { no: '1-3', soru: 'Aile ve meslek kelimelerini uygun görsellerle eşleştiriniz.', cevap: 'Aile: <strong>أَبٌ، أُمٌّ، أَخٌ، أُخْتٌ، جَدٌّ، جَدَّةٌ</strong>. Meslekler: <strong>مُعَلِّمٌ، طَبِيبٌ، مُهَنْدِسٌ، فَلَّاحٌ، خَيَّاطٌ، طَبَّاخٌ</strong>. Bulmacadaki yerleşim harf tablosuna göre yapılır.' },
        { no: '4-8', soru: 'Ünite sonu dinleme ve yazma çalışmalarında aileyi tanıtınız.', cevap: 'Örnek: <strong>اِسْمِي سَلْمَى. أَنَا طَالِبَةٌ. أُسْرَتِي كَبِيرَةٌ. أَبِي مُهَنْدِسٌ وَأُمِّي مُعَلِّمَةٌ. لِي أَخٌ وَأُخْتٌ.</strong> (Adım Selma. Öğrenciyim. Ailem kalabalık. Babam mühendis, annem öğretmen. Bir erkek ve bir kız kardeşim var.) Bu açık uçlu etkinlikte ad ve meslekler kişisel bilgilere göre değiştirilir.', ornekCevap: true },
        { no: '9', soru: 'Resimli şifre bulmacasındaki anahtar kelimeleri yazınız.', cevap: 'Bulmacanın anahtar kelimeleri: <strong>أَقَارِبِي</strong> (akrabalarım), <strong>قَائِمَةُ المُتَابَعَةِ</strong> (takip listesi), <strong>نُصُوصُ الاسْتِمَاعِ</strong> (dinleme metinleri) ve <strong>أُحِبُّ</strong> (seviyorum). Harf/numara şifresinin sırası sayfadaki örnekle izlenir.' },
      ],
    }],
  },
];
