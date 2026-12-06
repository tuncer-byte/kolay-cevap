import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT5: CevapSayfasi[] = [
  {
    slug: 'sayfa-58-93', sayfalar: Array.from({ length: 36 }, (_, i) => i + 58), guncelleme: G,
    konu: 'İstatistiksel araştırma ve verileri görselleştirme',
    giris: 'Araştırma sorusu oluşturma, veri toplama, sıklık tablosu ve grafiklerle sonuçları sunma adımlarını açıklıyoruz.',
    etkinlikler: [{
      tur: 'Hazır mıyız? ve etkinlikler', baslik: 'Araştırma ve grafikler', sayfa: 58,
      sorular: [
        {
          no: '1', soru: 'Bir sınıfın kek tercihini araştırmaya uygun soru yazınız.',
          cevap: '“Sınıfımızdaki öğrencilerin en çok sevdiği kek çeşidi hangisidir?” sorusu uygundur. Belirli bir gruba yöneliktir ve farklı cevaplar alınabilir.',
          ornekCevap: true,
        },
        {
          no: '2', soru: 'İstatistiksel araştırmanın temel adımlarını sıralayınız.',
          cevap: 'Araştırma sorusunu belirleme; verileri toplama ve düzenleme; verileri tablo veya grafikle gösterme; sonuçları özetleyip yorumlama.',
        },
        {
          no: '3', soru: 'Sütun grafiği hazırlarken hangi özelliklere dikkat edilmelidir?',
          cevap: 'Başlık yazılır, kategoriler yatay eksene ve sayısal değerler uygun ölçekle dikey eksene yerleştirilir. Sütun genişlikleri eşit, aralıkları düzenli olmalı ve ölçek sıfırdan başlayacaksa açıkça gösterilmelidir.',
        },
        {
          no: '4', soru: 'Daire grafiğinde bir kategoriye ait dilimin merkez açısını nasıl bulursunuz?',
          cevap: 'Kategori miktarını toplam miktara böler, sonucu 360° ile çarparım. Örneğin toplamın dörtte biri <strong>1/4 × 360° = 90°</strong> olur.',
        },
        {
          no: '5', soru: 'Anket hazırlarken katılımcıların gizliliğini nasıl korursunuz?',
          cevap: 'Gereksiz kişisel bilgi toplamam; katılımı gönüllü tutar, yanıtları kimlikle eşleştirmeden sunar ve verileri yalnızca belirtilen araştırma amacı için kullanırım.',
        },
        {
          no: '6', soru: 'Çevre kirliliği veya tasarruf konulu performans araştırması için örnek yaklaşım yazınız.',
          cevap: 'Tek bir araştırma sorusu belirler, sınıftan veya güvenilir kurumsal kaynaklardan veri toplar, sonuçları sıklık tablosu ve uygun grafikle gösterir, verinin sınırlılıklarını belirtip uygulanabilir bir öneri sunarım.',
          ornekCevap: true,
        },
      ],
    }],
  },
  {
    slug: 'sayfa-94-112', sayfalar: Array.from({ length: 19 }, (_, i) => i + 94), guncelleme: G,
    konu: 'İstatistik okuryazarlığı ve verilerin değişebilirliği',
    giris: 'Grafikleri tarafsız yorumlama, yanıltıcı gösterimleri fark etme ve veri aralığını değerlendirme çalışmalarını çözüyoruz.',
    etkinlikler: [{
      tur: 'Etkinlikler ve ölçme-değerlendirme', baslik: 'Verileri yorumlama', sayfa: 94,
      sorular: [
        {
          no: '1', soru: 'Bir grafiğin yanıltıcı olup olmadığını nasıl kontrol edersiniz?',
          cevap: 'Başlık ve birimleri, eksenlerin başlangıç değerlerini ve ölçeğin eşit aralıklarını kontrol ederim. Kesilmiş eksenler veya farklı ölçekler, küçük farkları olduğundan büyük gösterebilir.',
        },
        {
          no: '2', soru: 'Veri grubunun açıklığını nasıl bulursunuz?',
          cevap: 'En büyük değerden en küçük değeri çıkarırım. Örneğin 4, 7, 9 ve 12 verilerinin açıklığı 12 − 4 = <strong>8</strong>’dir.',
        },
        {
          no: '3', soru: 'Araştırma sonuçlarından nesnel çıkarım yapmanın ölçütünü yazınız.',
          cevap: 'Yorum, toplanan verilerle sınırlı olmalı; kişisel beğeni veya kanıtlanmamış genellemeler içermemelidir. Araştırmanın hangi grupta ve hangi koşullarda yapıldığı belirtilmelidir.',
        },
        {
          no: '4', soru: 'Farklı yıllara ait verileri karşılaştırırken nelere dikkat edersiniz?',
          cevap: 'Tanım, ölçü birimi, veri toplama yöntemi, dönem ve kapsanan grup aynı olmalıdır. Bu koşullar değişmişse farkın yalnızca gerçek bir değişimden kaynaklandığı söylenemez.',
        },
      ],
    }],
  },
];
