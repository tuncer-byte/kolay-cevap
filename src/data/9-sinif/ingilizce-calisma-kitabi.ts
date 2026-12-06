import type { Kitap, Tema } from '../types';
import { sayfalar as i9wSayfalarU1 } from './i9w-u1';
import { sayfalar as i9wSayfalarU2 } from './i9w-u2';
import { sayfalar as i9wSayfalarU3 } from './i9w-u3';
import { sayfalar as i9wSayfalarU4 } from './i9w-u4';
import { sayfalar as i9wSayfalarU5 } from './i9w-u5';
import { sayfalar as i9wSayfalarU6 } from './i9w-u6';
import { sayfalar as i9wSayfalarU7 } from './i9w-u7';
import { sayfalar as i9wSayfalarU8 } from './i9w-u8';

const ingilizce9CalismaTemalari = [i9wSayfalarU1, i9wSayfalarU2, i9wSayfalarU3, i9wSayfalarU4, i9wSayfalarU5, i9wSayfalarU6, i9wSayfalarU7, i9wSayfalarU8];


const temaAdlari = [
  'School Life & Education',
  'Classroom Life & Learning',
  'Personal Life & Well-Being',
  'Family Life & Home',
  'Life in the Neighbourhood, City & Social Life',
  'Life in the World & Culture',
  'Life in Nature & Global Problems',
  'Life in the Universe & The Future',
];

export const ingilizce9Calisma: Kitap = {
  slug: 'calisma-kitabi',
  ad: 'Çalışma Kitabı',
  mebKitapId: 409,
  tur: 'calisma',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/409/ingilizce-dersi-9sinif-calisma-kitabi',
  kapak: '/kapak/9-sinif-ingilizce-calisma-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: ingilizce9CalismaTemalari[index],
  })),
};
