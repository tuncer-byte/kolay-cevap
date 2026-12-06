import type { Kitap, Tema } from '../types';
import { sayfalar as i9wwaymarkSayfalarU1 } from './i9w-waymark-u1';
import { sayfalar as i9wwaymarkSayfalarU2 } from './i9w-waymark-u2';
import { sayfalar as i9wwaymarkSayfalarU3 } from './i9w-waymark-u3';
import { sayfalar as i9wwaymarkSayfalarU4 } from './i9w-waymark-u4';
import { sayfalar as i9wwaymarkSayfalarU5 } from './i9w-waymark-u5';
import { sayfalar as i9wwaymarkSayfalarU6 } from './i9w-waymark-u6';
import { sayfalar as i9wwaymarkSayfalarU7 } from './i9w-waymark-u7';
import { sayfalar as i9wwaymarkSayfalarU8 } from './i9w-waymark-u8';

const ingilizce9WaymarkCalismaTemalari = [i9wwaymarkSayfalarU1, i9wwaymarkSayfalarU2, i9wwaymarkSayfalarU3, i9wwaymarkSayfalarU4, i9wwaymarkSayfalarU5, i9wwaymarkSayfalarU6, i9wwaymarkSayfalarU7, i9wwaymarkSayfalarU8];


const temaAdlari = [
  'School Life',
  'Classroom Life',
  'Personal Life: Physical Appearance & Personality',
  'Family Life',
  'Life in the House & Neighbourhood',
  'Life in the City & Country',
  'Life in the World & Nature',
  'Life in the Universe & Future',
];

export const ingilizce9WaymarkCalisma: Kitap = {
  slug: 'waymark-calisma-kitabi',
  ad: 'Waymark Çalışma Kitabı',
  mebKitapId: 70,
  tur: 'calisma',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/70/ingilizce-dersi-9sinif-calisma-kitabi',
  kapak: '/kapak/9-sinif-ingilizce-calisma-kitabi-waymark.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: ingilizce9WaymarkCalismaTemalari[index],
  })),
};
