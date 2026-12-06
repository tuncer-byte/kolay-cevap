import type { Kitap, Tema } from '../types';
import { sayfalar as i10dSayfalarU1 } from './i10d-u1';
import { sayfalar as i10dSayfalarU2 } from './i10d-u2';
import { sayfalar as i10dSayfalarU3 } from './i10d-u3';
import { sayfalar as i10dSayfalarU4 } from './i10d-u4';
import { sayfalar as i10dSayfalarU5 } from './i10d-u5';
import { sayfalar as i10dSayfalarU6 } from './i10d-u6';
import { sayfalar as i10dSayfalarU7 } from './i10d-u7';
import { sayfalar as i10dSayfalarU8 } from './i10d-u8';
import { sayfalar as i10dSayfalarU9 } from './i10d-u9';

const ingilizce10DersTemalari = [i10dSayfalarU1, i10dSayfalarU2, i10dSayfalarU3, i10dSayfalarU4, i10dSayfalarU5, i10dSayfalarU6, i10dSayfalarU7, i10dSayfalarU8, i10dSayfalarU9];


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

export const ingilizce10Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  mebKitapId: 412,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/412/ingilizce-dersi-10sinif-ders-kitabi',
  kapak: '/kapak/10-sinif-ingilizce-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: ingilizce10DersTemalari[index],
  })),
};
