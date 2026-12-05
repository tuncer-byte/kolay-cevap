import type { Kitap, Tema } from '../types';
import { almanca8DersTema1 } from './a8d-t1';
import { almanca8DersTema2 } from './a8d-t2';
import { almanca8DersTema3 } from './a8d-t3';
import { almanca8DersTema4 } from './a8d-t4';
import { almanca8DersTema5 } from './a8d-t5';
import { almanca8DersTema6 } from './a8d-t6';

const temaAdlari = [
  'Die Regeln in der Schule',
  'Besondere Tage und Traditionen in Türkiye',
  'Rund ums Kochen und Einkaufen',
  'Medien und Kommunikation',
  'Unsere Lebensräume: Stadt, Land und Umwelt',
  'Meine Zukunftspläne und Berufswünsche',
];

const sayfalar = [
  almanca8DersTema1,
  almanca8DersTema2,
  almanca8DersTema3,
  almanca8DersTema4,
  almanca8DersTema5,
  almanca8DersTema6,
];

export const almanca8Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/265/coklu-yabanci-dil-egitim-modeli-almanca-8sinif-ders-kitabi',
  kapak: '/kapak/8-sinif-almanca-cydem-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: sayfalar[index],
  })),
};
