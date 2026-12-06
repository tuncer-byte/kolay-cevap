import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarU5: CevapSayfasi[] = [
  {
    slug: 'sayfa-53-100', sayfalar: Array.from({ length: 48 }, (_, i) => i + 53), guncelleme: G,
    konu: 'Maddenin tanecikli yapısı, ısı ve hâl değişimi',
    giris: 'Maddenin tanecikli modeli, ısı-sıcaklık farkı, ısı alışverişi ve hâl değişimlerini açıklıyoruz.',
    etkinlikler: [{
      tur: 'Ünite etkinlikleri', baslik: 'Maddenin doğası', sayfa: 53,
      sorular: [
        {
          no: '1', soru: 'Maddenin tanecikli, boşluklu ve hareketli yapısını açıklayınız.',
          cevap: 'Maddeler çok küçük taneciklerden oluşur. Tanecikler arasında boşluk bulunur ve sürekli hareket eder. Katı, sıvı ve gazlarda taneciklerin dizilişi ve hareket serbestliği farklıdır.',
        },
        {
          no: '2', soru: 'Isı ve sıcaklık kavramlarını ayırt ediniz.',
          cevap: 'Isı, sıcaklık farkı nedeniyle aktarılan enerjidir; sıcaklık ise maddenin ne kadar sıcak veya soğuk olduğunu gösteren ölçüdür. Isı enerji aktarımını, sıcaklık termometreyle ölçülen durumu anlatır.',
        },
        {
          no: '3', soru: 'Isı alışverişinin yönünü belirtiniz.',
          cevap: 'Isı kendiliğinden sıcaklığı yüksek maddeden sıcaklığı düşük maddeye aktarılır. Yeterince zaman geçince sıcaklıklar birbirine yaklaşır.',
        },
        {
          no: '4', soru: 'Erime, donma, buharlaşma ve yoğuşmayı tanımlayınız.',
          cevap: 'Erime katıdan sıvıya, donma sıvıdan katıya geçiştir. Buharlaşma sıvıdan gaza, yoğuşma gazdan sıvıya geçiştir. Hâl değişimi sırasında madde ısı alabilir veya çevresine ısı verebilir.',
        },
        {
          no: '5', soru: 'Isı yalıtımının günlük yaşamdaki yararına örnek veriniz.',
          cevap: 'Yalıtım, ısı aktarımını yavaşlatarak binaların kışın sıcak, yazın daha serin kalmasına yardımcı olur. Böylece enerji tüketimi ve yakıt ihtiyacı azalabilir.',
          ornekCevap: true,
        },
        {
          no: '6', soru: 'Hâl değişimini gözlemlerken deneyde hangi değişkenleri kontrol edersiniz?',
          cevap: 'Madde miktarını ve kullanılan kabı sabit tutup ısıtma süresi veya sıcaklık değişimini ölçerim. Ölçümleri düzenli aralıklarla kaydeder, sıcak cisimlere öğretmen gözetimi olmadan dokunmam.',
        },
      ],
    }],
  },
];
