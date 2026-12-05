import type { Kitap } from '../types';
import { almanca8Calisma11_18 } from './a8c-s11-18';
import { almanca8Calisma21_30 } from './a8c-s21-30';
import { almanca8Calisma33_40 } from './a8c-s33-40';
import { almanca8Calisma43_50 } from './a8c-s43-50';
import { almanca8Calisma53_60 } from './a8c-s53-60';
import { almanca8Calisma63_71 } from './a8c-s63-71';

/**
 * 8. Sınıf Almanca (ÇYDEM) Çalışma Kitabı (MEB Yayınları, 2026-2027).
 * Cevaplar, çalışma kitabının resmî PDF'i yerel kaynak olarak kontrol edilerek hazırlanmıştır.
 * Kaynak PDF depoya eklenmez.
 */
export const almanca8Calisma: Kitap = {
  slug: 'calisma-kitabi',
  ad: 'Çalışma Kitabı',
  tur: 'calisma',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/266/coklu-yabanci-dil-egitim-modeli-almanca-8sinif-calisma-kitabi',
  kapak: '/kapak/8-sinif-almanca-cydem-calisma-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Die Regeln in der Schule', sayfalar: almanca8Calisma11_18 },
    { no: 2, ad: 'Besondere Tage und Traditionen in Türkiye', sayfalar: almanca8Calisma21_30 },
    { no: 3, ad: 'Rund ums Kochen und Einkaufen', sayfalar: almanca8Calisma33_40 },
    { no: 4, ad: 'Medien und Kommunikation', sayfalar: almanca8Calisma43_50 },
    { no: 5, ad: 'Unsere Lebensräume: Stadt, Land und Umwelt', sayfalar: almanca8Calisma53_60 },
    { no: 6, ad: 'Meine Zukunftspläne und Berufswünsche', sayfalar: almanca8Calisma63_71 },
  ],
};
