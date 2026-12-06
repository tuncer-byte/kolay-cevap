import type { Kitap } from '../types';
import { dinKulturu5Tema1 } from './dk5d-t1';
import { dinKulturu5Tema2 } from './dk5d-t2';
import { dinKulturu5Tema3 } from './dk5d-t3';
import { dinKulturu5Tema4 } from './dk5d-t4';
import { dinKulturu5Tema5 } from './dk5d-t5';

export const dinKulturu5Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/18/din-kulturu-ve-ahlak-bilgisi-5sinif-ders-kitabi',
  kapak: '/kapak/5-sinif-din-kulturu-ve-ahlak-bilgisi-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Allah İnancı', sayfalar: dinKulturu5Tema1 },
    { no: 2, ad: 'Namaz', sayfalar: dinKulturu5Tema2 },
    { no: 3, ad: 'Kur’an-ı Kerim', sayfalar: dinKulturu5Tema3 },
    { no: 4, ad: 'Peygamber Kıssaları', sayfalar: dinKulturu5Tema4 },
    { no: 5, ad: 'Mimarimizde Dinî Motifler', sayfalar: dinKulturu5Tema5 },
  ],
};
