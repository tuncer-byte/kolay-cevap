import type { Kitap, Tema } from '../types';
import { tarih11Temalari } from './i11tar-cevaplari';

const temaAdlari = [
  'Değişen Dünyada Osmanlı (1683-1789)',
  'Dönüşüm Sürecinde Osmanlı (1789-1908)',
  'Savaşlar Sarmalında Osmanlı (1908-1918)',
];

export const tarih11Ders: Kitap = {
  slug: 'tarih-ders-kitabi',
  ad: 'Tarih Ders Kitabı',
  mebKitapId: 428,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/428/tarih-11sinif-ders-kitabi',
  kapak: '/kapak/11-sinif-tarih-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: tarih11Temalari[index],
  })),
};
