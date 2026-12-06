import type { Kitap } from '../types';
import { sayfalar12_47 } from './sb6k2-s12-47';
import { sayfalar48_87 } from './sb6k2-s48-87';
import { sayfalar88_113 } from './sb6k2-s88-113';

export const sosyalBilgiler6Kitap2: Kitap = {
  slug: 'ders-kitabi-2',
  ad: 'Ders Kitabı 2. Kitap',
  no: 2,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/57/sosyal-bilgileri-6sinif-ders-kitabi-2kitap',
  kapak: '/kapak/6-sinif-sosyal-bilgiler-ders-kitabi-2.webp',
  temalar: [
    { no: 4, ad: 'Yaşayan Demokrasimiz', sayfalar: sayfalar12_47 },
    { no: 5, ad: 'Hayatımızdaki Ekonomi', sayfalar: sayfalar48_87 },
    { no: 6, ad: 'Teknoloji ve Sosyal Bilimler', sayfalar: sayfalar88_113 },
  ],
};
