import type { Kitap, Tema } from '../types';
import { ingilizce6CydemDersRevizyon } from './i6d-cydem-revizyon';
import { ingilizce6CydemDersTema1 } from './i6d-cydem-t1';
import { ingilizce6CydemDersTema2 } from './i6d-cydem-t2';
import { ingilizce6CydemDersTema3 } from './i6d-cydem-t3';
import { ingilizce6CydemDersTema4 } from './i6d-cydem-t4';
import { ingilizce6CydemDersTema5 } from './i6d-cydem-t5';
import { ingilizce6CydemDersTema6 } from './i6d-cydem-t6';
import { ingilizce6CydemDersTema7 } from './i6d-cydem-t7';
import { ingilizce6CydemDersTema8 } from './i6d-cydem-t8';

const temaAdlari = [
  'School Life & Education',
  'Classroom Life & Learning',
  'Personal Life & Well-Being',
  'Family Life & Home',
  'Life in the Neighbourhood, City & Social Life',
  'Life in the World & Culture',
  'Life in Nature & Global Problems',
  'Life in the Universe & Future',
];

const sayfalar = [
  ingilizce6CydemDersTema1,
  ingilizce6CydemDersTema2,
  ingilizce6CydemDersTema3,
  ingilizce6CydemDersTema4,
  ingilizce6CydemDersTema5,
  ingilizce6CydemDersTema6,
  ingilizce6CydemDersTema7,
  ingilizce6CydemDersTema8,
];

export const ingilizce6CydemDers: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı (ÇYDEM)',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/133/coklu-yabanci-dil-egitim-modeli-ingilizce-dersi-6sinif-ders-kitabi',
  kapak: '/kapak/6-sinif-ingilizce-cydem-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: index === 0
      ? [...ingilizce6CydemDersRevizyon, ...sayfalar[index]]
      : sayfalar[index],
  })),
};
