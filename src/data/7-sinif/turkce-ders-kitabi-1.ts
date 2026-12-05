import type { Kitap } from '../types';
import { sayfalarT1 } from './tr7k1-t1';
import { sayfalarT2 } from './tr7k1-t2';
import { sayfalarT3 } from './tr7k1-t3';

export const turkce7Kitap1: Kitap = {
  slug: 'ders-kitabi-1',
  ad: 'Ders Kitabı 1. Kitap',
  no: 1,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/287/turkce-7sinif-ders-kitabi-1kitap',
  kapak: '/kapak/7-sinif-turkce-ders-kitabi-1.webp',
  temalar: [
    { no: 1, ad: 'Hayat Boyu Gelişim', sayfalar: sayfalarT1 },
    { no: 2, ad: 'Bir Hilal Uğruna', sayfalar: sayfalarT2 },
    { no: 3, ad: 'İletişim ve Sosyal İlişkiler', sayfalar: sayfalarT3 },
  ],
};
