import type { Kitap } from '../types';
import { sayfalar12_61 } from './sb5k2-s12-61';
import { sayfalar68_113 } from './sb5k2-s68-113';
import { sayfalar120_143 } from './sb5k2-s120-143';

export const sosyalBilgiler5Kitap2: Kitap = {
  slug: 'ders-kitabi-2',
  ad: 'Ders Kitabı 2. Kitap',
  no: 2,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/47/sosyal-bilgiler-5sinif-ders-kitabi-2kitap',
  kapak: '/kapak/5-sinif-sosyal-bilgiler-ders-kitabi-2.webp',
  temalar: [
    { no: 4, ad: 'Yaşayan Demokrasimiz', sayfalar: sayfalar12_61 },
    { no: 5, ad: 'Hayatımızdaki Ekonomi', sayfalar: sayfalar68_113 },
    { no: 6, ad: 'Teknoloji ve Sosyal Bilimler', sayfalar: sayfalar120_143 },
  ],
};
