import type { Kitap, Tema } from '../types';
import { fizik9Temalari } from './i9f-cevaplari';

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
