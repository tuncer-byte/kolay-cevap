import type { Kitap } from '../types';
import { peygamberHayati5Unite1 } from './ph5d-u1';
import { peygamberHayati5Unite2 } from './ph5d-u2';
import { peygamberHayati5Unite3 } from './ph5d-u3';
import { peygamberHayati5Unite4 } from './ph5d-u4';

export const peygamberimizinHayati5Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/535/peygamberimizin-hayati-5sinif-ders-kitabi',
  kapak: '/kapak/5-sinif-peygamberimizin-hayati-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Çocukluk Yıllarında Peygamberimiz', sayfalar: peygamberHayati5Unite1 },
    { no: 2, ad: 'Peygamberimizin Çevresindeki Çocuklar', sayfalar: peygamberHayati5Unite2 },
    { no: 3, ad: 'Rehberim Peygamberim', sayfalar: peygamberHayati5Unite3 },
    { no: 4, ad: 'Aile Hayatında Peygamberimiz', sayfalar: peygamberHayati5Unite4 },
  ],
};
