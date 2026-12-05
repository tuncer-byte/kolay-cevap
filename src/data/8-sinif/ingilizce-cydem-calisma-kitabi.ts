import type { Kitap, Tema } from '../types';
import { ingilizce8CalismaSayfalari } from './i8c-s10-77';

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

export const ingilizce8Calisma: Kitap = {
  slug: 'calisma-kitabi',
  ad: 'Çalışma Kitabı',
  tur: 'calisma',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/303/coklu-yabanci-dil-egitim-modeli-ingilizce-8sinif-calisma-kitabi',
  kapak: '/kapak/8-sinif-ingilizce-cydem-calisma-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: ingilizce8CalismaSayfalari.filter((sayfa) =>
      sayfa.etkinlikler[0]?.tur === `Theme ${index + 1}`,
    ),
  })),
};
