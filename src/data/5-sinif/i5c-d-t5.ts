import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT5: CevapSayfasi[] = [
  {
    slug: 'sayfa-91-106', sayfalar: Array.from({ length: 16 }, (_, i) => i + 91), guncelleme: G,
    konu: 'Life in the Neighbourhood & City',
    giris: 'Mahalle ve şehirdeki hizmetler, turistik ve eğlence yerleri ile ulaşım araçları.',
    etkinlikler: [{
      tur: 'Coursebook activities', baslik: 'City attractions and transportation', sayfa: 94,
      sorular: [
        {
          no: '1-3', soru: 'Olivia’nın İstanbul gezisindeki yerleri, şehir hizmetlerini ve ulaşım araçlarını belirleyiniz.',
          cevap: '<p>Hikâyede İstanbul’daki gezilecek ve dinlenilecek yerler, mahalle hizmetleri ve şehir içi ulaşım konuşulur. Yerler arasında <em>Topkapı Palace, Miniatürk, Galata Tower, a bookshop, a café, a cinema</em> ve havaalanı bulunur. Yer sormak için <em>Is there a ... in your neighbourhood?</em> kullanılabilir.</p>',
          ornekCevap: true,
        },
        {
          no: '4-6', soru: 'Şehirdeki ulaşım araçlarını, yer tariflerini ve geçmişte gerçekleşmiş olayları anlatan etkinlikleri cevaplayınız.',
          cevap: '<p>Ulaşım araçları: <em>car, motorbike, aeroplane, lorry, bus, underground, boat</em>. Geçmişte tamamlanmış olaylarda fiilin ikinci hâli kullanılır: <em>We went to the concert hall. They took the bus.</em> Olumsuz ve soru cümlelerinde <em>did/didn’t + fiilin yalın hâli</em> kullanılır.</p>',
        },
        {
          no: '7-9', soru: 'Jess’in yeni mahallesi ve otobüs yolculuğu hakkındaki metinleri okuyup soruları cevaplayınız.',
          cevap: '<p>Okuma sorularında Jess’in taşınma zamanı ve metinde sözü edilen yerler bulunur. Otobüs yolculuğu etkinliğinde yolcuların nerede olduğu ve hangi ulaşım aracını kullandığı belirtilir; otobüsü kullanma nedeni ile inmek istedikleri durak metindeki konuşmaya göre cevaplanır. Soru etiketi örneği: <em>Olivia went to the airport first, didn’t she?</em></p>',
        },
        {
          no: '10-11', soru: 'Mahalleniz ve şehrinizdeki yerler hakkında soru-cevap ve kısa yazma etkinliklerini yapınız.',
          cevap: '<p>Örnek: <em>There is a park near my house. I went to the museum with my family last weekend. We travelled by bus.</em> Kişisel şehir tanıtımı cevapları öğrencinin yaşadığı yere göre değişir.</p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
