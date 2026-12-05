import type { Kitap } from '../types';
import { sayfalar12_55 } from './sb7k1-s12-55';
import { sayfalar58_83 } from './sb7k1-s58-83';
import { sayfalar86_123 } from './sb7k1-s86-123';
import { sayfalar124_159 } from './sb7k1-s124-159';

/**
 * 7. Sınıf Sosyal Bilgiler Ders Kitabı 1. Kitap (MEB Yayınları, 2026-2027).
 * Her kayıt kitabın bir sayfasıdır (URL: /7-sinif/sosyal-bilgiler/ders-kitabi-1/sayfa-N/).
 * Kaynak PDF yalnızca yerelde kullanılır (kaynak-pdf/, depoya girmez).
 */
export const sosyalBilgiler7Kitap1: Kitap = {
  slug: 'ders-kitabi-1',
  ad: 'Ders Kitabı 1. Kitap',
  no: 1,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/289/sosyal-bilgileri-7sinif-ders-kitabi-1kitap',
  kapak: '/kapak/7-sinif-sosyal-bilgiler-ders-kitabi-1.webp',
  temalar: [
    {
      no: 1,
      ad: 'Birlikte Yaşamak',
      sayfalar: sayfalar12_55,
    },
    {
      no: 2,
      ad: 'Evimiz Dünya',
      sayfalar: sayfalar58_83,
    },
    {
      no: 3,
      ad: 'Ortak Mirasımız',
      sayfalar: [...sayfalar86_123, ...sayfalar124_159],
    },
  ],
};
