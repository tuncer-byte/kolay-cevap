import type { Kitap, Tema } from '../types';
import { sayfalar as i10fSayfalarU1 } from './i10f-u1';
import { sayfalar as i10fSayfalarU2 } from './i10f-u2';
import { sayfalar as i10fSayfalarU3 } from './i10f-u3';
import { sayfalar as i10fSayfalarU4 } from './i10f-u4';

const fizik10Temalari = [i10fSayfalarU1, i10fSayfalarU2, i10fSayfalarU3, i10fSayfalarU4];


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
