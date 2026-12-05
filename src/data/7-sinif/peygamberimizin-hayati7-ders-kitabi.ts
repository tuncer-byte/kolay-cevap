import type { Kitap } from '../types';
import { peygamberimizinHayati7Tema1 } from './peygamberimizin-hayati7-tema1';
import { peygamberimizinHayati7Tema2 } from './peygamberimizin-hayati7-tema2';
import { peygamberimizinHayati7Tema3 } from './peygamberimizin-hayati7-tema3';
import { peygamberimizinHayati7Tema4 } from './peygamberimizin-hayati7-tema4';

/**
 * 7. Sınıf Peygamberimizin Hayatı Ders Kitabı (MEB Yayınları, 2026-2027).
 * Cevap ve örnek açıklamalar özgün biçimde hazırlanmıştır.
 * Kaynak PDF yerelde kullanılır; depoya eklenmez.
 */
export const peygamberimizinHayati7Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/537/peygamberimizin-hayati-7sinif-ders-kitabi',
  kapak: '/kapak/7-sinif-peygamberimizin-hayati-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Hicret’ten Önce Peygamberimiz', sayfalar: peygamberimizinHayati7Tema1 },
    { no: 2, ad: 'Peygamberimizin Mekkeli Arkadaşları', sayfalar: peygamberimizinHayati7Tema2 },
    { no: 3, ad: 'Rehberim Peygamberim', sayfalar: peygamberimizinHayati7Tema3 },
    { no: 4, ad: 'İlim Hayatında Peygamberimiz', sayfalar: peygamberimizinHayati7Tema4 },
  ],
};
