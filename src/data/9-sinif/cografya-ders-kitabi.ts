import type { Kitap, Tema } from '../types';
import { cografya9Temalari } from './i9cog-cevaplari';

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
