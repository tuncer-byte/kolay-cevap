import type { Kitap } from '../types';
import { calisma8_25 } from './i7c-s8-25';
import { calisma26_43 } from './i7c-s26-43';
import { calisma44_61 } from './i7c-s44-61';
import { calisma62_79 } from './i7c-s62-79';

/**
 * 7. Sınıf İngilizce (ÇYDEM) Çalışma Kitabı (MEB Yayınları, MultiEnglish Year 7, 2026-2027).
 * Her kayıt kitabın bir sayfasıdır (URL: /7-sinif/ingilizce-cydem/calisma-kitabi/sayfa-N/).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 * Kaynak PDF yalnızca yerelde kullanılır (kaynak-pdf/, depoya girmez).
 */
export const ingilizce7Calisma: Kitap = {
  slug: 'calisma-kitabi',
  ad: 'Çalışma Kitabı',
  tur: 'calisma',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/136/coklu-yabanci-dil-egitim-modeli-ingilizce-7sinif-calisma-kitabi',
  kapak: '/kapak/7-sinif-ingilizce-cydem-calisma-kitabi.webp',
  temalar: [
    {
      no: 1,
      ad: 'School Life & Education',
      sayfalar: calisma8_25.filter((s) => s.sayfalar[0] <= 16),
    },
    {
      no: 2,
      ad: 'Classroom Life & Learning',
      sayfalar: calisma8_25.filter((s) => s.sayfalar[0] >= 17),
    },
    {
      no: 3,
      ad: 'Personal Life & Well-Being',
      sayfalar: calisma26_43.filter((s) => s.sayfalar[0] <= 34),
    },
    {
      no: 4,
      ad: 'Family Life & Home',
      sayfalar: calisma26_43.filter((s) => s.sayfalar[0] >= 35),
    },
    {
      no: 5,
      ad: 'Life in the Neighbourhood, City & Social Life',
      sayfalar: calisma44_61.filter((s) => s.sayfalar[0] <= 52),
    },
    {
      no: 6,
      ad: 'Life in the World & Culture',
      sayfalar: calisma44_61.filter((s) => s.sayfalar[0] >= 53),
    },
    {
      no: 7,
      ad: 'Life in Nature & Global Problems',
      sayfalar: calisma62_79.filter((s) => s.sayfalar[0] <= 70),
    },
    {
      no: 8,
      ad: 'Life in the Universe & Future',
      sayfalar: calisma62_79.filter((s) => s.sayfalar[0] >= 71),
    },
  ],
};
