import type { Kitap, Tema } from '../types';
import { ingilizce9CalismaTemalari } from './i9w-cevaplari';

const temaAdlari = [
  'School Life & Education',
  'Classroom Life & Learning',
  'Personal Life & Well-Being',
  'Family Life & Home',
  'Life in the Neighbourhood, City & Social Life',
  'Life in the World & Culture',
  'Life in Nature & Global Problems',
  'Life in the Universe & The Future',
];

export const ingilizce9Calisma: Kitap = {
  slug: 'calisma-kitabi',
  ad: 'Çalışma Kitabı',
  mebKitapId: 409,
  tur: 'calisma',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/409/ingilizce-dersi-9sinif-calisma-kitabi',
  kapak: '/kapak/9-sinif-ingilizce-calisma-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: ingilizce9CalismaTemalari[index],
  })),
};
