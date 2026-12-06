import type { Kitap } from '../types';
import { sayfalar12_53 } from './sb6k1-s12-53';
import { sayfalar54_107 } from './sb6k1-s54-107';
import { sayfalar108_177 } from './sb6k1-s108-177';

export const sosyalBilgiler6Kitap1: Kitap = {
  slug: 'ders-kitabi-1',
  ad: 'Ders Kitabı 1. Kitap',
  no: 1,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/56/sosyal-bilgileri-6sinif-ders-kitabi-1kitap',
  kapak: '/kapak/6-sinif-sosyal-bilgiler-ders-kitabi-1.webp',
  temalar: [
    { no: 1, ad: 'Birlikte Yaşamak', sayfalar: sayfalar12_53 },
    { no: 2, ad: 'Evimiz Dünya', sayfalar: sayfalar54_107 },
    { no: 3, ad: 'Ortak Mirasımız', sayfalar: sayfalar108_177 },
  ],
};
