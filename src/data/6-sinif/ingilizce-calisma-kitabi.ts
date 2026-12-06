import type { Kitap } from '../types';
import { theme1 } from './i6c-t1';
import { theme2 } from './i6c-t2';
import { theme3 } from './i6c-t3';
import { theme4 } from './i6c-t4';
import { theme5 } from './i6c-t5';
import { theme6 } from './i6c-t6';
import { theme7 } from './i6c-t7';
import { theme8 } from './i6c-t8';

export const ingilizce6Calisma: Kitap = {
  slug: 'calisma-kitabi',
  ad: 'Çalışma Kitabı',
  tur: 'calisma',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/297/ingilizce-dersi-6sinif-calisma-kitabi',
  kapak: '/kapak/6-sinif-ingilizce-calisma-kitabi.webp',
  temalar: [
    { no: 1, ad: 'School Life', sayfalar: theme1 },
    { no: 2, ad: 'Classroom Life', sayfalar: theme2 },
    { no: 3, ad: 'Personal Life', sayfalar: theme3 },
    { no: 4, ad: 'Family Life', sayfalar: theme4 },
    { no: 5, ad: 'Life in the Neighbourhood & City', sayfalar: theme5 },
    { no: 6, ad: 'Life in the World & Culture', sayfalar: theme6 },
    { no: 7, ad: 'Life in Nature & Global Problems', sayfalar: theme7 },
    { no: 8, ad: 'Life in the Universe & Future', sayfalar: theme8 },
  ],
};
