import type { Kitap, Tema } from '../types';
import { sayfalar as i11cogSayfalarU1 } from './i11cog-u1';
import { sayfalar as i11cogSayfalarU2 } from './i11cog-u2';
import { sayfalar as i11cogSayfalarU3 } from './i11cog-u3';
import { sayfalar as i11cogSayfalarU4 } from './i11cog-u4';
import { sayfalar as i11cogSayfalarU5 } from './i11cog-u5';
import { sayfalar as i11cogSayfalarU6 } from './i11cog-u6';
import { sayfalar as i11cogSayfalarU7 } from './i11cog-u7';

const cografya11Temalari = [i11cogSayfalarU1, i11cogSayfalarU2, i11cogSayfalarU3, i11cogSayfalarU4, i11cogSayfalarU5, i11cogSayfalarU6, i11cogSayfalarU7];


const temaAdlari = [
  'Coğrafyanın Doğası',
  'Mekânsal Bilgi Teknolojileri',
  'Doğal Sistemler ve Süreçler',
  'Beşerî Sistemler ve Süreçler',
  'Ekonomik Faaliyetler ve Etkileri',
  'Afetler ve Sürdürülebilir Çevre',
  'Bölgeler, Ülkeler ve Küresel Bağlantılar',
];

export const cografya11Ders: Kitap = {
  slug: 'cografya-ders-kitabi',
  ad: 'Coğrafya Ders Kitabı',
  mebKitapId: 401,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/401/cografya-dersi-11sinif-ders-kitabi',
  kapak: '/kapak/11-sinif-cografya-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: cografya11Temalari[index],
  })),
};
