import type { Kitap } from '../types';
import { almanca6DersLektion1 } from './a6d-t1';
import { almanca6DersLektion2 } from './a6d-t2';
import { almanca6DersLektion3 } from './a6d-t3';
import { almanca6DersLektion4 } from './a6d-t4';
import { almanca6DersLektion5 } from './a6d-t5';
import { almanca6DersLektion6 } from './a6d-t6';

export const almanca6Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/259/coklu-yabanci-dil-egitim-modeli-almanca-6sinif-ders-kitabi',
  kapak: '/kapak/6-sinif-almanca-cydem-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Meine Hobbys', sayfalar: almanca6DersLektion1 },
    { no: 2, ad: 'Mein Tag', sayfalar: almanca6DersLektion2 },
    { no: 3, ad: 'Die Jahreszeiten und das Wetter', sayfalar: almanca6DersLektion3 },
    { no: 4, ad: 'Mein Zuhause', sayfalar: almanca6DersLektion4 },
    { no: 5, ad: 'Meine Umgebung', sayfalar: almanca6DersLektion5 },
    { no: 6, ad: 'Die Tiere und ihre Eigenschaften', sayfalar: almanca6DersLektion6 },
  ],
};
