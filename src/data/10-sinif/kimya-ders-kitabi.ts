import type { Kitap, Tema } from '../types';
import { sayfalar as i10kSayfalarU1 } from './i10k-u1';
import { sayfalar as i10kSayfalarU2 } from './i10k-u2';
import { sayfalar as i10kSayfalarU3 } from './i10k-u3';

const kimya10Temalari = [i10kSayfalarU1, i10kSayfalarU2, i10kSayfalarU3];


const temaAdlari = ['Etkileşim', 'Çeşitlilik', 'Sürdürülebilirlik'];

export const kimya10Ders: Kitap = {
  slug: 'kimya-ders-kitabi',
  ad: 'Kimya Ders Kitabı',
  mebKitapId: 75,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/75/kimya-10sinif-ders-kitabi',
  kapak: '/kapak/10-sinif-kimya-ders-kitabi.webp',
  temalar: temaAdlari.map((ad, index): Tema => ({
    no: index + 1,
    ad,
    sayfalar: kimya10Temalari[index],
  })),
};
