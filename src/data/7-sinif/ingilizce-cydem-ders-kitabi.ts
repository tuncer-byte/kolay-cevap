import type { Kitap } from '../types';
import { sayfalar16_25 } from './i7d-s16-25';
import { sayfalar27_42 } from './i7d-s27-42';
import { sayfalar43_58 } from './i7d-s43-58';
import { sayfalar59_74 } from './i7d-s59-74';
import { sayfalar75_90 } from './i7d-s75-90';
import { sayfalar91_106 } from './i7d-s91-106';
import { sayfalar107_122 } from './i7d-s107-122';
import { sayfalar123_138 } from './i7d-s123-138';
import { sayfalar139_158 } from './i7d-s139-158';

/**
 * 7. Sınıf İngilizce (ÇYDEM) Ders Kitabı (MEB Yayınları, MultiEnglish Year 7, 2026-2027).
 * Her kayıt kitabın bir sayfasıdır (URL: /7-sinif/ingilizce-cydem/ders-kitabi/sayfa-N/).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 * Kaynak PDF yalnızca yerelde kullanılır (kaynak-pdf/, depoya girmez).
 */
export const ingilizce7Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/135/coklu-yabanci-dil-egitim-modeli-ingilizce-7sinif-ders-kitabi',
  kapak: '/kapak/7-sinif-ingilizce-cydem-ders-kitabi.webp',
  temalar: [
    {
      no: 0,
      ad: 'Revision (6. Sınıf Tekrarı)',
      sayfalar: sayfalar16_25,
    },
    {
      no: 1,
      ad: 'School Life & Education',
      sayfalar: sayfalar27_42,
    },
    {
      no: 2,
      ad: 'Classroom Life & Learning',
      sayfalar: sayfalar43_58,
    },
    {
      no: 3,
      ad: 'Personal Life & Well-Being',
      sayfalar: sayfalar59_74,
    },
    {
      no: 4,
      ad: 'Family Life & Home',
      sayfalar: sayfalar75_90,
    },
    {
      no: 5,
      ad: 'Life in the Neighbourhood, City & Social Life',
      sayfalar: sayfalar91_106,
    },
    {
      no: 6,
      ad: 'Life in the World & Culture',
      sayfalar: sayfalar107_122,
    },
    {
      no: 7,
      ad: 'Life in Nature & Global Problems',
      sayfalar: sayfalar123_138,
    },
    {
      no: 8,
      ad: 'Life in the Universe & Future (+ Well-Being)',
      sayfalar: sayfalar139_158,
    },
  ],
};
