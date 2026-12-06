import type { Kitap, Tema } from '../types';
import { sayfalar as i9dSayfalarU1 } from './i9d-u1';
import { sayfalar as i9dSayfalarU2 } from './i9d-u2';
import { sayfalar as i9dSayfalarU3 } from './i9d-u3';
import { sayfalar as i9dSayfalarU4 } from './i9d-u4';
import { sayfalar as i9dSayfalarU5 } from './i9d-u5';
import { sayfalar as i9dSayfalarU6 } from './i9d-u6';
import { sayfalar as i9dSayfalarU7 } from './i9d-u7';
import { sayfalar as i9dSayfalarU8 } from './i9d-u8';
import { sayfalar as i9dSayfalarU9 } from './i9d-u9';

const ingilizce9DersTekrar1 = i9dSayfalarU1;
const ingilizce9DersTema1 = i9dSayfalarU2;
const ingilizce9DersTema2 = i9dSayfalarU3;
const ingilizce9DersTema3 = i9dSayfalarU4;
const ingilizce9DersTema4 = i9dSayfalarU5;
const ingilizce9DersTema5 = i9dSayfalarU6;
const ingilizce9DersTema6 = i9dSayfalarU7;
const ingilizce9DersTema7 = i9dSayfalarU8;
const ingilizce9DersTema8 = i9dSayfalarU9;


const temaAdlari = [
  'Revision 1–2 & School Life & Education',
  'Classroom Life & Learning',
  'Personal Life & Well-Being',
  'Family Life & Home',
  'Life in the Neighbourhood, City & Social Life',
  'Life in the World & Culture',
  'Life in Nature & Global Problems',
  'Life in the Universe & The Future',
];

const sayfalar = [
  [...ingilizce9DersTekrar1, ...ingilizce9DersTema1],
  ingilizce9DersTema2,
  ingilizce9DersTema3,
  ingilizce9DersTema4,
  ingilizce9DersTema5,
  ingilizce9DersTema6,
  ingilizce9DersTema7,
  ingilizce9DersTema8,
];

export const ingilizce9Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  mebKitapId: 408,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/408/ingilizce-dersi-9sinif-ders-kitabi',
  kapak: '/kapak/9-sinif-ingilizce-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: sayfalar[index],
  })),
};
