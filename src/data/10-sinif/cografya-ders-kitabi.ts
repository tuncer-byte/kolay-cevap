import type { Kitap, Tema } from '../types';
import { sayfalar as i10cogSayfalarU1 } from './i10cog-u1';
import { sayfalar as i10cogSayfalarU2 } from './i10cog-u2';
import { sayfalar as i10cogSayfalarU3 } from './i10cog-u3';
import { sayfalar as i10cogSayfalarU4 } from './i10cog-u4';
import { sayfalar as i10cogSayfalarU5 } from './i10cog-u5';
import { sayfalar as i10cogSayfalarU6 } from './i10cog-u6';
import { sayfalar as i10cogSayfalarU7 } from './i10cog-u7';

const cografya10Temalari = [i10cogSayfalarU1, i10cogSayfalarU2, i10cogSayfalarU3, i10cogSayfalarU4, i10cogSayfalarU5, i10cogSayfalarU6, i10cogSayfalarU7];


const temaAdlari = [
  'Coğrafyanın Doğası',
  'Mekânsal Bilgi Teknolojileri',
  'Doğal Sistemler ve Süreçler',
  'Beşerî Sistemler ve Süreçler',
  'Ekonomik Faaliyetler ve Etkileri',
  'Afetler ve Sürdürülebilir Çevre',
  'Bölgeler, Ülkeler ve Küresel Bağlantılar',
];

export const cografya10Ders: Kitap = {
  slug: 'cografya-ders-kitabi',
  ad: 'Coğrafya Ders Kitabı',
  mebKitapId: 72,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/72/cografya-dersi-10sinif-ders-kitabi',
  kapak: '/kapak/10-sinif-cografya-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: cografya10Temalari[index],
  })),
};
