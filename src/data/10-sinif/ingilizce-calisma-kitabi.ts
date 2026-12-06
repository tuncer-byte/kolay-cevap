import type { Kitap, Tema } from '../types';
import { ingilizce10CalismaTemalari } from './i10w-cevaplari';

const temaAdlari = [
  'School Life & Education',
  'Classroom Life & Learning',
  'Personal Life & Well-Being',
  'Family Life & Home',
  'Life in the Neighbourhood, City & Social Life',
  'Life in the World & Culture',
  'Life in Nature & Global Problems',
  'Life in the Universe & the Future',
];

export const ingilizce10Calisma: Kitap = {
  slug: 'calisma-kitabi',
  ad: 'Çalışma Kitabı',
  mebKitapId: 414,
  tur: 'calisma',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/414/ingilizce-dersi-10sinif-calisma-kitabi',
  kapak: '/kapak/10-sinif-ingilizce-calisma-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: ingilizce10CalismaTemalari[index],
  })),
};
