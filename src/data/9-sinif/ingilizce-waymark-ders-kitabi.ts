import type { Kitap, Tema } from '../types';
import { sayfalar as i9dwaymarkSayfalarU1 } from './i9d-waymark-u1';
import { sayfalar as i9dwaymarkSayfalarU2 } from './i9d-waymark-u2';
import { sayfalar as i9dwaymarkSayfalarU3 } from './i9d-waymark-u3';
import { sayfalar as i9dwaymarkSayfalarU4 } from './i9d-waymark-u4';
import { sayfalar as i9dwaymarkSayfalarU5 } from './i9d-waymark-u5';
import { sayfalar as i9dwaymarkSayfalarU6 } from './i9d-waymark-u6';
import { sayfalar as i9dwaymarkSayfalarU7 } from './i9d-waymark-u7';
import { sayfalar as i9dwaymarkSayfalarU8 } from './i9d-waymark-u8';

const ingilizce9WaymarkDersTemalari = [i9dwaymarkSayfalarU1, i9dwaymarkSayfalarU2, i9dwaymarkSayfalarU3, i9dwaymarkSayfalarU4, i9dwaymarkSayfalarU5, i9dwaymarkSayfalarU6, i9dwaymarkSayfalarU7, i9dwaymarkSayfalarU8];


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

export const ingilizce9WaymarkDers: Kitap = {
  slug: 'waymark-ders-kitabi',
  ad: 'Waymark Ders Kitabı',
  mebKitapId: 68,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/68/ingilizce-dersi-9sinif-ders-kitabi',
  kapak: '/kapak/9-sinif-ingilizce-ders-kitabi-waymark.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: ingilizce9WaymarkDersTemalari[index].flat(),
  })),
};
