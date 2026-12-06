import type { Kitap } from '../types';
import { unite1 } from './ar5d-u1';
import { unite2 } from './ar5d-u2';
import { unite3 } from './ar5d-u3';
import { unite4 } from './ar5d-u4';

export const arapca5Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/506/arapca-5sinif-ders-kitabi',
  kapak: '/kapak/5-sinif-arapca-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'مَرْحَبًا (Merhaba)', sayfalar: unite1 },
    { no: 2, ad: 'صَفِّي (Sınıfım)', sayfalar: unite2 },
    { no: 3, ad: 'عَائِلَتِي (Ailem)', sayfalar: unite3 },
    { no: 4, ad: 'بَيْتِي الْجَمِيل (Güzel Evim)', sayfalar: unite4 },
  ],
};
