import type { Kitap } from '../types';
import { sayfalar14_41 } from './f7k2-s14-41';
import { sayfalar44_73 } from './f7k2-s44-73';
import { sayfalar74_101 } from './f7k2-s74-101';
import { sayfalar104_127 } from './f7k2-s104-127';
import { sayfalar130_161 } from './f7k2-s130-161';

/**
 * 7. Sınıf Fen Bilimleri Ders Kitabı 2. Kitap (MEB Yayınları, 2026-2027).
 * Her kayıt kitabın bir sayfasıdır (URL: /7-sinif/fen-bilimleri/ders-kitabi-2/sayfa-N/).
 * Kaynak PDF yalnızca yerelde kullanılır (kaynak-pdf/, depoya girmez).
 */
export const fenBilimleri7Kitap2: Kitap = {
  slug: 'ders-kitabi-2',
  ad: 'Ders Kitabı 2. Kitap',
  no: 2,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/273/fen-bilimleri-7sinif-ders-kitabi-2kitap',
  kapak: '/kapak/7-sinif-fen-bilimleri-ders-kitabi-2.webp',
  temalar: [
    {
      no: 4,
      ad: 'Işığın Kırılması ve Mercekler',
      sayfalar: sayfalar14_41,
    },
    {
      no: 5,
      ad: 'Maddenin Doğasına Yolculuk',
      sayfalar: [...sayfalar44_73, ...sayfalar74_101],
    },
    {
      no: 6,
      ad: 'Elektriklenme',
      sayfalar: sayfalar104_127,
    },
    {
      no: 7,
      ad: 'Sürdürülebilir Yaşam ve Enerji',
      sayfalar: sayfalar130_161,
    },
  ],
};
