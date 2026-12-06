import type { Kitap } from '../types';
import { sayfalarT4 } from './tr5k2-t4';
import { sayfalarT5 } from './tr5k2-t5';
import { sayfalarT6 } from './tr5k2-t6';

export const turkce5Kitap2: Kitap = {
  slug: 'ders-kitabi-2',
  ad: 'Ders Kitabı 2. Kitap',
  no: 2,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/34/turkce-5sinif-ders-kitabi-2kitap',
  kapak: '/kapak/5-sinif-turkce-ders-kitabi-2.webp',
  temalar: [
    { no: 4, ad: 'Geleneklerimiz', sayfalar: sayfalarT4 },
    { no: 5, ad: 'İletişim ve Sosyal İlişkiler', sayfalar: sayfalarT5 },
    { no: 6, ad: 'Sağlıklı Yaşıyorum', sayfalar: sayfalarT6 },
  ],
};
