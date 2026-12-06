import type { Kitap, Tema } from '../types';
import { sayfalar as i10wSayfalarU1 } from './i10w-u1';
import { sayfalar as i10wSayfalarU2 } from './i10w-u2';
import { sayfalar as i10wSayfalarU3 } from './i10w-u3';
import { sayfalar as i10wSayfalarU4 } from './i10w-u4';
import { sayfalar as i10wSayfalarU5 } from './i10w-u5';
import { sayfalar as i10wSayfalarU6 } from './i10w-u6';
import { sayfalar as i10wSayfalarU7 } from './i10w-u7';
import { sayfalar as i10wSayfalarU8 } from './i10w-u8';

const ingilizce10CalismaTemalari = [i10wSayfalarU1, i10wSayfalarU2, i10wSayfalarU3, i10wSayfalarU4, i10wSayfalarU5, i10wSayfalarU6, i10wSayfalarU7, i10wSayfalarU8];


const temaAdlari = [
  'School Life & Education',
  'Classroom Life & Learning',
  'Personal Life & Well-Being',
  'Family Life & Home',
  'Life in the Neighbourhood, City & Social Life',
  'Life in the World & Culture',
  'Life in Nature & Global Problems',
  'Life in the Universe & the Future',
];

export const ingilizce10Calisma: Kitap = {
  slug: 'calisma-kitabi',
  ad: 'Çalışma Kitabı',
  mebKitapId: 414,
  tur: 'calisma',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/414/ingilizce-dersi-10sinif-calisma-kitabi',
  kapak: '/kapak/10-sinif-ingilizce-calisma-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: ingilizce10CalismaTemalari[index],
  })),
};
