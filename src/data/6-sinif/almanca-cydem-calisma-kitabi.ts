import type { Kitap } from '../types';
import { almanca6CalismaLektion1 } from './a6c-s11-18';
import { almanca6CalismaLektion2 } from './a6c-s21-28';
import { almanca6CalismaLektion3 } from './a6c-s31-38';
import { almanca6CalismaLektion4 } from './a6c-s41-48';
import { almanca6CalismaLektion5 } from './a6c-s51-60';
import { almanca6CalismaLektion6 } from './a6c-s63-72';

export const almanca6Calisma: Kitap = {
  slug: 'calisma-kitabi',
  ad: 'Çalışma Kitabı',
  tur: 'calisma',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/258/coklu-yabanci-dil-egitim-modeli-almanca-6sinif-calisma-kitabi',
  kapak: '/kapak/6-sinif-almanca-cydem-calisma-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Meine Hobbys', sayfalar: almanca6CalismaLektion1 },
    { no: 2, ad: 'Mein Tag', sayfalar: almanca6CalismaLektion2 },
    { no: 3, ad: 'Die Jahreszeiten und das Wetter', sayfalar: almanca6CalismaLektion3 },
    { no: 4, ad: 'Mein Zuhause', sayfalar: almanca6CalismaLektion4 },
    { no: 5, ad: 'Meine Umgebung', sayfalar: almanca6CalismaLektion5 },
    { no: 6, ad: 'Die Tiere und ihre Eigenschaften', sayfalar: almanca6CalismaLektion6 },
  ],
};
