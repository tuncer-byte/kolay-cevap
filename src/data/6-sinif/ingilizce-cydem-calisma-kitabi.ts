import type { Kitap, Tema } from '../types';
import { ingilizce6CydemCalismaTema1 } from './i6c-cydem-t1';
import { ingilizce6CydemCalismaTema2 } from './i6c-cydem-t2';
import { ingilizce6CydemCalismaTema3 } from './i6c-cydem-t3';
import { ingilizce6CydemCalismaTema4 } from './i6c-cydem-t4';
import { ingilizce6CydemCalismaTema5 } from './i6c-cydem-t5';
import { ingilizce6CydemCalismaTema6 } from './i6c-cydem-t6';
import { ingilizce6CydemCalismaTema7 } from './i6c-cydem-t7';
import { ingilizce6CydemCalismaTema8 } from './i6c-cydem-t8';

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
  ingilizce6CydemCalismaTema1,
  ingilizce6CydemCalismaTema2,
  ingilizce6CydemCalismaTema3,
  ingilizce6CydemCalismaTema4,
  ingilizce6CydemCalismaTema5,
  ingilizce6CydemCalismaTema6,
  ingilizce6CydemCalismaTema7,
  ingilizce6CydemCalismaTema8,
];

export const ingilizce6CydemCalisma: Kitap = {
  slug: 'calisma-kitabi',
  ad: 'Çalışma Kitabı (ÇYDEM)',
  tur: 'calisma',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/134/coklu-yabanci-dil-egitim-modeli-ingilizce-dersi-6sinif-calisma-kitabi',
  kapak: '/kapak/6-sinif-ingilizce-cydem-calisma-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: sayfalar[index],
  })),
};
