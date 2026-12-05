import type { Kitap } from '../types';
import { sayfalarT4 } from './tr7k2-t4';
import { sayfalarT5 } from './tr7k2-t5';
import { sayfalarT6 } from './tr7k2-t6';

export const turkce7Kitap2: Kitap = {
  slug: 'ders-kitabi-2',
  ad: 'Ders Kitabı 2. Kitap',
  no: 2,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/288/turkce-7sinif-ders-kitabi-2kitap',
  kapak: '/kapak/7-sinif-turkce-ders-kitabi-2.webp',
  temalar: [
    { no: 4, ad: 'Türk Sanatı', sayfalar: sayfalarT4 },
    { no: 5, ad: 'Okuma Kültürü', sayfalar: sayfalarT5 },
    { no: 6, ad: 'Hak ve Sorumluluklar', sayfalar: sayfalarT6 },
  ],
};
