import type { Kitap } from '../types';
import { sayfalarU1 } from './f5k1-u1';
import { sayfalarU2 } from './f5k1-u2';
import { sayfalarU3 } from './f5k1-u3';

export const fen5Kitap1: Kitap = {
  slug: 'ders-kitabi-1',
  ad: 'Ders Kitabı 1. Kitap',
  no: 1,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/19/fen-bilimleri-5sinif-ders-kitabi-1kitap',
  kapak: '/kapak/5-sinif-fen-bilimleri-ders-kitabi-1.webp',
  temalar: [
    { no: 1, ad: 'Gökyüzündeki Komşularımız ve Biz', sayfalar: sayfalarU1 },
    { no: 2, ad: 'Kuvveti Tanıyalım', sayfalar: sayfalarU2 },
    { no: 3, ad: 'Canlıların Yapısına Yolculuk', sayfalar: sayfalarU3 },
  ],
};
