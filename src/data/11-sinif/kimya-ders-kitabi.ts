import type { Kitap, Tema } from '../types';
import { sayfalar as i11kSayfalarU1 } from './i11k-u1';
import { sayfalar as i11kSayfalarU2 } from './i11k-u2';
import { sayfalar as i11kSayfalarU3 } from './i11k-u3';

const kimya11Temalari = [i11kSayfalarU1, i11kSayfalarU2, i11kSayfalarU3];


const temaAdlari = ['Etkileşim', 'Çeşitlilik', 'Sürdürülebilirlik'];

export const kimya11Ders: Kitap = {
  slug: 'kimya-ders-kitabi',
  ad: 'Kimya Ders Kitabı',
  mebKitapId: 416,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/416/kimya-11sinif-ders-kitabi',
  kapak: '/kapak/11-sinif-kimya-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: kimya11Temalari[index],
  })),
};
