import type { Kitap } from '../types';
import { sayfalar12_45 } from './sb5k1-s12-45';
import { sayfalar50_93 } from './sb5k1-s50-93';
import { sayfalar100_145 } from './sb5k1-s100-145';

export const sosyalBilgiler5Kitap1: Kitap = {
  slug: 'ders-kitabi-1',
  ad: 'Ders Kitabı 1. Kitap',
  no: 1,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/46/sosyal-bilgiler-5sinif-ders-kitabi-1kitap',
  kapak: '/kapak/5-sinif-sosyal-bilgiler-ders-kitabi-1.webp',
  temalar: [
    { no: 1, ad: 'Birlikte Yaşamak', sayfalar: sayfalar12_45 },
    { no: 2, ad: 'Evimiz Dünya', sayfalar: sayfalar50_93 },
    { no: 3, ad: 'Ortak Mirasımız', sayfalar: sayfalar100_145 },
  ],
};
