import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT3: CevapSayfasi[] = [
  {
    slug: 'sayfa-122-142', sayfalar: Array.from({ length: 21 }, (_, i) => i + 122), guncelleme: G,
    konu: 'Duygularımı Tanıyorum: duygu ve dayanışma',
    giris: 'Duyguları tanıma, merhamet, vefa ve yardımlaşma konulu metinleri yorumlama etkinliklerine örnek cevaplar.',
    etkinlikler: [{
      tur: 'Dinleyelim ve okuyalım', baslik: 'Duygular ve dayanışma', sayfa: 122,
      sorular: [
        {
          no: '1', soru: 'Günlük yaşamda mutluluk veren durumlara örnek veriniz.',
          cevap: 'Ailemle ve arkadaşlarımla zaman geçirmek, yeni bir şey öğrenmek, birine yardım etmek ve emek verdiğim bir işi tamamlamak beni mutlu eder.',
          ornekCevap: true,
        },
        {
          no: '2', soru: 'Bir duyguyu tanımlarken nelere dikkat edersiniz?',
          cevap: 'Duygunun hangi durumda ortaya çıktığını, kişide oluşturduğu düşünce ve bedensel belirtileri, davranışlara etkisini açıklarım. Aynı olayın kişilerde farklı duygular oluşturabileceğini de belirtirim.',
        },
        {
          no: '3', soru: 'Merhamet, vefa ve yardımseverlik kavramlarını ilişkilendiriniz.',
          cevap: 'Merhamet başkasının durumuna duyarlılık göstermektir. Yardımseverlik ihtiyaç sahibine destek olmayı, vefa ise görülen iyiliği unutmamayı ve değer bilmeyi anlatır.',
        },
        {
          no: '4', soru: '“Her Yüreğe Nakış Gerek” temasında el emeği ve dayanışmanın yeri için örnek cevap yazınız.',
          cevap: 'El işi üretmek sabır ve emek ister. Birlikte üretmek, bilgi ve becerileri paylaşmayı sağlar; ortaya çıkan ürün de emek veren kişiye duyulan sevgi ve vefayı gösterebilir.',
          ornekCevap: true,
        },
      ],
    }],
  },
  {
    slug: 'sayfa-143-153', sayfalar: Array.from({ length: 11 }, (_, i) => i + 143), guncelleme: G,
    konu: 'Duygularımı Tanıyorum: şiir ve çağrışım',
    giris: '“Korkuluk” şiiri çevresinde şiirde duygu, imge, ses ve çağrışım özelliklerini yorumluyoruz.',
    etkinlikler: [{
      tur: 'Şiiri anlayalım', baslik: 'Şiirde duygu ve anlatım', sayfa: 143,
      sorular: [
        {
          no: '1', soru: 'Şiirdeki konuşanın temel duygusunu nasıl belirlersiniz?',
          cevap: 'Tekrarlanan kelimelere, benzetmelere, olayın havasına ve konuşanın çevresine karşı tutumuna bakarım. Bu ipuçları şiirdeki yalnızlık, umut veya özlem gibi duyguları ortaya çıkarır.',
        },
        {
          no: '2', soru: 'Şiirdeki imgelerin okur üzerindeki etkisini açıklayınız.',
          cevap: 'İmgeler, bir düşünceyi doğrudan söylemek yerine zihinde resim ve duygu oluşturur. Böylece okur şiiri kendi deneyimleriyle ilişkilendirir.',
        },
        {
          no: '3', soru: 'Bir şiiri seslendirirken nelere dikkat edilir?',
          cevap: 'Dizelerin anlamına uygun vurgu, tonlama, durak ve ses yüksekliği kullanılır. Şiir acele etmeden, dinleyicinin duygu ve düşünceyi izleyebileceği hızda okunur.',
        },
      ],
    }],
  },
  {
    slug: 'sayfa-154-169', sayfalar: Array.from({ length: 16 }, (_, i) => i + 154), guncelleme: G,
    konu: 'Duygularımı Tanıyorum: yarış, hikâye ve üretim',
    giris: 'Yarışma heyecanını, “Fahrünnisa” metnindeki karakterleri ve tema sonu yazma çalışmalarını örneklerle çözümlüyoruz.',
    etkinlikler: [{
      tur: 'Dinleme, yazma ve kontrol noktası', baslik: 'Duygularla ilgili tema sonu çalışmaları', sayfa: 154,
      sorular: [
        {
          no: '1', soru: 'Bir yarış öncesi, sırası ve sonrasında yaşanabilecek duyguları yazınız.',
          cevap: 'Yarış öncesi heyecan ve kaygı, yarış sırasında kararlılık ve rekabet, yarış sonrasında sevinç veya hayal kırıklığı yaşanabilir. Sonuç ne olursa olsun çaba ve sportmenlik önemlidir.',
          ornekCevap: true,
        },
        {
          no: '2', soru: '“Fahrünnisa” metnindeki karakterin duygularını ve değişimini nasıl açıklarsınız?',
          cevap: 'Karakterin davranış ve sözlerinden başlangıçtaki çekingenliği ya da kendini geri planda tutması anlaşılır. Çevresinden gördüğü destek ve kendi çabası, kendine güvenini geliştirmesine yardımcı olur.',
        },
        {
          no: '3', soru: 'Seçtiğiniz bir duyguyu anlatan kısa şiir için örnek veriniz.',
          cevap: 'Sabah ışır penceremde,<br>Yeni bir gün doğar içimde.<br>Bir umutla açar çiçek,<br>Gülümserim geleceğe.',
          ornekCevap: true,
        },
        {
          no: '4', soru: 'Sunum yaparken ortaya çıkan kaygıyı yönetmek için neler yapılabilir?',
          cevap: 'Konuyu önceden çalışmak, konuşmayı kısa notlarla planlamak, birkaç kez prova yapmak ve nefesi düzenlemek yardımcı olur. Hata yapmanın öğrenme sürecinin doğal bir parçası olduğu hatırlanmalıdır.',
        },
      ],
    }],
  },
];
