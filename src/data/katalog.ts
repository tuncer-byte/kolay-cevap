import type { Sinif, Ders, Kitap, CevapSayfasi, Tema } from './types';
import { matematik7Kitap1 } from './7-sinif/matematik-ders-kitabi-1';
import { matematik7Kitap2 } from './7-sinif/matematik-ders-kitabi-2';
import { fenBilimleri7Kitap1 } from './7-sinif/fen-bilimleri-ders-kitabi-1';
import { fenBilimleri7Kitap2 } from './7-sinif/fen-bilimleri-ders-kitabi-2';
import { ingilizce7Ders } from './7-sinif/ingilizce-cydem-ders-kitabi';
import { ingilizce7Calisma } from './7-sinif/ingilizce-cydem-calisma-kitabi';
import { almanca7Calisma } from './7-sinif/almanca-cydem-calisma-kitabi';
import { almanca7Ders } from './7-sinif/almanca-cydem-ders-kitabi';
import { arapca7Ders } from './7-sinif/arapca7-ders-kitabi';
import { dinKulturu7Ders } from './7-sinif/din-kulturu7-ders-kitabi';
import { kuran7Ders } from './7-sinif/kuran-i-kerim7-ders-kitabi';
import { peygamberimizinHayati7Ders } from './7-sinif/peygamberimizin-hayati7-ders-kitabi';
import { turkce7Kitap1 } from './7-sinif/turkce-ders-kitabi-1';
import { turkce7Kitap2 } from './7-sinif/turkce-ders-kitabi-2';
import { sosyalBilgiler7Kitap1 } from './7-sinif/sosyal-bilgiler-ders-kitabi-1';
import { sosyalBilgiler7Kitap2 } from './7-sinif/sosyal-bilgiler-ders-kitabi-2';
import { ingilizce8Ders } from './8-sinif/ingilizce-cydem-ders-kitabi';
import { ingilizce8Calisma } from './8-sinif/ingilizce-cydem-calisma-kitabi';
import { ingilizce9Ders } from './9-sinif/ingilizce-ders-kitabi';
import { ingilizce9Calisma } from './9-sinif/ingilizce-calisma-kitabi';
import { ingilizce9WaymarkDers } from './9-sinif/ingilizce-waymark-ders-kitabi';
import { ingilizce9WaymarkCalisma } from './9-sinif/ingilizce-waymark-calisma-kitabi';
import { turkDiliVeEdebiyati9Ders } from './9-sinif/turk-dili-ve-edebiyati-ders-kitabi';
import { biyoloji9Ders } from './9-sinif/biyoloji-ders-kitabi';
import { tarih9Ders } from './9-sinif/tarih-ders-kitabi';
import { cografya9Ders } from './9-sinif/cografya-ders-kitabi';
import { kimya9Ders } from './9-sinif/kimya-ders-kitabi';
import { fizik9Ders } from './9-sinif/fizik-ders-kitabi';
import { ingilizce10Calisma } from './10-sinif/ingilizce-calisma-kitabi';
import { ingilizce10Ders } from './10-sinif/ingilizce-ders-kitabi';
import { biyoloji10Ders } from './10-sinif/biyoloji-ders-kitabi';
import { cografya10Ders } from './10-sinif/cografya-ders-kitabi';
import { kimya10Ders } from './10-sinif/kimya-ders-kitabi';
import { fizik10Ders } from './10-sinif/fizik-ders-kitabi';
import { tarih10Ders } from './10-sinif/tarih-ders-kitabi';
import { turkDiliVeEdebiyati10Ders } from './10-sinif/turk-dili-ve-edebiyati-ders-kitabi';
import { turkDiliVeEdebiyati11Ders } from './11-sinif/turk-dili-ve-edebiyati-ders-kitabi';
import { biyoloji11Ders } from './11-sinif/biyoloji-ders-kitabi';
import { tarih11Ders } from './11-sinif/tarih-ders-kitabi';
import { cografya11Ders } from './11-sinif/cografya-ders-kitabi';
import { kimya11Ders } from './11-sinif/kimya-ders-kitabi';
import { fizik11Ders } from './11-sinif/fizik-ders-kitabi';
import { almanca8Ders } from './8-sinif/almanca-cydem-ders-kitabi';
import { almanca8Calisma } from './8-sinif/almanca-cydem-calisma-kitabi';
import { fen6Kitap1 } from './6-sinif/fen-bilimleri-ders-kitabi-1';
import { fen6Kitap2 } from './6-sinif/fen-bilimleri-ders-kitabi-2';
import { arapca6Ders } from './6-sinif/arapca-ders-kitabi';
import { dinKulturu6Ders } from './6-sinif/din-kulturu6-ders-kitabi';
import { ingilizce6CydemCalisma } from './6-sinif/ingilizce-cydem-calisma-kitabi';
import { ingilizce6CydemDers } from './6-sinif/ingilizce-cydem-ders-kitabi';
import { ingilizce6Calisma } from './6-sinif/ingilizce-calisma-kitabi';
import { ingilizce6Ders } from './6-sinif/ingilizce-ders-kitabi';
import { kuran6Ders } from './6-sinif/kuran-i-kerim6-ders-kitabi';
import { matematik6Kitap1 } from './6-sinif/matematik-ders-kitabi-1';
import { matematik6Kitap2 } from './6-sinif/matematik-ders-kitabi-2';
import { muzik6Ders } from './6-sinif/muzik-ders-kitabi';
import { peygamberimizinHayati6Ders } from './6-sinif/peygamberimizin-hayati-ders-kitabi';
import { sosyalBilgiler6Kitap1 } from './6-sinif/sosyal-bilgiler-ders-kitabi-1';
import { sosyalBilgiler6Kitap2 } from './6-sinif/sosyal-bilgiler-ders-kitabi-2';
import { turkce6Kitap1 } from './6-sinif/turkce-ders-kitabi-1';
import { turkce6Kitap2 } from './6-sinif/turkce-ders-kitabi-2';
import { almanca6Ders } from './6-sinif/almanca-cydem-ders-kitabi';
import { almanca6Calisma } from './6-sinif/almanca-cydem-calisma-kitabi';
import { matematik5Kitap1 } from './5-sinif/matematik-ders-kitabi-1';
import { matematik5Kitap2 } from './5-sinif/matematik-ders-kitabi-2';
import { turkce5Kitap1 } from './5-sinif/turkce-ders-kitabi-1';
import { turkce5Kitap2 } from './5-sinif/turkce-ders-kitabi-2';
import { sosyalBilgiler5Kitap1 } from './5-sinif/sosyal-bilgiler-ders-kitabi-1';
import { sosyalBilgiler5Kitap2 } from './5-sinif/sosyal-bilgiler-ders-kitabi-2';
import { fen5Kitap1 } from './5-sinif/fen-bilimleri-ders-kitabi-1';
import { fen5Kitap2 } from './5-sinif/fen-bilimleri-ders-kitabi-2';
import { ingilizce5Ders } from './5-sinif/ingilizce-ders-kitabi';
import { ingilizce5Calisma } from './5-sinif/ingilizce-calisma-kitabi';
import { ingilizce5CydemDers1 } from './5-sinif/ingilizce-cydem-ders-kitabi-1';
import { ingilizce5CydemDers2 } from './5-sinif/ingilizce-cydem-ders-kitabi-2';
import { ingilizce5CydemCalisma1 } from './5-sinif/ingilizce-cydem-calisma-kitabi-1';
import { ingilizce5CydemCalisma2 } from './5-sinif/ingilizce-cydem-calisma-kitabi-2';
import { almanca5Ders } from './5-sinif/almanca-cydem-ders-kitabi';
import { almanca5Calisma } from './5-sinif/almanca-cydem-calisma-kitabi';
import { arapca5Ders } from './5-sinif/arapca-ders-kitabi';
import { dinKulturu5Ders } from './5-sinif/din-kulturu-ve-ahlak-bilgisi-ders-kitabi';
import { kuran5Ders } from './5-sinif/kuran-i-kerim-ders-kitabi';
import { peygamberimizinHayati5Ders } from './5-sinif/peygamberimizin-hayati-ders-kitabi';
import { muzik5Ders } from './5-sinif/muzik-ders-kitabi';
import mebKitaplarJson from './meb-kitaplar.json';

export const SITE_ADI = 'Kolay Cevap';
export const SITE_SLOGAN = 'Ders kitabı cevapları, sayfa sayfa ve açıklamalı';

/** 1-12. sınıflar listelenir; kitaplar ve cevaplar eklendikçe sınıf sayfaları açılır. */
export const siniflar: Sinif[] = Array.from({ length: 12 }, (_, i) => i + 1).map((no) => ({
  no,
  slug: `${no}-sinif`,
  ad: `${no}. Sınıf`,
  dersler: no === 5
    ? [
        { slug: 'matematik', ad: 'Matematik', kitaplar: [matematik5Kitap1, matematik5Kitap2] },
        { slug: 'turkce', ad: 'Türkçe', kitaplar: [turkce5Kitap1, turkce5Kitap2] },
        { slug: 'sosyal-bilgiler', ad: 'Sosyal Bilgiler', kitaplar: [sosyalBilgiler5Kitap1, sosyalBilgiler5Kitap2] },
        { slug: 'fen-bilimleri', ad: 'Fen Bilimleri', kitaplar: [fen5Kitap1, fen5Kitap2] },
        { slug: 'ingilizce', ad: 'İngilizce', kitaplar: [ingilizce5Ders, ingilizce5Calisma] },
        { slug: 'ingilizce-cydem', ad: 'İngilizce (ÇYDEM)', kitaplar: [ingilizce5CydemDers1, ingilizce5CydemDers2, ingilizce5CydemCalisma1, ingilizce5CydemCalisma2] },
        { slug: 'almanca-cydem', ad: 'Almanca (ÇYDEM)', kitaplar: [almanca5Ders, almanca5Calisma] },
        { slug: 'arapca', ad: 'Arapça', kitaplar: [arapca5Ders] },
        { slug: 'din-kulturu-ve-ahlak-bilgisi', ad: 'Din Kültürü ve Ahlak Bilgisi', kitaplar: [dinKulturu5Ders] },
        { slug: 'kuran-i-kerim', ad: "Kur'an-ı Kerim", kitaplar: [kuran5Ders] },
        { slug: 'peygamberimizin-hayati', ad: 'Peygamberimizin Hayatı', kitaplar: [peygamberimizinHayati5Ders] },
        { slug: 'muzik', ad: 'Müzik', kitaplar: [muzik5Ders] },
      ]
    : no === 6
    ? [
        { slug: 'matematik', ad: 'Matematik', kitaplar: [matematik6Kitap1, matematik6Kitap2] },
        { slug: 'turkce', ad: 'Türkçe', kitaplar: [turkce6Kitap1, turkce6Kitap2] },
        { slug: 'sosyal-bilgiler', ad: 'Sosyal Bilgiler', kitaplar: [sosyalBilgiler6Kitap1, sosyalBilgiler6Kitap2] },
        { slug: 'fen-bilimleri', ad: 'Fen Bilimleri', kitaplar: [fen6Kitap1, fen6Kitap2] },
        { slug: 'ingilizce', ad: 'İngilizce', kitaplar: [ingilizce6Ders, ingilizce6Calisma] },
        { slug: 'ingilizce-cydem', ad: 'İngilizce (ÇYDEM)', kitaplar: [ingilizce6CydemDers, ingilizce6CydemCalisma] },
        { slug: 'almanca-cydem', ad: 'Almanca (ÇYDEM)', kitaplar: [almanca6Ders, almanca6Calisma] },
        { slug: 'arapca', ad: 'Arapça', kitaplar: [arapca6Ders] },
        { slug: 'din-kulturu-ve-ahlak-bilgisi', ad: 'Din Kültürü ve Ahlak Bilgisi', kitaplar: [dinKulturu6Ders] },
        { slug: 'kuran-i-kerim', ad: "Kur'an-ı Kerim", kitaplar: [kuran6Ders] },
        { slug: 'peygamberimizin-hayati', ad: 'Peygamberimizin Hayatı', kitaplar: [peygamberimizinHayati6Ders] },
        { slug: 'muzik', ad: 'Müzik', kitaplar: [muzik6Ders] },
      ]
    : no === 7
    ? [
        { slug: 'matematik', ad: 'Matematik', kitaplar: [matematik7Kitap1, matematik7Kitap2] },
        { slug: 'fen-bilimleri', ad: 'Fen Bilimleri', kitaplar: [fenBilimleri7Kitap1, fenBilimleri7Kitap2] },
        { slug: 'ingilizce-cydem', ad: 'İngilizce (ÇYDEM)', kitaplar: [ingilizce7Ders, ingilizce7Calisma] },
        { slug: 'almanca-cydem', ad: 'Almanca (ÇYDEM)', kitaplar: [almanca7Ders, almanca7Calisma] },
        { slug: 'arapca', ad: 'Arapça', kitaplar: [arapca7Ders] },
        { slug: 'din-kulturu-ve-ahlak-bilgisi', ad: 'Din Kültürü ve Ahlak Bilgisi', kitaplar: [dinKulturu7Ders] },
        { slug: 'kuran-i-kerim', ad: "Kur'an-ı Kerim", kitaplar: [kuran7Ders] },
        { slug: 'peygamberimizin-hayati', ad: 'Peygamberimizin Hayatı', kitaplar: [peygamberimizinHayati7Ders] },
        { slug: 'turkce', ad: 'Türkçe', kitaplar: [turkce7Kitap1, turkce7Kitap2] },
        { slug: 'sosyal-bilgiler', ad: 'Sosyal Bilgiler', kitaplar: [sosyalBilgiler7Kitap1, sosyalBilgiler7Kitap2] },
      ]
    : no === 8
      ? [
          { slug: 'ingilizce-cydem', ad: 'İngilizce (ÇYDEM)', kitaplar: [ingilizce8Ders, ingilizce8Calisma] },
          { slug: 'almanca-cydem', ad: 'Almanca (ÇYDEM)', kitaplar: [almanca8Ders, almanca8Calisma] },
        ]
      : no === 9
        ? [
            { slug: 'ingilizce', ad: 'İngilizce', kitaplar: [ingilizce9Ders, ingilizce9Calisma, ingilizce9WaymarkDers, ingilizce9WaymarkCalisma] },
            { slug: 'turk-dili-ve-edebiyati', ad: 'Türk Dili ve Edebiyatı', kitaplar: [turkDiliVeEdebiyati9Ders] },
            { slug: 'biyoloji', ad: 'Biyoloji', kitaplar: [biyoloji9Ders] },
            { slug: 'tarih', ad: 'Tarih', kitaplar: [tarih9Ders] },
            { slug: 'cografya', ad: 'Coğrafya', kitaplar: [cografya9Ders] },
            { slug: 'kimya', ad: 'Kimya', kitaplar: [kimya9Ders] },
            { slug: 'fizik', ad: 'Fizik', kitaplar: [fizik9Ders] },
          ]
      : no === 10
        ? [
            { slug: 'ingilizce', ad: 'İngilizce', kitaplar: [ingilizce10Ders, ingilizce10Calisma] },
            { slug: 'turk-dili-ve-edebiyati', ad: 'Türk Dili ve Edebiyatı', kitaplar: [turkDiliVeEdebiyati10Ders] },
            { slug: 'biyoloji', ad: 'Biyoloji', kitaplar: [biyoloji10Ders] },
            { slug: 'tarih', ad: 'Tarih', kitaplar: [tarih10Ders] },
            { slug: 'cografya', ad: 'Coğrafya', kitaplar: [cografya10Ders] },
            { slug: 'kimya', ad: 'Kimya', kitaplar: [kimya10Ders] },
            { slug: 'fizik', ad: 'Fizik', kitaplar: [fizik10Ders] },
          ]
      : no === 11
        ? [
            { slug: 'turk-dili-ve-edebiyati', ad: 'Türk Dili ve Edebiyatı', kitaplar: [turkDiliVeEdebiyati11Ders] },
            { slug: 'biyoloji', ad: 'Biyoloji', kitaplar: [biyoloji11Ders] },
            { slug: 'tarih', ad: 'Tarih', kitaplar: [tarih11Ders] },
            { slug: 'cografya', ad: 'Coğrafya', kitaplar: [cografya11Ders] },
            { slug: 'kimya', ad: 'Kimya', kitaplar: [kimya11Ders] },
            { slug: 'fizik', ad: 'Fizik', kitaplar: [fizik11Ders] },
          ]
      : [],
}));

/** Sitede listelenen dersler (içeriği olmayanlar "yakında" görünür). */
export const DERSLER = [
  { ad: 'Matematik', slug: 'matematik', ikon: 'matematik' },
  { ad: 'Türkçe', slug: 'turkce', ikon: 'turkce' },
  { ad: 'Türk Dili ve Edebiyatı', slug: 'turk-dili-ve-edebiyati', ikon: 'turkce' },
  { ad: 'Biyoloji', slug: 'biyoloji', ikon: 'fen' },
  { ad: 'Kimya', slug: 'kimya', ikon: 'fen' },
  { ad: 'Fizik', slug: 'fizik', ikon: 'fen' },
  { ad: 'Tarih', slug: 'tarih', ikon: 'kitap' },
  { ad: 'Coğrafya', slug: 'cografya', ikon: 'kitap' },
  { ad: 'Fen Bilimleri', slug: 'fen-bilimleri', ikon: 'fen' },
  { ad: 'Sosyal Bilgiler', slug: 'sosyal-bilgiler', ikon: 'sosyal' },
  { ad: 'İngilizce', slug: 'ingilizce', ikon: 'ingilizce' },
  { ad: 'Almanca', slug: 'almanca-cydem', ikon: 'ingilizce' },
  { ad: 'Arapça', slug: 'arapca', ikon: 'ingilizce' },
  { ad: 'Din Kültürü ve Ahlak Bilgisi', slug: 'din-kulturu-ve-ahlak-bilgisi', ikon: 'din' },
  { ad: "Kur'an-ı Kerim", slug: 'kuran-i-kerim', ikon: 'din' },
  { ad: 'Peygamberimizin Hayatı', slug: 'peygamberimizin-hayati', ikon: 'din' },
  { ad: 'Müzik', slug: 'muzik', ikon: 'kitap' },
];
export const dersIkonu = (ad: string) => DERSLER.find((d) => d.ad === ad || d.slug === ad)?.ikon ?? 'kitap';

export const aktifSiniflar = () => siniflar.filter((s) => s.dersler.length > 0);

/** 2026-2027 eğitim yılında Türkiye Yüzyılı Maarif Modeli (yeni müfredat) uygulanan sınıflar. */
export const maarifSinifiMi = (sinifNo: number) => [1, 2, 3, 5, 6, 7, 9, 10, 11].includes(sinifNo);

export interface SayfaKonumu {
  sinif: Sinif;
  ders: Ders;
  kitap: Kitap;
  tema: Tema;
  sayfa: CevapSayfasi;
  onceki?: CevapSayfasi;
  sonraki?: CevapSayfasi;
}

export const kitapSayfalari = (kitap: Kitap) => kitap.temalar.flatMap((t) => t.sayfalar.map((s) => ({ tema: t, sayfa: s })));

export function tumCevapSayfalari(): SayfaKonumu[] {
  const out: SayfaKonumu[] = [];
  for (const sinif of siniflar)
    for (const ders of sinif.dersler)
      for (const kitap of ders.kitaplar) {
        const liste = kitapSayfalari(kitap);
        liste.forEach(({ tema, sayfa }, i) =>
          out.push({ sinif, ders, kitap, tema, sayfa, onceki: liste[i - 1]?.sayfa, sonraki: liste[i + 1]?.sayfa }),
        );
      }
  return out;
}

export const sayfaAraligi = (s: CevapSayfasi) =>
  s.sayfalar.length > 1 ? `${s.sayfalar[0]}-${s.sayfalar[s.sayfalar.length - 1]}` : `${s.sayfalar[0]}`;

/** "Ders Kitabı" / "Çalışma Kitabı" */
export const kitapTuru = (kitap: Kitap) => (kitap.tur === 'ders' ? 'Ders Kitabı' : 'Çalışma Kitabı');
/** "MEB Yayınları (1. Kitap)" */
export const kitapEki = (kitap: Kitap) => `${kitap.yayinevi}${kitap.no ? ` (${kitap.no}. Kitap)` : ''}`;

/** Kitap sayfa no -> cevap sayfası URL'si (çok sayfalı kayıtların her sayfası dahil). */
export function sayfaHaritasi(sinif: Sinif, ders: Ders, kitap: Kitap) {
  const harita: Record<number, string> = {};
  for (const { sayfa } of kitapSayfalari(kitap)) for (const n of sayfa.sayfalar) harita[n] = sayfaYolu(sinif, ders, kitap, sayfa);
  return harita;
}

/** En son güncellenen cevap sayfaları (tarih, sonra sayfa sırası). */
export const sonEklenenler = (adet = 10) =>
  tumCevapSayfalari()
    .map((k, i) => ({ k, i }))
    .sort((a, b) => b.k.sayfa.guncelleme.localeCompare(a.k.sayfa.guncelleme) || b.i - a.i)
    .slice(0, adet)
    .map((x) => x.k);

export const kitapYolu = (sinif: Sinif, ders: Ders, kitap: Kitap) => `/${sinif.slug}/${ders.slug}/${kitap.slug}/`;
export const sayfaYolu = (sinif: Sinif, ders: Ders, kitap: Kitap, s: CevapSayfasi) => `${kitapYolu(sinif, ders, kitap)}${s.slug}/`;

/** Ana sayfadaki sayfa bulucu için: kitap sayfa no -> URL. */
export function sayfaBulucuVerisi() {
  return aktifSiniflar().map((sinif) => ({
    sinif: sinif.ad,
    dersler: sinif.dersler.map((ders) => ({
      ad: ders.ad,
      kitaplar: ders.kitaplar.map((kitap) => ({ ad: kitap.ad, tamAd: `${sinif.ad} ${ders.ad} ${kitapTuru(kitap)}${kitap.no ? ` ${kitap.no}. Kitap` : ''}`, kapak: kitap.kapak ?? '', hub: kitapYolu(sinif, ders, kitap), harita: sayfaHaritasi(sinif, ders, kitap) })),
    })),
  }));
}

/** tymm.meb.gov.tr'deki ders ve çalışma kitapları (kapaklar public/kapak/ altında). */
export interface MebKitap {
  id: number; sinif: number; ders: string; dersSlug: string; tur: string; turAd: string;
  no: number | null; ad: string; kapak: string; resmiSayfa: string;
}
export const mebKitaplar = mebKitaplarJson as MebKitap[];
export const mebKitaplari = (sinifNo: number) => mebKitaplar.filter((k) => k.sinif === sinifNo);

/** Bir sınıfın kataloğundaki dersler (kitap sırasıyla, tekrarsız). */
export function sinifDersleri(sinifNo: number) {
  const gorulen = new Map<string, string>();
  for (const k of mebKitaplari(sinifNo)) if (!gorulen.has(k.dersSlug)) gorulen.set(k.dersSlug, k.ders);
  const oncelik = [
    'matematik', 'turkce', 'fen-bilimleri', 'sosyal-bilgiler', 'hayat-bilgisi',
    'arapca', 'ingilizce', 'din-kulturu-ve-ahlak-bilgisi', 'kuran-i-kerim', 'peygamberimizin-hayati', 'muzik',
  ];
  return [...gorulen].map(([slug, ad]) => ({ slug, ad }))
    .sort((a, b) => (oncelik.indexOf(a.slug) + 1 || 99) - (oncelik.indexOf(b.slug) + 1 || 99));
}

/** Katalogdaki kitabın sitede cevapları olan karşılığı (varsa). */
export function icerikKitabi(m: MebKitap) {
  const sinif = siniflar.find((s) => s.no === m.sinif);
  const ders = sinif?.dersler.find((d) => d.slug === m.dersSlug);
  const kitaplar = ders?.kitaplar ?? [];
  const kitap = kitaplar.find((k) => k.mebKitapId === m.id)
    ?? kitaplar.find((k) => k.mebKitapId === undefined && k.tur === m.tur && (k.no ?? null) === m.no);
  return sinif && ders && kitap ? { sinif, ders, kitap } : undefined;
}

/** Ders slug'ına göre çizgi ikon adı (Ikon.astro). */
export const dersIkonAdi = (slug: string) =>
  ({ matematik: 'matematik', turkce: 'turkce', 'fen-bilimleri': 'fen', 'sosyal-bilgiler': 'sosyal', 'hayat-bilgisi': 'sosyal',
     ingilizce: 'ingilizce', 'ingilizce-cydem': 'ingilizce', 'almanca-cydem': 'ingilizce', arapca: 'ingilizce',
     'din-kulturu-ve-ahlak-bilgisi': 'din', 'kuran-i-kerim': 'din', 'peygamberimizin-hayati': 'din', muzik: 'kitap' } as Record<string, string>)[slug] ?? 'kitap';

/** Bir sınıf-dersin ilk kitabının resmî kapağı (dizinlerde ders simgesi yerine). */
export const dersKapagi = (sinifNo: number, dersSlug: string) => mebKitaplar.find((k) => k.sinif === sinifNo && k.dersSlug === dersSlug)?.kapak;
