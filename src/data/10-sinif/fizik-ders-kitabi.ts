import type { Kitap, Tema } from '../types';
import { fizik10Temalari } from './i10f-cevaplari';

const temaAdlari = ['Kuvvet ve Hareket', 'Enerji', 'Elektrik', 'Dalgalar'];

export const fizik10Ders: Kitap = {
  slug: 'fizik-ders-kitabi',
  ad: 'Fizik Ders Kitabı',
  mebKitapId: 74,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/74/fizik-dersi-10sinif-ders-kitabi',
  kapak: '/kapak/10-sinif-fizik-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: fizik10Temalari[index],
  })),
};
