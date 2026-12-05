import type { Kitap } from '../types';
import { sayfalar14_30 } from './m6k2-s14-30';
import { sayfalar31_53 } from './m6k2-s31-53';
import { sayfalar56_76 } from './m6k2-s56-76';
import { sayfalar77_97 } from './m6k2-s77-97';

export const matematik6Kitap2: Kitap = {
  slug: 'ders-kitabi-2', ad: 'Ders Kitabı 2. Kitap', no: 2, tur: 'ders', yayinevi: 'MEB Yayınları', egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/55/matematik-6sinif-ders-kitabi-2kitap',
  kapak: '/kapak/6-sinif-matematik-ders-kitabi-2.webp',
  temalar: [
    { no: 5, ad: 'Geometrik Şekiller', sayfalar: [...sayfalar14_30, ...sayfalar31_53] },
    { no: 6, ad: 'İşlemlerle Cebirsel Düşünme ve Değişimler', sayfalar: [...sayfalar56_76, ...sayfalar77_97] },
  ],
};
