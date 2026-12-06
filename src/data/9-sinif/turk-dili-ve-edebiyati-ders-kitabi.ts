import type { Kitap, Tema } from '../types';
import { sayfalar as i9tdeSayfalarU1 } from './i9tde-u1';
import { sayfalar as i9tdeSayfalarU2 } from './i9tde-u2';
import { sayfalar as i9tdeSayfalarU3 } from './i9tde-u3';
import { sayfalar as i9tdeSayfalarU4 } from './i9tde-u4';

const turkDiliEdebiyati9Temalari = [i9tdeSayfalarU1, i9tdeSayfalarU2, i9tdeSayfalarU3, i9tdeSayfalarU4];


const temaAdlari = [
  'Sözün İnceliği',
  'Anlam Arayışı',
  'Anlamın Yapı Taşları',
  'Dilin Zenginliği',
];

export const turkDiliVeEdebiyati9Ders: Kitap = {
  slug: 'turk-dili-ve-edebiyati-ders-kitabi',
  ad: 'Türk Dili ve Edebiyatı Ders Kitabı',
  mebKitapId: 45,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/45/turk-dili-ve-edebiyati-9sinif-ders-kitabi',
  kapak: '/kapak/9-sinif-turk-dili-ve-edebiyati-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: turkDiliEdebiyati9Temalari[index],
  })),
};
