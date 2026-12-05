import type { Kitap } from '../types';
import { almanca7Calisma11_19 } from './a7c-s11-19';
import { almanca7Calisma21_32 } from './a7c-s21-32';
import { almanca7Calisma33_42 } from './a7c-s33-42';
import { almanca7Calisma43_54 } from './a7c-s43-54';
import { almanca7Calisma55_66 } from './a7c-s55-66';
import { almanca7Calisma67_77 } from './a7c-s67-77';

/**
 * 7. Sınıf Almanca (ÇYDEM) Çalışma Kitabı (MEB Yayınları, 2026-2027).
 * Kitap sayfaları ayrı URL'lerde yayımlanır. Sorular kısa ve özgün biçimde özetlenmiş,
 * cevaplar çalışma kitabının yerel kaynak PDF'i kontrol edilerek hazırlanmıştır.
 * Kaynak PDF yalnızca yerelde kullanılır (kaynak-pdf/, depoya girmez).
 */
export const almanca7Calisma: Kitap = {
  slug: 'calisma-kitabi',
  ad: 'Çalışma Kitabı',
  tur: 'calisma',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/262/coklu-yabanci-dil-egitim-modeli-almanca-7sinif-calisma-kitabi',
  kapak: '/kapak/7-sinif-almanca-cydem-calisma-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Die Freundschaft', sayfalar: almanca7Calisma11_19 },
    { no: 2, ad: 'Essen und Trinken', sayfalar: almanca7Calisma21_32 },
    { no: 3, ad: 'Die Freizeitaktivitäten am Wochenende', sayfalar: almanca7Calisma33_42 },
    { no: 4, ad: 'Mein Körper', sayfalar: almanca7Calisma43_54 },
    { no: 5, ad: 'Die Regeln zu Hause', sayfalar: almanca7Calisma55_66 },
    { no: 6, ad: 'Die Reiseziele', sayfalar: almanca7Calisma67_77 },
  ],
};
