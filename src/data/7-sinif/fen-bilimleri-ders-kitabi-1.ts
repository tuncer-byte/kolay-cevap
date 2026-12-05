import type { Kitap } from '../types';
import { sayfalar14_33 } from './f7k1-s14-33';
import { sayfalar34_55 } from './f7k1-s34-55';
import { sayfalar58_70 } from './f7k1-s58-70';
import { sayfalar71_85 } from './f7k1-s71-85';
import { sayfalar88_100 } from './f7k1-s88-100';
import { sayfalar101_128 } from './f7k1-s101-128';
import { sayfalar129_148 } from './f7k1-s129-148';

/**
 * 7. Sınıf Fen Bilimleri Ders Kitabı 1. Kitap (MEB Yayınları, 2026-2027).
 * Her kayıt kitabın bir sayfasıdır (URL: /7-sinif/fen-bilimleri/ders-kitabi-1/sayfa-N/).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 * Kaynak PDF yalnızca yerelde kullanılır (kaynak-pdf/, depoya girmez).
 */
export const fenBilimleri7Kitap1: Kitap = {
  slug: 'ders-kitabi-1',
  ad: 'Ders Kitabı 1. Kitap',
  no: 1,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/272/fen-bilimleri-7sinif-ders-kitabi-1kitap',
  kapak: '/kapak/7-sinif-fen-bilimleri-ders-kitabi-1.webp',
  temalar: [
    {
      no: 1,
      ad: 'Uzay Çağı',
      sayfalar: [...sayfalar14_33, ...sayfalar34_55],
    },
    {
      no: 2,
      ad: 'Kuvvet ve Enerjiyi Keşfedelim',
      sayfalar: [...sayfalar58_70, ...sayfalar71_85],
    },
    {
      no: 3,
      ad: 'Vücudumuzdaki Sistemler',
      sayfalar: [...sayfalar88_100, ...sayfalar101_128, ...sayfalar129_148],
    },
  ],
};
