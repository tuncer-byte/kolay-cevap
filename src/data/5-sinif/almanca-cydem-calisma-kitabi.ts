import type { Kitap } from '../types';
import { almanca5CalismaLektion1 } from './a5c-s11-20';
import { almanca5CalismaLektion2 } from './a5c-s21-30';
import { almanca5CalismaLektion3 } from './a5c-s31-40';
import { almanca5CalismaLektion4 } from './a5c-s41-50';
import { almanca5CalismaLektion5 } from './a5c-s51-60';
import { almanca5CalismaLektion6 } from './a5c-s61-68';

export const almanca5Calisma: Kitap = {
  slug: 'calisma-kitabi',
  ad: 'Çalışma Kitabı (ÇYDEM)',
  tur: 'calisma',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/253/coklu-yabanci-dil-egitim-modeli-almanca-5sinif-calisma-kitabi',
  kapak: '/kapak/5-sinif-almanca-cydem-calisma-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Ich und Du!', sayfalar: almanca5CalismaLektion1 },
    { no: 2, ad: 'Das bin ich!', sayfalar: almanca5CalismaLektion2 },
    { no: 3, ad: 'Meine Familie', sayfalar: almanca5CalismaLektion3 },
    { no: 4, ad: 'Meine Schule', sayfalar: almanca5CalismaLektion4 },
    { no: 5, ad: 'Der Schulalltag', sayfalar: almanca5CalismaLektion5 },
    { no: 6, ad: 'Sport', sayfalar: almanca5CalismaLektion6 },
  ],
};
