import type { Kitap } from '../types';
import { sayfalarT1 } from './i5c-w1-t1';
import { sayfalarT2 } from './i5c-w1-t2';
import { sayfalarT3 } from './i5c-w1-t3';
import { sayfalarT4 } from './i5c-w1-t4';
import { sayfalarT5 } from './i5c-w1-t5';
import { sayfalarT6 } from './i5c-w1-t6';
import { sayfalarT7 } from './i5c-w1-t7';
import { sayfalarT8 } from './i5c-w1-t8';

export const ingilizce5CydemCalisma1: Kitap = {
  slug: 'calisma-kitabi-1',
  ad: 'Çalışma Kitabı (ÇYDEM) 1. Kitap',
  no: 1,
  tur: 'calisma',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/131/coklu-yabanci-dil-egitim-modeli-ingilizce-dersi-5sinif-calisma-kitabi-1kitap',
  kapak: '/kapak/5-sinif-ingilizce-cydem-calisma-kitabi-1.webp',
  temalar: [
    { no: 1, ad: 'School Life', sayfalar: sayfalarT1 },
    { no: 2, ad: 'Classroom Life', sayfalar: sayfalarT2 },
    { no: 3, ad: 'Personal Life', sayfalar: sayfalarT3 },
    { no: 4, ad: 'Family Life', sayfalar: sayfalarT4 },
    { no: 5, ad: 'Life in the Neighbourhood & City', sayfalar: sayfalarT5 },
    { no: 6, ad: 'Life in the World', sayfalar: sayfalarT6 },
    { no: 7, ad: 'Life in Nature', sayfalar: sayfalarT7 },
    { no: 8, ad: 'Life in the Universe', sayfalar: sayfalarT8 },
  ],
};
