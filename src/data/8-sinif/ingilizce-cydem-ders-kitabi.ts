import type { Kitap, Tema } from '../types';
import { ingilizce8DersTema1 } from './i8d-s30-42';
import { ingilizce8DersTema2 } from './i8d-s45-58';
import { ingilizce8DersTema3 } from './i8d-s62-74';
import { ingilizce8DersTema4 } from './i8d-s78-90';
import { ingilizce8DersTema5 } from './i8d-s94-106';
import { ingilizce8DersTema6 } from './i8d-s109-122';
import { ingilizce8DersTema7 } from './i8d-s126-138';
import { ingilizce8DersTema8 } from './i8d-s140-154';

const temaAdlari = [
  'School Life & Education',
  'Classroom Life & Learning',
  'Personal Life & Well-Being',
  'Family Life & Home',
  'Life in the Neighbourhood & City & Social Life',
  'Life in the World & Culture',
  'Life in Nature & Global Problems',
  'Life in the Universe & The Future',
];

const sayfalar = [
  ingilizce8DersTema1,
  ingilizce8DersTema2,
  ingilizce8DersTema3,
  ingilizce8DersTema4,
  ingilizce8DersTema5,
  ingilizce8DersTema6,
  ingilizce8DersTema7,
  ingilizce8DersTema8,
];

export const ingilizce8Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/302/coklu-yabanci-dil-egitim-modeli-ingilizce-8sinif-ders-kitabi',
  kapak: '/kapak/8-sinif-ingilizce-cydem-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: sayfalar[index],
  })),
};
