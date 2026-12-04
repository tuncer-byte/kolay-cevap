import type { Sinif, Ders, Kitap, CevapSayfasi, Tema } from './types';
import { matematik7Kitap1 } from './7-sinif/matematik-ders-kitabi-1';

export const SITE_ADI = 'Sayfa Cevap';
export const SITE_SLOGAN = 'Ders kitabı cevapları, sayfa sayfa ve açıklamalı';

/** 1-8. sınıfların tamamı listelenir; içeriği olmayanlar "yakında" görünür. */
export const siniflar: Sinif[] = [1, 2, 3, 4, 5, 6, 7, 8].map((no) => ({
  no,
  slug: `${no}-sinif`,
  ad: `${no}. Sınıf`,
  dersler: no === 7 ? [{ slug: 'matematik', ad: 'Matematik', kitaplar: [matematik7Kitap1] }] : [],
}));

export const aktifSiniflar = () => siniflar.filter((s) => s.dersler.length > 0);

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

export const kitapYolu = (sinif: Sinif, ders: Ders, kitap: Kitap) => `/${sinif.slug}/${ders.slug}/${kitap.slug}/`;
export const sayfaYolu = (sinif: Sinif, ders: Ders, kitap: Kitap, s: CevapSayfasi) => `${kitapYolu(sinif, ders, kitap)}${s.slug}/`;

/** Ana sayfadaki sayfa bulucu için: kitap sayfa no -> URL. */
export function sayfaBulucuVerisi() {
  return aktifSiniflar().map((sinif) => ({
    sinif: sinif.ad,
    dersler: sinif.dersler.map((ders) => ({
      ad: ders.ad,
      kitaplar: ders.kitaplar.map((kitap) => {
        const harita: Record<number, string> = {};
        for (const { sayfa } of kitapSayfalari(kitap))
          for (const n of sayfa.sayfalar) harita[n] = sayfaYolu(sinif, ders, kitap, sayfa) + (sayfa.etkinlikler.some((e) => e.sayfa === n) ? `#sayfa-${n}` : '');
        return { ad: kitap.ad, hub: kitapYolu(sinif, ders, kitap), harita };
      }),
    })),
  }));
}
