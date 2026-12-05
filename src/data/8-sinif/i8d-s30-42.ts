import type { CevapSayfasi } from '../types';

const G = '2026-12-05';

const veriler = [
  {
    sayfa: 30,
    konu: 'School Life & Education: Hikâye ve kelimeler',
    ozet: 'Dijital hikâyedeki okul gelenekleri ve etkinlikleriyle ilgili kelimeler.',
    cevap: '<strong>1.</strong> farewell party, award day, assignment, charity event, 29 October Republic Day, timetable. <strong>2.</strong> 1-g, 2-b, 3-f, 4-a, 5-h, 6-i, 7-c, 8-e (d fazla). <strong>3.</strong> Okul etkinlikleri: farewell party, award day, charity event. Sınav ve başarı: assignment, timetable, coursebook. Millî/dinî günler: 29 October Republic Day, Eid al-Fitr, Eid al-Adha. <strong>4.</strong> Görselde sınavla ilgili olan, masasında kitaplarla çalışan ve kaygılı görünen öğrencidir. Diğer öğrenciler birlikte çalışıyor, yemek alıyor, kutlama yapıyor veya törene katılıyor.',
  },
  {
    sayfa: 31,
    konu: 'School Life & Education: Sıralama ve tonlama',
    ozet: 'Dijital hikâyedeki olayları sıralama ve cümlelerin tonlamasını belirleme.',
    cevap: '<strong>1.</strong> c, a, b, d, e. <strong>2.</strong> Yükselen: 4, 5, 7. Alçalan: 1, 2, 3, 6. <strong>3. Örnek:</strong> Yükselen: “Is the event today?” Alçalan: “The event starts at nine.”',
    ornek: true,
  },
  {
    sayfa: 32,
    konu: 'School Life & Education: Etkinlik kelimeleri',
    ozet: 'Okul etkinliklerini anlatan kelimelerle metin tamamlama ve eşleştirme.',
    cevap: '<strong>1.</strong> a) field day, b) performance, c) stage, d) charity event, e) projects, f) award day, g) prizes, h) student council, i) graduation, j) farewell party. <strong>2.</strong> 1. assignments, 2. results, 3. timetable, 4. revision, 5. debates. <strong>3.</strong> Görseller: assignments, results, revision, study groups. <strong>4.</strong> 1-project, 2-banner, 3-trophy, 4-medal (student leader fazla).',
  },
  {
    sayfa: 33,
    konu: 'School Life & Education: Kelime anlamları',
    ozet: 'Okul başarısı ve çabayla ilgili kelimeleri anlamlarıyla eşleştirme.',
    cevap: '<strong>1.</strong> a-effort, b-struggle, c-challenge, d-goal, e-achievement, f-feedback, g-reward, h-deadline, i-diffusion; assignments fazla. <strong>2. Örnek e-posta:</strong> <em>Dear Alex, I am preparing for the science quiz this week. I made a study timetable and joined a study group. The feedback from my teacher helped me understand my mistakes. I will keep working towards my goal. Best, Sam.</em>',
    ornek: true,
  },
  {
    sayfa: 34,
    konu: 'School Life & Education: Edilgen yapı ve dil kullanımı',
    ozet: 'Dijital hikâyedeki edilgen cümleleri fark etme ve fiil seçeneklerini tamamlama.',
    cevap: '<strong>1.</strong> Hikâyede bulunan cümleler: “Our achievement will be celebrated, and we’ll be rewarded for our efforts!”, “Our names are announced by the headmaster…”, “The performances will be evaluated by the teachers and the student council.” <strong>2.</strong> 1-organises, 2-are submitted, 3-are announced, 4-won’t plan, 5-be given, 6-review, 7-is held, 8-will be changed. <strong>3.</strong> Kişisel cümleler değişebilir; olumlu, olumsuz ve soru biçiminde birer cümle yazılır.',
  },
  {
    sayfa: 35,
    konu: 'School Life & Education: Edilgen cümle kurma',
    ozet: 'Okul yaşamı cümlelerini edilgen yapıda yeniden kurma.',
    cevap: '<strong>1.</strong> Assignments will be submitted by students before the deadline. <strong>2.</strong> Exam pressure is handled successfully by many students. <strong>3.</strong> A trophy will be received by the best team. <strong>4.</strong> The exam schedule is planned carefully by teachers. <strong>5.</strong> A graduation ceremony is held by the school every June. <strong>6.</strong> The debate topic is chosen by the council. <strong>7.</strong> Mobile phones are not brought into the exam hall by students. <strong>8.</strong> Will the exam results be announced by the teacher tomorrow? <strong>9.</strong> A new banner won’t be prepared by the student council for Field Day. <strong>10.</strong> Is feedback given by teachers after every quiz?',
  },
  {
    sayfa: 36,
    konu: 'School Life & Education: Sınav hazırlığı metni',
    ozet: 'Sınav haftası ve başarıya ulaşma yollarıyla ilgili metni anlama.',
    cevap: '<strong>1.</strong> b) Exam preparation and success. <strong>2.</strong> Paragraflar sırasıyla sınav haftasının düzenini, öğrencilerin hazırlık ve duygularını, başarı ve motivasyon önerilerini anlatır. <strong>3.</strong> Metinle ilgili kelimeler: quiz, results, effort. <strong>4.</strong> Örnek: Students can prepare with a timetable, revise regularly and ask their teachers for feedback.',
    ornek: true,
  },
  {
    sayfa: 37,
    konu: 'School Life & Education: Yazma',
    ozet: 'Sevilen bir okul etkinliği veya geleneği hakkında paragraf yazma.',
    cevap: '<strong>Örnek paragraf:</strong> <em>My favourite school event is our annual science fair. Students work in groups and prepare experiments, models and posters. The student council organises the event, and teachers help us get ready. On the day, we present our projects to visitors and answer their questions. The best projects receive certificates, but everyone learns something new. I enjoy the fair because it makes science interesting and gives us a chance to work together. I feel proud when our effort is recognised.</em>',
    ornek: true,
  },
  {
    sayfa: 38,
    konu: 'School Life & Education: Dünyadaki okul etkinlikleri',
    ozet: 'Farklı ülkelerdeki okul etkinliklerini anlatan metne göre başlık ve doğru-yanlış.',
    cevap: '<strong>1.</strong> A) Exciting School Events Around the World. <strong>2.</strong> T, F (school life can include creative and enjoyable activities), T, F (the Colour Run is an outdoor, active event). <strong>3.</strong> Benzerlik/farklılık sorusu kişisel yanıttır; örneğin okulda bilim günü ve sanat festivali yapılabilir.',
    ornek: true,
  },
  {
    sayfa: 39,
    konu: 'School Life & Education: Award Day hikâyesi',
    ozet: 'Ödül günü hazırlıklarını anlatan resimli hikâyeyi anlama.',
    cevap: '<strong>1.</strong> Öğrenciler okul girişinde etkinlik için hazırlanıyor ve birbirleriyle konuşuyor. <strong>2.</strong> Award Day, fen projesi sunumu ve performanslar için hazırlanıyorlar. Hikâyede salon süsleniyor, afiş ve bayraklar hazırlanıyor, proje ve gösteriler gözden geçiriliyor. <strong>3.</strong> Grup çalışmasıyla görev paylaşımı yapıyorlar ve birbirlerine destek veriyorlar.',
  },
  {
    sayfa: 40,
    konu: 'School Life & Education: Hikâyeyi anlama ve proje',
    ozet: 'Yoğun okul haftası, ödül günü ve öğrencilerin hazırlıklarına ilişkin sorular.',
    cevap: '<strong>1.</strong> Öğrenciler görevleri paylaşıyor, birbirlerini destekliyor ve birlikte çalışıyor. <strong>2.</strong> Salon süsleniyor; bayrak ve afişler hazırlanıyor; gösteri ve projeler değerlendiriliyor. <strong>3.</strong> Fen projesinin raporu yazılmış, deney ve sunum hazırlanıyor; son incelemeler tamamlanmalı. <strong>4.</strong> Öğrenciler heyecanlı ve biraz gergin, fakat motive ve gururlu. <strong>5.</strong> Tekrar yapmayı ve çalışma gruplarına katılmayı planlıyorlar. Poster çalışması için örnek başlık: “Our School Traditions”.',
    ornek: true,
  },
  {
    sayfa: 41,
    konu: 'School Life & Education: Okul etkinliği ilanı',
    ozet: 'Okul etkinlikleri ilanındaki boşlukları ve metinle ilgili soruları cevaplama.',
    cevap: '<strong>1.</strong> 1-cultural day, 2-student council, 3-flag, 4-medals, 5-projects, 6-creativity, 7-prize, 8-celebrate. <strong>2.</strong> Etkinlikleri öğrenci konseyi düzenler; öğrenciler bayrak ve afişleri asıp ayrıntıları hazırlar; sahnede gösteriler sunulur; başarılı öğrencilere ödül gününde madalya ve ödül verilir. Bu etkinlikler iş birliği, yaratıcılık ve okul aidiyetini güçlendirir.',
  },
  {
    sayfa: 42,
    konu: 'School Life & Education: Pekiştirme',
    ozet: 'Başarı, okul etkinlikleri ve sınavlarla ilgili cümle kurma ve şarkı boşluklarını tamamlama.',
    cevap: '<strong>1.</strong> We should celebrate our success together. <strong>2.</strong> The students performed beautifully on the stage. <strong>3.</strong> The flag was proudly raised. <strong>4.</strong> They got a prize for their teamwork. <strong>5.</strong> Şarkı boşlukları: 1-quiz, 2-are done, 3-alert, 4-crazy stress, 5-memorising, 6-crown, 7-stronger, 8-learning.',
  },
].map((v): CevapSayfasi => ({
  slug: `sayfa-${v.sayfa}`,
  sayfalar: [v.sayfa],
  guncelleme: G,
  konu: v.konu,
  giris: `8. sınıf İngilizce (ÇYDEM) ders kitabının ${v.sayfa}. sayfasındaki etkinliklerin cevapları.`,
  etkinlikler: [{
    tur: 'Theme 1',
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

export const ingilizce8DersTema1 = veriler;
