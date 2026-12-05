import type { Kitap } from '../types';
import { arapca7Tema1 } from './arapca7-tema1';
import { arapca7Tema2 } from './arapca7-tema2';
import { arapca7Tema3 } from './arapca7-tema3';
import { arapca7Tema4 } from './arapca7-tema4';
import { arapca7Tema5 } from './arapca7-tema5';
import { arapca7Tema6 } from './arapca7-tema6';

/**
 * 7. Sınıf Arapça Ders Kitabı (MEB Yayınları).
 * Cevaplar özgün ve kısa tutulmuş, kişisel üretim isteyen etkinliklere örnek yanıt eklenmiştir.
 * Kaynak PDF yerel kaynak olarak kullanılır; depoya eklenmez.
 */
export const arapca7Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: '7. Sınıf Arapça Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/508/arapca-7sinif-ders-kitabi',
  kapak: '/kapak/7-sinif-arapca-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Meslekler (المهن)', sayfalar: arapca7Tema1 },
    { no: 2, ad: 'Alışveriş (التسوق)', sayfalar: arapca7Tema2 },
    { no: 3, ad: 'Hava Durumu (الأحوال الجوية)', sayfalar: arapca7Tema3 },
    { no: 4, ad: 'Vatanım (وطني)', sayfalar: arapca7Tema4 },
    { no: 5, ad: 'İbadetler (العبادات)', sayfalar: arapca7Tema5 },
    { no: 6, ad: 'İletişim (الاتصالات)', sayfalar: arapca7Tema6 },
  ],
};
