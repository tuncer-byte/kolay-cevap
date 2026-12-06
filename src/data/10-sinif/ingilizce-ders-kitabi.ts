import type { Kitap, Tema } from '../types';
import { ingilizce10DersTemalari } from './i10d-cevaplari';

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
