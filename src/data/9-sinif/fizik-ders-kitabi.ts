import type { Kitap, Tema } from '../types';
import { sayfalar as i9fSayfalarU1 } from './i9f-u1';
import { sayfalar as i9fSayfalarU2 } from './i9f-u2';
import { sayfalar as i9fSayfalarU3 } from './i9f-u3';
import { sayfalar as i9fSayfalarU4 } from './i9f-u4';

const fizik9Temalari = [i9fSayfalarU1, i9fSayfalarU2, i9fSayfalarU3, i9fSayfalarU4];


const temaAdlari = [
  'Fizik Bilimi ve Kariyer Keşfi',
  'Kuvvet ve Hareket',
  'Akışkanlar',
  'Enerji',
];

export const fizik9Ders: Kitap = {
  slug: 'fizik-ders-kitabi',
  ad: 'Fizik Ders Kitabı',
  mebKitapId: 38,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/38/fizik-dersi-9sinif-ders-kitabi',
  kapak: '/kapak/9-sinif-fizik-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: fizik9Temalari[index],
  })),
};
