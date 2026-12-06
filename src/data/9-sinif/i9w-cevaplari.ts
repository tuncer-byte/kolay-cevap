import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const cevapSayfasi = (no: number, konu: string, cevap: string): CevapSayfasi => {
  const ilk = 9 + (no - 1) * 6;
  const sayfalar = Array.from({ length: 6 }, (_, index) => ilk + index);
  return {
    slug: `sayfa-${ilk}-${ilk + 5}`,
    sayfalar,
    guncelleme: G,
    konu,
    giris: `9. sınıf İngilizce çalışma kitabı ${konu} cevapları. Dinleme etkinlikleri için kitaptaki ses kayıtlarını kullanın.`,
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

export const ingilizce9CalismaTemalari: CevapSayfasi[][] = [
  [
    cevapSayfasi(
      1,
      'Theme 1: School Life & Education',
      '<strong>9. sayfa.</strong> Alıntılar: 1-d, 2-c, 3-a, 4-e. Dinleme yanıtları ses kaydına bağlıdır. ' +
        '<strong>10. sayfa.</strong> 1a) 1-T, 2-H. 1b) Örnek: <em>I usually read before bed.</em> / <em>I am studying for a test right now.</em> ' +
        '2) 1-organises, 2-takes, 3-are travelling, 4-decorates, 5-prepares, 6-are helping, 7-enjoy, 8-is checking, 9-are collecting, 10-seems. ' +
        '3) Örnekler: often, never, sometimes, seldom, seldom. 4) isn’t she, don’t you, don’t they, is it, aren’t we. ' +
        '<strong>11. sayfa.</strong> 5) 1-a, 2-the, 3-the, 4-a, 5-a, 6-–, 7-–, 8-the, 9-a, 10-the. ' +
        '6) Örnek nazik istekler: Could you move your laptop? / Could you pass me that folder? / May I join your group? / Could you lower your voice? / Could you lend me your charger? ' +
        '7) 1-a, 2-c, 3-a, 4-b, 5-c, 6-b. ' +
        '<strong>12. sayfa.</strong> 1) annual, global, curriculum, intense, flexible, award, critical, diverse. 2) participate, host, cheer, gather, distinguish, compete, eliminate. 3) 1-d, 2-b, 3-a, 4-c. ' +
        '<strong>13. sayfa.</strong> 1) a, b, c, d. 2) 1-d, 2-f, 3-b, 4-a, 5-c. 3) F, T, T, F. 4) 1-Karamanoğlu Mehmet Bey. 2-Debates and projects about language and culture. 3-It connects the Turkish language with multilingual cooperation and shared heritage. ' +
        '<strong>14. sayfa.</strong> 1) 1-b, 2-c, 3-a, 4-e. 2) Homework Panic, Republic Day, School Clubs. 3) 1-Comparing education systems in Finland and Japan. 2-Monday. 3-Republic Day. 4-At 3 p.m. ' +
        '5) Örnek: <em>Our class chat helps us share project ideas and reminders. We are planning a culture day, and everyone is comparing traditions from different countries.</em>',
    ),
  ],
  [
    cevapSayfasi(
      2,
      'Theme 2: Classroom Life & Learning',
      '<strong>15. sayfa.</strong> İlk etkinlik ve dinleme soruları ses kaydına bağlıdır. ' +
        '<strong>16. sayfa.</strong> 1) The opening speech starts at 10:30. The first workshop begins at 11:00. The sculpture show starts at 13:00. The closing ceremony takes place at 16:00. ' +
        '2) Rosa is working on poster designs after dinner. She is practising her speech with Amira online tonight. She is printing the posters tomorrow morning. ' +
        '3) Renan is always speaking loudly; Edith is always leaving her palette messy; Saad is always spilling water. ' +
        '4) 1-c, 2-b, 3-b, 4-a, 5-a. ' +
        '<strong>17. sayfa.</strong> 5) 1-either play music or show a video; 2-neither the microphones nor the speakers are ready; 3-neither Rosa nor Amira is designing the invitations; 4-either decorate the gallery or prepare a slideshow. ' +
        '6) confusing, satisfied, inspiring, exhausted, engaging, rewarding. 7) exciting/excited; tiring/tired; interesting/interested; annoying/annoyed. 8) doesn’t it, aren’t you, is he, aren’t I, does it, isn’t he. ' +
        '<strong>18. sayfa.</strong> 1) debate, discovery, struggle, motivation, curiosity. 2) successfully, creatively, passionately, practically, patiently. 3) complain, tolerate, give up, discover, grasp, appreciate, look forward to. 4) brainstorming session, storytelling, repetition practice, field research, debate, note-taking. ' +
        '<strong>19. sayfa.</strong> 2) 1-a, 2-b, 3-a. 3) 1-c, 2-a. 4) Örnek: <em>Our reading corner lets students share books and recommend stories. We post a new book review every Friday.</em> ' +
        '<strong>20. sayfa.</strong> 1) carefully, honestly, deeply; “constantly” fazla. 2–3) Örnek vlog: <em>Hello everyone! I enjoy poetry because it helps me see ordinary things differently. I read each poem carefully and share my ideas honestly. Some lines affect me deeply. I am preparing a new poem for our next lesson.</em>',
    ),
  ],
  [
    cevapSayfasi(
      3,
      'Theme 3: Personal Life & Well-Being',
      '<strong>21. sayfa.</strong> Dinleme ve telaffuz yanıtları ses kayıtlarına bağlıdır. ' +
        '<strong>22. sayfa.</strong> 1) 1-The stress talk was beginning when the lights suddenly went off. 2-The trainer entered while the volunteers were organising the materials. 3-The relaxation video was playing when the internet crashed. 4-The students were stretching when the fire alarm started ringing. ' +
        '2) 1-used to, 2-would, 3-used to, 4-could, 5-would. 3) 1-Alya couldn’t finish her routine. 2-Paul used to be very relaxed. 3-Lara could walk for an hour without her phone. 4-Lina used to drink tea with her friends every day. ' +
        '<strong>23. sayfa.</strong> 4) 1-a, 2-b, 3-c, 4-b. 5) b, a, f, e, d, c. 6) didn’t you, wasn’t she, could they, wouldn’t he, did it. 7) 1-a, 2-b, 3-b (a natural reply is “I don’t”; the printed choices do not fit the contrast well). 8) under, with, in, after, by, on, in. ' +
        '<strong>24. sayfa.</strong> 1) mentor, anxiety, loneliness, empathy, self-awareness, relaxation. 2) mindfulness, conflict, adaptation, conscious, recovery, balance. 3) relief, severe, health consultant, joints, addiction. 4) volunteer for, interact with, contribute to, suffer from, support the community with its needs. ' +
        '<strong>25. sayfa.</strong> Metinde well-being cultures ve günlük alışkanlıklar var. 2) 1-b, 2-a, 3-a, 4-b. 3) 1-b, 2-d, 3-a. 4) Örnek: <em>My quiet reading corner helps me slow down and feel comfortable after a busy day.</em> ' +
        '<strong>26. sayfa.</strong> 1) instantly, adequately, accidentally, strictly. 2–3) Örnek podcast: <em>Hello! A balanced diet helps me stay focused. I had oatmeal and fruit this morning, and I felt energetic. I accidentally missed my afternoon snack, so I prepared one when I got home. I am planning a healthy lunch for tomorrow.</em>',
    ),
  ],
  [
    cevapSayfasi(
      4,
      'Theme 4: Family Life & Home',
      '<strong>27. sayfa.</strong> Dinleme ve telaffuz yanıtları ses kayıtlarına bağlıdır. ' +
        '<strong>28. sayfa.</strong> 1) already, since, just, yet, recently, never, ever. 2) 1-a, 2-b, 3-d, 4-c, 5-b, 6-a, 7-c, 8-b, 9-d, 10-c. 3) 1-b, 2-a, 3-b, 4-b. ' +
        '<strong>29. sayfa.</strong> 4) myself, yourself, ourselves, herself, ourselves, themselves. 5) better, less, best, worse, more. 6) How long have you been practising the violin? How long have you lived in this apartment? How long has he been working at the studio? How long have they known each other? ' +
        '<strong>30. sayfa.</strong> 1) 1-c, 2-d, 3-e, 4-b. 2) noise conflict, generation gap, exclusion, emotional distance, participation, assistance, bond. 3) 1-a, 2-c, 3-b, 4-a, 5-d, 6-b, 7-c. ' +
        '<strong>31. sayfa.</strong> Başlık tahminleri: a, d, e. 2-b. 3) F, T, T, T, F. ' +
        '<strong>32. sayfa.</strong> 1a) Paragraf sırası 3, 1, 2; başlıklar sırasıyla Introduction, Daily Life at Home, Family Values & Community. ' +
        '2) Örnek: <em>I live with my parents and my younger brother in a small apartment. We enjoy having dinner together, although we sometimes disagree about chores. We make a weekly plan and share the work. Living together has taught me patience and cooperation.</em>',
    ),
  ],
  [
    cevapSayfasi(
      5,
      'Theme 5: Life in the Neighbourhood, City & Social Life',
      '<strong>33. sayfa.</strong> 1) 1-b, 3-a, 4-c. Dinleme ve telaffuz etkinlikleri ses kayıtlarına bağlıdır. ' +
        '<strong>34. sayfa.</strong> 1) are going to, is going to, will, are going to, will, is going to. 2) 1-is the committee going to start; 2-will prefer; 3-are going to organise / will join; 4-isn’t going to allow / will become. 3) a, b, a, b. 4) 1-in contrast, 2-because, 3-Although, 4-whereas, 5-Despite, 6-so. ' +
        '<strong>35. sayfa.</strong> 5) Örnekler: 1-Although the district is noisy, people enjoy living there. 2-Even though residents are worried about privacy, they support the projects. 3-Rural areas are tranquil, whereas they have fewer services. 4-The streets are cleaner because the city has added waste boxes. ' +
        '6) before, while, when, until, as long as, by the time, after. 7) d, a, e, b, c, f. 8) 1-c, 2-d, 3-b, 4-a. ' +
        '<strong>36. sayfa.</strong> 1a) 1-bike lane, 2-home renovation, 3-street festival, 4-council building, 5-construction site. 1b) vibrant, accessible, conventional, sustainable, urban. 2) calculate, construct, distribute, strengthen, accommodate, anticipate. 3) restore, transform, renovate. 4) Challenges: immigration, overpopulation, privacy. Solutions: sustainability, accessibility, energy-efficient. ' +
        '<strong>37. sayfa.</strong> 1) A-2, B-1, C-4 (3 fazla). 2-b. 3) B, C, A. 4) T, F, T, F, T. ' +
        '<strong>38. sayfa.</strong> Örnek tanıtım: <em>Welcome to Greenbank! Our neighbourhood is vibrant and accessible, with quiet parks and local cafés. Visitors can enjoy the riverside path. The council is going to add bike lanes, and the area will become safer for cyclists.</em>',
    ),
  ],
  [
    cevapSayfasi(
      6,
      'Theme 6: Life in the World & Culture',
      '<strong>39. sayfa.</strong> Dinleme ve telaffuz yanıtları ses kayıtlarına bağlıdır. ' +
        '<strong>40. sayfa.</strong> 1) might, can’t, must, could. 2) 1-e, 2-b, 3-a, 4-d, 5-c. 3) have to, don’t have to, must not, don’t have to, must not, have to. 4) 1-will be able to, 2-had to, 3-might, 4-will be able to. ' +
        '<strong>41. sayfa.</strong> 5) might be Turkish; must be baked in a stone oven; can’t be almond milk; might/could be vegan. 6) 1-b, 2-c, 3-a. 7) Örnek: They might be a media team. They are interviewing people to learn about the festival. They must be making a report or video. 8) Örnek: Bob must stand behind the safety line; Ali could ask whether late registration is possible; Mary should ask an adult for help; students must stay with their guide; Gila can practise and ask her friends for support. ' +
        '<strong>42. sayfa.</strong> 1) portion, nutritious, represent, parade, heritage, opponents, volunteer, affordable. 2) spectators, flavours, widespread, sponsorship, myths, cultural identity. 3) inherited, adapt, chop, distinguish, swallow, participate. 4) normal portion, spectators, heritage story, represent, event. ' +
        '<strong>43. sayfa.</strong> Metin günlük küresel kültürü, sorumlu teknoloji kullanımını ve yerel gelenekleri anlatır. 2) 1-c, 2-a, 3-b, 4-a. 3) 1-d, 2-a, 3-c, 4-e. 4) Örnek: <em>I listen to music from different countries. It helps me discover new styles, while I still enjoy local music.</em> ' +
        '<strong>44. sayfa.</strong> 1) culture, traditions, spices, balanced. 2) Hungary; food, music, festivals; “the flavours are balanced and comforting” is an opinion. 3) might, but, through. 4–5) Örnek: <em>Welcome to our Japan booth! Visitors can learn about traditional food and music. This culture must be important because it connects generations. Globalisation helps people learn about Japanese traditions through festivals.</em>',
    ),
  ],
  [
    cevapSayfasi(
      7,
      'Theme 7: Life in Nature & Global Problems',
      '<strong>45. sayfa.</strong> Dinleme ve telaffuz yanıtları ses kayıtlarına bağlıdır. ' +
        '<strong>46. sayfa.</strong> 1) a-1, b-6, c-3, d-5, e-4 (2 fazla). 2) which/that, who, that/which, who, which/that, that/which, who. ' +
        '3) 2-Hunger and a shortage of clean water that follow a large-scale flood are common problems. 3-I met a researcher who specialises in healthcare AI. 4-They are important laws that aim to protect endangered species. 5-They found the survivor who had been trapped under the debris. 6-The tornado that destroyed the town was categorised as severe. ' +
        '<strong>47. sayfa.</strong> 4a) 1-e, 2-b, 3-a, 4-d, 5-c. 5) Hepsi defining (D). 6) Örnek: <em>Last month, a storm that damaged hundreds of houses hit a coastal town. Firefighters who worked in severe conditions helped survivors. Families who needed help stayed in temporary shelters. Aid packages that included food and water arrived, and scientists who study recovery visited the town.</em> 7) Örnek: that lives in the forest; who always helps others; which is covered with snow; which supports community projects; that sends disaster alerts. ' +
        '<strong>48. sayfa.</strong> 1) 1-avalanche, 2-flood, 3-erosion, 4-landslide. 2) a-3, b-5, c-1, d-2, e-6 (4 fazla). 3) homeless, severe, tragic, miserable, anxious, desperate. 4) widespread, wildlife, species, hunger, shortages, inevitable, urgent. 5) harm, rescue, obtain, overcome, anticipate, forecast, strengthen, cope. ' +
        '<strong>49. sayfa.</strong> 1) 2004 tsunami’s effects and the international response. 2) dramatically, desperately, urgently. 3) a, c, a. 4) 1-On 26 December 2004, off Sumatra, Indonesia. 2-It destroyed habitats and villages and left many families homeless. 3-They rescued survivors and provided medical care and survival kits. 4-Stronger warning systems were built. 5-Nature can change life unexpectedly, and preparation and solidarity can save lives. ' +
        '<strong>50. sayfa.</strong> 1) Disasters damage homes, ecosystems and livelihoods; technology can forecast hazards, send alerts and help rescue teams. 2) The form is for a “Hope for the Future” competition project about wildfire protection. 3) Örnek proje: <em>A solar flood sensor can warn residents early. It protects people and wildlife by giving rescue teams time to respond. It brings hope because it is practical and environmentally friendly.</em>',
    ),
  ],
  [
    cevapSayfasi(
      8,
      'Theme 8: Life in the Universe & The Future',
      '<strong>51. sayfa.</strong> Dinleme ve telaffuz yanıtları ses kayıtlarına bağlıdır. ' +
        '<strong>52. sayfa.</strong> 1) boils, doesn’t, adjusts, found, don’t protect, forms, will watch, had. 2) don’t hold, doesn’t exercise, don’t check, don’t join, were, weren’t. 3) Örnek sorular: What happens if an app collects personal data? What will happen if we don’t charge the tablet? What would people need if they lived on another planet? ' +
        '4) 1-need / collect; 2-leave / will reach; 3-lived / would be; 4-is / won’t see; 5-doesn’t wear / won’t hear; 6-doesn’t follow / will block; 7-had / would take; 8-didn’t depend / would carry. ' +
        '<strong>53. sayfa.</strong> 5) don’t survive, will use, had. 6) past, now, future, now, past, future. 7) Örnekler: I wish I had some equipment. I wish I could join the club. I wish they met on another day. I wish we hadn’t shared the information. I wish we had checked the settings. I wish they would stop saying that. ' +
        '8) Örnek sorular: Do you wish people would protect personal data in the future? Do you wish you lived closer to the science centre? Do you wish you hadn’t missed the message? 9) Örnekler: I wish rocket launches were safer. I wish I hadn’t clicked the unknown link. I wish the signal hadn’t dropped. ' +
        '<strong>54. sayfa.</strong> 1) potentially, universally, elsewhere, essentially. 2) space mission, exploration, distant, massive, mysterious, satellite, atmosphere, oxygen, carbon, radiation. 3) navigation, privacy, database, sophisticated, install, transform. 4) launch, install, interact, observe, detect, estimate, settle, attempt. ' +
        '<strong>55. sayfa.</strong> 1) 1 only. 2) 1-e, 2-c, 3-b, 4-d (a fazla). 3) 1-c, 2-b, 3-c, 4-a. ' +
        '<strong>56. sayfa.</strong> 1) “Your location, photos, and messages can become part of a digital record.” 2–3) Örnek: <em>Space travel will become safer as technology improves. Satellites are going to provide better navigation, although users should protect their personal data.</em>',
    ),
  ],
];
