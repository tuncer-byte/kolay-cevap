import type { Kitap, Tema } from '../types';
import { sayfalar as i10tarSayfalarU1 } from './i10tar-u1';
import { sayfalar as i10tarSayfalarU2 } from './i10tar-u2';
import { sayfalar as i10tarSayfalarU3 } from './i10tar-u3';

const tarih10Temalari = [i10tarSayfalarU1, i10tarSayfalarU2, i10tarSayfalarU3];


const temaAdlari = [
  'Türkistan’dan Türkiye’ye (1040-1299)',
  'Beylikten Devlete Osmanlı (1299-1453)',
  'Cihan Devleti Osmanlı (1453-1683)',
];

export const tarih10Ders: Kitap = {
  slug: 'tarih-ders-kitabi',
  ad: 'Tarih Ders Kitabı',
  mebKitapId: 77,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/77/tarih-10sinif-ders-kitabi',
  kapak: '/kapak/10-sinif-tarih-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: tarih10Temalari[index],
  })),
};
