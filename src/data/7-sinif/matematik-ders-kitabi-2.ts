import type { Kitap } from '../types';
import { sayfalar14_34 } from './m7k2-s14-34';
import { sayfalar36_72 } from './m7k2-s36-72';
import { sayfalar74_90 } from './m7k2-s74-90';
import { sayfalar92_130 } from './m7k2-s92-130';
import { sayfalar131_170 } from './m7k2-s131-170';
import { sayfalar172_206 } from './m7k2-s172-206';

export const matematik7Kitap2: Kitap = {
  slug: 'ders-kitabi-2',
  ad: 'Ders Kitabı 2. Kitap',
  no: 2,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/281/matematik-7sinif-ders-kitabi-2kitap',
  kapak: '/kapak/7-sinif-matematik-ders-kitabi-2.webp',
  temalar: [
    { no: 5, ad: 'Geometrik Şekiller', sayfalar: sayfalar14_34 },
    { no: 6, ad: 'Sayılar ve Nicelikler (2)', sayfalar: sayfalar36_72 },
    { no: 7, ad: 'Veriden Olasılığa', sayfalar: sayfalar74_90 },
    {
      no: 8,
      ad: 'İşlemlerle Cebirsel Düşünme ve Değişimler',
      sayfalar: [...sayfalar92_130, ...sayfalar131_170],
    },
    { no: 9, ad: 'Geometrik Nicelikler (2)', sayfalar: sayfalar172_206 },
  ],
};
