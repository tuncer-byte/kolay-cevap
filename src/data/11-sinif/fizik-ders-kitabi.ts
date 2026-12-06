import type { Kitap } from '../types';
import { sayfalar as i11fSayfalarU1 } from './i11f-u1';
import { sayfalar as i11fSayfalarU2 } from './i11f-u2';
import { sayfalar as i11fSayfalarU3 } from './i11f-u3';

const fizik11Temalar = [
  { no: 1, ad: 'Kuvvet ve Hareket', sayfalar: i11fSayfalarU1 },
  { no: 2, ad: 'Elektrik ve Manyetizma', sayfalar: i11fSayfalarU2 },
  { no: 3, ad: 'Optik', sayfalar: i11fSayfalarU3 },
];


export const fizik11Ders: Kitap = {
  slug: 'fizik-ders-kitabi',
  ad: 'Fizik Ders Kitabı',
  mebKitapId: 404,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/404/fizik-dersi-11sinif-ders-kitabi',
  kapak: '/kapak/11-sinif-fizik-ders-kitabi.webp',
  temalar: fizik11Temalar,
};
