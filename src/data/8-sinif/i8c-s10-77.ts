import type { CevapSayfasi } from '../types';

const G = '2026-12-05';

interface SayfaVerisi {
  sayfa: number;
  tema: number;
  konu: string;
  ozet: string;
  cevap: string;
  ornek?: boolean;
}

const veriler: SayfaVerisi[] = [
  {
    sayfa: 10, tema: 1, konu: 'School Life & Education: Kelimeler',
    ozet: 'Eşleştirme, kelime tamamlama ve harfleri düzenleme etkinlikleri.',
    cevap: '<strong>1.</strong> 1-b, 2-d, 4-a, 5-e, 6-c; field day eşleştirme dışında kalır. <strong>2.</strong> banner · deadline · charity event · coursebook · achievement · trophy · revision. <strong>3.</strong> overwhelming · rewarding · evaluation · performance · diffusion · assignment.',
  },
  {
    sayfa: 11, tema: 1, konu: 'School Life & Education: Kategoriler ve Metin',
    ozet: 'Kelimeleri konu başlıklarına ayırma, görsel eşleştirme ve boşluk doldurma.',
    cevap: '<strong>4.</strong> Okul etkinlikleri: graduation, celebration, medal, trophy, farewell party. Sınav ve başarı: result, mark, quiz, deadline, assignment. Millî/dinî günler: 23 April National Sovereignty and Children’s Day, flag, Eid-al-Adha. <strong>5.</strong> 1-e, 2-d, 3-a, 4-b (c fazladır). <strong>6.</strong> flag-raising · tradition · stressful · study group · overcome · reduce · student council · outstanding · deserve · fail.',
  },
  {
    sayfa: 12, tema: 1, konu: 'School Life & Education: Edilgen Çatı',
    ozet: 'Gelecek ve şimdiki zaman edilgen yapılarını kullanma.',
    cevap: '<strong>7.</strong> are displayed · will be organised · will be recognised · is being prepared · has been chosen. <strong>8.</strong> are invited · will be given · is celebrated · will be prepared · will be bought · are respected · will be announced · will be prepared · are updated · will be announced.',
  },
  {
    sayfa: 13, tema: 1, konu: 'School Life & Education: Cümle Kurma',
    ozet: 'Edilgen yapıda cümleleri sıralama ve diyalog tamamlama.',
    cevap: '<strong>9.</strong> 1. An inspiring speech will be prepared by students for Graduation Day. 2. A project is shared with all students during Cultural Day. 3. A medal will be awarded to a student leader for outstanding achievement. 4. A challenging topic is being discussed by students for the debate. 5. The timetable will be revised by teachers for the final exams. 6. A reward is given to students for their effort on Award Day. <strong>10.</strong> will be organised · is preparing · has been chosen · will be shared · will be recognised · revising · is being organised · focus · will be announced · cope with · is rewarded · deserves · is held · are being done · overcome.',
  },
  {
    sayfa: 14, tema: 1, konu: 'School Life & Education: Okuma',
    ozet: 'Okul etkinlikleri, sınavlar ve kutlamalarla ilgili metni anlama.',
    cevap: '<strong>11.</strong> Görsel tanımları için metindeki ifadeler: graduation ceremony, field day, farewell party, cultural day, trophy/medal/prize, student leader, banner, performance. <strong>12.</strong> D) Celebrations, Challenges, and Achievements at School.',
  },
  {
    sayfa: 15, tema: 1, konu: 'School Life & Education: Okuduğunu Anlama',
    ozet: 'Metne göre doğru-yanlış, kısa cevap ve kişisel görüş soruları.',
    cevap: '<strong>13.</strong> T, F (Field Day’de oyun ve yarışmalar yapılır.), T, F (sınav ve ödevler zorlayıcı olabilir.), F (özel günler kutlanır.), T. <strong>14.</strong> 1. Graduation, Field Day, farewell parties and cultural days. 2. A student leader. 3. Trophies, medals or prizes. 4. They revise coursebook topics, focus on goals and use teacher feedback. 5. Stressful, challenging, tiring, demanding, rewarding and motivating. 6. National and religious days. 7. Proud and accomplished. <strong>15.</strong> Örnek: My favourite event is Field Day because I can play games with my friends. I revise a little every day before a quiz. I enjoy school performances because they are fun.',
    ornek: true,
  },
  {
    sayfa: 16, tema: 1, konu: 'School Life & Education: Yazma',
    ozet: 'Sevilen bir okul etkinliği hakkında kısa metin yazma.',
    cevap: '<strong>16. Örnek metin:</strong> <em>My Favourite School Event</em><br>My favourite school event is our annual science fair. It is held in the school hall every spring. Students prepare experiments, models and posters in small groups. Our teachers help us choose safe materials and organise the exhibition. On the day, we explain our projects to visitors and answer their questions. The best projects are recognised with certificates, but everyone learns something new. I enjoy the fair because it makes science practical and gives us a chance to work together. I am already planning a project about clean energy for next year.',
    ornek: true,
  },
  {
    sayfa: 18, tema: 2, konu: 'Classroom Life & Learning: Kelimeler',
    ozet: 'Çevrim içi ve sınıf öğrenmesi kelimeleriyle eşleştirme, tamamlama ve harf düzenleme.',
    cevap: '<strong>1.</strong> 1-c, 2-a, 3-e, 4-d, 5-b (motivation fazladır). <strong>2.</strong> disruption · engagement · remotely · webinar · connectivity · distraction · technical issues. <strong>3.</strong> peer feedback · focus · miscommunication · access · connectivity · screen time.',
  },
  {
    sayfa: 19, tema: 2, konu: 'Classroom Life & Learning: Kavramlar',
    ozet: 'Anlam eşleştirme, görsel eşleştirme ve çevrim içi öğrenme metni.',
    cevap: '<strong>4.</strong> 1-d, 2-c, 3-b, 4-a. <strong>5.</strong> 1-d, 2-b, 3-c (a fazladır). <strong>6.</strong> disruption · focus · miscommunication · collaboration · feedback · virtual · digital platform · connectivity · webinar · motivation.',
  },
  {
    sayfa: 20, tema: 2, konu: 'Classroom Life & Learning: Edilgen Modallar',
    ozet: 'Modal fiillerle edilgen cümle kurma ve diyalog tamamlama.',
    cevap: '<strong>7.</strong> can be managed · may be resolved · could be resolved · must be given · might be encouraged · need to be solved · have to be met. <strong>8.</strong> can be attended · may be accessed · might be streamed · could be resolved.',
  },
  {
    sayfa: 21, tema: 2, konu: 'Classroom Life & Learning: Yetenek ve Fiil Yapıları',
    ozet: 'Be able to seçimi ve verilen kelimelerle cümle kurma.',
    cevap: '<strong>9.</strong> was able to · has been able to · were able to · has been able to · were able to. <strong>10.</strong> I’d rather study at home than go to the library. · I can’t help feeling excited about the new project. · She advised me to take a break after the exam. · I look forward to participating in the webinar tomorrow. · He managed to complete the e-learning course on time. · Do you mind attending the online meeting at 3 pm? · We hope to access the digital platform without technical issues. · I’d rather interact with the online study group than study face-to-face.',
  },
  {
    sayfa: 22, tema: 2, konu: 'Classroom Life & Learning: Okuma',
    ozet: 'Geleneksel ve çevrim içi öğrenmenin artı ve eksilerini anlama.',
    cevap: '<strong>11.</strong> Metindeki kavramlar: distractions, conflicts, participation, motivation, collaboration, webinars, digital platform, technical issues, screen time, coursebooks. <strong>12.</strong> A) Challenges and Advantages of Learning.',
  },
  {
    sayfa: 23, tema: 2, konu: 'Classroom Life & Learning: Okuduğunu Anlama',
    ozet: 'Öğrenme yöntemleri metnine göre doğru-yanlış ve kısa cevaplar.',
    cevap: '<strong>13.</strong> T, F (iki yöntemin de artıları ve eksileri vardır.), T, T, F (ders materyallerine erişim sağlanmalıdır.), T, F (tören sırasında da öğrenme sorumlulukla sürer.). <strong>14.</strong> 1. Distractions and conflicts. 2. Teachers. 3. Limited interaction can make it isolating. 4. To avoid fatigue. 5. The flag-raising ceremony. <strong>15.</strong> Örnek: I prefer in-person lessons because I can ask questions easily. Online lessons are flexible, but long screen time can be tiring. Teachers can use group activities and short breaks.',
    ornek: true,
  },
  {
    sayfa: 24, tema: 2, konu: 'Classroom Life & Learning: Blog Yazısı',
    ozet: 'Çevrim içi ve yüz yüze derslerden oluşan bir okul gününü anlatma.',
    cevap: '<strong>16. Örnek blog yazısı:</strong><br><em>A Balanced School Day</em><br>Today I started with an online English lesson. The teacher shared the coursebook on our digital platform, and we joined a short webinar. I was able to finish the activities, although I needed a break from the screen. In the afternoon, I went to school for a science lesson. We worked in groups, carried out a simple experiment and gave peer feedback. The teacher managed disruptions and encouraged everyone to participate. I’d rather do practical activities with classmates than watch a long video. Both types of lessons can be useful when they are planned well. I felt tired at the end of the day, but I was proud of what I had learned.',
    ornek: true,
  },
  {
    sayfa: 26, tema: 3, konu: 'Personal Life & Well-Being: Kelimeler',
    ozet: 'İyi oluş ve sürdürülebilir moda kelimelerini kullanma.',
    cevap: '<strong>1.</strong> 1-b, 3-d, 4-e, 5-a, 6-c; inner peace eşleştirme dışında kalır. <strong>2.</strong> ethical fashion · slow fashion · self-awareness · eco-friendly · focus · tailoring · conscious consumerism. <strong>3.</strong> positive thinking · emotional resilience · compassionate · fashion · choices · capsule wardrobe.',
  },
  {
    sayfa: 27, tema: 3, konu: 'Personal Life & Well-Being: Kategoriler ve Metin',
    ozet: 'Kavramları iyi oluş/moda başlıklarına ayırma ve boşluk doldurma.',
    cevap: '<strong>4.</strong> İyi oluş: breathing exercises, stress management, emotional resilience, self-care routine, positive thinking. Moda: versatile pieces, fashion, upcycling, fabrics, tailoring. <strong>5.</strong> 1-c, 2-b, 3-a, 4-d (e fazladır). <strong>6.</strong> conscious consumerism · fashion choices · ethical fashion · versatile pieces · capsule wardrobe · fabrics · eco-friendly · trends · style · wardrobe.',
  },
  {
    sayfa: 28, tema: 3, konu: 'Personal Life & Well-Being: Geçmiş Zamanlar',
    ozet: 'Past simple, past progressive ve past perfect yapılarını kullanma.',
    cevap: '<strong>7.</strong> was given · was provided · was relaxing · was breathing · was reflecting · had upcycled · had designed · had been creating · had been investing · did · was focusing · had decided · had watched · been upcycling. <strong>8.</strong> were being introduced · had been designed · were being performed · had been explained · were being practised.',
  },
  {
    sayfa: 29, tema: 3, konu: 'Personal Life & Well-Being: Edilgen Yapılar',
    ozet: 'Edilgen zaman seçimi ve kelime sıralama.',
    cevap: '<strong>9.</strong> was being developed · were being recycled · had been explained · were used · had been practised. <strong>10.</strong> The workshop was organised by the school yesterday. · Digital presentations had been prepared by the team before the meeting. · Group work activities were being completed during the lesson. · Online safety rules had been introduced to the class after the seminar. · The students were practising relaxation techniques while listening to music. · Ethical fashion tips had been shared by the guest speaker after the project. · Sustainable fabrics were being used by the students for the project. · Students were being taught tailoring techniques by the fashion teacher.',
  },
  {
    sayfa: 30, tema: 3, konu: 'Personal Life & Well-Being: Okuma',
    ozet: 'Kişisel bakım ve sürdürülebilir giyimle ilgili metni anlama.',
    cevap: '<strong>11.</strong> Metinde geçen kavramlar: relaxation, breathing exercises, positive thinking, capsule wardrobe, upcycling, tailoring, slow fashion, versatile pieces. <strong>12.</strong> B) Self-Care and Smart Style Tips.',
  },
  {
    sayfa: 31, tema: 3, konu: 'Personal Life & Well-Being: Okuduğunu Anlama',
    ozet: 'İyi oluş ve giyim metnine göre doğru-yanlış ve kısa cevaplar.',
    cevap: '<strong>13.</strong> T, F (farklı parçaları birleştirerek çeşitli kombinler yapılabilir.), T, F (kapsül gardırop seçimi sadeleştirir.), T, F (zamansız parçalar dağınıklığı azaltır.), T, F (slow fashion daha bilinçli ve az tüketimi destekler.). <strong>14.</strong> 1. It makes mixing outfits easier and more sustainable. 2. Regular breathing exercises and reflection. 3. A capsule wardrobe. 4. Old clothes. 5. They are easy to combine and reduce decision stress. 6. It can make life calmer and more mindful. <strong>15.</strong> Örnek: I take short walks and practise deep breathing. A capsule wardrobe helps me choose clothes quickly. Positive thinking helps me cope with challenges.',
    ornek: true,
  },
  {
    sayfa: 32, tema: 3, konu: 'Personal Life & Well-Being: Blog Yazısı',
    ozet: 'Kişisel bakım alışkanlıkları ve bilinçli giyim üzerine yazma.',
    cevap: '<strong>16. Örnek blog yazısı:</strong><br><em>Small Habits, Better Days</em><br>I try to take care of my well-being with simple habits. I go for a short walk after school and practise slow breathing when I feel stressed. These activities help me focus and feel more balanced. I also try to make thoughtful fashion choices. Instead of buying new clothes often, I choose durable items that match what I already own. Last month, I repaired an old jacket and started using it again. I would like to build a small capsule wardrobe with versatile pieces. Looking after myself and choosing clothes responsibly make my daily life calmer. Small changes can be good for both people and the environment.',
    ornek: true,
  },
  {
    sayfa: 34, tema: 4, konu: 'Family Life & Home: Kelimeler',
    ozet: 'Aile ve toplum ilişkileriyle ilgili kelime eşleştirme ve tamamlama.',
    cevap: '<strong>1.</strong> 1-e, 2-c, 3-a, 5-b, 6-d; extended family eşleştirme dışında kalır. <strong>2.</strong> close-knit · harmonious · reassuring · inclusive · memorable · generous.',
  },
  {
    sayfa: 35, tema: 4, konu: 'Family Life & Home: Kelime Çalışması',
    ozet: 'Harfleri düzenleme, resimlerle eşleştirme ve metin tamamlama.',
    cevap: '<strong>3.</strong> reunion · homecoming · participate · generation · volunteer · gather. <strong>4.</strong> 1-d, 2-a, 3-e, 4-c (b fazladır). <strong>5.</strong> gathering · reunite · memorable · volunteer · event · collaborative.',
  },
  {
    sayfa: 36, tema: 4, konu: 'Family Life & Home: Reported Speech',
    ozet: 'Şimdiki zaman bildiren dolaylı anlatım cümlelerini tamamlama.',
    cevap: '<strong>6.</strong> have been working · raises · is trying · are building · provides. <strong>7.</strong> volunteer · cared · encourage.',
  },
  {
    sayfa: 37, tema: 4, konu: 'Family Life & Home: Cümle Yapıları',
    ozet: 'Reported speech seçeneklerini belirleme ve kelimeleri sıralama.',
    cevap: '<strong>8.</strong> are supporting · brings · are encouraging · provides · unite · creates · participate · is building. <strong>9.</strong> Emily says that the community volunteers are providing support for local families. · Liam says that the event brings people together every year. · Olivia tells the organisers that they encourage young people to participate in the projects. · Charlotte says that she is preparing meals for elderly community members. · Oliver says that the gathering creates a happy atmosphere for everyone.',
  },
  {
    sayfa: 38, tema: 4, konu: 'Family Life & Home: Okuma',
    ozet: 'Aile bağları ve mahalle gönüllülüğü metnini anlama.',
    cevap: '<strong>10.</strong> Görsel için örnek: Family members are spending time together and look happy; shared activities help strengthen relationships. <strong>11.</strong> B) How Families and Communities Connect.',
    ornek: true,
  },
  {
    sayfa: 39, tema: 4, konu: 'Family Life & Home: Okuduğunu Anlama',
    ozet: 'Aile ve topluluk metnine göre doğru-yanlış ve kısa cevaplar.',
    cevap: '<strong>12.</strong> T, F (Sarah ailesinin bu hafta sonu topluluk etkinliğine katılacağını söylüyor.), T, F (gönüllüler farklı şekillerde destek sağlar.), T, F (etkinlikler sonraki kuşaklara değer bırakır.). <strong>13.</strong> 1. Sarah. 2. A close-knit family. 3. Family ties. 4. John. 5. Harmonious and inclusive environments. 6. They connect volunteers and help more local families. <strong>14.</strong> Örnek: Families often cook, play games and go for walks together. Spending time together helps people feel supported.',
    ornek: true,
  },
  {
    sayfa: 40, tema: 4, konu: 'Family Life & Home: Kişisel Mektup',
    ozet: 'Bir aile buluşması ve toplumsal etkinlik hakkında mektup yazma.',
    cevap: '<strong>15. Örnek mektup:</strong><br>Dear Alex,<br>Last Saturday, my family had a small reunion at my grandparents’ home. My cousins and I prepared lunch, and everyone shared stories and old photographs. The gathering helped us feel close and created a warm atmosphere. On Sunday, I joined a neighbourhood clean-up with my brother. We collected litter in the park and planted flowers near the playground. Many volunteers took part, and the community leader thanked everyone for helping. I enjoyed both activities because they brought people together. I hope you can visit us next time.<br>Best wishes,<br>Sam',
    ornek: true,
  },
  {
    sayfa: 42, tema: 5, konu: 'Life in the Neighbourhood & City: Kelimeler',
    ozet: 'Kent yaşamı ve şehir hizmetleri kelime çalışmaları.',
    cevap: '<strong>1.</strong> 1-c, 2-b, 3-a, 4-e, 6-d; carbon footprint eşleştirme dışında kalır. <strong>2.</strong> infrastructure · urban renewal · pedestrian zone · waste management · affordable housing · sustainable city · sustainable development. <strong>3.</strong> innovation · electricity · regenerate · equally · efficiently · infrastructure.',
  },
  {
    sayfa: 43, tema: 5, konu: 'Life in the Neighbourhood & City: Şehir Planlaması',
    ozet: 'Şehir kavramlarını eşleştirme, resimleri tanıma ve metin tamamlama.',
    cevap: '<strong>4.</strong> 1-d, 2-c, 3-b, 4-e, 5-a (pedestrian zone fazladır). <strong>5.</strong> 1-d, 2-c, 3-a, 4-b (e fazladır). <strong>6.</strong> urbanisation · sustainable city · infrastructure · urban renewal · affordable housing · public transport · carbon footprint · pedestrian zone · waste management · green spaces.',
  },
  {
    sayfa: 44, tema: 5, konu: 'Life in the Neighbourhood & City: Geçmiş Zamanlar',
    ozet: 'Reported speech, past perfect ve ettirgen yapıları kullanma.',
    cevap: '<strong>7.</strong> had upgraded · had been working · had already optimised · was developing · had completed · had recently considered · had · analysed · had · designed · had been planning · had improved. <strong>8.</strong> renovated · had upgraded · created · expanded · had improved.',
  },
  {
    sayfa: 45, tema: 5, konu: 'Life in the Neighbourhood & City: Reported Speech',
    ozet: 'Geçmişte tamamlanan işler ve ettirgen cümleleri seçme/sıralama.',
    cevap: '<strong>9.</strong> had improved · had been planning · had already upgraded · had been organising · renovated · expanded · reviewed · modernised · evaluated · had already digitised. <strong>10.</strong> The mayor said they had improved the city’s infrastructure the previous year. · Urban planners said they had been planning an urban renewal project. · The director said they had already optimised the public transport system. · The committee stated they had been working on affordable housing for years. · The sustainability officer said they had been integrating renewable-energy solutions into public buildings. · The municipality had the waste-collection system upgraded last year. · The city council had the public-transport routes optimised. · The urban planners had the green-infrastructure design revised by specialists. · The innovation team had the smart-city platform digitised by an external company. · The housing committee had the affordable-housing project evaluated by experts.',
  },
  {
    sayfa: 46, tema: 5, konu: 'Life in the Neighbourhood & City: Okuma',
    ozet: 'Akıllı ve sürdürülebilir şehir tasarımı üzerine metni anlama.',
    cevap: '<strong>11.</strong> Örnek: The city has green spaces, pedestrian areas and modern public transport. Green spaces improve air quality and provide places to relax; technology can make services more efficient. <strong>12.</strong> B) Building a Sustainable and Smart City.',
    ornek: true,
  },
  {
    sayfa: 47, tema: 5, konu: 'Life in the Neighbourhood & City: Okuduğunu Anlama',
    ozet: 'Şehir geliştirme metnine göre doğru-yanlış, kısa cevap ve görüş soruları.',
    cevap: '<strong>13.</strong> T, F (ulaşımı iyileştirmek için optimize edilmiştir.), T, F (eski ticaret bölgesi için planlanmıştır.), T, T. <strong>14.</strong> 1. The city planners. 2. The public-transport system. 3. Urban planners. 4. The old commercial district. 5. Renewable-energy solutions. 6. To support environmentally friendly practices. 7. For years. <strong>15.</strong> Örnek: I would improve public transport to reduce traffic. My city needs more parks because green spaces make neighbourhoods healthier.',
    ornek: true,
  },
  {
    sayfa: 48, tema: 5, konu: 'Life in the Neighbourhood & City: Rapor Yazma',
    ozet: 'Şehirde yapılan ve planlanan iyileştirmeleri raporlama.',
    cevap: '<strong>16. Örnek rapor:</strong><br><em>Improving Our Neighbourhood</em><br>Our city has recently improved several public spaces. The old park was renovated, and new trees and benches were added. The municipality also had the bus routes reviewed by transport experts. This change has made it easier for residents to reach the library and hospital. A pedestrian zone is being planned near the town centre to make walking safer. The city council has also introduced better recycling points to reduce waste. These projects make the neighbourhood cleaner and more accessible. In the future, affordable housing and more green spaces should be developed so that every resident can benefit from the improvements.',
    ornek: true,
  },
  {
    sayfa: 50, tema: 6, konu: 'Life in the World & Culture: Kelimeler',
    ozet: 'Yemek kültürü, gelenekler ve medya kelime çalışmaları.',
    cevap: '<strong>1.</strong> 1-b, 2-c, 4-a, 5-d, 6-e; heritage eşleştirme dışında kalır. <strong>2.</strong> speciality · recipe · media · culture · spice · habit · festival. <strong>3.</strong> prepare · preserve · influence · modify · dish · accessible.',
  },
  {
    sayfa: 51, tema: 6, konu: 'Life in the World & Culture: Yemek Kültürü',
    ozet: 'Kavramları sınıflandırma, resim eşleştirme ve metin tamamlama.',
    cevap: '<strong>4.</strong> Global cuisines: regional, ingredient, dish, authentic, flavour, cuisine. Cultural food habits: festival, tradition, heritage, recipe. <strong>5.</strong> 1-c, 2-d, 3-a, 4-b (e fazladır). <strong>6.</strong> region · authentic · modify · archive · nourishing · dynamic · adopt · cultural.',
  },
  {
    sayfa: 52, tema: 6, konu: 'Life in the World & Culture: Future Perfect',
    ozet: 'Gelecekte tamamlanmış veya sürüyor olacak eylemler.',
    cevap: '<strong>7.</strong> would have shared · will have been preserving · would have prepared · will have experimented · would have influenced · will have been working · would have blended · will have reshaped · would have adapted · will have prepared. <strong>8.</strong> The chef said they would have prepared the dish by noon. · Communities will have been preserving their heritage for decades. · Chefs will have introduced new spices by next year. · The organisers said they would have shared their cultural meals. · Cooks will have been adapting traditional recipes globally for years. · The guide explained they would have blended local ingredients by that time. · Students will have completely researched food traditions by the final week. · The travellers said they would have experimented with exotic cuisines.',
  },
  {
    sayfa: 53, tema: 6, konu: 'Life in the World & Culture: Gelecek Zaman',
    ozet: 'Future perfect ve future perfect continuous ile cümle tamamlama.',
    cevap: '<strong>9.</strong> will have introduced · will have been experimenting · will have preserved · will have revived · will have prepared · will have been adapting · will have adopted · will have reshaped · will have archived · will have been learning. <strong>10.</strong> would have reshaped · would have prepared · would have been preserving · had been experimenting · would have influenced.',
  },
  {
    sayfa: 54, tema: 6, konu: 'Life in the World & Culture: Okuma',
    ozet: 'Teknolojinin yemek kültürüne etkisi üzerine metni anlama.',
    cevap: '<strong>11.</strong> Metindeki kavramlar: digital platforms, recipes, culinary heritage, ingredients, spices, global cuisines, cultural exchange, technology. <strong>12.</strong> B) How Technology Shapes Global Culinary Traditions.',
  },
  {
    sayfa: 55, tema: 6, konu: 'Life in the World & Culture: Okuduğunu Anlama',
    ozet: 'Yemek gelenekleri metnine göre doğru-yanlış ve kısa cevaplar.',
    cevap: '<strong>13.</strong> T, F (daha çeşitli içerikler kullanacaklar.), T, F (daha hızlı etkileyebileceklerini söylüyor.), T, T. <strong>14.</strong> 1. They archive recipes and preserve cooking techniques. 2. They would have influenced food habits faster if they had appeared earlier. 3. They combine traditional spices with modern flavours. 4. They modify dishes while keeping their heritage. 5. Many communities will have been preserving regional cuisines for a long time. 6. Digital tools make recipes and methods easier to access. <strong>15.</strong> Örnek: Technology can help preserve recipes, but traditional cooking should also be practised. I would like to learn a Japanese rice dish. Young people can keep heritage alive by learning from older family members.',
    ornek: true,
  },
  {
    sayfa: 56, tema: 6, konu: 'Life in the World & Culture: Başlık Eşleştirme',
    ozet: 'Geleceğin okul müzesi metnindeki paragrafları başlıklarla eşleştirme.',
    cevap: '<strong>16.</strong> 1-C · 2-B · 3-D · 4-E · 5-A.',
  },
  {
    sayfa: 57, tema: 6, konu: 'Life in the World & Culture: Ziyaretçi Notları',
    ozet: 'Metinden bilgi bulma, kelime eşleştirme ve farklı olanı seçme.',
    cevap: '<strong>17.</strong> 1. The School Museum of the Future. 2. Future Culture Week. 3. It introduced global cuisines and cultural heritage. 4. Holograms. 5. Augmented-reality glasses. 6. Family recipes. 7. Cultural artefacts. 8. Recipes, photographs and interview information. 9. Three years. 10. To make cultural heritage accessible and preserve it with technology. <strong>18.</strong> 1-d, 2-c, 3-e, 4-b, 5 (festival definition absent), 6-a. <strong>19.</strong> cooking methods · interviews · augmented reality glasses · photographs · cuisine · archive.',
  },
  {
    sayfa: 58, tema: 6, konu: 'Life in the World & Culture: Yazma',
    ozet: 'Uluslararası yemek ve kültür festivali hakkında metin yazma.',
    cevap: '<strong>20. Örnek metin:</strong><br><em>Flavours Around the World</em><br>Last weekend, I visited a food festival in my town. Cooks from different countries presented traditional dishes, and visitors could learn about the ingredients and customs behind each meal. I tried a spicy vegetable dish and a sweet dessert made with local fruit. The chefs explained how recipes are passed from one generation to another. A digital archive at the festival showed old family recipes and cooking videos. By next year, the organisers will have collected even more recipes from local families. Cultural festivals are important because they help people understand one another. Sharing food is a friendly way to celebrate different traditions.',
    ornek: true,
  },
  {
    sayfa: 60, tema: 7, konu: 'Life in Nature & Global Problems: Kelimeler',
    ozet: 'Teknoloji, çevre sorunları ve tüketimle ilgili kelime etkinlikleri.',
    cevap: '<strong>1.</strong> 2-b, 3-c, 4-e, 5-d, 6-a; treatment eşleştirme dışında kalır. <strong>2.</strong> application · benefit · device · privacy · resources · pollution · development. <strong>3.</strong> patient · robot · technology · consumption · data · waste.',
  },
  {
    sayfa: 61, tema: 7, konu: 'Life in Nature & Global Problems: Teknoloji',
    ozet: 'Kelimeleri başlıklara ayırma, resim eşleştirme ve robot metni.',
    cevap: '<strong>4.</strong> Teknoloji: application, development, robot, technology, innovation. Tüketim/çevre: consumption, resources, environment, pollution, waste. <strong>5.</strong> 1-e, 2-a, 3-b, 4-d (c fazladır). <strong>6.</strong> device · robot · environmentally · implement · impatient · consumption.',
  },
  {
    sayfa: 62, tema: 7, konu: 'Life in Nature & Global Problems: Modallar',
    ozet: 'Geçmişe yönelik olasılık, gereklilik ve pişmanlık bildiren yapılar.',
    cevap: '<strong>7.</strong> could have assembled · should have been installed · could have been fixed · should have guided · must have been recorded · should have been followed · would have benefited · needn’t have checked. <strong>8.</strong> The teacher explained that the robot should have been installed in all classrooms last year. · Technicians think the assignment could have been completed quickly by the assistant robot. · Observers reported that the students must have been guided safely by the demonstration robot. · Experts reported that all laboratory measurements must have been recorded accurately by the robot. · Teachers said that the digital protocols should have been followed before using the devices. · They said students needn’t have checked the results manually because the robot did it automatically.',
  },
  {
    sayfa: 63, tema: 7, konu: 'Life in Nature & Global Problems: Geçmiş Modalları',
    ozet: 'Modal yapılarını diyalog ve cümlelerde tamamlama.',
    cevap: '<strong>9.</strong> must have implemented · could have detected · needn’t have processed · would have benefited · should use · has developed. <strong>10.</strong> could have been developed · should have been implemented · could have been detected · would have benefited · should have been applied · must have treated.',
  },
  {
    sayfa: 64, tema: 7, konu: 'Life in Nature & Global Problems: Okuma',
    ozet: 'Teknolojiyi sorumlu kullanma ve çevreyi koruma metni.',
    cevap: '<strong>11.</strong> Metindeki kavramlar: robots, devices, software, environmental projects, waste, data, eco-friendly devices, consumption, sustainable materials. <strong>12.</strong> B) Using Technology Responsibly to Help People and Nature.',
  },
  {
    sayfa: 65, tema: 7, konu: 'Life in Nature & Global Problems: Okuduğunu Anlama',
    ozet: 'Sorumlu teknoloji kullanımı metnine göre doğru-yanlış ve kısa cevaplar.',
    cevap: '<strong>13.</strong> T, F (robotlar öğretmenlerin yerini almıyor.), T, F (çevre sorunlarına dikkat çekiliyor.), T, T, T. <strong>14.</strong> 1. To help people and nature while reducing environmental harm. 2. Students and teachers. 3. Waste, pollution and excessive consumption. 4. Use devices carefully and choose sustainable materials. <strong>15.</strong> Örnek: A robot can help me organise homework. We can repair devices and recycle old electronics. I would invent a robot that sorts rubbish safely.',
    ornek: true,
  },
  {
    sayfa: 66, tema: 7, konu: 'Life in Nature & Global Problems: Akıllı Şehir',
    ozet: 'Riverdale projesiyle ilgili çoktan seçmeli okuduğunu anlama.',
    cevap: '<strong>17.</strong> 1-b · 2-c · 3-b · 4-a · 5-b.',
  },
  {
    sayfa: 67, tema: 7, konu: 'Life in Nature & Global Problems: Metin Çalışması',
    ozet: 'Akıllı şehir metnine göre doğru-yanlış, kelime eşleştirme ve görüşler.',
    cevap: '<strong>18.</strong> T, T, F (plastik tüketiminin azaltılması gerektiği belirtiliyor.), T, F (değişimlerden memnunlar.). <strong>19.</strong> 1-b, 2-a, 3-c, 4-d (resource tanımı fazladır), 5-e. <strong>20.</strong> Örnek: My city has traffic and air pollution. More recycling points could help. The government should support public transport, and students can reduce waste at school.',
    ornek: true,
  },
  {
    sayfa: 68, tema: 7, konu: 'Life in Nature & Global Problems: Deneme',
    ozet: 'Okulda veya evde yardımcı olabilecek bir robot hakkında yazma.',
    cevap: '<strong>21. Örnek metin:</strong><br><em>My Helpful Robot</em><br>I would like to have a small robot called EcoMate at home. It could remind me about homework, help me organise my books and explain difficult science topics. It would also sort paper, plastic and metal into separate recycling boxes. If I left a light on, EcoMate could remind me to switch it off and save energy. The robot would be useful, but people would still need to make important decisions themselves. Technology can make daily tasks easier when it is used responsibly. I think EcoMate would help my family save time and reduce waste at the same time.',
    ornek: true,
  },
  {
    sayfa: 70, tema: 8, konu: 'Life in the Universe & The Future: Kelimeler',
    ozet: 'Uzay keşfi ve gelecek planlarıyla ilgili kelime etkinlikleri.',
    cevap: '<strong>1.</strong> 1-e, 2-a, 3-c, 4-d, 6-b; sustainability eşleştirme dışında kalır. <strong>2.</strong> telescopes · exploring · colonised · space missions · colonise · breakthroughs. <strong>3.</strong> challenges · opportunities · global change · the Milky Way · interstellar · space travel.',
  },
  {
    sayfa: 71, tema: 8, konu: 'Life in the Universe & The Future: Uzay',
    ozet: 'Kavramları sınıflandırma, görsel eşleştirme ve metin tamamlama.',
    cevap: '<strong>4.</strong> Uzay keşfi: habitable planets, space station, black holes, the Moon, orbit. Gelecek planları: ambitions, innovation, progress, advancements, global change. <strong>5.</strong> 1-c, 2-a, 3-e, 4-d (b fazladır). <strong>6.</strong> telescopes · habitable planets · discovered · innovation · travelling · space station · develop · interstellar · research.',
  },
  {
    sayfa: 72, tema: 8, konu: 'Life in the Universe & The Future: Koşul Cümleleri',
    ozet: 'Wish ve third conditional yapılarıyla diyalog/cümle tamamlama.',
    cevap: '<strong>7.</strong> had explored · had received · would have launched · were · had travelled · had overcome. <strong>8.</strong> had survived · were · had invested · were · had investigated · had reached.',
  },
  {
    sayfa: 73, tema: 8, konu: 'Life in the Universe & The Future: Wish Clauses',
    ozet: 'Koşul cümlelerini özgün biçimde tamamlama ve kelime sıralama.',
    cevap: '<strong>9. Örnekler.</strong> 1. they would have launched a new probe. 2. were clear and full of stars. 3. we could learn more about distant worlds. 4. the mission would have continued safely. 5. scientists could study the planet more easily. 6. the journey would take less time. 7. they would have discovered the signal earlier. 8. people could live healthier lives. <strong>10.</strong> I wish there were more successful space missions around the world. · If astronauts had gone near a black hole, they would have experienced strong gravity. · If the space agency had received more funding, they would have launched a new space probe last year. · I wish our homes on future planets were beautiful and safe. · If scientists had discovered more exoplanets last year, they would have shared the results. · If only astronauts had more advanced technology, they could explore further planets. · The new space probe would have been launched if more funding had been received. · Long-term space colonisation would have been possible if advanced technology had been ready.',
    ornek: true,
  },
  {
    sayfa: 74, tema: 8, konu: 'Life in the Universe & The Future: Okuma',
    ozet: 'Uzay araştırmaları ve gelecek hedefleri metnini anlama.',
    cevap: '<strong>11.</strong> Metindeki kavramlar: stars, planets, galaxies, telescopes, exoplanets, Mars, the Moon, space missions, astronomy. <strong>12.</strong> A) Our Future Plans for Exploring the Universe.',
  },
  {
    sayfa: 75, tema: 8, konu: 'Life in the Universe & The Future: Okuduğunu Anlama',
    ozet: 'Uzay ve gelecek metnine göre doğru-yanlış, kısa cevap ve görüşler.',
    cevap: '<strong>13.</strong> T, F (insanların Mars’ı kolonileştirdiği söylenmiyor.), T, T, F (daha çok fırsat isteniyor.), T, T. <strong>14.</strong> 1. Advanced telescopes. 2. Potentially habitable planets. 3. Mars and the Moon. 4. So more people can study astronomy. 5. Young people. 6. By travelling to distant galaxies. <strong>15.</strong> Örnek: I would visit Mars because I want to see its landscape. Humans may explore other planets, but it will require safe technology. I would like to see faster spacecraft.',
    ornek: true,
  },
  {
    sayfa: 76, tema: 8, konu: 'Life in the Universe & The Future: Gelecek Şehri',
    ozet: 'Gelecek şehri metnini anlama ve kelimeleri eşleştirme.',
    cevap: '<strong>16.</strong> A) A future city and innovative technology. <strong>17.</strong> 1. A City of Tomorrow model. 2. At the Future City Exhibition next week. 3. They reduce energy use. 4. They generate electricity and help reduce environmental problems. <strong>18.</strong> 1-c, 2-e, 3-d, 4-b, 5-a (solar fazladır). <strong>19.</strong> Örnek: The ideas are useful because they could reduce pollution. I would add safe cycle paths and reliable public transport to a future city.',
    ornek: true,
  },
  {
    sayfa: 77, tema: 8, konu: 'Life in the Universe & The Future: Mektup',
    ozet: 'Bir uzay ajansına gelecek görevleriyle ilgili umut ve kaygıları yazma.',
    cevap: '<strong>20. Örnek mektup:</strong><br>Dear Sir/Madam,<br>I am writing to share my hopes for future space missions. I hope scientists will continue searching for habitable planets and studying the Moon and Mars. More international cooperation could make research safer and more successful. If earlier missions had received more funding, some discoveries might have happened sooner. I am also concerned about the safety of astronauts and the effect of space activity on the environment. Please continue developing reliable telescopes, spacecraft and life-support systems. I believe space exploration can help us understand the universe and inspire young people to study science.<br>Yours faithfully,<br>Alex',
    ornek: true,
  },
];

export const ingilizce8CalismaSayfalari: CevapSayfasi[] = veriler.map((v) => ({
  slug: `sayfa-${v.sayfa}`,
  sayfalar: [v.sayfa],
  guncelleme: G,
  konu: v.konu,
  giris: `8. sınıf İngilizce (ÇYDEM) çalışma kitabının ${v.sayfa}. sayfasındaki etkinliklerin cevapları.`,
  etkinlikler: [{
    tur: `Theme ${v.tema}`,
    baslik: v.konu,
    sayfa: v.sayfa,
    sorular: [{
      no: 'Etkinlikler',
      soru: v.ozet,
      cevap: v.cevap,
      ...(v.ornek ? { ornekCevap: true } : {}),
    }],
  }],
}));
