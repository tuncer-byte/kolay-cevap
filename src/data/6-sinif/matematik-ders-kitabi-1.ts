import type { Kitap } from '../types';
import { sayfalar14_26 } from './m6k1-s14-26';
import { sayfalar27_40 } from './m6k1-s27-40';
import { sayfalar41_59 } from './m6k1-s41-59';
import { sayfalar62_83 } from './m6k1-s62-83';

/**
 * 6. Sınıf Matematik Ders Kitabı 1. Kitap (MEB Yayınları, 2026-2027).
 * Her kayıt kitabın bir sayfasıdır (URL: /6-sinif/matematik/ders-kitabi-1/sayfa-N/).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 * Kaynak PDF yalnızca yerelde kullanılır (kaynak-pdf/, depoya girmez).
 */
export const matematik6Kitap1: Kitap = {
  slug: 'ders-kitabi-1',
  ad: 'Ders Kitabı 1. Kitap',
  no: 1,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/54/matematik-6sinif-ders-kitabi-1kitap',
  kapak: '/kapak/6-sinif-matematik-ders-kitabi-1.webp',
  temalar: [
    { no: 1, ad: 'Sayılar ve Nicelikler (1)', sayfalar: [...sayfalar14_26, ...sayfalar27_40, ...sayfalar41_59] },
    { no: 2, ad: 'Veriden Olasılığa', sayfalar: [...sayfalar62_83] },
  ],
};
