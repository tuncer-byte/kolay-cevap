import type { Kitap } from '../types';
import { sayfalarT4 } from './tr6k2-t4';
import { sayfalarT5 } from './tr6k2-t5';
import { sayfalarT6 } from './tr6k2-t6';

export const turkce6Kitap2: Kitap = {
  slug: 'ders-kitabi-2',
  ad: 'Ders Kitabı 2. Kitap',
  no: 2,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/61/turkce-6sinif-ders-kitabi-2kitap',
  kapak: '/kapak/6-sinif-turkce-ders-kitabi-2.webp',
  temalar: [
    { no: 4, ad: 'İletişim ve Sosyal İlişkiler', sayfalar: sayfalarT4 },
    { no: 5, ad: 'Bilim ve Teknoloji', sayfalar: sayfalarT5 },
    { no: 6, ad: 'Lider Ruhlar', sayfalar: sayfalarT6 },
  ],
};
