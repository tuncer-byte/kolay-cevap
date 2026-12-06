import type { Kitap, Tema } from '../types';
import { ingilizce9WaymarkCalismaTemalari } from './i9w-waymark-cevaplari';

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
