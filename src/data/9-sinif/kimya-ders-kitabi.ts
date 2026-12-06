import type { Kitap, Tema } from '../types';
import { sayfalar as i9kSayfalarU1 } from './i9k-u1';
import { sayfalar as i9kSayfalarU2 } from './i9k-u2';
import { sayfalar as i9kSayfalarU3 } from './i9k-u3';

const kimya9Temalari = [i9kSayfalarU1, i9kSayfalarU2, i9kSayfalarU3];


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
