import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT6: CevapSayfasi[] = [
  {
    slug: 'sayfa-114-131', sayfalar: Array.from({ length: 18 }, (_, i) => i + 114), guncelleme: G,
    konu: 'Sağlıklı Yaşıyorum: doğa yürüyüşü ve beslenme',
    giris: 'Doğa yürüyüşü ve dengeli beslenme metinleri için güvenli yaşam, bilgi seçme ve ana düşünce örnekleri.',
    etkinlikler: [{
      tur: 'Dinleme ve okuma', baslik: 'Sağlıklı yaşam alışkanlıkları', sayfa: 114,
      sorular: [
        {
          no: '1', soru: 'Doğa yürüyüşüne çıkmadan önce alınması gereken önlemleri yazınız.',
          cevap: 'Hava durumunu ve güzergâhı kontrol eder, uygun ayakkabı ve giysi giyer, su ve gerekli malzemeleri alırım. Bir yetişkine bilgi verir, grup kurallarına uyar ve belirlenen yoldan ayrılmam.',
        },
        {
          no: '2', soru: 'Dengeli beslenmenin temel özelliklerini açıklayınız.',
          cevap: 'Farklı besin gruplarından yaşa ve ihtiyaca uygun miktarlarda tüketmek, öğünleri düzenli yapmak ve yeterli su içmek gerekir. Tek bir besin türüne ağırlık vermek dengeli beslenme değildir.',
        },
        {
          no: '3', soru: 'Bir yiyeceği daha önce tatmadan reddetmek yerine ne yapılabilir?',
          cevap: 'Yiyeceğin içeriğini öğrenip küçük bir miktarını deneyebilir, tadı ve kokusuyla ilgili düşüncemi belirtebilirim. Alerji veya sağlık engeli varsa mutlaka bir yetişkine söylerim.',
          ornekCevap: true,
        },
        {
          no: '4', soru: 'Sağlık konulu bilgi metinlerinde kaynak güvenilirliğini nasıl kontrol edersiniz?',
          cevap: 'Bilginin sağlık alanında uzman bir kurum veya uzmandan gelip gelmediğine, yayımlanma tarihine ve kanıta dayanıp dayanmadığına bakarım. Karar vermeden önce aileme veya sağlık uzmanına danışırım.',
        },
      ],
    }],
  },
  {
    slug: 'sayfa-132-146', sayfalar: Array.from({ length: 15 }, (_, i) => i + 132), guncelleme: G,
    konu: 'Sağlıklı Yaşıyorum: okçuluk ve obezite',
    giris: 'Okçuluk, düzenli fiziksel etkinlik, dengeli beslenme ve obeziteden korunma konularını örneklerle açıklıyoruz.',
    etkinlikler: [{
      tur: 'İzleyelim ve anlayalım', baslik: 'Spor ve beden sağlığı', sayfa: 132,
      sorular: [
        {
          no: '1', soru: 'Okçulukta başarılı olmak için hangi özellikler gerekir?',
          cevap: 'Dikkat, sabır, dengeli duruş, nefesi kontrol etme ve güvenlik kurallarına uyma gerekir. Ok ve yay yalnızca eğitmen gözetiminde, hedef yönünde kullanılmalıdır.',
        },
        {
          no: '2', soru: 'Obezite riskini azaltmaya yardımcı alışkanlıkları sıralayınız.',
          cevap: 'Dengeli ve çeşitli beslenmek, düzenli hareket etmek, yeterli uyumak ve ekran başında geçirilen zamanı dengelemek yardımcı olur. Sağlıkla ilgili kişisel öneriler bir sağlık uzmanından alınmalıdır.',
        },
        {
          no: '3', soru: 'Düzenli sporun sağlığa katkılarını açıklayınız.',
          cevap: 'Hareket etmek kas ve kemikleri destekler, dayanıklılığı artırır, iyi hissetmeye ve günlük etkinliklere daha kolay katılmaya yardımcı olur.',
          ornekCevap: true,
        },
        {
          no: '4', soru: 'Bir ilgi alanı veya hobi edinmenin katkısına örnek veriniz.',
          cevap: 'Hobi yeni beceriler kazandırır, zamanı verimli kullanmaya ve benzer ilgi alanlarına sahip kişilerle iletişim kurmaya yardımcı olur.',
        },
      ],
    }],
  },
  {
    slug: 'sayfa-147-151', sayfalar: [147, 148, 149, 150, 151], guncelleme: G,
    konu: 'Sağlıklı Yaşıyorum: atlı cirit ve değerlendirme',
    giris: 'Atlı cirit geleneği, güvenlik, takım çalışması ve dijital oyun alışkanlıkları hakkında örnek cevaplar.',
    etkinlikler: [{
      tur: 'Okuma ve kontrol noktası', baslik: 'Spor, kültür ve denge', sayfa: 147,
      sorular: [
        {
          no: '1', soru: 'Atlı cirit oyununda uyulması gereken temel ilkeleri yazınız.',
          cevap: 'Oyuncular ve atlar için güvenlik önceliklidir. Belirlenmiş saha ve kurallara uyulmalı, atlara özen gösterilmeli ve rakibe zarar verecek davranışlardan kaçınılmalıdır.',
        },
        {
          no: '2', soru: 'Geleneksel sporların kültürel yaşamdaki önemini açıklayınız.',
          cevap: 'Geleneksel sporlar geçmişten gelen oyun ve becerileri tanıtır, ortak kültürel belleği yaşatır ve kuşakların birlikte etkinlik yapmasını sağlar.',
        },
        {
          no: '3', soru: 'Video oyunlarıyla sağlıklı bir ilişki kurmak için neler yapılabilir?',
          cevap: 'Oyun için süre sınırı belirlemek, uykuya ve derslere zaman ayırmak, hareket etmek ve yaşa uygun içerik seçmek önemlidir. Oyun günlük yaşamı aksatıyorsa bir yetişkinden destek alınmalıdır.',
          ornekCevap: true,
        },
      ],
    }],
  },
];
