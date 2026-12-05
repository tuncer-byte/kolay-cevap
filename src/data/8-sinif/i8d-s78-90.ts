import type { CevapSayfasi } from '../types';

const G = '2026-12-05';

const veriler = [
  {
    sayfa: 78,
    konu: 'Family Life & Home: Aile buluşmaları',
    ozet: 'Aile buluşması hikâyesinin başlığını ve temel kavramlarını belirleme.',
    cevap: '<strong>1.</strong> Family Gathering in a Garden. <strong>2.</strong> reunion, homecoming, legacy, extended family, family ties, network, generation, gathering. <strong>3.</strong> Aile buluşmaları ve kutlamalar; aile ile toplum arasındaki ilişkiler. Görselde aile üyeleri bahçede özel bir günü kutluyor.',
  },
  {
    sayfa: 79,
    konu: 'Family Life & Home: Hikâye sıralama ve telaffuz',
    ozet: 'Dijital hikâyedeki aile buluşması cümlelerini sıralama ve sesleri çalışma.',
    cevap: '<strong>1.</strong> d, b, c, a, e. <strong>2.</strong> Örnek cümle: “Family reunions bring different generations together.”',
    ornek: true,
  },
  {
    sayfa: 80,
    konu: 'Family Life & Home: Aile kelimeleri',
    ozet: 'Aile buluşması metnini tamamlama, görselleri ve kelime anlamlarını eşleştirme.',
    cevap: '<strong>1.</strong> a-homecoming, b-reunion, c-legacy, d-network, e-generation, f-family ties, g-gathering; siblings fazla. <strong>2.</strong> 1-homecoming event, 2-bond, 3-unite, 4-warmly, 5-care. <strong>3.</strong> Görselde gathering, siblings, event, extended family. <strong>4.</strong> 1-homecoming, 2-extended family, 3-siblings, 4-event.',
  },
  {
    sayfa: 81,
    konu: 'Family Life & Home: Aile ve toplum ilişkileri',
    ozet: 'Aile-toplum metnindeki kalın kelimeleri anlamlarıyla eşleştirme.',
    cevap: '<strong>1.</strong> a-bond, b-gathers, c-collaborative, d-raise, e-legacy; close-knit fazla. <strong>2.</strong> Örnek: Our family gathers every summer to share food and stories. We volunteer at a neighbourhood event and help one another.',
    ornek: true,
  },
  {
    sayfa: 82,
    konu: 'Family Life & Home: Reported speech',
    ozet: 'Aile üyelerinin aktardığı sözleri ve şimdiki zaman ifadelerini belirleme.',
    cevap: '<strong>1.</strong> Dijital hikâyede bulunanlar: a, b ve e. <strong>2.</strong> 1-is planning, 2-is helping, 3-are, 4-organises, 5-brings. <strong>3.</strong> Reported speech, bir kişinin sözünü dolaylı aktarmak için kullanılır; örneğin “My father says that we have created a real network.”',
  },
  {
    sayfa: 83,
    konu: 'Family Life & Home: Diyalog ve dil kullanımı',
    ozet: 'Aile buluşmasına ilişkin diyalogdaki dolaylı anlatım ifadelerini inceleme.',
    cevap: '<strong>1.</strong> “My dad says that it brings the whole family together” genel bir durumu; “My aunt is getting everything ready” sürmekte olan eylemi bildirir. <strong>2.</strong> Örnek: <em>My grandmother says that our family dinners bring everyone together. My cousin tells me that she is helping to prepare this year’s celebration.</em>',
    ornek: true,
  },
  {
    sayfa: 84,
    konu: 'Family Life & Home: Aile bağları okuma metni',
    ozet: 'Yıldız ailesinin buluşmasını ve kuşaklar arası değerleri anlatan metni anlama.',
    cevap: '<strong>1.</strong> b) A family reunion and sharing traditions. <strong>2.</strong> Paragraflar sırasıyla buluşmanın zamanı ve yerini, etkinliklerdeki sıcak ortamı, aile büyüklerinin sözlerini ve topluma katkıyı anlatır. <strong>3.</strong> unity, supportive, togetherness. <strong>4.</strong> Buluşma her bahar Bursa yakınındaki köyde yapılır ve bu yıl farklı şehirlerden 50’den fazla akrabayı bir araya getirmiştir. Çocuklar oyun oynar, büyükler aile öykülerini paylaşır. Aile komşulara yiyecek ve giysi yardımı yapar, topluluk etkinlikleri düzenler. Önemli değerler birlik, dayanışma ve cömertliktir.',
  },
  {
    sayfa: 85,
    konu: 'Family Life & Home: Davet mektubu',
    ozet: 'Akrabaları aile buluşmasına davet eden mektup yazma.',
    cevap: '<strong>Örnek mektup:</strong><br><em>Dear Cousins,<br>We are planning a family reunion in our village next month, and I hope you can join us. We have not all been together for a long time, so this is a lovely chance to strengthen our family ties. We will share a meal, play traditional games and listen to our grandparents’ stories. Everyone can bring a favourite dish or help organise an activity. Spending time together helps different generations feel connected. Please let me know if you can come.<br>Warm wishes,<br>Alex</em>',
    ornek: true,
  },
  {
    sayfa: 86,
    konu: 'Family Life & Home: Kültürler arası aile etkinlikleri',
    ozet: 'İspanya’daki aile festivaliyle ilgili metnin başlığını ve doğru-yanlış bilgilerini belirleme.',
    cevap: '<strong>1.</strong> b) A Family Event That Connects Generations. <strong>2.</strong> T, F (La Fiesta de la Familia İspanya’da ilkbaharda kutlanır), T, F (festival açık havada müzik, oyun ve eğlence içerir). Metinle ilgili kültürel karşılaştırma soruları kişisel yanıttır.',
    ornek: true,
  },
  {
    sayfa: 87,
    konu: 'Family Life & Home: Zoe’nin doğum günü',
    ozet: 'Doğum günü buluşmasında aile değerlerini ve karakterlerin katkılarını anlama.',
    cevap: '<strong>1.</strong> Zoe’nin doğum günü kutlanıyor; geniş ailesi bir araya geliyor. <strong>2.</strong> Aile üyeleri süsleme ve hazırlıklara yardım ediyor, birbirlerini destekliyor ve kuşaklar arası anıları paylaşıyor. <strong>3.</strong> Birlikte yemek hazırlama, sohbet etme ve fotoğraf çekme ilişkileri güçlendiriyor. <strong>4.</strong> Herkes sorumluluk alıyor ve konuklara nazik davranıyor. <strong>5.</strong> Zoe, teyzesinin dekorasyon yeteneğinden söz ediyor.',
  },
  {
    sayfa: 88,
    konu: 'Family Life & Home: Aile kutlaması projesi',
    ozet: 'Aile ve toplum etkinlikleri hakkında anket hazırlama ve sonuçları sunma.',
    cevap: '<strong>Örnek proje:</strong> “How do family celebrations connect generations?” başlıklı ankette buluşma sıklığı, aile üyelerinin birbirine desteği ve toplum etkinliklerine katılım sorulabilir. Yanıtlar sütun grafiğinde gösterilir; sonuçlar birkaç cümleyle özetlenir. Kişisel öz değerlendirme yanıtları değişebilir.',
    ornek: true,
  },
  {
    sayfa: 89,
    konu: 'Family Life & Home: Yıllık aile buluşması',
    ozet: 'Aile buluşması metnini kelimelerle tamamlama ve kısa cevaplama.',
    cevap: '<strong>1.</strong> 1-gathering, 2-reunite, 3-close-knit, 4-joyfully, 5-inclusive, 6-legacy, 7-event, 8-volunteer, 9-siblings, 10-supportive. <strong>2.</strong> Buluşma her Mayıs yapılır. Akrabaları yeniden bir araya getirip aile bağlarını güçlendirmek için düzenlenir. Komşular da davet edilir. Her yıl konuşmayı büyükbaba yapar. Bu yıl ihtiyaç sahibi çocuklar için yardım etkinliği düzenlenmiştir; gençler organizasyona yardım etmiş, küçük kardeşler yemek servisi ve temizlikte görev almıştır.',
  },
  {
    sayfa: 90,
    konu: 'Family Life & Home: Pekiştirme',
    ozet: 'Aile kutlamaları ve toplum desteği üzerine dinleme ve yazma.',
    cevap: '<strong>1.</strong> Kişisel sorular için örnek: Families often share a meal and stories at reunions. I feel happy because I can spend time with relatives. <strong>2.</strong> Podcast ifadeleri: 1-T, 2-T, 3-F (buluşma yalnızca akrabalarla görüşmekten ibaret değildir), 4-T, 5-F (gençler de katılır), 6-T, 7-F (aileler topluluklarını önemsemelidir), 8-T. <strong>3. Örnek devam:</strong> <em>Later, my aunt brought a homemade cake. My grandparents told us stories from their childhood. We played games in the garden and took a family photo. Everyone helped clean up before going home. It was a joyful day, and we promised to meet again soon.</em>',
    ornek: true,
  },
].map((v): CevapSayfasi => ({
  slug: `sayfa-${v.sayfa}`,
  sayfalar: [v.sayfa],
  guncelleme: G,
  konu: v.konu,
  giris: `8. sınıf İngilizce (ÇYDEM) ders kitabının ${v.sayfa}. sayfasındaki etkinliklerin cevapları.`,
  etkinlikler: [{
    tur: 'Theme 4',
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

export const ingilizce8DersTema4 = veriler;
