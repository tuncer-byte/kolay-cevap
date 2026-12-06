import type { Kitap, Tema } from '../types';
import { sayfalar as i9cogSayfalarU1 } from './i9cog-u1';
import { sayfalar as i9cogSayfalarU2 } from './i9cog-u2';
import { sayfalar as i9cogSayfalarU3 } from './i9cog-u3';
import { sayfalar as i9cogSayfalarU4 } from './i9cog-u4';
import { sayfalar as i9cogSayfalarU5 } from './i9cog-u5';
import { sayfalar as i9cogSayfalarU6 } from './i9cog-u6';
import { sayfalar as i9cogSayfalarU7 } from './i9cog-u7';

const cografya9Temalari = [i9cogSayfalarU1, i9cogSayfalarU2, i9cogSayfalarU3, i9cogSayfalarU4, i9cogSayfalarU5, i9cogSayfalarU6, i9cogSayfalarU7];


const temaAdlari = [
  'Coğrafyanın Doğası',
  'Mekânsal Bilgi Teknolojileri',
  'Doğal Sistemler ve Süreçler',
  'Beşerî Sistemler ve Süreçler',
  'Ekonomik Faaliyetler ve Etkileri',
  'Afetler ve Sürdürülebilir Çevre',
  'Bölgeler, Ülkeler ve Küresel Bağlantılar',
];

export const cografya9Ders: Kitap = {
  slug: 'cografya-ders-kitabi',
  ad: 'Coğrafya Ders Kitabı',
  mebKitapId: 37,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/37/cografya-dersi-9sinif-ders-kitabi',
  kapak: '/kapak/9-sinif-cografya-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: cografya9Temalari[index],
  })),
};
