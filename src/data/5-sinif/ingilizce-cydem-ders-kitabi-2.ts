import type { Kitap } from '../types';
import { sayfalarT10 } from './i5c-d2-t10';
import { sayfalarT11 } from './i5c-d2-t11';
import { sayfalarT12 } from './i5c-d2-t12';
import { sayfalarT13 } from './i5c-d2-t13';
import { sayfalarT14 } from './i5c-d2-t14';
import { sayfalarT15 } from './i5c-d2-t15';
import { sayfalarT16 } from './i5c-d2-t16';

export const ingilizce5CydemDers2: Kitap = {
  slug: 'ders-kitabi-2',
  ad: 'Ders Kitabı (ÇYDEM) 2. Kitap',
  no: 2,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/130/coklu-yabanci-dil-egitim-modeli-ingilizce-dersi-5sinif-ders-kitabi-2kitap',
  kapak: '/kapak/5-sinif-ingilizce-cydem-ders-kitabi-2.webp',
  temalar: [
    { no: 10, ad: 'Classroom Life & Learning', sayfalar: sayfalarT10 },
    { no: 11, ad: 'Personal Life & Well-Being', sayfalar: sayfalarT11 },
    { no: 12, ad: 'Family Life & Home', sayfalar: sayfalarT12 },
    { no: 13, ad: 'Life in the Neighbourhood & City & Social Life', sayfalar: sayfalarT13 },
    { no: 14, ad: 'Life in the World & Culture', sayfalar: sayfalarT14 },
    { no: 15, ad: 'Life in Nature', sayfalar: sayfalarT15 },
    { no: 16, ad: 'Life in the Universe & Future', sayfalar: sayfalarT16 },
  ],
};
