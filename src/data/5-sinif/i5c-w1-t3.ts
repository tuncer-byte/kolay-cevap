import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT3: CevapSayfasi[] = [
  {
    slug: 'sayfa-25-32', sayfalar: Array.from({ length: 8 }, (_, i) => i + 25), guncelleme: G,
    konu: 'Personal Life',
    giris: 'Vücut bölümleri, fiziksel görünüş, kıyafetler ve kişilik özellikleri.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Appearance and personality', sayfa: 26,
      sorular: [
        {
          no: '1-3', soru: 'Kıyafet adlarını bulmacadan çıkarıp görsellerin altına yazınız; sözcük gruplarındaki farklı kelimeleri ve kişilik özelliklerini belirleyiniz.',
          cevap: '<p>Her gruptaki farklı kelimeler: <strong>1) pretty, 2) leg, 3) finger, 4) tongue, 5) heart, 6) attractive, 7) bright, 8) hand, 9) nose, 10) strong, 11) eye, 12) ear, 13) dark, 14) beautiful.</strong> Kıyafet adları görsellerdeki eşyaya göre seçilir.</p>',
        },
        {
          no: '4-7', soru: 'Fiziksel görünüş ve kişilikle ilgili metni, sahiplik bildiren sıfat/zamirleri ve devam eden eylemleri tamamlayınız.',
          cevap: '<p>Şu anda devam eden eylem <em>am/is/are + verb-ing</em> ile kurulur. Sahiplikte isimden önce <em>my, your, his, her, its, our, their</em>; isim yerine <em>mine, yours, his, hers, ours, theirs</em> kullanılır. Örnek: <em>She is wearing a blue dress. This is her jacket; the red one is mine.</em></p>',
          ornekCevap: true,
        },
        {
          no: '8-10', soru: 'Kişilerin görünüşünü tarif ediniz, hataları düzeltiniz ve konuşmadaki fiilleri doğru biçimde yazınız.',
          cevap: '<p>Görünüş örneği: <em>He is tall and slim. He has got short, curly hair.</em> Kıyafet ve fiziksel özellikler üçüncü tekil kişide <em>is wearing / has got</em> ile anlatılır. Hatalı özne-fiil uyumlarını ve zamirleri cümlenin öznesine göre düzeltiniz.</p>',
          ornekCevap: true,
        },
        {
          no: '11-15', soru: 'Diyalog ve okuma parçalarını tamamlayıp doğru başlığı, doğru/yanlış ifadeleri ve kişilik özelliklerini bulunuz.',
          cevap: '<p>Okuduğunu anlama soruları metindeki görünüş ve kişilik bilgilerine dayanır. Kişileri özellikleriyle eşleştirirken sıfatlar doğrudan metinden alınır; yanlış ifadeler metindeki bilgiye göre düzeltilir.</p>',
        },
      ],
    }],
  },
];
