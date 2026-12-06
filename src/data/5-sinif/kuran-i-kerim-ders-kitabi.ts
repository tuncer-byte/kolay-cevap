import type { Kitap } from '../types';
import { kuran5Tema1 } from './kk5d-t1';
import { kuran5Tema2 } from './kk5d-t2';
import { kuran5Tema3 } from './kk5d-t3';
import { kuran5Tema4 } from './kk5d-t4';

export const kuran5Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/521/kuran-i-kerim-5sinif-ders-kitabi',
  kapak: '/kapak/5-sinif-kuran-i-kerim-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Kur’an-ı Kerim’i Tanıyorum', sayfalar: kuran5Tema1 },
    { no: 2, ad: 'Kur’an-ı Kerim’i Okumaya Giriş', sayfalar: kuran5Tema2 },
    { no: 3, ad: 'Kur’an-ı Kerim’i Öğreniyorum', sayfalar: kuran5Tema3 },
    { no: 4, ad: 'Kur’an-ı Kerim’i Okuyorum', sayfalar: kuran5Tema4 },
  ],
};
