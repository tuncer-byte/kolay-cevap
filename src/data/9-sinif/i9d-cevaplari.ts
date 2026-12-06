import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (
  slug: string,
  sayfalar: number[],
  konu: string,
  cevap: string,
  ornekCevap = false,
): CevapSayfasi => ({
  slug,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `9. sınıf İngilizce ders kitabının ${sayfalar.join(', ')}. sayfalarındaki seçili etkinliklerin cevapları.`,
  etkinlikler: [{
    tur: 'Cevap anahtarı',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Cevaplar',
      soru: konu,
      cevap,
      ...(ornekCevap ? { ornekCevap: true } : {}),
    }],
  }],
});

export const ingilizce9DersTekrar1 = [
  olustur(
    'sayfa-17-24',
    [17, 18, 21, 22, 24],
    'Revision 1: Okul ve seyahat',
    '<strong>17. sayfa, 3.</strong> 1-assembly, 2-punctual, 3-participate, 4-student council, 5-library. ' +
      '<strong>18. sayfa, 6.</strong> 1-c, 2-e, 3-b, 4-a, 5-d. ' +
      '<strong>21. sayfa, 2.</strong> 1-b (the Tube), 2-c (Beijing), 3-d (İstanbul), 4-c (494 metres), 5-a (Italy). ' +
      '<strong>22. sayfa, okuma tablosu.</strong> Gamze: Barcelona; sınıf arkadaşlarıyla kültür projesi, Las Ramblas ve Park Güell gezisi, metro ve yürüyüş; paella ve Cacaolat. Faris: Tokyo; ablasıyla Shibuya ve Harajuku gezisi, tren ve yürüyüş; sushi ve matcha dondurması. ' +
      '<strong>24. sayfa, eşleştirme.</strong> 1-b, 2-c, 3-a. Oliver sırasıyla Buzul Çağı’na, volkanik patlamaların olduğu döneme ve Mars’taki geleceğe gider.',
    true,
  ),
  olustur(
    'sayfa-25-32',
    [26, 28, 29, 30, 32],
    'Revision 2: Okul, kültür ve gelecek',
    '<strong>26. sayfa, 7.</strong> 1-VR başlıkları kullanılır. 2-Platformlar dosya paylaşmayı ve birlikte çalışmayı kolaylaştırır. 3-Robotik, münazara ve çevre kulüpleri. 4-Danışmanlar ve sınav öncesi atölyeler destek sağlar. 5-“It’s a marathon, not a sprint!” ve “One step at a time.” ' +
      '<strong>28. sayfa.</strong> 13-b. 14: 1-sağlıklı yaşam tarzı sayesinde; 2-doktor; 3-mimarlık projeleri tasarlamak için; 4-dinlenip enerjisini toplamasını. ' +
      '<strong>29. sayfa, 3.</strong> 1-g, 2-d, 3-f, 4-a, 5-e, 6-b. ' +
      '<strong>30. sayfa.</strong> Özet-c. Doğru/yanlış: T, F, F, F, T. ' +
      '<strong>32. sayfa, 15.</strong> T, F, F, F, T, T. ' +
      '<strong>32. sayfa, 17.</strong> Paragraf eşleştirmesi: 1-b, 2-c, 3-a.',
    true,
  ),
];

export const ingilizce9DersTema1 = [
  olustur(
    'sayfa-34-35',
    [34, 35],
    'Theme 1: Geleneksel karşılama festivali',
    '<strong>Örnek tahmin:</strong> <em>Students from different countries meet at a school festival, discover that they enjoy music, and prepare a performance together.</em> Hikâyede Aylin, Elio, Samira ve Noah önce festivalde tanışır; okul yönetiminden izin alır, prova yapar ve farklı gelenekleri bir şarkıda birleştirir.',
    true,
  ),
  olustur(
    'sayfa-36',
    [36],
    'Theme 1: Ülkeler ve okul festivali',
    '<strong>1a.</strong> a-4 (Italy), b-3 (Azerbaijan), c-1 (Japan), d-2 (Norway); e fazla. <strong>1b.</strong> Italy. ' +
      '<strong>2.</strong> 6 (a school performance). <strong>3.</strong> Permission: Mr Harris, his office. Traditional dance: Samira, courtyard. Guitar: Elio, courtyard. Microphone: the technician, event hall/backstage. Diversity and teamwork: Ms Harper, rehearsal hall. ' +
      '<strong>4.</strong> T, F, T, T, T, F. ' +
      '<strong>Örnek festival etkinliği:</strong> <em>Our class will perform a folk song in the school hall on Friday. Two students will sing, and three students will play instruments. We need microphones and a short rehearsal.</em>',
    true,
  ),
  olustur(
    'sayfa-37',
    [37],
    'Theme 1: Tonlama',
    '<strong>1a.</strong> Olumlu ve olumsuz bildirim cümleleri genellikle düşen; evet-hayır soruları genellikle yükselen tonla okunur. Emin olunan tag question düşebilir; gerçek onay bekleniyorsa yükselebilir. ' +
      '<strong>2–3.</strong> Ses kaydındaki tonlamaya göre işaretlenmelidir. <strong>4.</strong> 1-c (evet-hayır sorusu), 2-b (tag question), 3-b (bildirim cümlesi). ' +
      '<strong>Örnek:</strong> <em>Our school has a festival. (falling) / Do you enjoy it? (rising)</em>',
    true,
  ),
  olustur(
    'sayfa-38',
    [38],
    'Theme 1: Eğitim kelimeleri',
    '<strong>1a.</strong> Kelime seçimi Scene 3 ses kaydına bağlıdır. <strong>2.</strong> 1-e, 2-d, 3-c, 4-b, 5-a, 6-f. ' +
      '<strong>3.</strong> 1-schedule, 2-curriculum, 3-compulsory, 4-intense, 5-collaborative, 6-diverse (flexible fazla).',
  ),
  olustur(
    'sayfa-39',
    [39],
    'Theme 1: Okul ve eğitim kelimeleri',
    '<strong>4.</strong> 1-critical thinking, 2-extracurricular activities, 3-global citizenship, 4-annual competition, 5-award ceremony (multilingual education, flexible schedule fazla). ' +
      '<strong>5–6.</strong> Yanıtlar öğrencinin kendi okuluna göre değişir. Örnek: <em>Our school has extracurricular activities. The debate club helps us develop critical thinking, and the international fair promotes global citizenship.</em> ' +
      '<strong>Let’s Talk, 1.</strong> 1-c, 2-a, 3-e, 4-b (d fazla).',
    true,
  ),
  olustur(
    'sayfa-40',
    [40],
    'Theme 1: Present Simple ve Present Progressive',
    '<strong>1.</strong> 1-b, 2-a. <strong>3.</strong> Eylemler şimdi: is stealing, is staring, is sitting, is laughing, is recording, am praying. Alışkanlık/genel bilgi: take, put on, scroll, wait, mind, like, follow. Vurgu: do like; do + temel fiil Present Simple’da vurgu katar. Kurallar: Present Simple; Present Progressive; stative verbs çoğunlukla Present Simple; vurgu Present Simple. ' +
      '<strong>4.</strong> 1-takes, 2-is eating, 3-sit, 4-is laughing, 5-does, 6-hopes.',
  ),
  olustur(
    'sayfa-41',
    [41],
    'Theme 1: Artikeller ve istek bildirme',
    '<strong>5.</strong> 1-the, 2-the, 3-an, 4-the, 5-–, 6-one, 7-one. Kural sırası: a/an, the, – (zero article), one. ' +
      '<strong>Modals.</strong> Gereklilik: must; zorunlu olmama: don’t have to; izin/olasılık: can; doğrulama: question tags.',
  ),
  olustur(
    'sayfa-42',
    [42],
    'Theme 1: Finlandiya ve Singapur eğitim sistemleri',
    '<strong>2a.</strong> Okula başlama yaşı; sınavlar ve yarışmalar; projeler ve yaratıcılık; festivaller ve kültürel etkinlikler. Sınıfta teknoloji konusu yok. <strong>3.</strong> 1-host, 2-balance, 3-eliminate, 4-gather, 5-participate. ' +
      '<strong>4.</strong> 1-Finlandiya’da çocuklar yedi yaşında okula başlar. 2-Öğretmenler dersleri öğrencilerin ihtiyaçlarına göre özgürce uyarlar, sınıftan fikir toplar ve yaratıcı biçimde sunar. 3-Singapur başarı, adalet ve ulusal sınavlarda yüksek performansa odaklanır. 4-Sınavlar öğrencilerin sonraki eğitim yollarını belirler. ' +
      '<strong>5.</strong> Tercih kişiseldir; gerekçe eklenmelidir.',
    true,
  ),
  olustur(
    'sayfa-43',
    [43],
    'Theme 1: Okul el kitabı ve karşılaştırma bağlaçları',
    '<strong>1.</strong> b (School Traditions and Events). <strong>2b.</strong> 1-c, 3-a, 4-b (2 fazla). ' +
      '<strong>Örnek FAQ cevabı:</strong> <em>Students should arrive on time and listen respectfully during assemblies. Mobile phones must be kept away during lessons.</em>',
    true,
  ),
  olustur(
    'sayfa-44',
    [44],
    'Theme 1: Eğitime yön veren düşünürler',
    '<strong>2.</strong> 1-b, 2-c, 3-d, 4-a (e fazla). ' +
      '<strong>3.</strong> Örnek: <em>Confucius believed that education should be available to everyone, not only the rich.</em> ' +
      '<strong>4.</strong> Poster içeriği kişiseldir. Örnek: <em>Maria Montessori — Italy. She supported child-centred learning and believed children learn well when they can explore and choose activities.</em>',
    true,
  ),
  olustur(
    'sayfa-45-46',
    [45, 46],
    'Theme 1: School Life & Education',
    '<strong>45. sayfa, 2.</strong> 1-a, 2-b, 3-c, 4-d. ' +
      '<strong>46. sayfa, fiil biçimleri.</strong> a) starts / is beginning; b) am joining / take; c) study / are preparing. ' +
      '<strong>46. sayfa, uygun modal örnekleri.</strong> a) must; b) May; c) should. ' +
      '<strong>Örnek sunum:</strong> <em>At my school, we celebrate Republic Day with a ceremony. Students usually prepare songs and folk dances. This year, we are also organising a photo exhibition. Everyone can take part, and students must respect each other during the event.</em>',
    true,
  ),
];

export const ingilizce9DersTema2 = [
  olustur(
    'sayfa-48-49',
    [48, 49],
    'Theme 2: Sınıf ve öğrenme etkinlikleri',
    '<strong>Örnek tahmin:</strong> <em>The story may be about students planning a school project and choosing useful learning tools.</em> Hikâye, öğrencilerin yenilik fuarı için fikir üretip sınıfça çalışmasını anlatır.',
    true,
  ),
  olustur(
    'sayfa-50',
    [50],
    'Theme 2: Öğrenme araçları ve okul projesi',
    '<strong>1.</strong> Bu etkinlik öğrencinin kendi sınıfına göre değişir. <strong>2.</strong> School subjects, learning activities, educational innovations, study tools. <strong>3.</strong> 1-c, 2-c, 3-a, 4-b. ' +
      '<strong>4–5.</strong> Örnek: <em>My favourite subject is biology. We use a virtual reality headset to explore the human body. The activity is engaging and educational.</em>',
    true,
  ),
  olustur(
    'sayfa-51',
    [51],
    'Theme 2: Tonlama',
    '<strong>2b ve 2c.</strong> Ses kaydındaki tonlamaya göre işaretlenip karşılaştırılmalıdır. <strong>3.</strong> Olumlu ve olumsuz bildirim cümleleri düşen; evet-hayır soruları yükselen; wh- soruları düşen tondadır. Emin olunmayan tag question yükselen, emin olunan tag question düşen tonla söylenebilir. ' +
      '<strong>4.</strong> Evet-hayır sorularında yükselen; bildirim ve olumsuz cümlelerde düşen ton kullanılır. Tag question tonlaması konuşmacının emin olup olmamasına bağlıdır.',
    true,
  ),
  olustur(
    'sayfa-52',
    [52],
    'Theme 2: Ders, etkinlik ve araç kelimeleri',
    '<strong>1a.</strong> Kelime seçimi Scene 3 ses kaydına bağlıdır. <strong>1c.</strong> School subjects: physical education, geography, history, literature, chemistry. Learning activities: storytelling, pairwork, doing an experiment, field research, group discussion, quiz competition. Study tools: smart board, educational app, projector, laptop, virtual reality headset. ' +
      '<strong>2b.</strong> old-fashioned: not modern; user-friendly: easy to use. 2c) opposite ideas, examples, explanations. ' +
      '<strong>3.</strong> Araçlar: laptops, tablets, educational apps, repetition practices, keywords, sentences, internet connection, screen. Duygular: frustrated, disappointed, satisfied, encouraged.',
  ),
  olustur(
    'sayfa-53',
    [53],
    'Theme 2: -ed ve -ing sıfatları',
    '<strong>4a.</strong> Alp: satisfying/encouraging etkinlikleri anlatır; motivated onun hissidir. Amina: engaging/rewarding projeleri, satisfied kendi hissini anlatır. Beth: worried/frustrated hisseder; confusing/tiring dersleri anlatır. Jack: frustrating/exhausting internet durumunu, demotivated kendi hissini anlatır. ' +
      '<strong>4b.</strong> -ed kişilerin hislerini, -ing şeylerin veya durumların özelliğini anlatır. <strong>Let’s Talk, 1.</strong> 1-d, 2-a, 3-b, 4-f, 5-c. ' +
      '<strong>Örnek cümle:</strong> <em>I feel motivated when I work with classmates because this class is our learning playground.</em>',
    true,
  ),
  olustur(
    'sayfa-54',
    [54],
    'Theme 2: Gelecek zamanlar ve alternatifler',
    '<strong>1c.</strong> a-2, b-4, c-1 (3 fazla). Kural: sabit takvim/saat Present Simple; önceden ayarlanmış plan Present Progressive; rahatsızlık veren tekrar Present Progressive + always. ' +
      '<strong>2a.</strong> 1-starts, 2-are meeting, 3-leaves, 4-are always forgetting, 5-am visiting. ' +
      '<strong>3.</strong> Either…or iki seçenek arasında tercih; neither…nor iki seçeneğin de olmadığı durumu anlatır. <strong>4a.</strong> punctually ve calmly zarftır.',
  ),
  olustur(
    'sayfa-55',
    [55],
    'Theme 2: Zarflar ve question tags',
    '<strong>Tool Box.</strong> Eylemin nasıl, nerede veya ne zaman olduğunu adverbs anlatır; çoğunlukla sıfata -ly eklenir. <strong>5.</strong> 1-a, 2-b. <strong>6.</strong> 1-clearly, 2-confidently, 3-loudly. ' +
      '<strong>7b.</strong> Question tags cümle sonunda gelir ve bilgiyi doğrulamak/kontrol etmek için kullanılır. Yükselen veya düşen tonlama bağlama göre seçilir.',
  ),
  olustur(
    'sayfa-56',
    [56],
    'Theme 2: Duygular ve prova',
    '<strong>2.</strong> b (prova öncesi duygular). <strong>4.</strong> 1-c, 3-a, 4-b (2 fazla). <strong>5.</strong> 1-passion, 2-success, 3-frustration, 4-confidence. ' +
      '<strong>Örnek cümle:</strong> <em>I sometimes feel frustration in maths, but I gain confidence when I practise with a friend.</em>',
    true,
  ),
  olustur(
    'sayfa-57',
    [57],
    'Theme 2: Öğrenme günlüğü',
    '<strong>1.</strong> 1-avoid, 2-discover, 3-ignore, 4-appreciate, 5-look forward to. <strong>2.</strong> Örneklerdeki dil yapıları: Present Simple gelecek: “Our presentation starts at 9 a.m.”; Present Progressive gelecek: “Tomorrow, we’re presenting our project.”; always ile rahatsızlık: “Karia is always complaining”; either…or: “Either we stay focused … or we will feel stressed.” ' +
      '<strong>3.</strong> Yazı kişiseldir; fiil listesinden en az üç olumlu ve üç olumsuz ifade kullanılmalıdır.',
    true,
  ),
  olustur(
    'sayfa-58',
    [58],
    'Theme 2: Kazakistan’da sınıf yaşamı',
    '<strong>3.</strong> 1-e, 2-a, 3-b, 4-d (c fazla). <strong>4.</strong> Poster içeriği kişiseldir. Örnek: <em>In Kazakhstan, students may use three languages at school. They learn through group projects and use smart boards in some classrooms. Nauryz celebrations bring music and dance into school life.</em>',
    true,
  ),
  olustur(
    'sayfa-59-60',
    [59, 60],
    'Theme 2: Classroom Life & Learning',
    '<strong>59. sayfa, 2.</strong> 1-a, 2-b, 3-d, 4-c. ' +
      '<strong>60. sayfa, fiil biçimleri.</strong> a) starts / begins; b) am working / am meeting; c) always forgets / always makes. ' +
      '<strong>Örnek ideal sınıf:</strong> <em>My ideal classroom has flexible desks, a smart board and a quiet reading corner. We work in groups and use digital tools for projects. Our lessons start at nine, but tomorrow’s presentation begins earlier. I am meeting my project group after school.</em> ' +
      '<strong>Not:</strong> “always” ile kurulan cümle, tekrarlanan davranıştan duyulan rahatsızlığı da anlatabilir.',
    true,
  ),
];

export const ingilizce9DersTema3 = [
  olustur(
    'sayfa-64',
    [64],
    'Theme 3: İyi oluş ve kişisel sağlık',
    '<strong>1a.</strong> a-2 (physical), b-4 (mental and emotional), c-1 (social); 3 (financial) fazla. ' +
      '<strong>2a.</strong> Digital Story’de yedi kelimenin tümü geçer. <strong>2b.</strong> Örnek sınıflandırma: physical—healthcare, recovery; mental/emotional—balance, conscious, self-awareness, relief; social—balance. Balance birden fazla alanda kullanılabilir. ' +
      '<strong>3.</strong> Physical health and recovery; social connection and friendship; mental and emotional well-being. ' +
      '<strong>4.</strong> 1-a, 2-b, 3-b, 4-a. <strong>5.</strong> 1-Anna, 2-Leyla, 3-Leo, 4-Mateo. ' +
      '<strong>6–7.</strong> Kişisel yanıtlar. Örnek: <em>I used to ignore my feelings, but now I talk to a friend. Self-care isn’t selfish!</em>',
    true,
  ),
  olustur(
    'sayfa-65',
    [65],
    'Theme 3: Tonlama ve geçmiş alışkanlıklar',
    '<strong>2.</strong> Cümle 1, 3 ve 4 düşen; soru etiketi içeren 2 ve 5 genellikle yükselen tonla söylenir. Ses kaydıyla kontrol edin. ' +
      '<strong>3.</strong> Positive statements—falling; negative statements—falling; yes-no questions—rising; uncertain question tags—rising; certain question tags—falling. ' +
      '<strong>4–5.</strong> Diyaloglar eşli okunur; kayıt ve öz değerlendirme kişiseldir.',
  ),
  olustur(
    'sayfa-66-67',
    [66, 67],
    'Theme 3: Sağlık ve iyi oluş kelimeleri',
    '<strong>66, 1a.</strong> anxiety, relaxation, infection, mindfulness, injury, trust, empathy, severe, symptom, relieved, loneliness, joint(s). Diğer kelimeler hikâyede duyulmuyor. <strong>1c.</strong> Physical: fever, infection, injury, severe, symptom, surgery, joint. Mental/emotional: anxiety, addiction, relaxation, therapy, mindfulness, relieved. Social: acceptance, trust, empathy, adaptation, loneliness, mentor, conflict. ' +
      '<strong>66, 2a.</strong> 1-injury, 2-mindfulness, 3-symptom, 4-loneliness. <strong>3a.</strong> 1-b, 2-c, 3-a. ' +
      '<strong>67, 5.</strong> 1-joints, 2-infection, 3-fever, 4-mentor, 5-addiction, 6-severe (empathy fazla). <strong>6.</strong> 1-b, 2-e, 3-c, 4-a (d fazla). Diğer yazma ve konuşma etkinlikleri kişiseldir.',
    true,
  ),
  olustur(
    'sayfa-68-69',
    [68, 69],
    'Theme 3: Simple Past, Past Progressive ve geçmiş alışkanlıklar',
    '<strong>68, 1c.</strong> 1-c (devam eden eylem başka bir eylemle kesilir), 2-b (geçmişte tamamlanan eylem); a fazla. <strong>Tool Box.</strong> 1-Past Progressive, 2-Simple Past. ' +
      '<strong>2a.</strong> She felt tired of social media. <strong>2b–3.</strong> <em>used to wake up and check my phone</em> geçmiş alışkanlığı; <em>would fall asleep</em> tekrarlanan eylemi; <em>could finally breathe</em> geçmiş yeteneği belirtir. ' +
      '<strong>69, Tool Box.</strong> used to—geçmiş alışkanlık/durum; would—tekrarlanan geçmiş eylem; could—geçmiş yetenek/olasılık. <strong>6.</strong> 1-weren’t you, 2-could you, 3-didn’t you. <strong>7a.</strong> 1-So do I, 2-I agree, 3-That sounds nice, 4-Neither do I. Yazma ve konuşma yanıtları kişiseldir.',
    true,
  ),
  olustur(
    'sayfa-70',
    [70],
    'Theme 3: Bergama Asklepion’u',
    '<strong>1a.</strong> Üç seçenek de metinle uyumludur. <strong>2.</strong> c (healing of body and mind). ' +
      '<strong>3.</strong> 1-suffered from, 2-interacted with, 3-volunteer for, 4-contribute to, 5-operated on. ' +
      '<strong>4.</strong> 1-b, 2-a, 3-a. <strong>5.</strong> Kişisel yanıtlar.',
    true,
  ),
  olustur(
    'sayfa-71',
    [71],
    'Theme 3: Sağlıklı alışkanlıklar',
    '<strong>1a.</strong> 2-a (eating habits), 3-c (sleep routines), 4-b (exercise). 1. cümle para biriktirmeyle ilgilidir ve verilen üç sağlıklı alışkanlık kategorisine uymuyor. ' +
      '<strong>2a.</strong> b (building a healthy routine). <strong>2b.</strong> 1-F, 2-T, 3-F. <strong>3.</strong> 1-accidentally, 2-adequately, 3-strictly. ' +
      '<strong>4–5.</strong> Blog yazısı ve akran değerlendirmesi kişiseldir.',
    true,
  ),
  olustur(
    'sayfa-72',
    [72],
    'Theme 3: Müzik ve sağlık',
    '<strong>2.</strong> 1-b, 2-a, 3-d (c fazla). <strong>3–5.</strong> Dinlenen müzik ve hazırlanan çalma listesi kişiseldir. Örnek: <em>Slow piano music helps me relax because it slows my breathing and calms my mind.</em>',
    true,
  ),
  olustur(
    'sayfa-73-74',
    [73, 74],
    'Theme 3: Personal Life & Well-Being',
    '<strong>73. sayfa, 2.</strong> 1-d, 2-c, 3-a, 4-b. ' +
      '<strong>74. sayfa, used to / would / could.</strong> a) could; b) would; c) used to. ' +
        '<strong>74. sayfa, kelimeler.</strong> a) therapy; b) anxiety; c) herbs; d) recovery (awareness fazla). ' +
        '<strong>74. sayfa, prepositional phrases / question tag.</strong> a) didn’t you?; b) at the community centre; c) about mental and emotional balance. ' +
      '<strong>Örnek günlük:</strong> <em>I used to study for hours without taking a break. Now I go for a short walk and talk to my friends when I feel stressed. Yesterday, I was feeling tired, so I stopped studying and rested. Taking care of my mind helps me feel balanced.</em> ' +
      '<strong>Etiket sorusu örneği:</strong> You talked to your therapist, didn’t you?',
    true,
  ),
];

export const ingilizce9DersTema4 = [
  olustur(
    'sayfa-78',
    [78],
    'Theme 4: Ev türleri ve aile yaşamı',
    '<strong>1a.</strong> 1-e (skyscraper), 2-a (single-family house), 3-g (triplex house), 4-f (hut), 5-b (bungalow), 6-c (slum); d fazla. ' +
      '<strong>2a.</strong> 1-two-storey house, triplex house, skyscraper, bungalow; 2-cooperation, criticism, bond, quarrel; 3-balcony, attic, basement, terrace. ' +
      '<strong>2b.</strong> 1-d, 2-c, 3-a (b fazla). <strong>3.</strong> F, T, F, F, F, T. ' +
      '<strong>4.</strong> 1 Aile üyelerinin birlikte zaman geçirdiği oturma odası ve yaşadıkları zorlukları aşmaları. 2 Konuşup dinleyerek, özür dileyip affederek ve iş birliği yaparak. 3 Zorlukların aileyi daha güçlü ve olgun yapabileceğini. 4 Tartışsalar da birbirlerini önemsediklerini. 5. etkinlik kişisel yanıttır.',
    true,
  ),
  olustur(
    'sayfa-79',
    [79],
    'Theme 4: Telaffuz',
    '<strong>1–2, 4–5.</strong> Dinleme ve telaffuz çalışmaları kayıtla yapılır. <strong>3.</strong> Kelime seçimi Audio 4.2 kaydına bağlıdır; kayıt olmadan doğrulanamaz.',
  ),
  olustur(
    'sayfa-80-81',
    [80, 81],
    'Theme 4: Aile içi çatışmalar ve değerler',
    '<strong>80, 1a.</strong> criticism, neglect, misunderstanding, disagreement, cooperation. <strong>2.</strong> Family conflicts & problems: neglect, misunderstanding, criticism, quarrel. Family values & solutions: cooperation, apology, bond. ' +
      '<strong>81, 4.</strong> 1-generation gap, 2-shared responsibility, 3-communication barriers, 4-lack of personal space. <strong>5a.</strong> 1-communication barrier, 2-generation gap, 3-emotional distance, 4-family bond (quarrel fazla). ' +
      '<strong>Let’s Talk.</strong> 1-b, 2-d, 3-e, 4-a (c fazla). Diğer tartışma ve yazma yanıtları kişiseldir.',
    true,
  ),
  olustur(
    'sayfa-82-83',
    [82, 83],
    'Theme 4: Present Perfect, karşılaştırmalar ve dönüşlü zamirler',
    '<strong>82, 1.</strong> Örnek cümleler: <em>We have been living in this flat since that day.</em> / <em>No one in my family has ever experienced a serious illness.</em> / <em>We have overcome many challenges together.</em> ' +
      '<strong>Tool Box.</strong> ongoing actions; actions still continuing. <strong>83, 3b.</strong> further/the furthest, worse/the worst, better/the best, less/the least, more/the most. Kural: completely change; comparative with than and more; superlative with the. ' +
      '<strong>4a.</strong> 1-c, 2-e, 3-a, 4-b (d fazla). Reflexive pronouns: b.',
    true,
  ),
  olustur(
    'sayfa-84',
    [84],
    'Theme 4: Aile içinde uzlaşma',
    '<strong>2.</strong> 1-b, 2-c, 3-a (d fazla). <strong>3.</strong> 1-b, 2-a, 3-a, 4-b. ' +
      '<strong>4.</strong> a-contribute, b-assist, c-connect, d-welcome, e-promote, f-volunteer. <strong>5–6.</strong> Kişisel tartışma ve yazma yanıtları.',
    true,
  ),
  olustur(
    'sayfa-85',
    [85],
    'Theme 4: Ailem ve evim',
    '<strong>2.</strong> 1-c, 2-a, 3-b (d fazla). <strong>3.</strong> 1-Sara, 2-her brother, 3-her parents, 4-Sara and her family, 5-Sara. ' +
      '<strong>4.</strong> a-fall out, b-get on, c-altogether, d-apology, e-noise conflict. Blog yazısı kişiseldir.',
    true,
  ),
  olustur(
    'sayfa-86',
    [86],
    'Theme 4: Kültürler arası aile ilişkileri',
    '<strong>1.</strong> 1-b (Japan), 2-e (Brazil), 3-d (Türkiye), 4-a (Sweden); c fazla. <strong>2.</strong> 1-b, 2-d, 3-b, 4-a. <strong>3.</strong> Kişisel tartışma yanıtları.',
    true,
  ),
  olustur(
    'sayfa-87-88',
    [87, 88],
    'Theme 4: Family Life & Home',
    '<strong>87. sayfa, 2.</strong> 1-b, 2-a, 3-c, 4-d. <strong>87. sayfa, olay sırası.</strong> b, d, c, a. ' +
      '<strong>88. sayfa, fiil biçimleri.</strong> a) have lived / have been living; b) have known; c) finished; d) have been helping. ' +
      '<strong>88. sayfa, dönüşlü zamirler.</strong> a) himself; b) themselves. ' +
      '<strong>Örnek uzlaşma:</strong> <em>We have been arguing about the chores lately, haven’t we? Let’s make a weekly schedule. We can share the work and spend more time together.</em>',
    true,
  ),
];

export const ingilizce9DersTema5 = [
  olustur(
    'sayfa-92',
    [92],
    'Theme 5: Mahalledeki değişim',
    '<strong>2a.</strong> The Opening Day-5, The Noise Next Door-1, Seeing the Sign-4, Chasing the Blueprints-3, Voices from the Café-2. ' +
      '<strong>3.</strong> 1-construction, 2-crowded, 3-warning, 4-photos, 5-neighbour, 6-information (curiosity fazla). Tartışma ve sunum kişiseldir.',
    true,
  ),
  olustur(
    'sayfa-93',
    [93],
    'Theme 5: Şehir yaşamında telaffuz',
    '<strong>2.</strong> Seçimler Audio 5.2 kaydına bağlıdır. <strong>3b.</strong> 1-Green Street, 2-Hill Street, 3-Bright Street. ' +
      '<strong>1, 4–5.</strong> Telaffuz ve slogan çalışmaları kişiseldir; kayıtla kontrol edilir.',
  ),
  olustur(
    'sayfa-94-95',
    [94, 95],
    'Theme 5: Şehir planlama kelimeleri',
    '<strong>94, 1.</strong> district, sustainable, eco-friendly, rural, tranquil, fast-paced. <strong>2.</strong> 1-b, 2-a, 3-b, 4-c, 5-b, 6-a. ' +
      '<strong>95, 3b.</strong> 1-overpopulation, 2-budget, 3-analysts, 4-shelter, 5-immigration. <strong>4.</strong> 1-authentic, 2-lively, 3-tranquil, 4-efficient, 5-commercial, 6-charming (tropical, urban fazla). ' +
      '<strong>Let’s Talk, 1a.</strong> 1-c, 2-a, 3-d, 4-b.',
    true,
  ),
  olustur(
    'sayfa-96-97',
    [96, 97],
    'Theme 5: Gelecek zamanlar ve bağlaçlar',
    '<strong>96, 1b.</strong> Önceden plan: are going to finish / are going to rebuild. Tahmin: will announce / will look different. ' +
      '<strong>2a.</strong> 1-PL, 2-PL, 3-PR, 4-PL, 5-PR. <strong>3.</strong> 1-b, 2-a, 3-b, 4-a. <strong>Tool Box.</strong> 1-a, 2-b. ' +
      '<strong>97, 4a.</strong> but, before, because, whereas, by the time, so, although, despite, when (while fazla). <strong>97, 5.</strong> 1-but, 2-although/despite, 3-so, 4-when, 5-while.',
    true,
  ),
  olustur(
    'sayfa-98',
    [98],
    'Theme 5: Mahalle ve şehir projeleri',
    '<strong>2.</strong> a-4, b-2, c-1 (3 fazla). <strong>3.</strong> 1-Britain’s Little Free Libraries, 2-New York Rooftop Beehives, 3-Barcelona’s Car-Free Superblocks. ' +
      '<strong>4.</strong> 1-eco-friendly, 2-accessible, 3-local. Duyuru etkinliği kişiseldir.',
    true,
  ),
  olustur(
    'sayfa-99',
    [99],
    'Theme 5: Komşulukta şikâyet ve özür',
    '<strong>2.</strong> a-1 (TV), b-4 (sabah okuyan komşu), c-3 (çamaşır), d-2 (kedi). <strong>3a.</strong> 1-b, 2-c, 3-a. <strong>3b–4.</strong> Özür ve diyalog yazma yanıtları kişiseldir.',
    true,
  ),
  olustur(
    'sayfa-100',
    [100],
    'Theme 5: Şehir ses haritaları',
    '<strong>1a.</strong> Ses kaydına bağlıdır. <strong>2.</strong> 1-a (quiet), 2-b (medium), 3-c (very loud). <strong>3.</strong> T, F, T, T, F, T. ' +
      '<strong>4.</strong> Kişisel tartışma yanıtları.',
    true,
  ),
  olustur(
    'sayfa-101-102',
    [101, 102],
    'Theme 5: Life in the Neighbourhood, City & Social Life',
    '<strong>101. sayfa, 2.</strong> 1-a, 2-d, 3-b, 4-c. ' +
      '<strong>102. sayfa, will / be going to.</strong> a) is going to create; b) will become; c) are going to visit; d) will introduce. ' +
      '<strong>Bağlaç örnekleri:</strong> <em>Although the flat is small, it is comfortable. The city has added bike lanes because traffic is heavy, so more people can cycle safely.</em> ' +
      '<strong>Örnek görüş:</strong> <em>Our neighbourhood will become greener if the council plants more trees. We are going to use public transport this weekend.</em>',
    true,
  ),
];

export const ingilizce9DersTema6 = [
  olustur(
    'sayfa-106',
    [106],
    'Theme 6: Kültürler arası arkadaşlık ve etkinlikler',
    '<strong>1a.</strong> 1-a, 2-e, 3-b, 4-d (c fazla). <strong>2.</strong> 1-c, 2-f, 3-b, 4-d, 5-a (e fazla). ' +
      '<strong>3.</strong> d, b, a, e, c, f. <strong>4.</strong> T, T, F, T, F, T. ' +
      '<strong>5–6.</strong> Yanıtlar kişiseldir.',
    true,
  ),
  olustur(
    'sayfa-107',
    [107],
    'Theme 6: Telaffuz',
    '<strong>1–4.</strong> Telaffuz ve dinleme çalışmaları ilgili ses kayıtlarıyla yapılır; 2b ve 3a yanıtları kayıttan doğrulanmalıdır.',
  ),
  olustur(
    'sayfa-108',
    [108],
    'Theme 6: Yemek ve kültür kelimeleri',
    '<strong>1a.</strong> leaflet, civilisation(s), protein, parade, flavour, portion, spice, combination, consumption. <strong>1c.</strong> Food: protein, flavour, portion, spice, combination, consumption. Cultural diversity/events: opponent, leaflet, civilisation, legend, parade, applicant, representative, fame. Globalisation: conservation. ' +
      '<strong>2a.</strong> 1-adjectives, 2-examples, 3-contrast, 4-examples, 5-examples. <strong>2b.</strong> 1-balanced, 2-inherited, 3-affordable, 4-organic (beneficial fazla).',
    true,
  ),
  olustur(
    'sayfa-109',
    [109],
    'Theme 6: Festivaller ve kültürel ifadeler',
    '<strong>3c.</strong> 1-entertaining, 2-mixed, 3-skilled, 4-widespread, 5-appropriate (universal fazla). ' +
      '<strong>Let’s Talk, 1.</strong> 1-e, 2-b, 3-d, 4-a (c fazla). Yazma ve diyalog yanıtları kişiseldir.',
    true,
  ),
  olustur(
    'sayfa-110-111',
    [110, 111],
    'Theme 6: Olasılık, zorunluluk, izin ve tavsiye',
    '<strong>110, 1.</strong> 1-probability, 2-lack of probability, 3-speculation, 4-deduction. <strong>2.</strong> 1a-can’t, 1b-could; 2a-may, 2b-must. ' +
      '<strong>Tool Box.</strong> obligation & necessity; past obligation; lack of obligation. <strong>4.</strong> Obligation & necessity-2; lack of obligation-1; past obligation-3. ' +
      '<strong>111, 5.</strong> 1-prohibition, 2-permission/lack of prohibition. <strong>Tool Box.</strong> prohibition; lack of prohibition/permission. <strong>7.</strong> 1-advice, 2-present or future ability. ' +
      '<strong>8.</strong> had better; be able to; could; had better.',
    true,
  ),
  olustur(
    'sayfa-112',
    [112],
    'Theme 6: Yerel kimlik ve küreselleşme',
    '<strong>2.</strong> c (Balancing Local Identity and Global Life). <strong>3.</strong> 1-Kemal Tahir, 2-Alev Alatlı, 3-Kemal Tahir, 4-Alev Alatlı. Tartışma ve paragraf kişiseldir.',
    true,
  ),
  olustur(
    'sayfa-113-114',
    [113, 114],
    'Theme 6: Restoran değerlendirmesi ve Rossini',
    '<strong>113, 1.</strong> 5 yıldız-c (overall rating), fusion restaurant-a (restaurant type), Tantuni Wrap-b (menu item). <strong>2.</strong> 1-Last weekend...visited City-Moon Fusion...The atmosphere was modern and lively...; 2-We ordered a few dishes to share...the portion was just right; 3-The service slowed down...We waited 25 minutes...; 4-Overall, City-Moon Fusion is a great place for modern global cuisine. ' +
      '<strong>114, 2.</strong> 1-b, 2-c, 3-d (a fazla). Yazma etkinlikleri kişiseldir.',
    true,
  ),
  olustur(
    'sayfa-115-116',
    [115, 116],
    'Theme 6: Life in the World & Culture',
    '<strong>115. sayfa, 2.</strong> 1-a, 2-c, 3-b, 4-d. ' +
      '<strong>116. sayfa, modals.</strong> a) might; b) don’t have to; c) need to; d) can’t. ' +
      '<strong>Örnek kültür portfolyosu:</strong> <em>Türkiye connects with the world through food, music and sport. People enjoy dishes such as kebabs and baklava, while Turkish athletes and artists meet international audiences. Globalisation makes cultural exchange easier, but traditions should also be respected.</em>',
    true,
  ),
];

export const ingilizce9DersTema7 = [
  olustur(
    'sayfa-120',
    [120],
    'Theme 7: Doğal afetler ve ekosistemler',
    '<strong>2a.</strong> flood, habitat, shortage, healthcare, rescue drones, erosion, survivor, device, tsunami, hurricane, disaster, wildlife, landslide, species, urgent. ' +
      '<strong>3.</strong> 1-e, 2-c, 3-a, 4-b, 5-d (f fazla). <strong>4.</strong> F, T, F, F (onarım deneniyor ancak tamamlandığı belirtilmiyor). ' +
      '<strong>5.</strong> 1-fazla, 2-a, 3-c, 4-b. Tartışma ve poster yanıtları kişiseldir.',
    true,
  ),
  olustur(
    'sayfa-121',
    [121],
    'Theme 7: Telaffuz ve sessiz harfler',
    '<strong>1–5.</strong> Dinleme ve telaffuz etkinlikleri ses kayıtlarıyla yapılır; 2b–3 yanıtları kayıttan doğrulanmalıdır.',
  ),
  olustur(
    'sayfa-122-123',
    [122, 123],
    'Theme 7: Afetler ve hayatta kalma kelimeleri',
    '<strong>122, 1a.</strong> urgent, disaster, wildlife, first-aid kits, landslide, survivor(s), disorder, homeless, miserable, recovery. ' +
      '<strong>2a.</strong> Natural disasters and survival; human strength and teamwork; environmental impact of storms; technological innovation in rescue operations. ' +
      '<strong>3a.</strong> 1-f, 2-g, 3-d, 4-c, 5-a, 6-b (e fazla). <strong>3b.</strong> 1-anxious, 2-desperate, 3-homeless, 4-tragic, 5-miserable. ' +
      '<strong>123, 4b.</strong> 1-cliffs, 2-widespread, 3-survival, 4-device, 5-wise (tragedies fazla). <strong>Let’s Talk, 1b.</strong> 1-b, 2-a, 3-d, 4-a, 5-c (e fazla).',
    true,
  ),
  olustur(
    'sayfa-124-125',
    [124, 125],
    'Theme 7: Defining ve non-defining relative clauses',
    '<strong>124, Tool Box 1.</strong> a. <strong>2a.</strong> 1-who, 2-which, 3-that. <strong>2b.</strong> 1-who, 2-which/that. ' +
      '<strong>3.</strong> 1-which/that, 2-which/that, 3-which/that, 4-who/that, 5-which/that, 6-who/that. ' +
      '<strong>125, Tool Box.</strong> 1-defining, 2-non-defining. <strong>5.</strong> 1-which/that, 2-which/that, 3-who/that, 4-who/that, 5-who (iki yanında virgül), 6-which/that. Yazma etkinlikleri kişiseldir.',
    true,
  ),
  olustur(
    'sayfa-126',
    [126],
    'Theme 7: Everest fırtınası ve ekip çalışması',
    '<strong>2.</strong> Dört konu da metinde yer alır. <strong>3b.</strong> 1-anticipate, 2-predict, 3-maintain, 4-strengthen, 5-overcome, 6-obtain. ' +
      '<strong>4.</strong> 1 Şiddetli fırtına rotaları kapattı ve iletişim sistemlerine zarar verdi. 2 Ekip çalışması ve hızlı kararlar 1000’den fazla kişinin kurtarılmasına yardım etti. 3 Fırtına hassas ekosistemlere ve nadir türlere zarar verebilirdi. 4 İnsanlar birlikte çalışınca doğanın zorluklarına karşı koyabilir; hazırlık ve sürdürülebilir turizm önemlidir. ' +
      '<strong>5.</strong> Örnek: <em>This story made me realise that courage and teamwork help people face nature’s challenges.</em>',
    true,
  ),
  olustur(
    'sayfa-127',
    [127],
    'Theme 7: Norveç’te çığ ve afet teknolojisi',
    '<strong>1a.</strong> b. <strong>1b.</strong> 1-desperately, 2-dramatically, 3-inevitably (primarily fazla). Makale yazma etkinliği kişiseldir.',
    true,
  ),
  olustur(
    'sayfa-128',
    [128],
    'Theme 7: Dünyanın coğrafi harikaları',
    '<strong>1.</strong> 1-c (Great Rift Valley), 2-b (Surtsey Island); a fazla. <strong>2.</strong> Ring of Fire—The Zone Where Continents Collide; Great Rift Valley—The Cradle of Humanity; Surtsey Island—Nature’s Newborn Land (The Frozen Continents fazla). ' +
      '<strong>3.</strong> 1-Surtsey Island, 2-Great Rift Valley, 3-The Ring of Fire and Surtsey Island. Tartışma ve poster yanıtları kişiseldir.',
    true,
  ),
  olustur(
    'sayfa-129-130',
    [129, 130],
    'Theme 7: Life in Nature & Global Problems',
    '<strong>129. sayfa, 2.</strong> 1-d, 2-a, 3-b, 4-c. ' +
      '<strong>130. sayfa, kelimeler.</strong> a) device; b) forecast. ' +
      '<strong>Relative clause örnekleri.</strong> <em>An early-warning device that detects ground movement can save lives. Researchers, who analyse satellite data, can forecast some natural disasters.</em> ' +
      '<strong>Örnek çözüm önerisi:</strong> <em>During floods, warning systems can send alerts to residents. Rescue teams can use drones to find people, while communities prepare safe routes and emergency supplies.</em>',
    true,
  ),
];

export const ingilizce9DersTema8 = [
  olustur(
    'sayfa-134',
    [134],
    'Theme 8: Uzay iletişimi ve ekip çalışması',
    '<strong>1.</strong> 1-a (ISS), 2-b (satellite), 3-d (ground station dish), 4-f (the Earth from space), 5-c (gravity experiment); e fazla. ' +
      '<strong>2.</strong> Life in space, how astronauts communicate, everyday routines on Earth, technology and teamwork, travelling to other planets. ' +
      '<strong>3a.</strong> 1-c (Space Technology & Tools), 2-d (Life & Daily Routines in Space), 3-b (Communication & Cooperation); a fazla. ' +
      '<strong>4.</strong> 1-d, 2-b, 3-c, 4-a. Görüş ve kayıt etkinlikleri kişiseldir.',
    true,
  ),
  olustur(
    'sayfa-135',
    [135],
    'Theme 8: Uzayla ilgili telaffuz',
    '<strong>1–5.</strong> Telaffuz ve dinleme çalışmaları ses kayıtlarıyla yapılır; 2b–4a yanıtları kayıttan doğrulanmalıdır.',
  ),
  olustur(
    'sayfa-136-137',
    [136, 137],
    'Theme 8: Uzay keşfi kelimeleri',
    '<strong>136, 1a.</strong> space mission, oxygen, radiation, zero-gravity, satellites, aircraft, colonies, interplanetary travel, navigation. ' +
      '<strong>1c.</strong> Exploration: space mission, colonies, interplanetary travel. Technologies: satellites, aircraft, navigation. Conditions: oxygen, radiation, zero-gravity. ' +
      '<strong>2b.</strong> 1-globe, 2-inhabitant, 3-carbon, 4-mysterious, 5-astronomer, 6-observation, 7-essential, 8-potential (vapour fazla). <strong>2c.</strong> File A: 1-globe, 2-observation, 3-carbon, 4-essential. File B: 1-astronomer, 2-mysterious, 3-potential, 4-inhabitant. ' +
      '<strong>137, 3a.</strong> 1-distant, 2-unknown, 3-civilisation, 4-alien, 5-efficient, 6-curious (solar fazla). <strong>4a.</strong> 1-rocket, 2-outer, 3-external, 4-database, 5-privacy, 6-massive, 7-dynamic. <strong>Let’s Talk.</strong> 1-d, 2-e, 3-a, 4-f, 5-c (b fazla).',
    true,
  ),
  olustur(
    'sayfa-138-139',
    [138, 139],
    'Theme 8: Koşul cümleleri ve wish yapıları',
    '<strong>138, 1a.</strong> 1-a, 2-c, 3-b. <strong>Tool Box 1.</strong> 1-c, 2-b, 3-a. <strong>2.</strong> 1-c, 2-b, 3-a. <strong>3.</strong> 1-a, 2-b, 3-c. ' +
      '<strong>138, 2b.</strong> a-2, b-3, c-1. <strong>139, 1.</strong> 1-c, 2-a, 3-b. <strong>2.</strong> 1-b, 2-a, 3-c. ' +
      '<strong>3.</strong> 1-fazla (zero conditional), 2-e, 3-d, 4-c, 5-a, 6-b. <strong>4b.</strong> 1a-ignored small risks, 1b-took warning signs seriously; 2a-had a stronger backup system, 2b-tested the radio system. Kişisel cümleler değişebilir.',
    true,
  ),
  olustur(
    'sayfa-140',
    [140],
    'Theme 8: Uzay araştırmalarından günlük yaşama',
    '<strong>1a.</strong> Üç ürün için a ve c. <strong>2.</strong> b (Three NASA Technologies We Use Today). <strong>3.</strong> 1-b, 2-d, 3-a (c fazla). ' +
      '<strong>4.</strong> 1-implement, 2-observe, 3-launch, 4-estimate, 5-detect. ' +
      '<strong>5.</strong> 1 Memory foam, astronotları fırlatma sırasında yüksek basınçtan korumak için geliştirildi. 2 Zararlı parçacıkları tespit ederek suyu güvenli tutmak için. 3 Güneş enerjisi, elektrik şebekesinden uzakta yaşayanlara güç sağlayabilir. Tartışma ve yazma yanıtları kişiseldir.',
    true,
  ),
  olustur(
    'sayfa-141-142',
    [141, 142],
    'Theme 8: Gelecek nesillere mektup ve uzay sanatı',
    '<strong>141, 1a.</strong> 1-d, 2-b, 3-c (a fazla). <strong>3.</strong> 1-potentially, 2-elsewhere, 3-essentially, 4-universally (beyond fazla). ' +
      '<strong>142, 1a.</strong> 1-d, 2-a, 3-c (b fazla). <strong>2b.</strong> a-2, b-3, c-1. <strong>3.</strong> b. ' +
      '<strong>4–5.</strong> Tartışma ve poster yanıtları kişiseldir.',
    true,
  ),
  olustur(
    'sayfa-143-144',
    [143, 144],
    'Theme 8: Life in the Universe & The Future',
    '<strong>143. sayfa, 2.</strong> 1-c, 2-d, 3-a, 4-b. <strong>3.</strong> 3, 1, 2, 4. ' +
      '<strong>144. sayfa, örnek koşul cümleleri.</strong> a) If people protect the Earth, the world becomes safer. b) If scientists find water on Mars, humans will consider living there. c) If I had the chance, I would work on space technology. ' +
      '<strong>Koşul türleri.</strong> Zero: present simple + present simple; First: present simple + will + fiil; Second: past simple + would/could + fiil. ' +
      '<strong>Wish örnekleri.</strong> Şimdiki dilek: <em>I wish I were an astronaut.</em> Gelecekle ilgili istek: <em>I wish scientists would share their discoveries.</em> Geçmiş pişmanlığı: <em>I wish we had protected the planet earlier.</em>',
    true,
  ),
];
