import type { Kitap, Tema } from '../types';
import { sayfalar as i10tdeSayfalarU1 } from './i10tde-u1';
import { sayfalar as i10tdeSayfalarU2 } from './i10tde-u2';
import { sayfalar as i10tdeSayfalarU3 } from './i10tde-u3';
import { sayfalar as i10tdeSayfalarU4 } from './i10tde-u4';

const turkDiliEdebiyati10Temalari = [i10tdeSayfalarU1, i10tdeSayfalarU2, i10tdeSayfalarU3, i10tdeSayfalarU4];


const temaAdlari = [
  'Sözün Ezgisi',
  'Kelimelerin Ritmi',
  'Dünden Bugüne',
  'Nesillerin Mirası',
];

export const turkDiliVeEdebiyati10Ders: Kitap = {
  slug: 'turk-dili-ve-edebiyati-ders-kitabi',
  ad: 'Türk Dili ve Edebiyatı Ders Kitabı',
  mebKitapId: 78,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/78/turk-dili-ve-edebiyati-10sinif-ders-kitabi',
  kapak: '/kapak/10-sinif-turk-dili-ve-edebiyati-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: turkDiliEdebiyati10Temalari[index],
  })),
};
