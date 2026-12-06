import type { Kitap, Tema } from '../types';
import { ingilizce9WaymarkDersTemalari } from './i9d-waymark-cevaplari';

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
