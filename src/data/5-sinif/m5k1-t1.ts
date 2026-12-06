import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT1: CevapSayfasi[] = [
  {
    slug: 'sayfa-14-38', sayfalar: Array.from({ length: 25 }, (_, i) => i + 14), guncelleme: G,
    konu: 'Geometrik şekiller ve temel çizimler',
    giris: 'Nokta, doğru, doğru parçası, ışın, çember ve dikme kavramlarını; çizim araçlarının kullanımını örneklerle açıklıyoruz.',
    etkinlikler: [{
      tur: 'Hazır mıyız? ve etkinlikler', baslik: 'Geometrik şekiller ve araçlar', sayfa: 14,
      sorular: [
        {
          no: '1', soru: 'Açıları dik açıya göre sınıflandırıp günlük mimari örneklerde görülen şekilleri açıklayınız.',
          cevap: 'Dik açıdan küçük açılar dar, dik açıya eşit olanlar dik, dik açıdan büyük ve doğru açıdan küçük olanlar geniş açıdır. Mimari süslemelerde üçgen, kare, dikdörtgen, çember ve farklı çokgenler görülebilir.',
          ornekCevap: true,
        },
        {
          no: '2', soru: 'Nokta, doğru, doğru parçası ve ışın arasındaki farkı belirtiniz.',
          cevap: 'Nokta konum belirtir. Doğru iki yönde sonsuza uzanır; doğru parçasının iki ucu, ışının ise bir başlangıç noktası vardır ve tek yönde sonsuza uzar.',
        },
        {
          no: '3', soru: 'Çemberi çizmek ve bir doğruya dikme indirmek için hangi araçlar kullanılır?',
          cevap: 'Çember çizmek için pergel kullanılır. Gönye veya dik açı aracıyla verilen noktadan doğruya 90° açı yapan dikme çizilebilir. Cetvel, doğru ve doğru parçalarını çizmek için kullanılır.',
        },
        {
          no: '4', soru: 'Çember ile daireyi ayırt ediniz.',
          cevap: 'Çember, merkezden eşit uzaklıktaki noktaların oluşturduğu sınır çizgisidir. Daire, bu çemberin içinde kalan bölgeyle birlikte tamamıdır.',
        },
      ],
    }],
  },
  {
    slug: 'sayfa-39-56', sayfalar: Array.from({ length: 18 }, (_, i) => i + 39), guncelleme: G,
    konu: 'Açı ölçme ve doğruların ilişkileri',
    giris: 'Açıölçerle açı ölçme yöntemini ve kesişen, paralel ya da çakışık doğruların temel özelliklerini ele alıyoruz.',
    etkinlikler: [{
      tur: 'Etkinlikler', baslik: 'Açılar ve doğrular', sayfa: 39,
      sorular: [
        {
          no: '1', soru: 'Açıölçerle bir açının ölçüsünü nasıl bulursunuz?',
          cevap: 'Açıölçerin merkezini açının köşesine yerleştirip başlangıç kolunu 0° çizgisiyle çakıştırırım. Diğer kolun gösterdiği değer açının ölçüsüdür. Örneğin kol 45° çizgisinden geçiyorsa açı 45°’dir.',
        },
        {
          no: '2', soru: 'Kesişen, paralel ve çakışık iki doğrunun ortak noktalarını karşılaştırınız.',
          cevap: 'Kesişen doğruların bir ortak noktası vardır. Paralel doğruların ortak noktası yoktur. Çakışık doğruların tüm noktaları ortaktır.',
        },
        {
          no: '3', soru: 'İki doğru kesiştiğinde oluşan açıların özelliklerini yazınız.',
          cevap: 'Ters açılar birbirine eşittir. Komşu açılar doğrusal açı oluşturduğunda ölçüleri toplamı 180° olur. Dik kesişen doğrular dört dik açı oluşturur.',
        },
        {
          no: '4', soru: 'Üç doğru aynı noktada kesiştiğinde oluşan açıları nasıl kontrol edersiniz?',
          cevap: 'Kesişim çevresindeki açılar toplamı 360° olmalıdır. Ters açı çiftleri eşittir; komşu açı çiftlerinin toplamı 180°’dir. Doğruların konumuna göre dar, dik veya geniş açılar oluşabilir.',
        },
        {
          no: '5', soru: 'İki paralel doğru ve bir kesenle ilgili zihin haritasına hangi bilgileri eklersiniz?',
          cevap: 'Paralel doğrular kesişmez. Kesenle oluşan yöndeş, iç ters ve dış ters açı çiftleri eşittir; aynı yandaki iç açıların toplamı 180°’dir.',
        },
      ],
    }],
  },
  {
    slug: 'sayfa-57-76', sayfalar: Array.from({ length: 20 }, (_, i) => i + 57), guncelleme: G,
    konu: 'Çokgenlerin temel elemanları',
    giris: 'Çokgenlerin kenar, köşe, açı ve köşegenlerini; üçgenlerin temel özelliklerini örneklerle özetliyoruz.',
    etkinlikler: [{
      tur: 'Etkinlikler', baslik: 'Çokgenler ve üçgenler', sayfa: 57,
      sorular: [
        {
          no: '1', soru: 'Bir şeklin çokgen olabilmesi için hangi özellikleri taşıması gerekir?',
          cevap: 'Kapalı olmalı ve yalnızca doğru parçalarından oluşmalıdır. Doğru parçalarının uçları birleşerek köşeleri oluşturur.',
        },
        {
          no: '2', soru: 'Çokgenin kenar, köşe, iç açı ve köşegen kavramlarını açıklayınız.',
          cevap: 'Kenarlar şekli oluşturan doğru parçaları, köşeler kenarların birleştiği noktalar, iç açılar komşu kenarların arasında kalan açılardır. Köşegen, komşu olmayan iki köşeyi birleştirir.',
        },
        {
          no: '3', soru: 'Yedigen için kenar, köşe ve iç açı sayılarını; köşegen sayısını belirleyiniz.',
          cevap: 'Yedigende 7 kenar, 7 köşe ve 7 iç açı vardır. Köşegen sayısı 7(7−3)÷2 = 14’tür. Bir doğru parçası köşegen olabilmesi için iki ucu da çokgenin köşesi olmalıdır.',
        },
        {
          no: '4', soru: 'Üçgenleri kenarlarına ve açılarına göre nasıl sınıflandırırsınız?',
          cevap: 'Kenarlarına göre eşkenar, ikizkenar ve çeşitkenar; açılarına göre dar açılı, dik açılı ve geniş açılı üçgen olarak sınıflandırılır. Bir üçgenin iç açılarının toplamı 180°’dir.',
        },
        {
          no: '5', soru: 'Çemberlerin merkezleri ile kesişim noktalarından üçgen oluşturmayı açıklayınız.',
          cevap: 'İki çember iki noktada kesişiyorsa, merkezleri ve kesişim noktalarından biri birleştirilerek bir üçgen elde edilir. Merkezlerden kesişim noktasına olan uzaklıklar ilgili çemberlerin yarıçaplarıdır.',
        },
      ],
    }],
  },
  {
    slug: 'sayfa-77-91', sayfalar: Array.from({ length: 15 }, (_, i) => i + 77), guncelleme: G,
    konu: 'Üçgen inşası ve tema değerlendirmesi',
    giris: 'Pergel ve çizgeçle üçgen oluşturma sürecini ve geometrik şekiller temasının temel sonuçlarını çözümlüyoruz.',
    etkinlikler: [{
      tur: 'Ölçme ve değerlendirme', baslik: 'Üçgen inşası ve tekrar', sayfa: 77,
      sorular: [
        {
          no: '1', soru: 'Bir üçgeni çizmek için verilen kenar uzunlukları nasıl kullanılır?',
          cevap: 'Bir kenar çizilir. Diğer iki kenara eşit yarıçaplı çemberler, bu kenarın uçlarından çizilir. Çemberlerin kesişim noktası üçüncü köşeyi verir; köşe, kenar uçlarıyla birleştirilir.',
        },
        {
          no: '2', soru: 'Verilen üç uzunlukla üçgen kurulup kurulamayacağını nasıl anlarsınız?',
          cevap: 'En uzun kenar, diğer iki kenarın toplamından küçük olmalıdır. Bu koşul sağlanmıyorsa çemberler uygun bir kesişim oluşturmaz ve üçgen çizilemez.',
        },
        {
          no: '3', soru: 'Çizim araçlarıyla bir şekli doğru ve ölçülerine uygun oluşturmak için neler gerekir?',
          cevap: 'Çizimin gerektirdiği araçların birlikte bulunması gerekir: doğru parçaları için cetvel, çember ve eşit uzaklıklar için pergel, diklik için gönye, açı ölçmek için açıölçer.',
        },
        {
          no: '4', soru: 'Günlük yaşamdan paralel ve dik doğru örnekleri veriniz.',
          cevap: 'Tren rayları ve defter çizgileri paralel doğrulara; duvar ile zemin birleşimi ve dikdörtgen bir masanın komşu kenarları dik doğrulara örnektir.',
          ornekCevap: true,
        },
      ],
    }],
  },
];
