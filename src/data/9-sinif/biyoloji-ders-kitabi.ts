import type { Kitap, Tema } from '../types';
import { sayfalar as i9bSayfalarU1 } from './i9b-u1';
import { sayfalar as i9bSayfalarU2 } from './i9b-u2';

const biyoloji9Temalari = [i9bSayfalarU1, i9bSayfalarU2];


export const biyoloji9Ders: Kitap = {
  slug: 'biyoloji-ders-kitabi',
  ad: 'Biyoloji Ders Kitabı',
  mebKitapId: 36,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/36/biyoloji-dersi-9sinif-ders-kitabi',
  kapak: '/kapak/9-sinif-biyoloji-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Yaşam', sayfalar: biyoloji9Temalari[0] },
    { no: 2, ad: 'Organizasyon', sayfalar: biyoloji9Temalari[1] },
  ],
};
