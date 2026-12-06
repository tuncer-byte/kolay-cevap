import type { Kitap } from '../types';
import { sayfalarT1 } from './tr6k1-t1';
import { sayfalarT2 } from './tr6k1-t2';
import { sayfalarT3 } from './tr6k1-t3';

export const turkce6Kitap1: Kitap = {
  slug: 'ders-kitabi-1',
  ad: 'Ders Kitabı 1. Kitap',
  no: 1,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/60/turkce-6sinif-ders-kitabi-1kitap',
  kapak: '/kapak/6-sinif-turkce-ders-kitabi-1.webp',
  temalar: [
    { no: 1, ad: 'Dilimizin Zenginliği', sayfalar: sayfalarT1 },
    { no: 2, ad: 'Bağımsızlık Yolu', sayfalar: sayfalarT2 },
    { no: 3, ad: 'Farklı Dünyalar', sayfalar: sayfalarT3 },
  ],
};
