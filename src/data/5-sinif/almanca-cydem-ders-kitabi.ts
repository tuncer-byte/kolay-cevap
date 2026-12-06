import type { Kitap } from '../types';
import { almanca5DersLektion1 } from './a5d-t1';
import { almanca5DersLektion2 } from './a5d-t2';
import { almanca5DersLektion3 } from './a5d-t3';
import { almanca5DersLektion4 } from './a5d-t4';
import { almanca5DersLektion5 } from './a5d-t5';
import { almanca5DersLektion6 } from './a5d-t6';

export const almanca5Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı (ÇYDEM)',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/254/coklu-yabanci-dil-egitim-modeli-almanca-5sinif-ders-kitabi',
  kapak: '/kapak/5-sinif-almanca-cydem-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Ich und Du!', sayfalar: almanca5DersLektion1 },
    { no: 2, ad: 'Das bin ich!', sayfalar: almanca5DersLektion2 },
    { no: 3, ad: 'Meine Familie', sayfalar: almanca5DersLektion3 },
    { no: 4, ad: 'Meine Schule', sayfalar: almanca5DersLektion4 },
    { no: 5, ad: 'Der Schulalltag', sayfalar: almanca5DersLektion5 },
    { no: 6, ad: 'Sport', sayfalar: almanca5DersLektion6 },
  ],
};
