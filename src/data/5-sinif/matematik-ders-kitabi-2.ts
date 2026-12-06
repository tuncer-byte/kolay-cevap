import type { Kitap } from '../types';
import { sayfalarT4 } from './m5k2-t4';
import { sayfalarT5 } from './m5k2-t5';
import { sayfalarT6 } from './m5k2-t6';
import { sayfalarT7 } from './m5k2-t7';

export const matematik5Kitap2: Kitap = {
  slug: 'ders-kitabi-2',
  ad: 'Ders Kitabı 2. Kitap',
  no: 2,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/26/matematik-5sinif-ders-kitabi-2kitap',
  kapak: '/kapak/5-sinif-matematik-ders-kitabi-2.webp',
  temalar: [
    { no: 4, ad: 'Sayılar ve Nicelikler (2): Kesirler', sayfalar: sayfalarT4 },
    { no: 5, ad: 'İstatistiksel Araştırma Süreci', sayfalar: sayfalarT5 },
    { no: 6, ad: 'İşlemlerle Cebirsel Düşünme', sayfalar: sayfalarT6 },
    { no: 7, ad: 'Veriden Olasılığa', sayfalar: sayfalarT7 },
  ],
};
