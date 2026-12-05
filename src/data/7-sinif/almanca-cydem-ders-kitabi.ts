import type { Kitap } from '../types';
import { almanca7DersTema1 } from './almanca7-ders-tema1';
import { almanca7DersTema2 } from './almanca7-ders-tema2';
import { almanca7DersTema3 } from './almanca7-ders-tema3';
import { almanca7DersTema4 } from './almanca7-ders-tema4';
import { almanca7DersTema5 } from './almanca7-ders-tema5';
import { almanca7DersTema6 } from './almanca7-ders-tema6';

/**
 * 7. Sınıf Almanca (ÇYDEM) Ders Kitabı (MEB Yayınları, 2026-2027).
 * Etkinlik cevapları ve örnek metinler özgün biçimde hazırlanmıştır.
 * Kaynak PDF yalnızca yerelde kullanılır (kaynak-pdf/, depoya girmez).
 */
export const almanca7Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/264/coklu-yabanci-dil-egitim-modeli-almanca-7sinif-ders-kitabi',
  kapak: '/kapak/7-sinif-almanca-cydem-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Die Freundschaft', sayfalar: almanca7DersTema1 },
    { no: 2, ad: 'Essen und Trinken', sayfalar: almanca7DersTema2 },
    { no: 3, ad: 'Die Freizeitaktivitäten am Wochenende', sayfalar: almanca7DersTema3 },
    { no: 4, ad: 'Der Körper', sayfalar: almanca7DersTema4 },
    { no: 5, ad: 'Die Regeln zu Hause', sayfalar: almanca7DersTema5 },
    { no: 6, ad: 'Die Reiseziele', sayfalar: almanca7DersTema6 },
  ],
};
