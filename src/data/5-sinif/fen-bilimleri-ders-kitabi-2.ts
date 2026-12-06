import type { Kitap } from '../types';
import { sayfalarU4 } from './f5k2-u4';
import { sayfalarU5 } from './f5k2-u5';
import { sayfalarU6 } from './f5k2-u6';
import { sayfalarU7 } from './f5k2-u7';

export const fen5Kitap2: Kitap = {
  slug: 'ders-kitabi-2',
  ad: 'Ders Kitabı 2. Kitap',
  no: 2,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/20/fen-bilimleri-5sinif-ders-kitabi-2kitap',
  kapak: '/kapak/5-sinif-fen-bilimleri-ders-kitabi-2.webp',
  temalar: [
    { no: 4, ad: 'Işığın Dünyası', sayfalar: sayfalarU4 },
    { no: 5, ad: 'Maddenin Doğası', sayfalar: sayfalarU5 },
    { no: 6, ad: 'Yaşamımızdaki Elektrik', sayfalar: sayfalarU6 },
    { no: 7, ad: 'Sürdürülebilir Yaşam ve Geri Dönüşüm', sayfalar: sayfalarU7 },
  ],
};
