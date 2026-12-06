import type { Kitap, Tema } from '../types';
import {
  ingilizce9DersTekrar1,
  ingilizce9DersTema1,
  ingilizce9DersTema2,
  ingilizce9DersTema3,
  ingilizce9DersTema4,
  ingilizce9DersTema5,
  ingilizce9DersTema6,
  ingilizce9DersTema7,
  ingilizce9DersTema8,
} from './i9d-cevaplari';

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
