import type { CevapSayfasi } from '../types';

const G = '2026-12-05';

const veriler = [
  {
    sayfa: 45,
    konu: 'Classroom Life & Learning: Tema girişi',
    ozet: 'Dijital hikâyenin ana konusunu belirleme.',
    cevap: 'a) classroom life.',
  },
  {
    sayfa: 46,
    konu: 'Classroom Life & Learning: Dijital öğrenme kelimeleri',
    ozet: 'Sınıf ve çevrim içi öğrenme terimlerini eşleştirme ve sınıflandırma.',
    cevap: '<strong>1.</strong> Hikâyede duyulanlar: digital platform, attention span, classroom setting, e-learning, webinar, face-to-face interaction, screen time. <strong>2.</strong> 1-d, 2-c, 3-e, 4-f, 5-a, 6-h, 7-b, 8-g (i fazla). <strong>3.</strong> Sınıf ortamı: classroom setting, face-to-face interaction, attention span, focus, structured. Çevrim içi/geleneksel öğrenme: digital platform, e-learning, screen time, webinar. <strong>4.</strong> Sınav sırasında bilgisayar kullanan ve kaygılı görünen öğrenci sınıf içi zorlukları anlatır; diğer görsellerde öğrenciler derse katılıyor, yazıyor ve grup çalışması yapıyor.',
  },
  {
    sayfa: 47,
    konu: 'Classroom Life & Learning: Hikâye sıralama ve telaffuz',
    ozet: 'Hikâyedeki fikirleri sıralama ve a, b, c, d seslerini çalışma.',
    cevap: '<strong>1.</strong> b, a, c, d. <strong>2.</strong> Cümleler: “A big cat baked a delicious cake before dinner.”, “David bought a big chocolate cake after class.”, “A black cat and a bold dog danced around the dark backyard after breakfast.” <strong>3. Örnek:</strong> “A bright classroom can be calm and creative.”',
    ornek: true,
  },
  {
    sayfa: 48,
    konu: 'Classroom Life & Learning: Dijital öğrenme söz varlığı',
    ozet: 'Çevrim içi dersler hakkında dinleme metni tamamlama ve doğru kelimeyi seçme.',
    cevap: '<strong>1.</strong> a-inconsistent, b-connectivity, c-engagement, d-accessible, e-collaborative, f-supportive, g-well-structured, h-to engage actively, i-effectiveness, j-disruptive; conflict fazla. <strong>2.</strong> 1-virtual, 2-interact, 3-remote, 4-quickly, 5-dynamic.',
  },
  {
    sayfa: 49,
    konu: 'Classroom Life & Learning: Görseller ve anlam eşleştirme',
    ozet: 'Sınıf ortamını geliştirmeyle ilgili kelimeleri görsel ve açıklamalarla eşleştirme.',
    cevap: '<strong>1.</strong> 1-supportive, 2-connectivity, 3-hands-on, 4-collaborative (screen time fazla). <strong>2.</strong> A-5, B-3, C-8, D-4, E-2, F-6, G-7 (1 fazla). <strong>3. Örnek:</strong> We listen to one another and give helpful feedback. We keep the classroom clean and take turns during group work.',
    ornek: true,
  },
  {
    sayfa: 50,
    konu: 'Classroom Life & Learning: Öğrenme deneyimleri',
    ozet: 'Dijital hikâyedeki dil örneklerini tanıma ve benzer ifadeleri seçme.',
    cevap: '<strong>1.</strong> “E-learning could be seen as a flexible and convenient method.”, “We didn’t need to go to crowded schools, but we were able to continue our classes consistently.”, “Today, we will hold an event that I expect all of you to participate in.”, “The desks should be moved into a circle for easier discussion.”, “I want you to collaborate and to do active group work.”, “I am looking forward to hearing your ideas.” <strong>2.</strong> Bu örnekler olasılık, geçmişte yeterlilik, beklenti, gereklilik ve istek bildirir.',
  },
  {
    sayfa: 51,
    konu: 'Classroom Life & Learning: Diyalog ve dil yapıları',
    ozet: 'Sınıf ortamını iyileştirme üzerine diyalogdaki ifadeleri yorumlama.',
    cevap: '<strong>1.</strong> “Some changes may be introduced next term” olasılık; “students might be affected” ihtimal; “needn’t worry” gereksizliği; “had better manage” tavsiyeyi bildirir. <strong>2. Örnek diyalog:</strong> <em>A: How can we make our class more supportive? B: We should listen carefully and share ideas. A: Could group work help? B: Yes, it may improve participation.</em>',
    ornek: true,
  },
  {
    sayfa: 52,
    konu: 'Classroom Life & Learning: Çevrim içi ve geleneksel öğrenme',
    ozet: 'Öğrenme yöntemlerini karşılaştıran metnin ana fikrini ve ayrıntılarını bulma.',
    cevap: '<strong>1.</strong> c) The pros and cons of online and traditional learning. <strong>2.</strong> Paragraflar sırasıyla çevrim içi öğrenmenin erişim ve esnekliğini, geleneksel sınıfın iş birliği ve uygulama fırsatlarını, iki yaklaşımı birleştirmenin yararını açıklar. <strong>3.</strong> Anahtar kelimeler: webinar, peer feedback, collaboration. <strong>4.</strong> Çoktan seçmeli: 1. Seçeneklerde metne tam uyan bir karşılık yok; metin Finlandiya’da sanal sınıflara erişimden söz eder. 2-b, 3-d, 4-c. <strong>5.</strong> Görüş soruları kişisel yanıttır.',
    ornek: true,
  },
  {
    sayfa: 53,
    konu: 'Classroom Life & Learning: Görüş paragrafı',
    ozet: 'Çevrim içi öğrenmenin yararları ve zorlukları hakkında paragraf yazma.',
    cevap: '<strong>1. Uygun başlık:</strong> Online Learning: Benefits and Challenges. <strong>2. Örnek paragraf:</strong> <em>Online learning is flexible because students can join lessons from different places. Digital platforms also make it easy to share materials and receive feedback. However, technical problems and long screen time can make lessons tiring. Teachers can improve online classes by adding discussions, short breaks and creative tasks. Students should plan their time and balance screen lessons with face-to-face activities. In this way, online learning can be useful and enjoyable.</em>',
    ornek: true,
  },
  {
    sayfa: 54,
    konu: 'Classroom Life & Learning: Kültürler arası öğrenme',
    ozet: 'Farklı ülkelerdeki eğitim yaklaşımlarını anlatan metni anlama.',
    cevap: '<strong>1.</strong> C) Learning Across Cultures: How the World Learns Differently. <strong>2.</strong> Kültürel değerler sınıf çalışmalarını etkiler; Türkiye’de grup projeleri, Japonya’da yapılandırılmış iş birliği, Britanya’da tartışma ve akran geri bildirimi öne çıkar. Çevrim içi öğrenme esnek ve erişilebilir, ancak bazen yalnızlaştırıcı olabilir. Teknoloji etkileşimli araçlar ve sanal sınıflarla katılımı artırır. Karma öğrenme iki yöntemin yararlarını birleştirir. Tercih ve karşılaştırma soruları kişisel yanıttır.',
  },
  {
    sayfa: 55,
    konu: 'Classroom Life & Learning: Çevrim içi ve yüz yüze ders hikâyesi',
    ozet: 'İki öğrenme biçimini karşılaştıran diyalogdaki kişileri ve ana fikri belirleme.',
    cevap: '<strong>1.</strong> Dört öğrenci konuşur: Zoe, Luke, Mia ve Aras. <strong>2.</strong> Hikâye çevrim içi ve geleneksel öğrenmenin artılarını, zorluklarını ve birlikte kullanılmasını anlatır.',
  },
  {
    sayfa: 56,
    konu: 'Classroom Life & Learning: Hikâye soruları ve proje',
    ozet: 'Öğrencilerin çevrim içi ve geleneksel öğrenme hakkındaki kararlarını açıklama.',
    cevap: '<strong>1.</strong> İki öğrenme biçimi hakkında saygılı bir tartışma yürütmek. <strong>2.</strong> Luke yüz yüze derste daha iyi odaklandığını düşünüyor; çevrim içi derste dikkat dağılabiliyor ve teknik sorun çıkabiliyor. <strong>3.</strong> Mia iki yöntemi birleştirmeyi öneriyor, Aras görsellerle katkı sağlıyor ve grup birlikte çalışıyor. <strong>4.</strong> Her yöntemin yararı ve sakıncası var; dengeli kullanım en uygunu. <strong>5.</strong> Tercih sorusu kişisel yanıttır. <strong>Proje örneği:</strong> Çevrim içi dersler esneklik sağlar; yüz yüze grup çalışması etkileşimi artırır. Karma plan, kısa çevrim içi dersleri sınıf içi etkinliklerle birleştirebilir.',
    ornek: true,
  },
  {
    sayfa: 57,
    konu: 'Classroom Life & Learning: Sınıf içi sorunlar podcasti',
    ozet: 'Dinleme metnindeki kelimeleri ve doğru-yanlış ifadelerini tamamlama.',
    cevap: '<strong>1.</strong> 1-improve, 2-miscommunication, 3-disruption, 4-collaborate, 5-conflicts, 6-foster. <strong>2.</strong> T, T, F (grup çalışması sınıf ortamını destekler), T, T.',
  },
  {
    sayfa: 58,
    konu: 'Classroom Life & Learning: Pekiştirme',
    ozet: 'Destekleyici sınıf ortamı ve öğrenme iş birliği hakkında görüş bildirme.',
    cevap: '<strong>1.</strong> Tartışma soruları kişisel yanıttır. <strong>2. Örnek kıta:</strong> <em>We focus on the task and share our ideas, / We give each other feedback and try, / We manage conflicts and support our friends, / Our motivation grows as teamwork begins.</em>',
    ornek: true,
  },
].map((v): CevapSayfasi => ({
  slug: `sayfa-${v.sayfa}`,
  sayfalar: [v.sayfa],
  guncelleme: G,
  konu: v.konu,
  giris: `8. sınıf İngilizce (ÇYDEM) ders kitabının ${v.sayfa}. sayfasındaki etkinliklerin cevapları.`,
  etkinlikler: [{
    tur: 'Theme 2',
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

export const ingilizce8DersTema2 = veriler;
