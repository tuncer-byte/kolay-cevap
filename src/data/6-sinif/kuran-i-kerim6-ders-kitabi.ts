import type { Kitap } from '../types';
import { kuran6Tema1 } from './kk6d-t1';
import { kuran6Tema2 } from './kk6d-t2';
import { kuran6Tema3 } from './kk6d-t3';
import { kuran6Tema4 } from './kk6d-t4';

/**
 * 6. Sınıf Kur'an-ı Kerim Ders Kitabı.
 * Sesli tilavet ve ezber etkinlikleri öğretmen kontrolü gerektirir.
 */
export const kuran6Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/522/kuran-i-kerim-6sinif-ders-kitabi',
  kapak: '/kapak/6-sinif-kuran-i-kerim-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Kur’an-ı Kerim’i Tanıyorum', sayfalar: kuran6Tema1 },
    { no: 2, ad: 'Kur’an-ı Kerim’i Okumaya Giriş', sayfalar: kuran6Tema2 },
    { no: 3, ad: 'Kur’an-ı Kerim’i Öğreniyorum', sayfalar: kuran6Tema3 },
    { no: 4, ad: 'Kur’an-ı Kerim’i Okuyorum', sayfalar: kuran6Tema4 },
  ],
};
