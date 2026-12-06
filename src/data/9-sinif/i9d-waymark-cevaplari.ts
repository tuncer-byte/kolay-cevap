import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (sayfalar: number[], konu: string, cevap: string): CevapSayfasi => ({
  slug: `sayfa-${sayfalar[0]}-${sayfalar[sayfalar.length - 1]}`,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `9. sınıf Waymark İngilizce ders kitabı ${konu} cevapları. Ses kayıtlarına bağlı etkinlikler ayrıca belirtilmiştir.`,
  etkinlikler: [{
    tur: 'Ders kitabı cevapları',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Etkinlikler',
      soru: konu,
      cevap,
      ornekCevap: true,
    }],
  }],
});

export const ingilizce9WaymarkDersTemalari: CevapSayfasi[][][] = [
  [
    [
      olustur(
        [23, 24, 25, 26, 27, 28, 29],
        'Theme 1: School Life',
        '<strong>23–27. sayfalar.</strong> Tanışma, ülke tanıtımı ve fotoğraf etkinlikleri kişisel/ikili çalışmadır. Digital Story 1 ve Audio 1.1–1.4 etkinlikleri ses-görüntü kayıtlarına bağlıdır. ' +
          '<strong>28. sayfa.</strong> Nora metninin başlığı 2-A Journey Across Countries. Ziyaret ettiği şehirler: 1-Santiago, 2-Lima, 4-Baku, 7-Astana, 8-Bangkok. g) 1-Spanish, 2-sightseeing, 3-Chilean, 4-local food, 5-Azerbaijan, 6-Uzbekistan, 7-Turkmenistan, 8-Kazakhstan, 9-Kyrgyzstan, 10-Thailand, 11-towers. ' +
          '<strong>29. sayfa.</strong> h) Örnek: Nora travels to learn about new cultures and places. She may not name her next destination to keep her audience curious. i–j) Kişisel konuşma/yazma etkinlikleri.',
      ),
    ],
    [
      olustur(
        [30, 31, 32, 33, 34, 35, 36],
        'Theme 1: School Life',
        '<strong>30. sayfa.</strong> b) Azerbaijan; capital city: Baku; nationality: Azerbaijani. d) 1-Unique culture, rich history, and unexplored places. 2-Baku has UNESCO sites, arts, historical architecture, and modern skyscrapers. 3-The Silk Road connected trade and cultures and influenced local cuisine. “Can” is used for ability, possibility, and opportunity; “She is my close friend.” ' +
          '<strong>31. sayfa.</strong> i) 1-am, 2-can help, 3-can eat, 4-cannot play, 5-cannot place, 6-can shop, 7-cannot touch, 8-are, 9-is. (Context: be careful not to invade personal space.) ' +
          '<strong>32–33. sayfalar.</strong> Chile reading: A-location, B-geographical/climatic features, C-natural attractions, D-Santiago and activities, E-language and people. f) Chile is near Argentina, Peru, and Bolivia; its length and geography create contrasting climates; Torres del Paine has lakes, rivers, forests, and glaciers; people can ski in the Andes and surf in the Pacific on the same day; Chileans have European and Indigenous heritage, especially Mapuche. ' +
          '<strong>34. sayfa.</strong> Cybersecurity text: b-4. c) T, NM, NM, T. d) 1-It lets people work, study, shop, and manage tasks online. 2-Cyberattacks, data theft, and damage to computer systems. 3-Students gain practical experience and work with professionals. ' +
          '<strong>35–36. sayfalar.</strong> Consolidation listening is Audio 1.5 dependent. Video, presentation, and self-reflection tasks are open-ended.',
      ),
    ],
  ],
  [
    [
      olustur(
        [37, 38, 39, 40, 41, 42, 43],
        'Theme 2: Classroom Life',
        '<strong>37–40. sayfalar.</strong> Günlük rutinleri anlatma kişisel yanıttır. Digital Story 2 etkinlikleri kayda bağlıdır. e) Ceren’in planı: She wakes up at 7 a.m.; school starts at 9 a.m.; she watches TV at 5 p.m.; she does homework at 6 p.m.; she reads books at 9 p.m. ' +
          '<strong>42. sayfa.</strong> c) 1-check, 2-walk, 3-take, 4-join/participate, 5-change. d) Uygun örnekler: get dressed–put on clothes; carefully–neatly; attend activities–participate; return home–come back; have a bath–wash; do a task–complete an activity. Karşıt örnekler: have a lie-in/get up early; slowly/quickly; leave home/return home; wake up/go to bed; begin/end. f) plan: in the class; participate: in coffee; make: sports; leave: a cake (uyumsuz eşleşmeler). ' +
          '<strong>43. sayfa.</strong> g) 1-early, 2-quickly, 3-the rest of my day, 4-spontaneously, 5-early. h) Verbs: have, comb, make, clean. Adverbs: occasionally, carefully, slowly, rarely. Time expressions: Sundays, at weekends, every day, in the mornings. i) Örnek: She wakes up at 7.30, rarely walks to school, never watches TV series, goes swimming at weekends, participates in school activities, never goes shopping, and occasionally goes to the park.',
      ),
    ],
    [
      olustur(
        [44, 45, 46, 47, 48, 49, 50],
        'Theme 2: Classroom Life',
        '<strong>44. sayfa.</strong> b) 2-A Week in My Life. c) 7.30 a.m.-leaves home; 8 a.m.-school starts; 7 p.m.-has dinner; 10.30 p.m.-goes to bed. d) T, F, T, T, F, T. e) 1-His father leaves early for work. 2-Ten minutes. 3-Mathematics, because he likes solving problems. 4-On Saturdays, his father plans a fun activity. ' +
          '<strong>45. sayfa.</strong> Let’s Discover: habits and routines (a, c); matches: 1-habit, 2-scheduled fact, 3-habit, 4-routine. j) School starts at 8 a.m., and we always begin the day with music. The lesson does not consist just of theory; it involves class performances. My best friend usually forgets her books but always remembers her pencil case. She does not share her snacks. Sometimes Lily joins me, but she does not like going to the store. What do you usually do after school? Do you have a best friend like Lily? ' +
          '<strong>46–47. sayfalar.</strong> Reading b) 3. c) 6-Career plans. f) 1-He goes to cram school to prepare for university entrance exams. 2-She cycles to school and goes outside during breaks. 3-She joins a photography club. Writing/speaking tasks are open-ended. ' +
          '<strong>48. sayfa.</strong> Digital education text: b) 2-Interactive whiteboards; 2-Digital Transformation in Education; 3-Students and teachers. c) 2, 3, 6, 7, 8. d) Open-ended example: <em>I suggest adding a progress dashboard so students can see which subjects need more practice.</em> ' +
          '<strong>49–50. sayfalar.</strong> Consolidation audio and video tasks depend on the recordings; self-reflection is personal.',
      ),
    ],
  ],
  [
    [
      olustur(
        [51, 52, 53, 54, 55, 56, 57],
        'Theme 3: Personal Life: Physical Appearance & Personality',
        '<strong>51–53. sayfalar.</strong> Digital Story 3 and Audio 3.1–3.3 are recording-dependent. ' +
          '<strong>54–55. sayfalar.</strong> e) 1-C, 2-A, 3-B, 4-A. b) Film 1 uses the title “Success Through Character, Talent, and Actions.” Topics mentioned: hair shape, body weight, skin colour, personality. Sentence completions: Sandra is generous; Stefan is quiet and shy; Diallo is confident and generous. Text questions: Sandra stands out for her generosity and charity work; Stefan does not fit the usual celebrity image because of his appearance and shyness; Diallo supports schools and students; he is polite and generous. ' +
          '<strong>56. sayfa.</strong> a) 1-brunette, 2-curly, 3-fair, 4-straight, 5-plump, 6-well-built. “Faces Behind the Fair” table: Mr Johnson—middle-aged, tan skin; Sophie—medium-height, pale skin; Liam—straight black hair; Olivia—kind, gentle, peaceful; Ms Lee—serious-looking, friendly, generous. j) Synonyms: calm-peaceful, smart-clever, polite-kind. Antonyms: cheerful-moody, tan-fair, rude-polite. ' +
          '<strong>57. sayfa.</strong> Twin text title 4-The Opposite Twins: Sophie and Sam. Sophie is outgoing, confident, brave, and sometimes careless; Sam has tan skin from outdoor sports. They differ in height, hair, confidence, and sociability but have a close, supportive relationship.',
      ),
    ],
    [
      olustur(
        [58, 59, 60, 61, 62, 63, 64],
        'Theme 3: Personal Life: Physical Appearance & Personality',
        '<strong>58–59. sayfalar.</strong> Let’s Discover: too expresses an excessive degree; enough expresses a sufficient amount. Matching: 1-too, 2-enough, 3-too, 4-enough, 5-too, 6-enough. g) 1-too, 2-enough, 3-too, 4-enough, 5-too, 6-enough. h) 1-The bags are too heavy to carry all day. They are not light enough to carry all day. 2-The film is too long to finish tonight. It is not short enough to finish tonight. 3-The soup is too hot to eat. It is not cool enough to eat. ' +
          '<strong>60–61. sayfalar.</strong> Pet text title: 2-Derek talks about his pets and their lives. d) Fluffy: female cat, plump, white fur, green eyes, clever/calm/quiet, likes sleeping. Bella: female cat, well-built, dark skin, black fur, hazel eyes, playful/outgoing, chases toys. Rex: male dog, big/strong, brown straight fur and eyes, friendly/funny/gentle. f) 1-B, 2-A, 3-D. ' +
          '<strong>62. sayfa.</strong> Atatürk text: topic not mentioned 4. 1-UNESCO and the UN honoured his contributions to humanity. 2-He promoted harmony without discrimination. 3-Reading made him knowledgeable and cultured and helped him build a library and write books. 4-Turkish classical and folk music, Rumelian songs. ' +
          '<strong>63–64. sayfalar.</strong> Consolidation listening and dialogue tasks depend on Audio 3.4; poster and self-reflection tasks are open-ended.',
      ),
    ],
  ],
  [
    [
      olustur(
        [65, 66, 67, 68, 69, 70, 71],
        'Theme 4: Family Life',
        '<strong>65–69. sayfalar.</strong> Digital Story 4 and Audio 4.1–4.2 tasks require the recordings. Vocabulary mind-map and family-job tasks are open-ended. ' +
          '<strong>70. sayfa.</strong> Family text: Tom is a botanist/researcher in a science lab; Peter is a security guard at a shopping centre; Claire is a bank clerk; Mark is a journalist at a news agency; Julia is a computer programmer at an IT company; John is a pharmacist; Sophie is a lawyer; Bob is a photographer at a studio. d) 1-relatives, 2-grandfather, 3-stepfather, 4-stepdaughter, 5-cousin. e) 1-g, 2-a, 3-h, 4-d, 5-e, 6-c, 7-f, 8-b (i fazla). f) 1-A team of scientists. 2-Yes, she has one stepson. 3-His stepmother and Tom. ' +
          '<strong>71. sayfa.</strong> h) Verb + object groups: make a film/video; develop skills/ideas/programmes; prepare a meal; research family history/options/topics; organise documents/events/tasks; fight for rights; manage a case; book tickets/information/passports; advise on health, investment, or education. ' +
          'g) Job verbs in the passage include research, drive, check, monitor, serve, help, report, write, organise, develop, fix, advise, prepare, defend, give, and photograph.',
      ),
    ],
    [
      olustur(
        [72, 73, 74, 75, 76, 77, 78],
        'Theme 4: Family Life',
        '<strong>72–73. sayfalar.</strong> Let’s Discover: prepositions of place are in 1, 4, and 6. h) 1-My brothers serve customers in a bank. 2-My mother does research in a science lab. 3-My stepdaughter checks IDs at a shopping centre. 4-My nieces promote products on a social media platform. ' +
          '<strong>74–75. sayfalar.</strong> Reading b) 2-Two families with different routines. Family details: Mr Panya—virtual assistant, works from home; Ms Panya—accountant at a firm; Sunan—student/content-creator aspirant; Mr Moreno—psychologist at a clinic; Ms Moreno—digital marketer working from home; Carmen—security guard at a shopping centre. g) 1, 2, and 3 can all make sense: accounting and counselling can be done remotely, and security guards can work in clinics as well as shopping centres. ' +
          '<strong>76. sayfa.</strong> Reading b) Values: respect, care, cooperation, love. c) 1-They eat, talk, and spend time together; during special days they share food and wishes. 2-They greet elders politely, listen to advice, and help care for them. 3-Open-ended. 4-Open-ended; preserving family bonds and culture are example reasons. ' +
          '<strong>77–78. sayfalar.</strong> Consolidation job audio depends on Audio 4.3; video and reflection activities are open-ended.',
      ),
    ],
  ],
  [
    [
      olustur(
        [79, 80, 81, 82, 83, 84, 85],
        'Theme 5: Life in the House & Neighbourhood',
        '<strong>79–83. sayfalar.</strong> Digital Story 5 and Audio 5.1–5.3 tasks require the recordings. Dialogue practice is open-ended. ' +
          '<strong>84. sayfa.</strong> Matching text paragraphs to headlines: A-2 (types of houses), B-3 (rooms), C-1 (furniture), D-4 (activities). ' +
          '<strong>85. sayfa.</strong> g) 1-A bungalow has one floor and can suit young people who want a simple home. 2-A penthouse. 3-Crowded cities have limited space. 4-Home offers comfort and belonging. h) Personal writing; example: <em>I live in a flat. My bedroom has a wardrobe, a bedside table, and soft pillows. I help by making my bed and washing the dishes.</em>',
      ),
    ],
    [
      olustur(
        [86, 87, 88, 89, 90, 91, 92],
        'Theme 5: Life in the House & Neighbourhood',
        '<strong>86. sayfa.</strong> Present Progressive is for actions in progress; sentences 1 and 4 use it. j) 1-is Mum doing, 2-is cooking, 3-is helping, 4-am doing, 5-am not studying, 6-Are you playing, 7-am passing. ' +
          '<strong>88–89. sayfalar.</strong> Reading b) 3-Many factors affect house types. c) Safranbolu—Black Sea region; two/three-storey detached houses with gardens. Bodrum—Aegean; whitewashed houses keep cool in summer and warm in winter. Yayla—Kaçkar Mountains; wooden houses built high/in trees for protection from animals. d) 1-Cultural, historical, climatic, and geographical conditions. 2-Respect for neighbours and community. 3-White reflects sunlight and helps keep houses cool. 4-They build wooden houses in trees and use upper floors. ' +
          '<strong>90. sayfa.</strong> Zero-energy buildings: title 3. Topics 1, 2, 4, 5. c) 1-Heating, cooling, lighting, and electronics use energy. 2-They use renewable sources such as sunlight and wind. 3-To use energy wisely and protect the environment. d) 2, 3. ' +
          '<strong>91–92. sayfalar.</strong> Consolidation dialogue and listening activities depend on Audio 5.4; project and reflection tasks are open-ended.',
      ),
    ],
  ],
  [
    [
      olustur(
        [93, 94, 95, 96, 97, 98, 99],
        'Theme 6: Life in the City & Country',
        '<strong>93–97. sayfalar.</strong> Digital Story 6 and Audio 6.1–6.3 tasks depend on recordings. Food photos/role-play tasks are open-ended. ' +
          '<strong>98. sayfa.</strong> Reading text “Blessed Days” is about harvest festivals and their traditional foods. d) Peking duck: duck, crispy skin, tender meat, sweet bean sauce. Sambar: lentils, vegetables, spices/herbs. Avial: vegetables, coconut, yoghurt. Japchae: noodles, mushrooms, spinach, beef. Pamonha: sweetcorn, coconut milk, corn husk. e) Examples: vegetables/fruit—vegetables, spinach, coconut, pineapple; meat—duck, beef; grains—rice, lentils, noodles, corn; pastry—mooncake; condiments—sauce, spices, herbs, soy sauce, vinegar. ' +
          '<strong>99. sayfa.</strong> Food adjectives include crispy, tender, sweet, savoury, sour, bitter, juicy, chewy, aromatic, and refreshing. l) -y: juicy, savoury, creamy, salty; -al: traditional, tropical, regional, natural, cultural.',
      ),
    ],
    [
      olustur(
        [100, 101, 102, 103, 104, 105, 106],
        'Theme 6: Life in the City & Country',
        '<strong>100. sayfa.</strong> Adana festival: unmentioned topics 2-cooking competitions and 5-history of Adana. c) 1-annual, 2-October, 3-grilling, 4-onion salad. Let’s Discover: Wh-words request information; or presents options. 1-or, 2-Does the concert start at 7 or 8 p.m.? ' +
          '<strong>101. sayfa.</strong> f) Sample questions: 1-How are festival organisers managing the crowd? 2-Why are visitors wearing raincoats? 3-When does the street food festival take place? 4-What is the most popular drink at the winter festival? k) 1-hosts, 2-offers, 3-attend, 4-are staying, 5-are playing, 6-holds. ' +
          '<strong>102–103. sayfalar.</strong> Eid al-Fitr text: title 3. c) Festival terms: Eid al-Fitr, Ramadan Feast, lunar cycle; preparations: clean homes, buy clothes, prepare food; foods: chocolates, baklava, sütlaç, beef stew; customs: visit elders, kiss hands, give pocket money, children visit neighbours. e) 1, 3, 4, 6. f) 1-Three days. 2-Pocket money or gifts. 3-It brings people together. 4-They offer sweets/chocolate and cologne. 5-To greet neighbours and receive candies. ' +
          '<strong>104. sayfa.</strong> Türkiye Culture Route Festival text: a-3, b) 2021; 20 cities; September. c) 1, 3, 4, 5. ' +
          '<strong>105–106. sayfalar.</strong> Listening tasks depend on Audio 6.4; travel dialogue and video are open-ended.',
      ),
    ],
  ],
  [
    [
      olustur(
        [107, 108, 109, 110, 111, 112, 113],
        'Theme 7: Life in the World & Nature',
        '<strong>107–111. sayfalar.</strong> Digital Story 7 and Audio 7.2–7.4 tasks require the recordings. ' +
          '<strong>112. sayfa.</strong> Main idea: animal homes are shrinking and wildlife is threatened. Animals not mentioned: 1-Asian elephants, 2-dolphins, 4-pandas. ' +
          '<strong>113. sayfa.</strong> b) 1-hunting, 2-habitat loss, 3-survive, 4-prevent, 5-disease, 6-wildlife, 7-protect. Text summary: tigers face deforestation/overhunting; sharks face overfishing; whales face noise, pollution, and nets; penguins face melting ice. Protection includes shelters, conservation plans, and pollution reduction.',
      ),
    ],
    [
      olustur(
        [114, 115, 116, 117, 118, 119, 120],
        'Theme 7: Life in the World & Nature',
        '<strong>114. sayfa.</strong> Bald ibis text mentions appearance, past habitat, current habitat, protection, and extinction risk (1, 3, 4, 5, 6). Board: large bird, black feathers, red face, bald head, curved beak; formerly North Africa, Middle East, Türkiye; now protected areas including Şanlıurfa; protect habitats, prevent hunting, and support reintroduction. j) 1-was not, 2-were, 3-were, 4-was, 5-were, 6-were not, 7-should, 8-should save, 9-should not allow. Let’s Discover: was/were; wasn’t/weren’t. Advice/recommendation: should; obligation/expectation: must/have to. ' +
          '<strong>115. sayfa.</strong> 1-should, 2-shouldn’t. ' +
          '<strong>116–117. sayfalar.</strong> Türkiye wildlife text main idea 2. f) 1-B, 2-A, 3-D, 4-C. ' +
          '<strong>118. sayfa.</strong> Ecological corridors text: unmentioned topic 2. Corridors connect habitats and let species move; Türkiye has expanded protected areas, established corridors, and set climate/biodiversity priorities. Carbon sinks include forests, wetlands, coasts, and soils. ' +
          '<strong>119–120. sayfalar.</strong> Dolphin listening depends on Audio 7.5; project and reflection tasks are open-ended.',
      ),
    ],
  ],
  [
    [
      olustur(
        [121, 122, 123, 124, 125, 126, 127],
        'Theme 8: Life in the Universe & Future',
        '<strong>121–125. sayfalar.</strong> Digital Story 8 and Audio 8.1–8.3 activities depend on their recordings. ' +
          '<strong>126. sayfa.</strong> Digital Story 8 vocabulary: 1-A, 2-A, 3-C, 4-B, 5-C. “How Technology Shapes Film Genres” does not mention literature’s influence (2). d) Examples: musical—songs/dancing; action—high-tech gadgets; detective—digital footprints; documentary—satellite images/robotic cameras; horror—AI robots/alien invasions. ' +
          '<strong>127. sayfa.</strong> Film-related verbs: adapt, investigate, create, invent, scare, survive; nouns: technology, audience, genre, gadget, detective, footprint, camera; adjectives: intelligent, advanced, popular, digital, high-resolution, immersive.',
      ),
    ],
    [
      olustur(
        [128, 129, 130, 131, 132, 133, 134],
        'Theme 8: Life in the Universe & Future',
        '<strong>128. sayfa.</strong> Title 3-Film-Making Tomorrow: How Tech Is Changing Cinema. Paragraphs: A-2, B-4, C-1, D-3. c) 1-LED walls. 2-Screenwriting, animation, and digital actors. 3-They fear AI may take over creative tasks. 4-Films released in cinemas and online at the same time. ' +
          '<strong>129. sayfa.</strong> Let’s Discover: will; won’t after the subject in negatives; will before the subject in questions. h) 1-will go, 2-will use, 3-Will they stop, 4-won’t give, 5-will turn to, 6-Will they be, 7-will make, 8-will save, 9-will look, 10-won’t notice, 11-won’t switch. ' +
          '<strong>130. sayfa.</strong> Reading title 3. c) 1-C, 2-A, 3-D. d) 1-A, 2-B, 3-A, 4-B, 5-A. e) 1-c, 2-d, 3-b, 4-a. ' +
          '<strong>132. sayfa.</strong> Space text title 3. c) 1-The TSA plans and organises space projects and develops technology/education. 2-Ten. 3-They can join missions, gain expertise, and support future programmes. 4-For communication, weather forecasting, and Earth observation. ' +
          '<strong>133–134. sayfalar.</strong> Consolidation depends on Audio 8.4; film script and self-reflection are open-ended.',
      ),
    ],
  ],
];
