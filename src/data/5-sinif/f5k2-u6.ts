import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarU6: CevapSayfasi[] = [
  {
    slug: 'sayfa-106-132', sayfalar: Array.from({ length: 27 }, (_, i) => i + 106), guncelleme: G,
    konu: 'Elektrik devre elemanları ve ampul parlaklığı',
    giris: 'Devre elemanlarını sembollerle gösterme ve ampul parlaklığını etkileyen değişkenleri inceleme çalışmaları.',
    etkinlikler: [{
      tur: 'Ünite etkinlikleri', baslik: 'Yaşamımızdaki elektrik', sayfa: 106,
      sorular: [
        {
          no: '1', soru: 'Basit bir elektrik devresinin temel elemanlarını ve görevlerini yazınız.',
          cevap: 'Pil enerji sağlar; bağlantı kabloları devre elemanlarını iletken biçimde birleştirir; ampul elektrik enerjisini ışığa dönüştürür; anahtar devreyi açıp kapatır.',
        },
        {
          no: '2', soru: 'Bir devre şeması çizerken sembol kullanmanın yararını açıklayınız.',
          cevap: 'Semboller devre elemanlarını herkesin aynı biçimde tanımasını sağlar. Şema, devrenin nasıl bağlandığını gerçek parçaların görünüşünden bağımsız olarak gösterir.',
        },
        {
          no: '3', soru: 'Ampulün yanması için devrede hangi koşul gerekir?',
          cevap: 'Pil, ampul ve iletken bağlantılar kapalı bir yol oluşturmalıdır. Anahtar açıksa veya bağlantı kopuksa devre tamamlanmadığı için ampul yanmaz.',
        },
        {
          no: '4', soru: 'Ampul parlaklığını etkileyen bir değişkeni araştırırken adil deney nasıl yapılır?',
          cevap: 'Yalnızca incelenen değişkeni değiştiririm; diğer devre elemanlarını ve bağlantı biçimini sabit tutarım. Gözlemleri aynı koşullarda tekrarlar ve sonuçları kaydederim.',
        },
        {
          no: '5', soru: 'Elektrikle çalışırken uyulması gereken güvenlik kurallarını yazınız.',
          cevap: 'Prizlere yabancı cisim sokmamak, elektrikli araçlara ıslak elle dokunmamak, bozuk kabloları kullanmamak ve deneyleri pil gibi düşük gerilimli kaynaklarla öğretmen gözetiminde yapmak gerekir.',
        },
      ],
    }],
  },
];
