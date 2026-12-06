import type { Kitap } from '../types';
import { peygamberimizinHayati6Tema1 } from './peygamberimizin-hayati6-t1';
import { peygamberimizinHayati6Tema2 } from './peygamberimizin-hayati6-t2';
import { peygamberimizinHayati6Tema3 } from './peygamberimizin-hayati6-t3';
import { peygamberimizinHayati6Tema4 } from './peygamberimizin-hayati6-t4';

export const peygamberimizinHayati6Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/536/peygamberimizin-hayati-6sinif-ders-kitabi',
  kapak: '/kapak/6-sinif-peygamberimizin-hayati-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Gençlik Yıllarında Peygamberimiz', sayfalar: peygamberimizinHayati6Tema1 },
    { no: 2, ad: 'Peygamberimizin Çevresindeki Gençler', sayfalar: peygamberimizinHayati6Tema2 },
    { no: 3, ad: 'Rehberim Peygamberim', sayfalar: peygamberimizinHayati6Tema3 },
    { no: 4, ad: 'Toplumsal Hayatta Peygamberimiz', sayfalar: peygamberimizinHayati6Tema4 },
  ],
};
