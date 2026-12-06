import type { Kitap, Tema } from '../types';
import { kimya9Temalari } from './i9k-cevaplari';

const temaAdlari = ['Etkileşim', 'Çeşitlilik', 'Sürdürülebilirlik'];

export const kimya9Ders: Kitap = {
  slug: 'kimya-ders-kitabi',
  ad: 'Kimya Ders Kitabı',
  mebKitapId: 39,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/39/kimya-9sinif-ders-kitabi',
  kapak: '/kapak/9-sinif-kimya-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: kimya9Temalari[index],
  })),
};
