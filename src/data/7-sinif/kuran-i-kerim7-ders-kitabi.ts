import type { Kitap } from '../types';
import { kuran7Tema1 } from './kuran-i-kerim7-tema1';
import { kuran7Tema2 } from './kuran-i-kerim7-tema2';
import { kuran7Tema3 } from './kuran-i-kerim7-tema3';
import { kuran7Tema4 } from './kuran-i-kerim7-tema4';

/**
 * 7. Sınıf Kur'an-ı Kerim Ders Kitabı (MEB, 2026).
 * Cevaplar özgün ve kısa tutulmuştur; sesli tilavetler öğretmen kontrolü gerektirir.
 */
export const kuran7Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/523/kuran-i-kerim-7sinif-ders-kitabi',
  kapak: '/kapak/7-sinif-kuran-i-kerim-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Kur’an-ı Kerim’i Tanıyorum', sayfalar: kuran7Tema1 },
    { no: 2, ad: 'Kur’an-ı Kerim’i Okumaya Giriş', sayfalar: kuran7Tema2 },
    { no: 3, ad: 'Kur’an-ı Kerim’i Öğreniyorum', sayfalar: kuran7Tema3 },
    { no: 4, ad: 'Kur’an-ı Kerim’i Okuyorum', sayfalar: kuran7Tema4 },
  ],
};
