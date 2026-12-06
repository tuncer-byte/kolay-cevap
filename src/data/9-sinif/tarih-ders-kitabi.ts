import type { Kitap, Tema } from '../types';
import { tarih9Temalari } from './i9tar-cevaplari';

export const tarih9Ders: Kitap = {
  slug: 'tarih-ders-kitabi',
  ad: 'Tarih Ders Kitabı',
  mebKitapId: 43,
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/43/tarih-9sinif-ders-kitabi',
  kapak: '/kapak/9-sinif-tarih-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'Geçmişin İnşa Sürecinde Tarih', sayfalar: tarih9Temalari[0] },
    { no: 2, ad: 'Eski Çağ Medeniyetleri', sayfalar: tarih9Temalari[1] },
    { no: 3, ad: 'Orta Çağ Medeniyetleri', sayfalar: tarih9Temalari[2] },
  ],
};
