import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT4: CevapSayfasi[] = [
  {
    slug: 'sayfa-12-22', sayfalar: Array.from({ length: 11 }, (_, i) => i + 12), guncelleme: G,
    konu: 'Geleneklerimiz: Nasreddin Hoca',
    giris: 'Nasreddin Hoca fıkralarındaki mizahı, olay örgüsünü ve verilen öğüdü yorumlama çalışmaları için örnek cevaplar.',
    etkinlikler: [{
      tur: 'Dinleme ve anlama', baslik: 'Fıkra ve sözlü kültür', sayfa: 12,
      sorular: [
        {
          no: '1', soru: 'Nasreddin Hoca fıkralarının belirgin özelliklerini yazınız.',
          cevap: 'Kısa bir olay anlatılır; beklenmedik, düşündürücü veya nükteli bir sonuçla biter. Mizahın yanında günlük yaşama ilişkin bir ders de verebilir.',
        },
        {
          no: '2', soru: 'Bir fıkradaki mizahın nasıl oluşturulduğunu açıklayınız.',
          cevap: 'Kişinin sözleri veya davranışları alışılmış beklentiyi değiştirir. Okur önce durumu farklı yorumlar, son bölümdeki nükteyle asıl anlamı fark eder.',
        },
        {
          no: '3', soru: 'Dinlediğiniz fıkradan çıkarılabilecek öğüde örnek veriniz.',
          cevap: 'Bir olayı yalnızca dış görünüşüne göre değerlendirmemek, acele karar vermeden önce düşünmek gerekir.',
          ornekCevap: true,
        },
      ],
    }],
  },
  {
    slug: 'sayfa-23-45', sayfalar: Array.from({ length: 23 }, (_, i) => i + 23), guncelleme: G,
    konu: 'Geleneklerimiz: bayram ve misafirlik',
    giris: 'Bayram ziyaretleri, misafir ağırlama ve geleneklerin toplumsal bağları güçlendirmesi üzerine örnek yanıtlar.',
    etkinlikler: [{
      tur: 'İzleyelim ve dinleyelim', baslik: 'Bayram ve misafirperverlik', sayfa: 23,
      sorular: [
        {
          no: '1', soru: 'Bayram ziyaretlerinin aile ve toplum yaşamındaki önemini açıklayınız.',
          cevap: 'Bayram ziyaretleri aile büyüklerini hatırlamayı, akraba ve komşularla bağları sürdürmeyi sağlar. Paylaşma, dayanışma ve karşılıklı iyi dilekleri güçlendirir.',
        },
        {
          no: '2', soru: 'Misafirperver bir ev sahibinin davranışlarına örnek veriniz.',
          cevap: 'Misafirini güler yüzle karşılar, rahat etmesi için ihtiyaçlarını sorar ve ikramını imkânları ölçüsünde sunar. Misafir de ev sahibinin kurallarına ve zamanına saygı gösterir.',
          ornekCevap: true,
        },
        {
          no: '3', soru: 'Bir metni izlemeden önce tahminlerinizi nasıl kontrol edersiniz?',
          cevap: 'Başlık ve görsellerden hareketle yaptığım tahminleri izleme sırasında verilen olay ve bilgilerle karşılaştırırım. Uymayan tahminlerimi yeni kanıtlara göre düzeltirim.',
        },
        {
          no: '4', soru: 'Aile ziyaretlerinde sizi mutlu eden durumlara örnek veriniz.',
          cevap: 'Büyüklerimin hâlini hatırını sormak, birlikte sohbet etmek, anıları dinlemek ve ortak bir sofrada buluşmak beni mutlu eder.',
          ornekCevap: true,
        },
      ],
    }],
  },
  {
    slug: 'sayfa-46-64', sayfalar: Array.from({ length: 19 }, (_, i) => i + 46), guncelleme: G,
    konu: 'Geleneklerimiz: çömlekçilik ve tema değerlendirmesi',
    giris: 'Çömlekçilik, geleneksel el sanatları ve “Kırık At” metniyle ilgili anlama ve kontrol noktası çalışmalarına örnek çözümler.',
    etkinlikler: [{
      tur: 'Üretim zamanı ve kontrol noktası', baslik: 'Zanaat ve gelenek', sayfa: 46,
      sorular: [
        {
          no: '1', soru: 'Çömlekçilik ürünlerinin hazırlanma aşamalarını sıralayınız.',
          cevap: 'Uygun kil hazırlanır, yoğrulup biçimlendirilir, kurutulur ve fırınlanır. Ürün isteğe göre boyanıp sırlanabilir. Uygulama ayrıntıları kullanılan kil ve tekniğe göre değişir.',
        },
        {
          no: '2', soru: 'Geleneksel el sanatlarını yaşatmak neden önemlidir?',
          cevap: 'El sanatları geçmiş kuşakların bilgi ve becerilerini aktarır, yerel kültürü tanıtır ve üretim geleneğinin sürmesine katkı sağlar.',
        },
        {
          no: '3', soru: '“Kırık At” metninin iletisini kendi cümlelerinizle yazınız.',
          cevap: 'Canlılara karşı duyarlı davranmak ve yardıma ihtiyaç duyanı görmezden gelmemek gerekir. Bir olayın gerçek değerini anlamak için dikkatle gözlem yapmalıyız.',
          ornekCevap: true,
        },
        {
          no: '4', soru: 'Oya gibi geleneksel el işlerinin kültürel anlamını açıklayınız.',
          cevap: 'Oya; renk, motif ve işçilik yoluyla insanların duygu ve düşüncelerini yansıtır. Kuşaktan kuşağa öğretilmesi kültürel belleğin korunmasına yardımcı olur.',
        },
      ],
    }],
  },
];
