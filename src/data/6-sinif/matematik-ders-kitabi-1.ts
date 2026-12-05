import type { Kitap } from '../types';
import { sayfalar14_26 } from './m6k1-s14-26';
import { sayfalar27_40 } from './m6k1-s27-40';
import { sayfalar41_59 } from './m6k1-s41-59';
import { sayfalar62_83 } from './m6k1-s62-83';
import { sayfalar86_99 } from './m6k1-s86-99';
import { sayfalar100_110 } from './m6k1-s100-110';
import { sayfalar111_128 } from './m6k1-s111-128';
import { sayfalar129_138 } from './m6k1-s129-138';
import { sayfalar139_151 } from './m6k1-s139-151';
import { sayfalar152_161 } from './m6k1-s152-161';
import { sayfalar164_181 } from './m6k1-s164-181';
import { sayfalar182_200 } from './m6k1-s182-200';
import { sayfalar201_219 } from './m6k1-s201-219';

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
    { no: 3, ad: 'Sayılar ve Nicelikler (2)', sayfalar: [...sayfalar86_99, ...sayfalar100_110, ...sayfalar111_128, ...sayfalar129_138, ...sayfalar139_151, ...sayfalar152_161] },
    { no: 4, ad: 'İstatistiksel Araştırma Süreci', sayfalar: [...sayfalar164_181, ...sayfalar182_200, ...sayfalar201_219] },
  ],
};
