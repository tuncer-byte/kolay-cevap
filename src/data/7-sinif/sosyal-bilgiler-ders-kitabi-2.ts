import type { Kitap } from '../types';
import { sayfalar12_40 } from './sb7k2-s12-40';
import { sayfalar41_71 } from './sb7k2-s41-71';
import { sayfalar74_111 } from './sb7k2-s74-111';
import { sayfalar114_145 } from './sb7k2-s114-145';

/**
 * 7. Sınıf Sosyal Bilgiler Ders Kitabı 2. Kitap (MEB Yayınları, 2026-2027).
 * Her kayıt kitabın bir sayfasıdır (URL: /7-sinif/sosyal-bilgiler/ders-kitabi-2/sayfa-N/).
 * Kaynak PDF yalnızca yerelde kullanılır (kaynak-pdf/, depoya girmez).
 */
export const sosyalBilgiler7Kitap2: Kitap = {
  slug: 'ders-kitabi-2',
  ad: 'Ders Kitabı 2. Kitap',
  no: 2,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/290/sosyal-bilgileri-7sinif-ders-kitabi-2kitap',
  kapak: '/kapak/7-sinif-sosyal-bilgiler-ders-kitabi-2.webp',
  temalar: [
    {
      no: 4,
      ad: 'Yaşayan Demokrasimiz',
      sayfalar: [...sayfalar12_40, ...sayfalar41_71],
    },
    {
      no: 5,
      ad: 'Hayatımızdaki Ekonomi',
      sayfalar: sayfalar74_111,
    },
    {
      no: 6,
      ad: 'Teknoloji ve Sosyal Bilimler',
      sayfalar: sayfalar114_145,
    },
  ],
};
