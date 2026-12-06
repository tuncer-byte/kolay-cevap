import type { Kitap } from '../types';
import { dinKulturu6Tema1 } from './dk6d-t1';
import { dinKulturu6Tema2 } from './dk6d-t2';
import { dinKulturu6Tema3 } from './dk6d-t3';
import { dinKulturu6Tema4 } from './dk6d-t4';
import { dinKulturu6Tema5 } from './dk6d-t5';

/**
 * 6. Sınıf Din Kültürü ve Ahlak Bilgisi Ders Kitabı.
 * Cevaplar özgün ve kısa tutulmuş; açık uçlu sorular örnek cevap olarak belirtilmiştir.
 */
export const dinKulturu6Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/515/din-kulturu-ve-ahlak-bilgisi-6sinif-ders-kitabi',
  kapak: '/kapak/6-sinif-din-kulturu-ve-ahlak-bilgisi-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Peygamber ve İlahi Kitap İnancı', sayfalar: dinKulturu6Tema1 },
    { no: 2, ad: 'Ramazan ve Oruç', sayfalar: dinKulturu6Tema2 },
    { no: 3, ad: 'Ahlaki Davranışlar', sayfalar: dinKulturu6Tema3 },
    { no: 4, ad: 'Peygamberliğinden Önce Hz. Muhammed', sayfalar: dinKulturu6Tema4 },
    { no: 5, ad: 'Kültürümüzdeki Dinî Motifler', sayfalar: dinKulturu6Tema5 },
  ],
};
