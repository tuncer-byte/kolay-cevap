import type { Kitap, Tema } from '../types';
import { biyoloji10Temalari } from './i10b-cevaplari';

const temaAdlari = ['Enerji', 'Ekoloji'];

export const biyoloji10Ders: Kitap = {
  slug: 'biyoloji-ders-kitabi',
  ad: 'Biyoloji Ders Kitabı',
  mebKitapId: 71,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/71/biyoloji-dersi-10sinif-ders-kitabi',
  kapak: '/kapak/10-sinif-biyoloji-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: biyoloji10Temalari[index],
  })),
};
