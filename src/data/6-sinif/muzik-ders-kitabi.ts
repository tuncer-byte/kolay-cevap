import type { Kitap } from '../types';
import { muzik6Tema1 } from './muzik6-t1';
import { muzik6Tema2 } from './muzik6-t2';

export const muzik6Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/284/muzik-6sinif-ders-kitabi',
  kapak: '/kapak/6-sinif-muzik-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Müzik Dili', sayfalar: muzik6Tema1 },
    { no: 2, ad: 'Müzik Kültürü', sayfalar: muzik6Tema2 },
  ],
};
