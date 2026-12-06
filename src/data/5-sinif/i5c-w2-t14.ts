import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT14: CevapSayfasi[] = [
  {
    slug: 'sayfa-49-56', sayfalar: Array.from({ length: 8 }, (_, i) => i + 49), guncelleme: G,
    konu: 'Life in the World & Culture',
    giris: 'Ülkelerin başkentleri, önemli yapılar, spor etkinlikleri ve fair play.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Capitals and landmarks', sayfa: 50,
      sorular: [
        {
          no: '1-3', soru: 'Başkentleri bayraklarla ve haritadaki önemli yapılarla eşleştiriniz.',
          cevap: '<p>Başkentler ve ülkeler: <em>Ashgabat—Turkmenistan; Tokyo—Japan; Madrid—Spain; Baku—Azerbaijan; Ankara—Türkiye; London—the United Kingdom; Washington, D.C.—the United States.</em> Harita eşleştirmesinde şehirler: <em>Ankara, Rome, Astana, Berlin, Paris, Lefkoşa.</em></p>',
          ornekCevap: true,
        },
        {
          no: '4-6', soru: 'Spor ve kültür metinlerinde zorunluluk/yasakları, dolaylı anlatımı ve gelecek planlarını tamamlayınız.',
          cevap: '<p>Spor karşılaşmalarında kurallar için <em>must/mustn’t</em> kullanılır: <em>Players must play fairly. They mustn’t hurt other players.</em> Dolaylı aktarım örneği: <em>She said that the match was exciting.</em> Gelecek planı aktarırken <em>would</em> kullanılabilir.</p>',
          ornekCevap: true,
        },
        {
          no: '7-9', soru: 'Ünlü başkentler ve spor etkinlikleri hakkındaki metinleri cevaplayınız.',
          cevap: '<p>Başkent ve önemli yapı eşleştirmelerinde şehir adları harita ve metinle kontrol edilir. Spor kültüründe fair play, kurallara uyma ve rakiplere saygı temel yanıtlardır. Kişisel tanıtım örneği: <em>Tokyo is the capital of Japan. London is famous for Buckingham Palace.</em></p>',
        },
      ],
    }],
  },
];
