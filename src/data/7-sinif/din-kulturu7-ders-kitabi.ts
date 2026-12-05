import type { Kitap } from '../types';
import { dinKulturu7Tema1 } from './din-kulturu7-tema1';
import { dinKulturu7Tema2 } from './din-kulturu7-tema2';
import { dinKulturu7Tema3 } from './din-kulturu7-tema3';
import { dinKulturu7Tema4 } from './din-kulturu7-tema4';
import { dinKulturu7Tema5 } from './din-kulturu7-tema5';

/**
 * 7. Sınıf Din Kültürü ve Ahlak Bilgisi Ders Kitabı (MEB Yayınları, 2026-2027).
 * Cevaplar özgün ve kısa tutulmuş; açık uçlu sorular örnek cevap olarak belirtilmiştir.
 * Kaynak PDF yerelde kullanılır (kaynak-pdf/, depoya girmez).
 */
export const dinKulturu7Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/516/din-kulturu-ve-ahlak-bilgisi-7sinif-ders-kitabi',
  kapak: '/kapak/7-sinif-din-kulturu-ve-ahlak-bilgisi-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Melek ve Ahiret İnancı', sayfalar: dinKulturu7Tema1 },
    { no: 2, ad: 'Hac, Umre ve Kurban', sayfalar: dinKulturu7Tema2 },
    { no: 3, ad: 'İslam Düşüncesinde Yorumlar', sayfalar: dinKulturu7Tema3 },
    { no: 4, ad: 'Peygamber Olarak Hz. Muhammed', sayfalar: dinKulturu7Tema4 },
    { no: 5, ad: 'Yaşayan Dünya Dinleri', sayfalar: dinKulturu7Tema5 },
  ],
};
