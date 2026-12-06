import type { Kitap, Tema } from '../types';
import { cografya10Temalari } from './i10cog-cevaplari';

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
