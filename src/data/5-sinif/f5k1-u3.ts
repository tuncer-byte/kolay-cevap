import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarU3: CevapSayfasi[] = [
  {
    slug: 'sayfa-99-140', sayfalar: Array.from({ length: 42 }, (_, i) => i + 99), guncelleme: G,
    konu: 'Hücre, vücudun organizasyonu ve destek-hareket sistemi',
    giris: 'Bitki ve hayvan hücreleri, hücreden organizmaya yapı sıralaması ve hareket sisteminin sağlığı için çözümler.',
    etkinlikler: [{
      tur: 'Ünite etkinlikleri', baslik: 'Canlıların yapısına yolculuk', sayfa: 99,
      sorular: [
        {
          no: '1', soru: 'Hücrenin temel kısımlarını ve görevlerini yazınız.',
          cevap: 'Hücre zarı hücreyi çevreler ve madde alışverişini düzenler. Sitoplazma yaşamsal olayların gerçekleştiği sıvı bölümdür. Çekirdek hücrenin yönetiminde ve kalıtsal bilginin taşınmasında görev alır.',
        },
        {
          no: '2', soru: 'Bitki ve hayvan hücreleri arasındaki temel farkları belirtiniz.',
          cevap: 'Bitki hücresinde hücre duvarı ve kloroplast bulunur; büyük koful görülebilir. Hayvan hücresinde hücre duvarı ve kloroplast bulunmaz, kofullar genellikle daha küçüktür. Her ikisinde de hücre zarı, sitoplazma ve çekirdek vardır.',
        },
        {
          no: '3', soru: 'Hücreden organizmaya doğru yapı sıralamasını yazınız.',
          cevap: '<strong>Hücre → doku → organ → sistem → organizma.</strong> Benzer görevli hücreler dokuyu, farklı dokular organı, organlar sistemleri oluşturur.',
        },
        {
          no: '4', soru: 'Destek ve hareket sisteminin temel yapılarını ve görevlerini açıklayınız.',
          cevap: 'Kemikler vücuda destek verir ve iç organları korur. Eklemler kemiklerin birleşmesini ve hareketi sağlar. Kaslar kasılıp gevşeyerek hareketin oluşmasına yardımcı olur.',
        },
        {
          no: '5', soru: 'Destek ve hareket sisteminin sağlığını korumak için neler yapılmalıdır?',
          cevap: 'Dengeli beslenmek, kalsiyum ve D vitamini kaynaklarını yeterince almak, düzenli hareket etmek, doğru duruş ve taşıma alışkanlıkları edinmek gerekir. Ağır çantalar tek omuzda taşınmamalıdır.',
          ornekCevap: true,
        },
        {
          no: '6', soru: 'Mikroskopla hücre gözleminde dikkat edilmesi gerekenleri yazınız.',
          cevap: 'Örnek ince ve ışığı geçirecek biçimde hazırlanır. Mikroskop düz ve güvenli zeminde tutulur; önce küçük büyütmeyle başlanır ve gözlem çizimi görülen yapılarla sınırlı tutulur.',
        },
      ],
    }],
  },
];
