import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT5: CevapSayfasi[] = [
  {
    slug: 'sayfa-72-86', sayfalar: Array.from({ length: 15 }, (_, i) => i + 72), guncelleme: G,
    konu: 'İletişim ve Sosyal İlişkiler: ev ve aile',
    giris: '“Ev” ve “Tatlı Günler” metinlerinden hareketle aile, yaşanılan çevre ve kişiler arası iletişimi değerlendiriyoruz.',
    etkinlikler: [{
      tur: 'Okuyalım ve anlayalım', baslik: 'Ev ve sosyal ilişkiler', sayfa: 72,
      sorular: [
        {
          no: '1', soru: 'Ev kavramının insanlar için ifade ettiği anlamı açıklayınız.',
          cevap: 'Ev, barınmanın yanı sıra güven, aidiyet ve paylaşım duygularını da sağlar. İnsanların birlikte zaman geçirdiği ve anı biriktirdiği bir yaşam alanıdır.',
          ornekCevap: true,
        },
        {
          no: '2', soru: 'Köy ve şehir yaşamı arasında görülebilecek farklara örnek veriniz.',
          cevap: 'Köylerde doğal alanlar ve tarımsal yaşam daha belirgin olabilir; şehirlerde ulaşım, iş ve hizmet seçenekleri daha çeşitlidir. Her iki yaşam biçiminin de kendine özgü kolaylıkları ve ihtiyaçları vardır.',
        },
        {
          no: '3', soru: 'Bir metni okuma amacınızı belirlemek okumaya nasıl yardımcı olur?',
          cevap: 'Aradığım bilgiyi veya anlamı önceden bilmek dikkatimi önemli bölümlere yöneltir. Okuma sonunda amacımın gerçekleşip gerçekleşmediğini kontrol edebilirim.',
        },
        {
          no: '4', soru: 'Aile içindeki sağlıklı iletişim için uygulanabilecek bir davranış yazınız.',
          cevap: 'Konuşan kişiyi bölmeden dinlemek, düşüncemi saygılı ifadelerle anlatmak ve anlaşmazlıkta karşımdakinin bakış açısını anlamaya çalışmak sağlıklı iletişimi destekler.',
          ornekCevap: true,
        },
      ],
    }],
  },
  {
    slug: 'sayfa-87-102', sayfalar: Array.from({ length: 16 }, (_, i) => i + 87), guncelleme: G,
    konu: 'İletişim ve Sosyal İlişkiler: empati ve dayanışma',
    giris: 'Şiir, komşuluk ve çiçek dayanışması metinlerinde duyarlı dil, empati ve iş birliği üzerine örnek cevaplar.',
    etkinlikler: [{
      tur: 'Şiir ve dinleme', baslik: 'Gönül dili ve komşuluk', sayfa: 87,
      sorular: [
        {
          no: '1', soru: '“Gülü İncitme Gönül” şiirinin başlığından çıkarılabilecek düşünceyi belirtiniz.',
          cevap: 'İnsanlara ve canlılara karşı nazik davranmak, kırıcı sözlerden kaçınmak gerekir. Gül imgesi incelik ve özen düşüncesini çağrıştırır.',
        },
        {
          no: '2', soru: 'Komşular arasında dayanışma kurulmasına örnek veriniz.',
          cevap: 'Komşuların ortak bir alanı çiçeklendirmek için görev paylaşması, gerekli malzemeleri birlikte sağlaması ve bitkilerin bakımını sırayla üstlenmesi dayanışmaya örnektir.',
          ornekCevap: true,
        },
        {
          no: '3', soru: '“Gönül bir sırça saraydır...” atasözünü açıklayınız.',
          cevap: 'İnsanların duyguları hassastır; kırıcı söz ve davranışlar güveni zedeleyebilir. Bu yüzden iletişimde özenli ve anlayışlı olmak gerekir.',
        },
        {
          no: '4', soru: 'Bir araştırmanın kaynaklarını yeniden seçmeniz gerekse neleri gözetirsiniz?',
          cevap: 'Kaynağın yazarı ve kurumu, yayımlanma tarihi, verdiği kanıtlar ve başka güvenilir kaynaklarla tutarlılığına bakarım. Bilgiyi doğrulayıp kullandığım kaynakları belirtirim.',
        },
      ],
    }],
  },
  {
    slug: 'sayfa-103-106', sayfalar: [103, 104, 105, 106], guncelleme: G,
    konu: 'İletişim ve Sosyal İlişkiler: herkesin değeri',
    giris: '“Herkes Önemli” ve empati çalışmaları üzerinden bireylerin katkısını fark etme ve bakış açısını anlama örnekleri.',
    etkinlikler: [{
      tur: 'Okuma ve kontrol noktası', baslik: 'Empati ve toplumsal katkı', sayfa: 103,
      sorular: [
        {
          no: '1', soru: '“Herkes Önemli” metninin ana düşüncesini yazınız.',
          cevap: 'Toplumun düzenli işlemesi farklı iş ve sorumlulukları üstlenen kişilerin katkısına bağlıdır. Her bireyin emeği değerlidir.',
        },
        {
          no: '2', soru: 'Empati kurmak ne demektir?',
          cevap: 'Bir başkasının duygu ve düşüncelerini onun bakış açısından anlamaya çalışmaktır. Empati kurmak, her davranışı onaylamak anlamına gelmez.',
        },
        {
          no: '3', soru: 'Anlaşmazlık yaşayan iki kişi arasında empatiyi gösterecek bir cümle yazınız.',
          cevap: '“Bu durumun seni neden üzdüğünü anlamaya çalışıyorum; istersen ikimiz için de uygun bir çözüm bulalım.”',
          ornekCevap: true,
        },
      ],
    }],
  },
];
