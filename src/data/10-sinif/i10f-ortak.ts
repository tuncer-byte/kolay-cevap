import type { CevapSayfasi } from '../types';

const G = '2026-12-06';
const aralik = (ilk: number, son: number) => Array.from({ length: son - ilk + 1 }, (_, i) => ilk + i);

const hareketGrafigi = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="520" height="210" viewBox="0 0 520 210" role="img" aria-label="Sabit hızlı hareket için konum-zaman ve hız-zaman grafikleri">
<defs><marker id="f10-hareket-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#263238"/></marker></defs>
<line x1="45" y1="165" x2="235" y2="165" stroke="#263238" stroke-width="2" marker-end="url(#f10-hareket-ok)"/><line x1="45" y1="165" x2="45" y2="35" stroke="#263238" stroke-width="2" marker-end="url(#f10-hareket-ok)"/><line x1="58" y1="151" x2="205" y2="59" stroke="#087e70" stroke-width="3"/><text x="50" y="28" font-size="13">x</text><text x="238" y="170" font-size="13">t</text><text x="70" y="190" font-size="12">x-t: eğim = v</text>
<line x1="290" y1="165" x2="480" y2="165" stroke="#263238" stroke-width="2" marker-end="url(#f10-hareket-ok)"/><line x1="290" y1="165" x2="290" y2="35" stroke="#263238" stroke-width="2" marker-end="url(#f10-hareket-ok)"/><line x1="305" y1="88" x2="455" y2="88" stroke="#c35a1b" stroke-width="3"/><text x="295" y="28" font-size="13">v</text><text x="483" y="170" font-size="13">t</text><text x="322" y="190" font-size="12">v-t: alan = Δx</text></svg><figcaption>Grafiklerin eksenleri ve eğim/alan ilişkisi hareketi yorumlamaya yardımcı olur.</figcaption></figure>`;

const isGrafik = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="360" height="220" viewBox="0 0 360 220" role="img" aria-label="Kuvvet-yer değiştirme grafiğinin altında kalan alan yapılan işi verir">
<defs><marker id="f10-is-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#263238"/></marker></defs>
<line x1="55" y1="175" x2="315" y2="175" stroke="#263238" stroke-width="2" marker-end="url(#f10-is-ok)"/><line x1="55" y1="175" x2="55" y2="30" stroke="#263238" stroke-width="2" marker-end="url(#f10-is-ok)"/>
<path d="M60 155 L260 65 L260 175 L60 175 Z" fill="#b2dfdb" opacity=".8"/><line x1="60" y1="155" x2="260" y2="65" stroke="#087e70" stroke-width="4"/><text x="320" y="180" font-size="14">x</text><text x="43" y="25" font-size="14">F</text><text x="105" y="145" font-size="14">Alan = W</text><text x="81" y="202" font-size="12">F-x grafiği</text></svg><figcaption>Kuvvet yer değiştirmeyle aynı yöndeyse grafik altında kalan alan işi verir.</figcaption></figure>`;

const devreCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="520" height="210" viewBox="0 0 520 210" role="img" aria-label="İki direnç için seri ve paralel devre şemaları">
<text x="48" y="24" font-size="14">Seri bağlama</text><path d="M38 52 H95 l10 -12 16 24 16 -24 16 24 10 -12 H225 V130 H38 Z" fill="none" stroke="#455a64" stroke-width="3"/><circle cx="127" cy="52" r="13" fill="#fff3cd" stroke="#8d6e63" stroke-width="2"/><circle cx="184" cy="52" r="13" fill="#fff3cd" stroke="#8d6e63" stroke-width="2"/><line x1="54" y1="112" x2="54" y2="145" stroke="#c35a1b" stroke-width="3"/><line x1="65" y1="118" x2="65" y2="139" stroke="#c35a1b" stroke-width="2"/><text x="81" y="165" font-size="12">Rₑş = R₁ + R₂</text>
<text x="300" y="24" font-size="14">Paralel bağlama</text><path d="M292 52 H470 V145 H292 Z M292 52 V90 H335 l10 -12 16 24 16 -24 16 24 10 -12 H470 M292 145 V108 H335 l10 -12 16 24 16 -24 16 24 10 -12 H470" fill="none" stroke="#455a64" stroke-width="3"/><circle cx="380" cy="52" r="13" fill="#fff3cd" stroke="#8d6e63" stroke-width="2"/><circle cx="380" cy="145" r="13" fill="#fff3cd" stroke="#8d6e63" stroke-width="2"/><line x1="307" y1="42" x2="307" y2="72" stroke="#c35a1b" stroke-width="3"/><line x1="318" y1="48" x2="318" y2="66" stroke="#c35a1b" stroke-width="2"/><text x="329" y="180" font-size="12">1/Rₑş = 1/R₁ + 1/R₂</text></svg><figcaption>Seri devrede akım aynı, paralel kollarda gerilim aynıdır.</figcaption></figure>`;

const dalgaCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="420" height="220" viewBox="0 0 420 220" role="img" aria-label="Enine dalgada genlik ve dalga boyu">
<defs><marker id="f10-dalga-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#c35a1b"/></marker></defs>
<line x1="28" y1="115" x2="395" y2="115" stroke="#90a4ae" stroke-width="1.5"/><path d="M35 115 C65 35 95 35 125 115 S185 195 215 115 S275 35 305 115 S365 195 395 115" fill="none" stroke="#087e70" stroke-width="4"/>
<line x1="65" y1="115" x2="65" y2="48" stroke="#c35a1b" stroke-width="2" marker-end="url(#f10-dalga-ok)"/><text x="70" y="75" font-size="14">A</text>
<line x1="65" y1="28" x2="185" y2="28" stroke="#c35a1b" stroke-width="2" marker-end="url(#f10-dalga-ok)"/><line x1="185" y1="28" x2="65" y2="28" stroke="#c35a1b" stroke-width="2" marker-end="url(#f10-dalga-ok)"/><text x="113" y="20" font-size="14">λ</text><text x="32" y="211" font-size="12">Bir tam dalga boyu: ardışık iki tepe arası</text></svg><figcaption>Genlik denge konumundan uzaklık, dalga boyu ardışık eş fazlı noktalar arası uzaklıktır.</figcaption></figure>`;

const rezonansCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="360" height="220" viewBox="0 0 360 220" role="img" aria-label="Zorlayıcı frekans doğal frekansa yaklaşınca rezonans genliğinin artması">
<defs><marker id="f10-rezonans-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#263238"/></marker></defs>
<line x1="50" y1="175" x2="318" y2="175" stroke="#263238" stroke-width="2" marker-end="url(#f10-rezonans-ok)"/><line x1="50" y1="175" x2="50" y2="28" stroke="#263238" stroke-width="2" marker-end="url(#f10-rezonans-ok)"/>
<path d="M58 162 C115 159 137 148 157 105 C170 76 176 38 187 38 C199 38 205 78 219 112 C238 151 264 160 307 163" fill="none" stroke="#c35a1b" stroke-width="4"/><line x1="187" y1="38" x2="187" y2="175" stroke="#90a4ae" stroke-width="2" stroke-dasharray="5 5"/><text x="19" y="25" font-size="13">A</text><text x="322" y="180" font-size="13">f</text><text x="151" y="198" font-size="12">f₀: doğal frekans</text></svg><figcaption>Zorlayıcı frekans doğal frekansa yaklaştığında titreşim genliği büyür.</figcaption></figure>`;

const olustur = (ilk: number, son: number, konu: string, cevap: string): CevapSayfasi => {
  const sayfalar = aralik(ilk, son);
  return {
    slug: `sayfa-${ilk}-${son}`,
    sayfalar,
    guncelleme: G,
    konu,
    giris: `10. sınıf Fizik ders kitabı ${konu} konu özeti ve etkinlik cevapları.`,
    konuOzeti: [konu],
    etkinlikler: [],
  };
};

const soruSayfasi = (
  sayfa: number,
  konu: string,
  sorular: { no: string; soru: string; cevap: string; ornekCevap?: boolean }[],
): CevapSayfasi => ({
  slug: `sayfa-${sayfa}`,
  sayfalar: [sayfa],
  guncelleme: G,
  konu,
  giris: `10. sınıf Fizik ders kitabı ${sayfa}. sayfadaki soruların çözümleri.`,
  etkinlikler: [{
    tur: 'Ders kitabı soruları',
    baslik: konu,
    sayfa,
    sorular,
  }],
});

export { G, aralik, hareketGrafigi, isGrafik, devreCizim, dalgaCizim, rezonansCizim, olustur, soruSayfasi };
