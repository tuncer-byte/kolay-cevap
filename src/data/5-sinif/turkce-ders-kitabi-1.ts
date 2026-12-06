import type { Kitap } from '../types';
import { sayfalarT1 } from './tr5k1-t1';
import { sayfalarT2 } from './tr5k1-t2';
import { sayfalarT3 } from './tr5k1-t3';

export const turkce5Kitap1: Kitap = {
  slug: 'ders-kitabi-1',
  ad: 'Ders Kitabı 1. Kitap',
  no: 1,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/33/turkce-5sinif-ders-kitabi-1kitap',
  kapak: '/kapak/5-sinif-turkce-ders-kitabi-1.webp',
  temalar: [
    { no: 1, ad: 'Oyun Dünyası', sayfalar: sayfalarT1 },
    { no: 2, ad: 'Atatürk’ü Tanımak', sayfalar: sayfalarT2 },
    { no: 3, ad: 'Duygularımı Tanıyorum', sayfalar: sayfalarT3 },
  ],
};
