import type { Kitap } from '../types';
import { muzik5Tema1 } from './muzik5-t1';
import { muzik5Tema2 } from './muzik5-t2';

export const muzik5Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/138/muzik-5sinif-ders-kitabi',
  kapak: '/kapak/5-sinif-muzik-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Müzik Dili', sayfalar: muzik5Tema1 },
    { no: 2, ad: 'Müzik Kültürü', sayfalar: muzik5Tema2 },
  ],
};
