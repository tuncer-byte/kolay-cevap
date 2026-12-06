import type { Kitap } from '../types';
import { sayfalarT1 } from './m5k1-t1';
import { sayfalarT2 } from './m5k1-t2';
import { sayfalarT3 } from './m5k1-t3';

export const matematik5Kitap1: Kitap = {
  slug: 'ders-kitabi-1',
  ad: 'Ders Kitabı 1. Kitap',
  no: 1,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/25/matematik-5sinif-ders-kitabi-1kitap',
  kapak: '/kapak/5-sinif-matematik-ders-kitabi-1.webp',
  temalar: [
    { no: 1, ad: 'Geometrik Şekiller', sayfalar: sayfalarT1 },
    { no: 2, ad: 'Sayılar ve Nicelikler (1): Doğal Sayılar ve İşlemler', sayfalar: sayfalarT2 },
    { no: 3, ad: 'Geometrik Nicelikler', sayfalar: sayfalarT3 },
  ],
};
