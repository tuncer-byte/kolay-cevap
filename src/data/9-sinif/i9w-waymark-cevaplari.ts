import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const cevapSayfasi = (tema: number, konu: string, cevap: string): CevapSayfasi => {
  const ilk = 9 + (tema - 1) * 6;
  const sayfalar = Array.from({ length: 6 }, (_, index) => ilk + index);
  return {
    slug: `sayfa-${ilk}-${ilk + 5}`,
    sayfalar,
    guncelleme: G,
    konu,
    giris: `9. sınıf Waymark İngilizce çalışma kitabı ${konu} cevapları. Ses kayıtlarına bağlı etkinlikler ayrıca belirtilmiştir.`,
    etkinlikler: [{
      tur: 'Çalışma kitabı cevapları',
      baslik: konu,
      sayfa: ilk,
      sorular: [{
        no: 'Etkinlikler',
        soru: konu,
        cevap,
        ornekCevap: true,
      }],
    }],
  };
};

export const ingilizce9WaymarkCalismaTemalari: CevapSayfasi[][] = [
  [
    cevapSayfasi(
      1,
      'Theme 1: School Life',
      '<strong>9–10. sayfalar.</strong> Dinleme etkinlikleri 1.1–1.2 ses kayıtlarına bağlıdır. Fotoğraf eşleştirmesi: 1-Lefkoşa, 2-Girne, 3-Gazimağusa. ' +
        '<strong>11. sayfa.</strong> 1) is, 2) is, 3) is, 4) are, 5) can, 6) can, 7) is, 8) can, 9) is, 10) is, 11) is, 12) can, 13) can, 14) are, 15) is, 16) can. ' +
        'f) 1-A, 2-C, 3-D, 4-B. g) 1-Japan is famous for its blossom season. 2-Can I visit Big Ben? 3-My brother cannot speak English. 4-The beaches in Thailand are very beautiful. 5-Can tourists explore the rainforests in Brazil? ' +
        '<strong>12–13. sayfalar.</strong> Fotoğraflar: 1-Tokyo, 2-Kyoto, 3-Edinburgh. i) Countries: Japan, Scotland. Places: Tokyo National Museum, Royal Mile, ancient ruins. Museum: paintings, sculptures, historical objects. j) T, T, F, T, NM, F, T, NM. k) C, E, B, A, D sırası. l) 1-art museum, 2-famous landmarks, 3-ancient ruins, 4-adventure. m) Across: 4-tower, 6-palace, 7-square, 8-sightseeing. Down: 1-castle, 2-historical site, 3-location, 5-journey. ' +
        '<strong>14. sayfa.</strong> n) 1-e, 2-c, 3-d, 4-b, 5-f, 6-g (a fazla). Pie chart: Norway %24, Türkiye %22, Japan %20, South Korea %15, Peru %10, Chile %9. Örnek: <em>Norway is the most popular choice. Students may like its beautiful nature and historical places. Türkiye is also popular because it has many historical attractions and delicious local food.</em>',
    ),
  ],
  [
    cevapSayfasi(
      2,
      'Theme 2: Classroom Life',
      '<strong>15–16. sayfalar.</strong> Dinleme ve telaffuz yanıtları 2.1–2.2 ses kayıtlarına bağlıdır. ' +
        '<strong>17. sayfa.</strong> e) 1-get up, 2-starts, 3-get dressed, 4-don’t catch, 5-walk, 6-doesn’t take, 7-insist, 8-want. f) 1-When does Alice take English classes? 2-When do you usually help your little brother with his homework? 3-How long does your father drive to work every day? 4-How often does Aslı meet her friends at a café? g) 1-They cook together at home every day. 2-They go shopping at the bazaar at weekends. 3-Students usually work together in the classroom. 4-She walks home on weekdays. ' +
        '<strong>18–19. sayfalar.</strong> h) 1-Bora, 2-Bartu, 3-Bora, 4-Bartu. i) Bora: sabah yatağını toplar ve duş alır; e-postalarını kontrol eder; okula yürür; hızlı not alır; teneffüste arkadaşlarıyla konuşur; okuldan sonra dinlenir; ev işlerine yardım eder ve futbol oynar. Bartu: sabah yüzünü yıkar; telefonunu şarj eder; otobüse biner; öğretmeni dikkatle dinler; teneffüste kitap okur; ödevini hemen yapar; film/belgesel izler ve babasıyla alışverişe gider. j) 1-D, 2-A, 3-C, 4-B. k) 1-make my bed, 2-take the bus, 3-listen to my teacher, 4-relax, 5-go to bed early. l) Across: 4-participate, 5-learn, 7-slowly, 8-seldom. Down: 1-occasionally, 2-attend, 3-repeat, 6-never. ' +
        '<strong>20. sayfa.</strong> m) 1-hit the books, 2-learn it by heart, 3-call it a day, 4-bright and early (e fazla). n–o) Kişisel cevap; örnek: <em>I get up bright and early on exam days. I review my notes, study with a friend, and learn important facts by heart. When I feel tired, I call it a day and get enough sleep.</em>',
    ),
  ],
  [
    cevapSayfasi(
      3,
      'Theme 3: Personal Life: Physical Appearance & Personality',
      '<strong>21–22. sayfalar.</strong> Fotoğrafları betimleme kişisel yanıttır; dinleme etkinlikleri 3.1–3.2 ses kayıtlarına bağlıdır. ' +
        '<strong>23. sayfa.</strong> g) 1-too big, 2-not warm enough, 3-not too thick, 4-comfortable enough. 2) 1-too short, 2-not stylish enough, 3-too curly, 4-thick enough. 3) 1-too full, 2-not big enough, 3-light enough. 4) 1-too small, 2-too big, 3-spacious enough, 4-strong enough, 5-not too expensive. h) Ali: 1-too quickly, 2-clear enough, 3-confident enough. Hugo: 4-quick enough, 5-slippery. Priya: 6-expressive enough, 7-too quiet. ' +
        '<strong>24–25. sayfalar.</strong> j) Başlık 1. k) 1-hair shape, 2-body weight, 3-skin colour, 5-personality. l) 1-generous, 2-quiet, 3-confident, 4-smart, 5-shy, 6-generous. m) Kelime aramasındaki sözcüklerin tamamı verilen listededir. n) Ana fikir: görünüşten çok yetenek ve kişilik başarıyı belirler. Metin soruları: 1-Generosity, kindness and support for others. 2-He is short, has pale skin and messy brown hair. 3-He donates money to schools and helps students in need. 4-Polite and generous. ' +
        '<strong>26. sayfa.</strong> o) 1-a, 2-b, 3-d (c fazla). p) 1-b, 2-d, 3-a, 4-c. q–r) Kişisel cevap; örnek: <em>She is tall and slim. She has long, wavy hair and brown eyes. She seems friendly and cheerful.</em>',
    ),
  ],
  [
    cevapSayfasi(
      4,
      'Theme 4: Family Life',
      '<strong>27–28. sayfalar.</strong> Dinleme ve telaffuz etkinlikleri 4.1–4.2 ses kayıtlarına bağlıdır. ' +
        '<strong>29. sayfa.</strong> e) 1-at, 2-at, 3-in, 4-at, 5-at, 6-at, 7-in, 8-on, 9-in, 10-at, 11-in. f) 1-at, 2-at / at, 3-on, 4-on, 5-in, 6-on, 7-on, 8-in. g) Örnek: 1-in a laboratory, 2-in court, 3-at a photography studio, 4-at a clinic, 5-at home. ' +
        '<strong>30–31. sayfalar.</strong> h) 1-News Media: reporter, 2-Vivid Bank: bank employee, 3-Language Learning: software developer, 4-Local Textile: marketing/business manager. i) 2. j) 1-A reporter. 2-Millions of users who want to learn foreign languages. 3-Through meaningful conversations. 4-To expand its global marketing. 5) Kişisel cevap. k) 1-bank, 2-report, 3-manage, 4-news agency, 5-serve, 6-software, 7-develop. l) Across: 3-lawyer, 6-accountant, 9-psychologist, 10-bank clerk. Down: 1-scientist, 2-pharmacist, 4-journalist, 5-entrepreneur, 7-photographer, 8-architect. ' +
        '<strong>32. sayfa.</strong> m) 1-he’s responsible for, 2-she’s in charge of, 3-she made it (a fazla). n) Kişisel yazma etkinliği; örnek: <em>A journalist works at a news agency and reports on events. A pharmacist works at a pharmacy and prepares or sells medicine. Both jobs require communication skills.</em>',
    ),
  ],
  [
    cevapSayfasi(
      5,
      'Theme 5: Life in the House & Neighbourhood',
      '<strong>33–34. sayfalar.</strong> Dinleme ve telaffuz etkinlikleri 5.1–5.3 ses kayıtlarına bağlıdır. ' +
        '<strong>35. sayfa.</strong> f) 1-live, 2-has, 3-make, 4-have, 5-watches, 6-prepares, 7-wash, 8-am relaxing, 9-am reading, 10-isn’t staying, 11-are tidying up, 12-is playing, 13-don’t like, 14-clean, 15-feels. g) 1-B, 2-A, 3-D, 4-C. h) 1-He lives with his parents in a terraced house. 2-Pier and Clara are painting their new house. 3-My sister is playing with her toys in the garden. 4-The cat is sleeping on its bed, not in its basket. 5-I always make my bed when I wake up. ' +
        '<strong>36. sayfa.</strong> i) 3. j) 1-hanok, 2-yurt, 3-mudhif. k) T, F, T, F, NM, T. l) 1-Kazakhstan and Kyrgyzstan. 2-Around a low table in the centre of the room. 3-Wood and stone. 4-Its reeds, mud, and shape help it stay cool. m) 1-carpet, 2-cushions, 3-terrace, 4-cupboard, 5-hall. ' +
        '<strong>37–38. sayfalar.</strong> n) 1-shower, 2-oven, 3-curtain, 4-dishwasher, 5-freezer, 6-bathtub, 7-cooker, 8-pillow, 9-wardrobe. Gizli sözcük: HOUSEHOLD. o) 1-d, 2-b, 3-a, 4-c (e fazla). p) Fotoğrafa göre oda, mobilyalar ve yapılabilecek etkinlikler anlatılır.',
    ),
  ],
  [
    cevapSayfasi(
      6,
      'Theme 6: Life in the City & Country',
      '<strong>39–40. sayfalar.</strong> Dinleme ve telaffuz etkinlikleri 6.1–6.2 ses kayıtlarına bağlıdır. ' +
        '<strong>41. sayfa.</strong> e) 1-celebrate, 2-visit, 3-are gathering, 4-are preparing, 5-buy, 6-aren’t doing, 7-doesn’t love, 8-is planning, 9-am wondering. f) 1-Aslı is planning a trip to Amasya to attend the local food festival. 2-Daisy has enough time to prepare her project for next week. 3-Why do people put so much importance on local events in their city? 4-Henry and Alice are not preparing a meal in the kitchen now. 5-Why is Dad wearing something so elegant? Is he going to an official meeting? g) Fotoğraflar için örnekler: 1-They are having dinner together. 2-She is working on her laptop. 3-He is helping a child with a project. 4-They are talking about plants in a greenhouse. ' +
        '<strong>42–43. sayfalar.</strong> h) 4. i) 1-D, 2-A, 3-fazla, 4-C, 5-E, 6-B. j) NM, T, F, T, F. k) 1-Five days. 2-They clean and decorate their homes, make rangoli, place oil lamps, and hang lanterns. 3-Curry, kheer, Nan Khatai, and mango smoothies. 4-Families share food and gifts, pray, visit relatives, and enjoy fireworks, music, and dancing. 5-They set positive goals for the future. l) 1-creamy, aromatic; 2-spicy, tender; 3-fresh, juicy, refreshing. m) Fotoğraflar: Across 3-salad, 5-stew, 6-pineapple, 7-tacos, 8-mushrooms; Down 1-steak, 2-falafel, 4-corn, 6-pasta. ' +
        '<strong>44. sayfa.</strong> n) 1-c, 2-b, 3-a (d fazla). o) 1-d, 2-b, 3-a, 4-c. p) Örnek: <em>The food festival is lively. The curry tastes amazing, and the chefs are good at cooking. I’m full, but I can’t stop eating!</em>',
    ),
  ],
  [
    cevapSayfasi(
      7,
      'Theme 7: Life in the World & Nature',
      '<strong>45–46. sayfalar.</strong> Görsel eşleştirme a) 1-c (upcycle), 2-a (recycle), 3-d (reducing consumption); b–f) Dinleme ve telaffuz etkinlikleri 7.1–7.3 ses kayıtlarına bağlıdır. ' +
        '<strong>47. sayfa.</strong> g) 1-Was, was, were, Was, weren’t, was. 2-was, Were, were, wasn’t, Was, were, weren’t. 3-was, Was, were, Were, weren’t. 4-was, was, Were, were, weren’t, Was, was, was. h) 1-usually live, 2-need, 3-destroy, 4-should reduce, 5-should not leave, 6-harms, 7-should plant, 8-What should we do, 9-should report, 10-should not think. ' +
        '<strong>48–49. sayfalar.</strong> i) 3. j) Giant panda; habitat: cool, rainy woodlands and bamboo forests in China; risk factors: habitat loss, illegal hunting, disease, and lack of food; protection: breeding centres and shelters, planting bamboo, cleaning polluted areas, donations, and support. k) 1-habitat loss, 2-shelter, 3-hunt, 4-forest, 5-wildlife, 6-survive, 7-donate. l) 1-B, 2-A, 3-C, 4-D. m) Across: 4-grassland, 6-overfishing, 7-reduce, 8-hide. Down: 1-rainforest, 2-volunteer, 3-prevent, 5-disease. ' +
        '<strong>50. sayfa.</strong> n) 1-d, 2-b, 3-e, 4-c (a fazla). o–p) Araştırma ve diyalog kişisel etkinliklerdir; örnek çözüm: <em>Reason: habitat loss. Solution: protect forests and plant trees. Reason: illegal hunting. Solution: enforce wildlife laws and report hunters.</em>',
    ),
  ],
  [
    cevapSayfasi(
      8,
      'Theme 8: Life in the Universe & Future',
      '<strong>51–52. sayfalar.</strong> Dinleme ve telaffuz etkinlikleri 8.1–8.2 ses kayıtlarına bağlıdır. ' +
        '<strong>53. sayfa.</strong> f) 1-will change, 2-don’t use, 3-won’t need, 4-do, 5-will use, 6-will remove, 7-will be, 8-will adopt, 9-don’t trust, 10-won’t stop, 11-will help, 12-won’t replace, 13-won’t read, 14-will be, 15-will bring. g) 1-Will the whole world speak one language? 2-People will work from home in the future. 3-Will artificial intelligence replace some jobs by 2050? 4-I think scientists will discover five new planets in the next years. 5-Will renewable energy sources take the place of fossil fuels? 6-Will humans travel to other galaxies with advanced spaceships in 2100? h) Kişisel tahminler. ' +
        '<strong>54–55. sayfalar.</strong> i) Film yapımında teknolojinin gelişimi. j) 1. k) 1-crew, 2-artificial intelligence, 3-technological, 4-explore, 5-director, 6-virtual reality, 7-actor. m) Across: 2-cartoon, 6-documentary, 7-thriller, 8-musical. Down: 1-detective, 3-comedy, 4-historical, 5-horror. ' +
        '<strong>56. sayfa.</strong> n) 1-c, 2-a, 3-d (b fazla). o) Kişisel yazma etkinliği; örnek: <em>In the future, people will watch films with VR headsets at home. They will feel as if they are inside the story. This technology may be expensive at first, but people will be able to watch together online.</em>',
    ),
  ],
];
