import type { CevapSayfasi } from '../types';

const G = '2026-12-05';

const veriler = [
  {
    sayfa: 62,
    konu: 'Personal Life & Well-Being: Görsel ve tema kelimeleri',
    ozet: 'İyi oluş ve sürdürülebilir moda kelimelerini gruplandırma ve görsellerle eşleştirme.',
    cevap: '<strong>1.</strong> slow fashion, self-care routine, fabrics, well-being, versatile pieces, capsule wardrobe, eco-friendly. <strong>2.</strong> Görsel eşleştirmeleri: a-5, b-3, c-1, d-2, e-4. <strong>3.</strong> İyi oluş: self-care routine, well-being. Sürdürülebilir moda: fabrics, capsule wardrobe, versatile pieces, eco-friendly. <strong>4.</strong> Görsellerde doğada koşma, sağlıklı yiyecek ve çevre dostu giyim gibi iyi yaşam davranışları görülür.',
  },
  {
    sayfa: 63,
    konu: 'Personal Life & Well-Being: Hikâye ve tonlama',
    ozet: 'Dijital hikâyedeki olayları sıralama ve yükselen/alçalan tonlamayı belirleme.',
    cevap: '<strong>1.</strong> Hikâyede önce ikinci el mağazası fark edilir; ardından yoğun telefon kullanımı ve sınav hazırlığı konuşulur, son olarak daha bilinçli seçim yapma gereği vurgulanır. <strong>2.</strong> Yükselen: 3, 4, 7. Alçalan: 1, 2, 5, 6. <strong>3. Örnek:</strong> Rising: “Do you practise mindfulness?” Falling: “I take a short walk after school.”',
    ornek: true,
  },
  {
    sayfa: 64,
    konu: 'Personal Life & Well-Being: Kelime çalışması',
    ozet: 'İyi oluş ve sürdürülebilir moda kavramlarını boşluklara yerleştirme.',
    cevap: '<strong>1.</strong> 1-relaxation, 2-self-awareness, 3-stress management, 4-balance, 5-capsule wardrobe, 6-versatile pieces, 7-eco-friendly. <strong>2.</strong> A-3, B-1, C-2 (4 fazla). <strong>3.</strong> Metindeki ifadeler: sustainability, ethical fashion, capsule wardrobe, upcycled, tailoring, versatile pieces, eco-friendly fabrics, slow fashion, conscious consumerism.',
  },
  {
    sayfa: 65,
    konu: 'Personal Life & Well-Being: Sürdürülebilir moda kelimeleri',
    ozet: 'Metindeki hedef kelimelerle cümleleri tamamlama ve görsel kelimelerini seçme.',
    cevap: '<strong>1.</strong> 1-sustainability, 2-capsule wardrobe, 3-upcycled, 4-style, 5-eco-friendly, 6-slow fashion, 7-conscious consumerism, 8-versatile pieces. <strong>2.</strong> Görselde capsule wardrobe, mindfulness, eco-friendly, breathing exercises, conscious consumerism, versatile pieces, tailoring ve self-compassion ifadeleri yer alır. <strong>3.</strong> Örnek: I take deep breaths when I feel stressed. I repair old clothes and choose versatile pieces instead of buying new outfits often.',
    ornek: true,
  },
  {
    sayfa: 66,
    konu: 'Personal Life & Well-Being: Edilgen geçmiş yapılar',
    ozet: 'Geçmişteki alışkanlıkları ve edilgen cümleleri inceleme.',
    cevap: '<strong>1.</strong> Dijital hikâyede işaretlenecek cümleler: “I woke up in the middle of the night thinking about the exam.”, “When I was younger, relaxation was thought to be just about resting.”, “You promised me that you would limit your screen time, didn’t you?” <strong>2.</strong> Edilgen örnek: “A sustainable fashion project was organised by a group of students.”',
  },
  {
    sayfa: 67,
    konu: 'Personal Life & Well-Being: Okuma ve paragraf eşleştirme',
    ozet: 'Sürdürülebilir gardırop metninin paragraflarını ve anlama sorularını cevaplama.',
    cevap: '<strong>1.</strong> Paragraflar: 1-C, 2-F, 3-A, 4-E, 5-B, 6-D. <strong>2.</strong> Evet; yazar eskiden çok kıyafet alıyordu. Ucuz hızlı moda ürünlerinin üretiminde çalışanlara adil davranılmadığını ve çevrenin zarar gördüğünü öğrenince alışkanlıklarını değiştirdi. Bazı eski kıyafetleri yeniden tasarladı veya dönüştürdü. <strong>3.</strong> Örnek: I would keep durable clothes that match each other. They reduce waste and last longer.',
    ornek: true,
  },
  {
    sayfa: 68,
    konu: 'Personal Life & Well-Being: Bilgilendirici broşür',
    ozet: 'Öğrencilerin iyi oluşunu destekleyen bir broşür hazırlama.',
    cevap: '<strong>Örnek broşür:</strong><br><em>Small Steps to Well-Being</em><br><strong>Pause and breathe:</strong> Take a few slow breaths when you feel stressed. <strong>Move mindfully:</strong> Stretch or walk outside during a break. <strong>Reflect:</strong> Write down one thing you learned and one thing you are grateful for. These habits can help you focus and feel balanced. Short breaks were recommended by our teacher, and breathing exercises have been practised by many students.',
    ornek: true,
  },
  {
    sayfa: 69,
    konu: 'Personal Life & Well-Being: Calm Zone',
    ozet: 'Okullardaki sakinleşme alanlarıyla ilgili metni tamamlama ve anlama.',
    cevap: '<strong>1.</strong> Soft lighting, calming sounds and comfortable cushions. <strong>2.</strong> Taking breaks and caring for your mind. <strong>3.</strong> Calm zones were created to help students relax, focus and refresh their minds. They reduce anxiety and help students feel ready to continue lessons. Mental well-being supports learning and daily life. Tasarım soruları için örnek: A quiet room with soft light, cushions and plants; students could read, breathe deeply or reflect.',
    ornek: true,
  },
  {
    sayfa: 70,
    konu: 'Personal Life & Well-Being: Sürdürülebilir moda hikâyesi',
    ozet: 'Kıyafet seçimi, geri dönüştürülmüş kumaşlar ve bilinçli tüketimle ilgili hikâye.',
    cevap: '<strong>1.</strong> Beş karakter konuşur: Aras, Zoe, Luke, Mia ve mağaza görevlisi. Hikâye sürdürülebilir moda ve bilinçli alışveriş üzerinedir. <strong>2.</strong> Öğrenciler önce modern ve çok yönlü kıyafetleri fark eder. Camdaki simge kumaşların geri dönüştürüldüğünü ve markanın çevre dostu/etik olduğunu gösterir. Öğretmenleri bu simgeleri geçen hafta tanıtmıştır. Zoe bilinçli seçim yapmaya ve tarzı üzerine daha dikkatli düşünmeye başladığını söyler.',
  },
  {
    sayfa: 71,
    konu: 'Personal Life & Well-Being: Günlük ve öz değerlendirme',
    ozet: 'Kişisel bakım ve sürdürülebilir moda deneyimlerini günlükte anlatma.',
    cevap: '<strong>Günlük örneği:</strong> <em>I began taking a short walk after school to clear my mind. I also repaired an old jacket instead of replacing it. The jacket was made more useful with a small patch, and I felt proud of reusing it. These habits help me feel calmer and make less waste.</em> Öz değerlendirme kutuları kişisel yanıttır.',
    ornek: true,
  },
  {
    sayfa: 72,
    konu: 'Personal Life & Well-Being: Kişisel bakım metni',
    ozet: 'Sahne heyecanı, stresle baş etme ve öz bakım alışkanlıkları hakkında sorular.',
    cevap: '<strong>1.</strong> Konuşmacı sahnede donup kaldı ve konuşamadı. <strong>2.</strong> Öğretmeni yalnızca belleğine değil zihinsel iyi oluşuna da özen göstermesini önerdi. <strong>3.</strong> Nefes egzersizleri ve olumlu düşünme. <strong>4.</strong> Resim çizme, doğada yürüme ve sakinleştirici müzik dinleme.',
  },
  {
    sayfa: 73,
    konu: 'Personal Life & Well-Being: Edilgen yapı ve moda atölyesi',
    ozet: 'Öz bakım metnindeki fiilleri edilgen biçimde tamamlama ve atölye yazısını anlama.',
    cevap: '<strong>1.</strong> 1-was chosen, 2-was being played, 3-had been given, 4-had been started. <strong>2.</strong> Sürdürülebilir moda atölyesinin amacı kişisel gardırop oluşturmayı, eski kumaşları değerlendirmeyi ve çevre dostu seçimleri öğretmektir. Katılımcılar çok yönlü giysileri birleştirerek kendi tarzlarını gösterebilir. Önemli kavramlar: capsule wardrobe, upcycling, ethical fashion, slow fashion, conscious consumerism.',
  },
  {
    sayfa: 74,
    konu: 'Personal Life & Well-Being: Sosyal medya ve sağlıklı yaşam',
    ozet: 'Sosyal medya kullanımı, spor ve öz bakım üzerine pekiştirme etkinlikleri.',
    cevap: '<strong>1.</strong> Metinle ilgili soruların yanıtları: konuşmacı sahnede donup kalmıştır; öğretmeni zihinsel bakım ve nefes egzersizleri önermiştir; öz bakım rutininde çizim, yürüyüş ve müzik vardır. <strong>2.</strong> Blog yazısı kişisel yanıttır. Örnek: <em>Our workshop promotes a capsule wardrobe and eco-friendly fashion. Participants can learn to repair old clothes, choose versatile pieces and reduce waste. Join us to make thoughtful fashion choices.</em>',
    ornek: true,
  },
].map((v): CevapSayfasi => ({
  slug: `sayfa-${v.sayfa}`,
  sayfalar: [v.sayfa],
  guncelleme: G,
  konu: v.konu,
  giris: `8. sınıf İngilizce (ÇYDEM) ders kitabının ${v.sayfa}. sayfasındaki etkinliklerin cevapları.`,
  etkinlikler: [{
    tur: 'Theme 3',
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

export const ingilizce8DersTema3 = veriler;
