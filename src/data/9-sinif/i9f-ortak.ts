import type { CevapSayfasi } from '../types';

const G = '2026-12-06';
const aralik = (ilk: number, son: number) => Array.from({ length: son - ilk + 1 }, (_, i) => ilk + i);

const vektorCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="340" height="190" viewBox="0 0 340 190" role="img" aria-label="Uç uca ekleme ile iki vektörün bileşkesi">
<defs><marker id="f9-vektor-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#087e70"/></marker><marker id="f9-bileske-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#c35a1b"/></marker></defs>
<line x1="45" y1="150" x2="165" y2="150" stroke="#087e70" stroke-width="4" marker-end="url(#f9-vektor-ok)"/>
<line x1="165" y1="150" x2="235" y2="55" stroke="#087e70" stroke-width="4" marker-end="url(#f9-vektor-ok)"/>
<line x1="45" y1="150" x2="235" y2="55" stroke="#c35a1b" stroke-width="4" marker-end="url(#f9-bileske-ok)"/>
<circle cx="45" cy="150" r="4" fill="#263238"/><text x="34" y="171" font-size="15">O</text>
<text x="100" y="143" font-size="16" fill="#087e70">A</text><text x="197" y="104" font-size="16" fill="#087e70">B</text><text x="132" y="83" font-size="16" fill="#c35a1b">R = A + B</text>
<text x="46" y="24" font-size="14" fill="#455a64">Uç uca ekleme yöntemi</text></svg><figcaption>Vektör bileşkesi: A ve B vektörlerinin toplamı R'dir.</figcaption></figure>`;

const hareketCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="360" height="220" viewBox="0 0 360 220" role="img" aria-label="Sabit hızlı hareket için konum-zaman grafiği">
<defs><marker id="f9-graf-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#263238"/></marker></defs>
<line x1="55" y1="180" x2="320" y2="180" stroke="#263238" stroke-width="2" marker-end="url(#f9-graf-ok)"/><line x1="55" y1="180" x2="55" y2="28" stroke="#263238" stroke-width="2" marker-end="url(#f9-graf-ok)"/>
<line x1="75" y1="162" x2="292" y2="55" stroke="#087e70" stroke-width="4"/>
<text x="324" y="185" font-size="15">t</text><text x="43" y="24" font-size="15">x</text><text x="164" y="89" font-size="14" fill="#087e70">eğim = Δx / Δt = v</text>
<text x="58" y="205" font-size="12">Konum-zaman grafiği</text></svg><figcaption>Doğrunun eğimi sabit hızı verir; eğim işareti hareket yönünü gösterir.</figcaption></figure>`;

const basinCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="360" height="230" viewBox="0 0 360 230" role="img" aria-label="Sıvı basıncının derinlikle artması">
<defs><marker id="f9-basin-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#1565c0"/></marker></defs>
<path d="M55 35 L55 195 L255 195 L255 35" fill="none" stroke="#455a64" stroke-width="3"/><path d="M58 62 L252 62 L252 192 L58 192 Z" fill="#b3e5fc" opacity=".8"/>
<line x1="88" y1="90" x2="128" y2="90" stroke="#1565c0" stroke-width="3" marker-end="url(#f9-basin-ok)"/><line x1="88" y1="130" x2="155" y2="130" stroke="#1565c0" stroke-width="3" marker-end="url(#f9-basin-ok)"/><line x1="88" y1="170" x2="192" y2="170" stroke="#1565c0" stroke-width="3" marker-end="url(#f9-basin-ok)"/>
<text x="265" y="96" font-size="13">h az: p küçük</text><text x="265" y="176" font-size="13">h çok: p büyük</text><text x="75" y="52" font-size="13">Sıvı yüzeyi</text><text x="61" y="220" font-size="14">p = ρgh</text></svg><figcaption>Yoğunluk ve yer çekimi sabitken sıvı basıncı derinlikle artar.</figcaption></figure>`;

const kaldirmaCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="340" height="220" viewBox="0 0 340 220" role="img" aria-label="Sıvı içindeki cisme etki eden kaldırma kuvveti ve ağırlık">
<defs><marker id="f9-kuvvet-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#087e70"/></marker><marker id="f9-agirlik-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#c35a1b"/></marker></defs>
<path d="M42 42 L42 185 L285 185 L285 42" fill="none" stroke="#455a64" stroke-width="3"/><path d="M45 75 L282 75 L282 182 L45 182 Z" fill="#b3e5fc" opacity=".75"/>
<rect x="130" y="106" width="66" height="48" rx="4" fill="#ffe0b2" stroke="#8d6e63" stroke-width="2"/>
<line x1="163" y1="105" x2="163" y2="57" stroke="#087e70" stroke-width="4" marker-end="url(#f9-kuvvet-ok)"/><line x1="163" y1="155" x2="163" y2="199" stroke="#c35a1b" stroke-width="4" marker-end="url(#f9-agirlik-ok)"/>
<text x="174" y="68" font-size="15" fill="#087e70">Fₖ</text><text x="174" y="196" font-size="15" fill="#c35a1b">G</text><text x="55" y="66" font-size="13">Sıvı</text></svg><figcaption>Kaldırma kuvveti yukarı, cismin ağırlığı aşağı yönlüdür.</figcaption></figure>`;

const bernoulliCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="420" height="210" viewBox="0 0 420 210" role="img" aria-label="Daralan boruda akış hızı artarken basıncın azalması">
<defs><marker id="f9-akis-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#087e70"/></marker></defs>
<path d="M25 55 H145 Q180 55 205 82 H395 M25 155 H145 Q180 155 205 128 H395" fill="none" stroke="#455a64" stroke-width="4"/>
<line x1="55" y1="105" x2="125" y2="105" stroke="#087e70" stroke-width="3" marker-end="url(#f9-akis-ok)"/><line x1="220" y1="105" x2="290" y2="105" stroke="#087e70" stroke-width="3" marker-end="url(#f9-akis-ok)"/>
<line x1="95" y1="78" x2="95" y2="132" stroke="#c35a1b" stroke-width="2"/><line x1="250" y1="87" x2="250" y2="123" stroke="#c35a1b" stroke-width="2"/>
<text x="52" y="37" font-size="14">Geniş kesit: v küçük, p büyük</text><text x="214" y="176" font-size="14">Dar kesit: v büyük, p küçük</text></svg><figcaption>Yatay akışta kesit daraldığında akış hızı artar, basınç azalır.</figcaption></figure>`;

const halCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="420" height="235" viewBox="0 0 420 235" role="img" aria-label="Isıtma eğrisi ve hâl değişimi sırasında sıcaklık platosu">
<defs><marker id="f9-hal-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#263238"/></marker></defs>
<line x1="50" y1="190" x2="385" y2="190" stroke="#263238" stroke-width="2" marker-end="url(#f9-hal-ok)"/><line x1="50" y1="190" x2="50" y2="25" stroke="#263238" stroke-width="2" marker-end="url(#f9-hal-ok)"/>
<polyline points="60,170 115,140 165,140 220,95 270,95 335,45" fill="none" stroke="#c35a1b" stroke-width="4"/>
<text x="18" y="30" font-size="14">T</text><text x="389" y="195" font-size="14">Q</text><text x="91" y="132" font-size="12">erime</text><text x="228" y="87" font-size="12">kaynama</text><text x="63" y="218" font-size="12">Isı verildikçe sıcaklık</text></svg><figcaption>Saf maddede hâl değişimi sürerken verilen ısı, sıcaklığı değil hâli değiştirir.</figcaption></figure>`;

const isiAktarimCizim = `<figure class="cizim"><svg xmlns="http://www.w3.org/2000/svg" width="600" height="190" viewBox="0 0 600 190" role="img" aria-label="Isının iletim, taşınım ve ışınımla aktarımı">
<defs><marker id="f9-isi-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#c35a1b"/></marker></defs>
<text x="35" y="25" font-size="14">İletim</text><rect x="24" y="48" width="150" height="70" rx="6" fill="#eceff1" stroke="#607d8b" stroke-width="2"/><circle cx="42" cy="83" r="10" fill="#ef6c00"/><line x1="55" y1="83" x2="144" y2="83" stroke="#c35a1b" stroke-width="3" marker-end="url(#f9-isi-ok)"/><text x="26" y="145" font-size="12">Temasla tanecik aktarımı</text>
<text x="222" y="25" font-size="14">Taşınım</text><rect x="210" y="48" width="150" height="70" rx="6" fill="#e1f5fe" stroke="#607d8b" stroke-width="2"/><path d="M255 103 C230 63 310 55 315 91" fill="none" stroke="#c35a1b" stroke-width="3" marker-end="url(#f9-isi-ok)"/><text x="211" y="145" font-size="12">Akışkanın toplu hareketi</text>
<text x="410" y="25" font-size="14">Işınım</text><circle cx="455" cy="82" r="23" fill="#ffca28"/><path d="M485 63 Q520 82 485 101 M500 52 Q550 82 500 112" fill="none" stroke="#c35a1b" stroke-width="3" marker-end="url(#f9-isi-ok)"/><text x="397" y="145" font-size="12">Elektromanyetik dalgalar</text></svg><figcaption>Isı; iletim, taşınım veya ışınımla aktarılabilir.</figcaption></figure>`;

const olustur = (ilk: number, son: number, konu: string, cevap: string): CevapSayfasi => {
  const sayfalar = aralik(ilk, son);
  return {
    slug: `sayfa-${ilk}-${son}`,
    sayfalar,
    guncelleme: G,
    konu,
    giris: `9. sınıf Fizik ders kitabı ${konu} konu özeti ve etkinlik cevapları.`,
    konuOzeti: [konu],
    etkinlikler: [{
      tur: 'Ders kitabı çalışmaları',
      baslik: konu,
      sayfa: ilk,
      sorular: [{
        no: 'Etkinlikler',
        soru: `${konu} ile ilgili kavram, model ve değerlendirme soruları`,
        cevap,
        ornekCevap: true,
      }],
    }],
  };
};

export { G, aralik, vektorCizim, hareketCizim, basinCizim, kaldirmaCizim, bernoulliCizim, halCizim, isiAktarimCizim, olustur };
