import type { CevapSayfasi } from '../types';

const G = '2026-12-05';

const veriler = [
  {
    sayfa: 108,
    konu: 'Life in the World & Culture: Tema girişi',
    ozet: 'Dijital hikâyenin ana konusunu belirleme.',
    cevap: 'a) global cuisines and culture.',
  },
  {
    sayfa: 109,
    konu: 'Life in the World & Culture: Kültürel yemek görselleri',
    ozet: 'Kültürel ve modern yemek hazırlama biçimlerini görsellere göre karşılaştırma.',
    cevap: '<strong>Örnek:</strong> Görsellerde yemek hazırlama ve paylaşma, geleneksel pişirme yöntemleri ve modern mutfak teknolojileri karşılaştırılabilir. Etkinlik kişisel gözlem ve yanıttır.',
    ornek: true,
  },
  {
    sayfa: 110,
    konu: 'Life in the World & Culture: Yemek kültürü görselleri',
    ozet: 'Yemek hazırlama, paylaşma ve geleneksel-modern pişirme biçimlerini görsellerden anlatma.',
    cevap: '<strong>1.</strong> Görsellerde yemek pişirme, malzeme seçme ve yemeği paylaşma etkinlikleri bulunur. <strong>2.</strong> Geleneksel yöntemlerde yemekler aile içinde hazırlanıp paylaşılır; modern yöntemlerde teknolojik araçlar ve dijital kaynaklar kullanılabilir. <strong>3.</strong> Cevaplar görsellere ilişkin kişisel gözlemlerdir.',
    ornek: true,
  },
  {
    sayfa: 112,
    konu: 'Life in the World & Culture: Yemek kültürü kelimeleri',
    ozet: 'Yemek, pişirme ve kültürel geleneklerle ilgili kelimeleri eşleştirme ve sınıflandırma.',
    cevap: '<strong>1.</strong> spice, festival, historical, fry, smoky, ingredient, crispy, experiment, dish. <strong>2.</strong> 1-c, 2-a, 3-b, 4-d, 5-e, 6-f, 7-g, 8-i (h fazla). <strong>3.</strong> Küresel mutfaklar: spice, fry, smoky, ingredient, crispy. Kültürel yemek alışkanlıkları: festival, experiment, dish, historical. Görsellerde yemek hazırlama, pişirme ve paylaşma etkinlikleri bulunur.',
  },
  {
    sayfa: 113,
    konu: 'Life in the World & Culture: Hikâye sıralama ve telaffuz',
    ozet: 'Kültürel yemekler hakkındaki cümleleri sıralama ve sesleri çalışma.',
    cevap: '<strong>1.</strong> f, e, d, a, b, c. <strong>2.</strong> Cümlelerde o, l, m, n, ng ve p sesleri belirginleştirilip tekrar edilir. <strong>3. Örnek:</strong> “People enjoy spicy meals and share recipes online.”',
    ornek: true,
  },
  {
    sayfa: 114,
    konu: 'Life in the World & Culture: Teknoloji ve yemek kültürü',
    ozet: 'Teknolojinin kültüre etkisi üzerine diyaloğu tamamlama ve doğru kelimeyi seçme.',
    cevap: '<strong>1.</strong> a-habits, b-dynamic, c-exotic, d-integrate, e-modified, f-heritage, g-reviving, h-firmly; artefact fazla. <strong>2.</strong> 1-learn, 2-reshaped, 3-accessible, 4-adopt, 5-using. <strong>3.</strong> Görsel kelimeleri: meal, fry, festival, ingredient, spice, smoky. <strong>4.</strong> 1-meal, 2-ingredients, 3-festival, 4-recipe (crispy fazla).',
  },
  {
    sayfa: 115,
    konu: 'Life in the World & Culture: Metin kelimeleri',
    ozet: 'Yemek kültürü metnindeki hedef kelimeleri tanımlarıyla eşleştirme.',
    cevap: '<strong>1.</strong> a-ingredient, b-to experiment, c-cuisine, d-tradition, e-preserve, f-flavour. <strong>2.</strong> Kelime zinciri için örnek: rich → heritage → experiment → tradition → nourishing → global → local → cuisine. Hikâye çalışması kişisel yanıttır.',
    ornek: true,
  },
  {
    sayfa: 116,
    konu: 'Life in the World & Culture: Gelecek zaman yapıları',
    ozet: 'Gelecekte tamamlanmış veya sürüyor olacak eylemleri ayırt etme.',
    cevap: '<strong>1.</strong> Hikâyede işaretlenecek cümleler: gelecek yıl bu zamana kadar öğrenmenin tamamlanmış olacağını, bir sonraki ziyarete kadar yemeğin hazırlanacağını, gelecek yıl teknolojinin bir süredir kullanılıyor olacağını ve yıl sonuna kadar farklı ülke yemeklerinin denenmiş olacağını anlatan cümleler. <strong>2.</strong> Future perfect, belirli bir zamana kadar tamamlanacak eylemi; future perfect continuous, o zamana kadar sürmekte olacak eylemi anlatır.',
  },
  {
    sayfa: 117,
    konu: 'Life in the World & Culture: Gelecek planları diyaloğu',
    ozet: 'Yemek kültürü hakkında geleceğe yönelik tahmin ve planları yorumlama.',
    cevap: '<strong>1.</strong> Diyalogdaki örnekler gelecek bir zamana kadar tamamlanacak öğrenme, yemek hazırlama ve tarif arşivleme eylemlerini; ayrıca belli süre devam edecek tarif denemelerini anlatır. <strong>2. Örnek:</strong> <em>By next summer, we will have tried dishes from several countries. We will have been learning about their traditions for months.</em>',
    ornek: true,
  },
  {
    sayfa: 118,
    konu: 'Life in the World & Culture: Dijital kültür',
    ozet: 'Teknoloji ve medyanın iletişim, gelenekler ve kültüre etkisini anlatan metni anlama.',
    cevap: '<strong>1.</strong> b) How technology and media are changing the way people live and experience culture. <strong>2.</strong> Paragraf başlıkları: A-B, B-C, C-D, D-A. <strong>3.</strong> Anahtar kelimeler: reshape, virtual reality, dynamic. <strong>4.</strong> Yerel bir yemek töreni uluslararası canlı yayında paylaşılabilir; gerçek eserler gelecekte bilim kurgu gibi gelebilir. Teknoloji iletişimi saniyeler içinde ve görüntülü hâle getirmiştir. Dijital dünya erişim ve bağlantı sağlar, ancak yüz yüze etkileşimi azaltabilir.',
  },
  {
    sayfa: 119,
    konu: 'Life in the World & Culture: Dijital kültürel etkinlik',
    ozet: 'Teknolojiyle erişilen bir kültürel etkinlik ve gerçek yaşam deneyimi hakkında yazma.',
    cevap: '<strong>Örnek paragraf:</strong> <em>My favourite digital cultural activity is watching traditional music performances online. Musicians and cultural organisations share these events through livestreams. Viewers can learn about instruments, clothing and local customs from home. Technology makes the performances accessible to people in many countries. By the next decade, more events will have added interactive translations and virtual tours. However, attending a concert in person is still special because people can meet, listen together and feel the atmosphere.</em>',
    ornek: true,
  },
  {
    sayfa: 120,
    konu: 'Life in the World & Culture: Dünya mutfakları',
    ozet: 'Japonya, Meksika, Finlandiya ve Türkiye yemek gelenekleri metnini anlama.',
    cevap: '<strong>1.</strong> b) The Global Taste Adventure. <strong>2.</strong> T, F (elote şekerli tatlı değil; peynir, lime ve baharatla hazırlanan mısırdır), T. <strong>3.</strong> Tartışma soruları kişisel yanıttır; teknoloji tarifleri paylaşarak ve dijital menülerle yemek kültürünü tanıtabilir.',
    ornek: true,
  },
  {
    sayfa: 121,
    konu: 'Life in the World & Culture: Tastes Around the World',
    ozet: 'Global Food Festival hikâyesinde farklı kültürlerin yemeklerini ve öğrencilerin rollerini anlama.',
    cevap: '<strong>1.</strong> Dört öğrenci konuşur: Zoe, Luke, Mia ve Aras. Hikâye okulun Global Food Festival’i ve farklı mutfakları tanıtma üzerinedir. <strong>2.</strong> Zoe’nin dolması lezzetli, yerel malzemelerle hazırlanmış ve sağlıklıdır. <strong>3.</strong> Mr Ay öğrencilerin tek bir mutfağa odaklanmayıp çeşitlilik ve denge sağlamasını ister. <strong>4.</strong> Mia, işe yaramayan tarif veya fikirden öğrenmek ve geliştirmek için yeniden başlamayı önerir.',
  },
  {
    sayfa: 122,
    konu: 'Life in the World & Culture: Tema öz değerlendirmesi',
    ozet: 'Küresel mutfaklar, kültürel yemek alışkanlıkları ve teknolojinin etkisiyle ilgili öğrenme hedeflerini değerlendirme.',
    cevap: 'Öğrenciler farklı kültürlerdeki yemek alışkanlıklarını, geleneksel yemekleri ve teknoloji-medyanın yaşam ile kültüre etkisini kendi gelişimlerine göre değerlendirir.',
  },
  {
    sayfa: 123,
    konu: 'Life in the World & Culture: Dünya mutfakları podcasti',
    ozet: 'Farklı ülkelerin yemeklerini anlatan dinleme metnini tamamlama ve anlama.',
    cevap: '<strong>1.</strong> 1-flavourful, 2-experiment, 3-spicy, 4-traditional, 5-ingredient, 6-preserve, 7-hearty. <strong>2.</strong> F (Thai food renkli ve lezzetlidir), T, F (Hint yemekleri hafif ve tatsız değil; baharatlı ve aromatiktir), T, T. <strong>3.</strong> Defne Tayland’a gitmiş ve pad thai yemiştir. İtalyanlar tarifleri nesiller boyunca korudukları için önemser. John Hint yemeklerinin baharat ve aromalarını özel bulmuştur. Robert Meksika yemek kültürünü kutlamalarla bağlantılı, doyurucu ve rahatlatıcı olarak anlatır.',
  },
  {
    sayfa: 124,
    konu: 'Life in the World & Culture: Kültürel yemek yazısı',
    ozet: 'Başka bir ülkeye ait özel veya farklı bir yemek hakkında paragraf yazma.',
    cevap: '<strong>Örnek paragraf:</strong> <em>I would like to try Japanese miso soup. It is made with miso paste, tofu, seaweed and broth. The ingredients are gently heated and served warm. Miso soup is a common part of Japanese meals and can be prepared in different ways by each family. I am interested in tasting it because it is simple, nourishing and connected to everyday food traditions.</em> Tartışma soruları kişisel yanıttır. <strong>Consolidation:</strong> 1-heritage, 2-festival, 3-recipe, 4-ingredients, 5-spicy, 6-nourish, 7-adapted, 8-cultural (tradition fazla). Çoktan seçmeli cevaplar: A, C, B, A, C, B, A. Mülakat etkinliği kişisel yanıttır.',
    ornek: true,
  },
].map((v): CevapSayfasi => ({
  slug: `sayfa-${v.sayfa}`,
  sayfalar: [v.sayfa],
  guncelleme: G,
  konu: v.konu,
  giris: `8. sınıf İngilizce (ÇYDEM) ders kitabının ${v.sayfa}. sayfasındaki etkinliklerin cevapları.`,
  etkinlikler: [{
    tur: 'Theme 6',
    baslik: v.konu,
    sayfa: v.sayfa,
    sorular: [{
      no: 'Etkinlikler',
      soru: v.ozet,
      cevap: v.cevap,
      ...('ornek' in v && v.ornek ? { ornekCevap: true } : {}),
    }],
  }],
}));

export const ingilizce8DersTema6 = veriler;
