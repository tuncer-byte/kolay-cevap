import type { Kitap, Tema } from '../types';
import { sayfalar as i11bSayfalarU1 } from './i11b-u1';
import { sayfalar as i11bSayfalarU2 } from './i11b-u2';

const biyoloji11Temalari = [i11bSayfalarU1, i11bSayfalarU2];


const temaAdlari = ['Tepki', 'Homeostazi'];

export const biyoloji11Ders: Kitap = {
  slug: 'biyoloji-ders-kitabi',
  ad: 'Biyoloji Ders Kitabı',
  mebKitapId: 400,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/400/biyoloji-dersi-11sinif-ders-kitabi',
  kapak: '/kapak/11-sinif-biyoloji-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: biyoloji11Temalari[index],
  })),
};
