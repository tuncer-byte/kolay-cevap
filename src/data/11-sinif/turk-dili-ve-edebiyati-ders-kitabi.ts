import type { Kitap, Tema } from '../types';
import { sayfalar as i11tdeSayfalarU1 } from './i11tde-u1';
import { sayfalar as i11tdeSayfalarU2 } from './i11tde-u2';
import { sayfalar as i11tdeSayfalarU3 } from './i11tde-u3';
import { sayfalar as i11tdeSayfalarU4 } from './i11tde-u4';

const turkDiliEdebiyati11Temalari = [i11tdeSayfalarU1, i11tdeSayfalarU2, i11tdeSayfalarU3, i11tdeSayfalarU4];


const temaAdlari = [
  'Bir Diyeceğim Var!',
  'Kültür Yolculuğu',
  'Yaşamın İzinde',
  'Hayatın Aynası',
];

export const turkDiliVeEdebiyati11Ders: Kitap = {
  slug: 'turk-dili-ve-edebiyati-ders-kitabi',
  ad: 'Türk Dili ve Edebiyatı Ders Kitabı',
  mebKitapId: 430,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/430/turk-dili-ve-edebiyati-11sinif-ders-kitabi',
  kapak: '/kapak/11-sinif-turk-dili-ve-edebiyati-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: turkDiliEdebiyati11Temalari[index],
  })),
};
