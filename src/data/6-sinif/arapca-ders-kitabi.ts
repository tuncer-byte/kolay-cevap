import type { Kitap } from '../types';
import { unite1 } from './ar6d-u1';
import { unite2 } from './ar6d-u2';
import { unite3 } from './ar6d-u3';
import { unite4 } from './ar6d-u4';

export const arapca6Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/507/arapca-6sinif-ders-kitabi',
  kapak: '/kapak/6-sinif-arapca-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'أقاربي (Akrabalarım)', sayfalar: unite1 },
    { no: 2, ad: 'هيا إلى المدرسة (Haydi Okula)', sayfalar: unite2 },
    { no: 3, ad: 'جسمي (Vücudum)', sayfalar: unite3 },
    { no: 4, ad: 'كيف الجو هذا الأسبوع؟ (Bu Hafta Hava Nasıl?)', sayfalar: unite4 },
  ],
};
