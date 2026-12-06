import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarU4: CevapSayfasi[] = [
  {
    slug: 'sayfa-15-48', sayfalar: Array.from({ length: 34 }, (_, i) => i + 15), guncelleme: G,
    konu: 'Işığın yayılması ve tam gölge',
    giris: 'Işığın doğrusal yayılması, maddelerin ışık geçirgenliği ve tam gölge oluşumu için örnek çözümler.',
    etkinlikler: [{
      tur: 'Ünite etkinlikleri', baslik: 'Işığın dünyası', sayfa: 15,
      sorular: [
        {
          no: '1', soru: 'Işığın izlediği yolu açıklayınız.',
          cevap: 'Işık, saydam ve aynı özellikte bir ortamda doğrusal yayılır. Bir engelle karşılaşmadıkça ilerlemeyi sürdürür.',
        },
        {
          no: '2', soru: 'Maddeleri ışık geçirgenliğine göre sınıflandırınız.',
          cevap: 'Saydam maddeler ışığın çoğunu geçirir; yarı saydam maddeler ışığın bir bölümünü geçirir; opak maddeler ışığı geçirmez. Temiz cam, buzlu cam ve tahta bu gruplara örnektir.',
        },
        {
          no: '3', soru: 'Tam gölgenin oluşması için hangi koşullar gerekir?',
          cevap: 'Işık kaynağı, opak cisim ve ekran aynı doğrultuda bulunmalıdır. Cisim ışığı engellediğinde, ekranda ışığın ulaşmadığı koyu bir bölge oluşur.',
        },
        {
          no: '4', soru: 'Gölgenin büyüklüğünü etkileyen değişkenlere örnek veriniz.',
          cevap: 'Işık kaynağı, cisim ve ekran arasındaki uzaklıklar gölgenin boyutunu etkiler. Değişkenlerden biri değiştirilirken diğerleri sabit tutulursa etkisi daha doğru gözlemlenir.',
        },
        {
          no: '5', soru: 'Işık ve gölge konulu basit bir deneyde güvenlik için ne yapılmalıdır?',
          cevap: 'Güçlü ışık kaynağına doğrudan bakmamak, sıcak lambalara dokunmamak ve düzenekleri öğretmen gözetiminde kullanmak gerekir.',
        },
      ],
    }],
  },
];
