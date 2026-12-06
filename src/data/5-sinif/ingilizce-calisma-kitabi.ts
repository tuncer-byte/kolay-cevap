import type { Kitap } from '../types';
import { sayfalarT1 } from './i5w-t1';
import { sayfalarT2 } from './i5w-t2';
import { sayfalarT3 } from './i5w-t3';
import { sayfalarT4 } from './i5w-t4';
import { sayfalarT5 } from './i5w-t5';
import { sayfalarT6 } from './i5w-t6';
import { sayfalarT7 } from './i5w-t7';
import { sayfalarT8 } from './i5w-t8';

export const ingilizce5Calisma: Kitap = {
  slug: 'calisma-kitabi',
  ad: 'Çalışma Kitabı',
  tur: 'calisma',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/140/ingilizce-dersi-5sinif-calisma-kitabi',
  kapak: '/kapak/5-sinif-ingilizce-calisma-kitabi.webp',
  temalar: [
    { no: 1, ad: 'School Life', sayfalar: sayfalarT1 },
    { no: 2, ad: 'Classroom Life', sayfalar: sayfalarT2 },
    { no: 3, ad: 'Personal Life', sayfalar: sayfalarT3 },
    { no: 4, ad: 'Family Life', sayfalar: sayfalarT4 },
    { no: 5, ad: 'Life in the Neighbourhood & City', sayfalar: sayfalarT5 },
    { no: 6, ad: 'Life in the World', sayfalar: sayfalarT6 },
    { no: 7, ad: 'Life in Nature', sayfalar: sayfalarT7 },
    { no: 8, ad: 'Life in the Universe & Future', sayfalar: sayfalarT8 },
  ],
};
