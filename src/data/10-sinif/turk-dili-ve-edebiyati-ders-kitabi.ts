import type { Kitap, Tema } from '../types';
import { turkDiliEdebiyati10Temalari } from './i10tde-cevaplari';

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
