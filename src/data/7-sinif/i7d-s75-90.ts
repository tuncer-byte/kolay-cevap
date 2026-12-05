import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf İngilizce (ÇYDEM) Ders Kitabı, Theme 4: Family Life & Home (sayfa 75-90).
 * Dijital hikâye (s. 163-164) ve Track 16-20 dinleme metinleri (s. 176-178) esas alınmıştır.
 */
const G = '2026-12-05';

export const sayfalar75_90: CevapSayfasi[] = [
  {
    slug: 'sayfa-75', sayfalar: [75], guncelleme: G,
    konu: 'Theme 4 Overview: Family Life & Home',
    giris: "4. temanın giriş sayfası olan 75. sayfada geleceğin evleri, aile bireylerinin gelecek planları ve sosyal dil ifadeleri tanıtılıyor. Aşağıda sosyal ifadelerin anlamlarını ve pekiştirme alıştırmamızı bulabilirsiniz.",
    konuOzeti: [
      'We’re starting a new chapter as a family by moving to another city!: Ailece başka bir şehre taşınarak yeni bir sayfa açıyoruz!',
      'What’s the plan for tea tonight?: Bu akşam çay / akşam yemeği için plan nedir?',
      'I’ll take the rubbish out later!: Çöpü daha sonra dışarı çıkaracağım!',
      'I’ll take care of the washing up!: Bulaşıklarla ben ilgileneceğim!',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Sosyal dil ifadelerini pekiştir', sayfa: 75,
      sorular: [
        { no: '1', soru: 'Ev işlerinde “bulaşıkları yıkamak” ve “çöpü çıkarmak” için hangi ifadeler kullanılır?',
          cevap: '<strong>I’ll take care of the washing up!</strong> · <strong>I’ll take the rubbish out later!</strong>' },
        { no: '2', soru: '“Starting a new chapter” ne demektir?',
          cevap: 'Hayatta yeni bir döneme / yeni bir sayfaya başlamak anlamına gelir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-76-77', sayfalar: [76, 77], guncelleme: G,
    konu: 'Theme 4 Digital Story: Gelecek Evleri ve Aile Tatili',
    giris: "Sayfa 76 ve 77'de akıllı ev simgeleri ve tatile hazırlanan aile görselleriyle birlikte Theme 4 dijital hikâyesine (s. 163-164) ait giriş sorularını cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Digital Story · Exercise 1', baslik: 'Doğru seçeneği belirleme', sayfa: 76,
      sorular: [
        { no: 'a', soru: 'The family is talking about the present / the future.',
          cevap: '<strong>the future</strong>' },
        { no: 'b', soru: 'They are planning their holiday / house design.',
          cevap: '<strong>holiday</strong> (hem tatil planı yapıyorlar hem de Maya’nın gelecek evleri projesi üzerine konuşuyorlar; tatil planları kendi aile planlarıdır).' },
      ],
    }],
  },
  {
    slug: 'sayfa-78', sayfalar: [78], guncelleme: G,
    konu: 'Theme 4 Listening & Watching: Sınıflandırma, anlam ve özellik tablosu',
    giris: "Sayfa 78'de dijital hikâyede geçen ifadeleri işaretleyip tatil/yenilik/ev işleri başlıklarına ayırıyor (1), yakın anlamlı cümleleri seçiyor (3) ve aile bireylerinin gelecek evinde istediği özellikleri tabloda işaretliyoruz (4).",
    etkinlikler: [
      {
        tur: 'Listening & Watching · Ex. 1-3', baslik: 'Sınıflandırma ve yakın anlam', sayfa: 78,
        sorular: [
          { no: '1a-b', soru: 'Hikâyede geçen 6 ifadeyi bulup Holidays, Innovations ve Chores başlıklarına ayırınız.',
            cevap: `<ul>
<li><strong>Holidays:</strong> booking a hotel, travel agency</li>
<li><strong>Innovations:</strong> energy-efficient houses, solar panels, smart systems</li>
<li><strong>Chores:</strong> washing up</li>
</ul>`,
            aciklama: '<em>sunbathing</em> ve <em>mopping the floor</em> dijital hikâyede geçmez.' },
          { no: '2', soru: '76-77. sayfalardaki resimlerle dijital hikâyenin ortak yönleri nelerdir?',
            cevap: 'Both show a family preparing for a summer holiday (suitcases/backpacks) and smart/energy-efficient house features (lighting, temperature, security, solar systems).' },
          { no: '3', soru: '1-3 numaralı cümlelere anlamca en yakın seçenekleri bulunuz.',
            cevap: '<strong>1. b) I can handle cleaning the dishes.</strong> · <strong>2. b) What are we going to do after dinner?</strong> (İngiliz İngilizcesinde <em>tea</em> akşam yemeği anlamında da kullanılır; burada aile planı sorulur) · <strong>3. b) I am not planning to throw out the garbage now.</strong>' },
        ],
      },
      {
        tur: 'Listening & Watching · Ex. 4', baslik: 'Aile üyelerinin istediği ev özellikleri', sayfa: 78,
        sorular: [
          { no: '4a', soru: 'Maya’nın babası, annesi, James ve Sophie gelecekteki evde hangi özellikleri ister?',
            cevap: `<ul>
<li><strong>Maya’s dad:</strong> <strong>solar panels</strong> (energy-efficient, smart systems)</li>
<li><strong>Maya’s mother:</strong> <strong>a household robot</strong>, <strong>an automatic ventilation system</strong></li>
<li><strong>James:</strong> <strong>eco-friendly materials</strong> (sustainable materials, wind and solar energy)</li>
<li><strong>Sophie:</strong> <strong>a household robot / smart system</strong> (automatic rubbish removal, just like Mum’s dream)</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-79', sayfalar: [79], guncelleme: G,
    konu: 'Theme 4: Olay sıralama ve Sesletim (Track 16-17)',
    giris: "Sayfa 79'da dijital hikâyedeki olayları sıraya koyuyor (5) ve Track 16-17 ses kayıtlarına göre sessiz harflerin ve ünlü seslerin yer aldığı telaffuz tablosunu (1b) tamamlıyoruz.",
    etkinlikler: [
      {
        tur: 'Listening & Watching · Ex. 5', baslik: 'Hikâye cümlelerini sıralama', sayfa: 79,
        sorular: [
          { no: '5a-b', soru: 'g maddesine bir cümle ekleyip a-g cümlelerini sıraya koyunuz.',
            cevap: '<strong>Örnek ek cümle (g):</strong> <em>The family decides to share the household chores together.</em><br><strong>Doğru sıra:</strong> <strong>1. e</strong> → <strong>2. c</strong> → <strong>3. a</strong> → <strong>4. f</strong> → <strong>5. b</strong> → <strong>6. d</strong> → <strong>7. g</strong>' },
        ],
      },
      {
        tur: 'Pronunciation · Track 16-17', baslik: 'Telaffuz tablosunu doldurma', sayfa: 79,
        sorular: [
          { no: '1b', soru: 'Verilen 18 kelimeyi Track 17’ye göre doğru ses satırlarına yerleştiriniz.',
            cevap: `<ul>
<li><strong>/æ/:</strong> apple · <strong>/ə/:</strong> ago · <strong>/ɑː/:</strong> heart · <strong>/eɪ/:</strong> day · <strong>/ɔː/:</strong> talk · <strong>/eə/:</strong> hair</li>
<li><strong>/b/:</strong> book · <strong>silent b:</strong> debt</li>
<li><strong>/s/ (c):</strong> cymbal · <strong>/k/ (c):</strong> castle · <strong>/tʃ/:</strong> check · <strong>silent c:</strong> scene</li>
<li><strong>/d/:</strong> dance · <strong>silent d:</strong> bridge</li>
<li><strong>/e/:</strong> red · <strong>/iː/:</strong> see · <strong>/ə/ (e):</strong> children · <strong>silent e:</strong> cute</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-80', sayfalar: [80], guncelleme: G,
    konu: 'Theme 4 Vocabulary: Hikâye fikirleri ve kelime ipuçları',
    giris: "Sayfa 80'de dijital hikâyedeki fikirleri ve sahneleri eşleştiriyor (1a-b), ardından metindeki 10 ipucuna göre italik yazılmış hedef kelimeleri buluyoruz (3).",
    etkinlikler: [{
      tur: 'Vocabulary · Ex. 1-3', baslik: 'Sahneler ve hedef kelimeler', sayfa: 80,
      sorular: [
        { no: '1a-b', soru: 'Hikâyede geçen fikirleri ve sahne-konu eşleştirmesini yazınız.',
          cevap: '<strong>1a:</strong> "Sustainable materials are important for eco-friendly houses" ve "Future houses should use solar panels" işaretlenir.<br><strong>1b:</strong> <strong>1 – b</strong> (designing future houses) · <strong>2 – a</strong> (planning family holiday).' },
        { no: '3', soru: '1-10 numaralı ipuçlarına karşılık gelen kelimeleri yazınız.',
          cevap: `<ul>
<li><strong>1.</strong> energy-efficient</li>
<li><strong>2.</strong> generate</li>
<li><strong>3.</strong> renewable</li>
<li><strong>4.</strong> appliances</li>
<li><strong>5.</strong> ventilation</li>
<li><strong>6.</strong> booking</li>
<li><strong>7.</strong> all-inclusive</li>
<li><strong>8.</strong> bed and breakfast</li>
<li><strong>9.</strong> resort</li>
<li><strong>10.</strong> relieved</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-81', sayfalar: [81], guncelleme: G,
    konu: 'Theme 4 Vocabulary: Tanım eşleştirme, Track 18 metni ve otel diyaloğu',
    giris: "Sayfa 81'de 9 kelimeyi tanımlarıyla eşleştiriyor (4), Track 18 ses kaydına göre tatil paragrafını tamamlıyor (6) ve müşteri-otel görevlisi diyaloğu örneği yazıyoruz (7).",
    etkinlikler: [
      {
        tur: 'Vocabulary · Ex. 4 & 6 (Track 18)', baslik: 'Kelime eşleştirme ve boşluk doldurma', sayfa: 81,
        sorular: [
          { no: '4', soru: '1-9 numaralı tanımları a-i kelimeleriyle eşleştiriniz.',
            cevap: '<strong>1 – b</strong> (resort) · <strong>2 – h</strong> (energy-efficient) · <strong>3 – a</strong> (relieved) · <strong>4 – i</strong> (all-inclusive) · <strong>5 – d</strong> (booking) · <strong>6 – f</strong> (ventilation) · <strong>7 – c</strong> (renewable) · <strong>8 – g</strong> (appliances) · <strong>9 – e</strong> (generate).' },
          { no: '6 (Track 18)', soru: '1-4 numaralı boşlukları Exercise 4’teki kelimelerle doldurunuz.',
            cevap: '1. <strong>relieved</strong> · 2. <strong>resort</strong> · 3. <strong>all-inclusive</strong> · 4. <strong>booking</strong>.' },
        ],
      },
      {
        tur: 'Vocabulary · Ex. 7', baslik: 'Otel rezervasyonu örnek diyaloğu', sayfa: 81,
        sorular: [
          { no: '7', soru: 'Oda türü, fiyatlar, etkinlikler ve tekne gezisi sorularını içeren bir otel diyaloğu yazınız.', ornekCevap: true,
            cevap: `<p><strong>Hotel Worker:</strong> Good afternoon. Blue Sea Hotel. How can I help you?<br>
<strong>Customer:</strong> Hello. I’d like to ask about your room types and prices for an all-inclusive stay.<br>
<strong>Hotel Worker:</strong> We have standard and family rooms. A family room costs 3,500 TL per night.<br>
<strong>Customer:</strong> What daily activities do you offer, and are there any boat excursions?<br>
<strong>Hotel Worker:</strong> We have swimming pools, evening shows, and a one-day boat excursion to the nearby island.<br>
<strong>Customer:</strong> Great! I’d like to make a booking for next weekend.</p>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-82', sayfalar: [82], guncelleme: G,
    konu: 'Theme 4 Vocabulary Game: Home & Future Challenge masa oyunu',
    giris: "Sayfa 82'deki Home & Future Challenge oyun tahtasında yer alan soru ve görevlerin örnek cevaplarını veriyoruz.",
    etkinlikler: [{
      tur: 'Vocabulary Game', baslik: 'Oyun görevleri cevapları', sayfa: 82,
      sorular: [
        { no: 'Görevler', soru: 'Oyun tahtasındaki tüm soru karelerinin cevapları nelerdir?', ornekCevap: true,
          cevap: `<ul>
<li><strong>One reason why an all-inclusive hotel is good:</strong> You don’t worry about paying separately for meals or drinks.</li>
<li><strong>Calling a restaurant to reserve a table:</strong> "Hello, I would like to book a table for four at 7 p.m., please."</li>
<li><strong>Two energy-efficient home appliances:</strong> A smart refrigerator and an A+++ washing machine.</li>
<li><strong>Situation where you feel relieved:</strong> When we finish all our exams successfully.</li>
<li><strong>One advantage of booking in advance:</strong> It is usually cheaper and you get the room you want.</li>
<li><strong>Why staying at an affordable resort is a good idea:</strong> It helps the family save money while still enjoying a relaxing holiday.</li>
<li><strong>Examples of renewable energy:</strong> Solar energy and wind energy.</li>
<li><strong>One benefit of a ventilation system at home:</strong> It keeps the air inside fresh and clean.</li>
<li><strong>Which household appliances would you like to have in your house?:</strong> I’d like to have a robot vacuum cleaner and a smart dishwasher.</li>
<li><strong>Small bed and breakfast vs big resort:</strong> I’d prefer a small bed and breakfast because it is quieter and more affordable.</li>
<li><strong>What appliances can generate electricity in a house?:</strong> Solar panels on the roof (and small wind turbines).</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-83', sayfalar: [83], guncelleme: G,
    konu: 'Theme 4 Grammar: Passive Modals (can/should/might/must + be + V3)',
    giris: "Sayfa 83'te kip ekleriyle kurulan edilgen yapı (Passive Modals) kuralını buluyor (1), akıllı evlerle ilgili diyaloğu tamamlıyor (2) ve geleceğin evleri hakkında diyaloglar kuruyoruz (3).",
    etkinlikler: [{
      tur: 'Grammar · Ex. 1-3', baslik: 'Edilgen kip yapıları', sayfa: 83,
      sorular: [
        { no: '1b & 1d-e', soru: 'Dijital hikâyeden benzer cümleleri bulup 1d sorularını ve 1e kuralını tamamlayınız.',
          cevap: `<ul>
<li><strong>1b:</strong> "many appliances will be programmed...", "Sustainable materials should be used...", "rubbish can be taken out automatically...", "detailed bookings should be arranged by a travel agency."</li>
<li><strong>1d (1-3):</strong> 1) No, the action/result is more important than the person. 2) "be" comes after the modal verb. 3) A past participle (V3) comes after "be".</li>
<li><strong>1e Rule:</strong> can / could / may / might / must / should + <strong>be</strong> + <strong>past participle (V3)</strong>.</li>
</ul>` },
        { no: '2', soru: 'Akıllı evler diyaloğundaki 1-5 boşluklarını edilgen yapıyla tamamlayınız.',
          cevap: '1. <strong>be adjusted</strong> · 2. <strong>be cleaned</strong> · 3. <strong>be closed</strong> · 4. <strong>be replaced</strong> · 5. <strong>be locked</strong>.' },
        { no: '3a', soru: 'Verilen ipuçlarıyla Passive Modal cümleleri kurunuz.', ornekCevap: true,
          cevap: `<ul>
<li>The ventilation system can <strong>be adapted</strong> to weather conditions.</li>
<li>Sustainable materials should <strong>be used</strong> for future houses.</li>
<li>Rubbish might <strong>be taken out</strong> automatically.</li>
<li>Household chores may <strong>be done</strong> by robots.</li>
<li>Solar panels must <strong>be installed</strong> on the roof.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-84', sayfalar: [84], guncelleme: G,
    konu: 'Theme 4 Grammar: Karşılaştırma ve Benzerlik (as…as, the same as, alike, slightly)',
    giris: "Sayfa 84'te eşitlik ve benzerlik kurallarını çıkarıyor (4b-c), Track 19 metnindeki seçenekleri işaretliyor (5) ve tatil türlerini karşılaştırıyoruz (6).",
    etkinlikler: [{
      tur: 'Grammar · Ex. 4-6 (Track 19)', baslik: 'Benzerlik ve karşılaştırma yapıları', sayfa: 84,
      sorular: [
        { no: '4b-c', soru: 'Diyalogdaki benzer cümleleri bulup 1-5 kurallarını tamamlayınız.',
          cevap: `<ul>
<li><strong>4b:</strong> "...<strong>slightly more comfortable</strong> than small resorts.", "I think <strong>the same as</strong> Leo.", "...to be <strong>as enjoyable as</strong> our last one.", "People <strong>like</strong> us usually think <strong>alike</strong>..."</li>
<li><strong>4c (1):</strong> <strong>like</strong> + noun (benzerliği göstermek için)</li>
<li><strong>4c (2):</strong> <strong>as + adjective + as</strong> (eşit karşılaştırma için)</li>
<li><strong>4c (3):</strong> <strong>the same (as)</strong> (birebir aynı olduğunu göstermek için)</li>
<li><strong>4c (4):</strong> <strong>slightly</strong> (küçük bir farkı göstermek için)</li>
<li><strong>4c (5):</strong> <strong>alike</strong> ("benzer şekilde" anlamında)</li>
</ul>` },
        { no: '5 (Track 19)', soru: 'Tatil metnindeki 1-4 boşlukları için doğru seçenekleri belirleyiniz.',
          cevap: '<strong>1. b. as hard as</strong> · <strong>2. a. as eager as</strong> · <strong>3. b. as simple as</strong> · <strong>4. a. the same as</strong>.' },
      ],
    }],
  },
  {
    slug: 'sayfa-85', sayfalar: [85], guncelleme: G,
    konu: 'Theme 4 Grammar Game: Noughts and Crosses (X-O) görevleri',
    giris: "Sayfa 85'teki X-O dilbilgisi oyununda yer alan tüm kutucuk görevlerinin doğru cevaplarını paylaşıyoruz.",
    etkinlikler: [{
      tur: 'Grammar Game', baslik: '9 kutucuğun çözümleri', sayfa: 85,
      sorular: [
        { no: 'Üst sıra', soru: 'Passive Modals, Slightly ve Like/Alike kutularının cevapları nelerdir?',
          cevap: `<ul>
<li><strong>Passive Modals:</strong> X. Meals <strong>can be cooked</strong> by robots. · O. Travel plans <strong>may be organised</strong> by apps in the future.</li>
<li><strong>Slightly:</strong> X. slightly <strong>better</strong> · O. slightly <strong>more expensive</strong></li>
<li><strong>Like / Alike:</strong> X. work <strong>like</strong> magic · O. looked almost exactly <strong>alike</strong></li>
</ul>` },
        { no: 'Orta sıra', soru: 'Correct Errors, Rewrite using as…as ve The same as/the same kutularının cevapları nelerdir?',
          cevap: `<ul>
<li><strong>Correct Errors:</strong> X. The future house must <strong>be built</strong> with recycled materials. · O. Their summer holiday might <strong>be cancelled</strong> due to the bad weather.</li>
<li><strong>As…as:</strong> X. Smart kitchens will be <strong>as useful as</strong> smart bathrooms. · O. Robot helpers will be <strong>as fast as</strong> cleaning machines.</li>
<li><strong>The same (as):</strong> X. is <strong>the same as</strong> the one I saw last year. · O. is exactly <strong>the same</strong>.</li>
</ul>` },
        { no: 'Alt sıra', soru: 'Superlatives, Comparative Adjectives ve Talk About kutularının cevapları nelerdir?',
          cevap: `<ul>
<li><strong>Superlatives:</strong> X. the <strong>most exciting</strong> · O. the <strong>most difficult</strong></li>
<li><strong>Comparative Adjectives:</strong> X. <strong>taller, better, more important</strong> · O. <strong>faster, worse, more comfortable</strong></li>
<li><strong>Talk About (örnek):</strong> X. My dream holiday is staying at an eco-friendly seaside resort for a week and taking boat excursions. · O. My dream home in 2050 will have solar panels, smart ventilation, and a robot helper.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-86', sayfalar: [86], guncelleme: G,
    konu: 'Theme 4 Reading: The Future of Housing',
    giris: "Sayfa 86'da geleceğin akıllı ve enerji tasarruflu evlerini anlatan okuma parçasının görsel seçimini (1b), özetini (2), metin sorularını (3) ve kişisel görüş sorularını (4) çözüyoruz.",
    etkinlikler: [{
      tur: 'Reading · Ex. 1-4', baslik: 'Geleceğin evleri okuma soruları', sayfa: 86,
      sorular: [
        { no: '1b & 2', soru: 'Metin hangi görselle ilgilidir ve en uygun özeti hangisidir?',
          cevap: '<strong>1b: 1. fotoğraf</strong> (güneş panelli modern akıllı ev) · <strong>2: b) Innovations are making houses smarter and more energy-efficient.</strong>' },
        { no: '3', soru: 'Metne göre 1-3 numaralı soruları cevaplayınız.',
          cevap: `<ul>
<li><strong>1.</strong> They will use solar panels and smart appliances to optimise energy usage.</li>
<li><strong>2.</strong> They will recognise daily routines and respond to voice commands.</li>
<li><strong>3.</strong> Some argue that renovating traditional houses instead of replacing them with high-tech alternatives would be more sustainable.</li>
</ul>` },
        { no: '4', soru: '1-3 numaralı görüş sorularına örnek cevaplar veriniz.', ornekCevap: true,
          cevap: `<ul>
<li><strong>1:</strong> Yes, I would like to live in one because automatic lighting and energy saving make life comfortable and eco-friendly.</li>
<li><strong>2:</strong> I’d like a smart ventilation system that keeps indoor air clean automatically.</li>
<li><strong>3:</strong> I think renovating traditional houses with solar panels and better insulation is a smart and sustainable balance.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-87', sayfalar: [87], guncelleme: G,
    konu: 'Theme 4 Writing: Aile bireylerinin gelecek planları',
    giris: "Sayfa 87'de aile bireylerinin gelecek planları hakkında örnek notlar (1a-b) ve verilen giriş-gelişme-sonuç yapısına uygun 100-120 kelimelik örnek bir paragraf (3) paylaşıyoruz.",
    etkinlikler: [{
      tur: 'Writing · Ex. 1-3', baslik: 'Aile planları üzerine paragraf yazma', sayfa: 87,
      sorular: [
        { no: '1a-b & 3', soru: 'Aile bireylerinin gelecek planlarını anlatan 100-120 kelimelik örnek paragraf yazınız.', ornekCevap: true,
          cevap: `<p>In my family, everyone has exciting dreams and plans for the future. First, my father plans to build a small garden greenhouse because he loves growing organic vegetables. He is already reading books about gardening. Second, my mother wants to learn photography and travel around Türkiye. She thinks taking photos of nature and historical places will help her relax and share beautiful memories. Finally, my younger brother dreams of becoming a robotics engineer because he enjoys designing smart machines that help people with household chores. As for me, I hope to study architecture and design energy-efficient houses. I believe our family plans are inspiring, and I hope all of us work hard and achieve our goals one day.</p>` },
      ],
    }],
  },
  {
    slug: 'sayfa-88', sayfalar: [88], guncelleme: G,
    konu: 'Theme 4 CLIL & Culture: Derinkuyu’dan Uluslararası Uzay İstasyonu’na (ISS)',
    giris: "Sayfa 88'de Nevşehir'deki tarihî Derinkuyu Yeraltı Şehri ile Uluslararası Uzay İstasyonu'nu (ISS) karşılaştıran okuma metninin başlık tahminini (1a) ve 6 sorusunu (1b) cevaplıyoruz.",
    etkinlikler: [{
      tur: 'CLIL & Culture', baslik: 'Derinkuyu ve ISS okuma soruları', sayfa: 88,
      sorular: [
        { no: '1a', soru: 'Başlık ve ilk cümle metin hakkında ne anlatıyor?',
          cevap: 'They tell us that the text compares two impressive human habitats from different eras: the ancient underground city of Derinkuyu and the modern International Space Station (ISS).' },
        { no: '1b', soru: 'Metne göre 1-6 numaralı soruları cevaplayınız.',
          cevap: `<ul>
<li><strong>1.</strong> People built it underground to hide from enemies and bad weather.</li>
<li><strong>2.</strong> It serves as a laboratory in space where astronauts do experiments and helps scientists prepare for future space missions.</li>
<li><strong>3.</strong> It had tunnels, rooms, ventilation systems, kitchens, sleeping rooms, and even schools.</li>
<li><strong>4.</strong> They experience microgravity, eat special food, and sleep in floating sleeping bags.</li>
<li><strong>5.</strong> Alper Gezeravcı is the first Turkish astronaut; he travelled to the ISS in 2024 and carried out scientific experiments there.</li>
<li><strong>6 (örnek):</strong> I would choose to visit the ISS because experiencing microgravity and seeing Earth from space would be unforgettable.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-89', sayfalar: [89], guncelleme: G,
    konu: 'Theme 4 Story: Track 20 (Kaya’nın Gelecek Evi Rüyası)',
    giris: "Sayfa 89'da Track 20 resimli hikâyesinde (s. 177-178) Kaya'nın rüyasında gördüğü yapay zekâ asistanlı gelecek evi hakkındaki soruları çözüyoruz.",
    etkinlikler: [{
      tur: 'Story · Track 20', baslik: 'Resimli hikâye soruları', sayfa: 89,
      sorular: [
        { no: '1', soru: 'Where does the story take place?',
          cevap: 'It takes place in <strong>Kaya’s dream future house</strong> (and at the end in his real living room when his mum wakes him up).' },
        { no: '2a', soru: 'What did Kaya ask the AI Assistant to do for him?',
          cevap: 'He asked the AI Assistant to make him a cup of hot chocolate using the kitchen appliance and to play an action film.' },
        { no: '2b', soru: 'Kaya’nın rüyasındaki gibi bir evde yaşamak ister miydiniz? Neden?', ornekCevap: true,
          cevap: 'Yes, I would like to live in a house like that because automated lighting, smart ventilation, and helpful appliances make daily life much easier and cleaner.' },
      ],
    }],
  },
  {
    slug: 'sayfa-90', sayfalar: [90], guncelleme: G,
    konu: 'Theme 4 Reflection & Project: Aile tatili posteri ve öz değerlendirme',
    giris: "Sayfa 90'da örnek bir aile tatili posteri planı ve tema sonu tarama sorularının örnek cevaplarını paylaşıyoruz.",
    etkinlikler: [{
      tur: 'Reflection & Project', baslik: 'Aile tatili posteri örneği', sayfa: 90,
      sorular: [
        { no: '1 (Poster)', soru: 'Aile tatili posteri için gerekli tüm maddeleri içeren örnek plan nasıl yazılır?', ornekCevap: true,
          cevap: `<ul>
<li><strong>Location &amp; Reason:</strong> Kaş, Antalya — because it has clean beaches, historical sites, and calm nature.</li>
<li><strong>Accommodation:</strong> A small eco-friendly bed and breakfast near the sea.</li>
<li><strong>Duration:</strong> 5 days (10–15 July).</li>
<li><strong>Activities:</strong> Swimming, a one-day boat excursion, visiting ancient ruins, and taking family photos.</li>
<li><strong>Budget:</strong> Around 18,000 TL total (booking early to keep it affordable).</li>
</ul>` },
        { no: '2', soru: 'Tema tarama sorularına örnek cevaplar nelerdir?', ornekCevap: true,
          cevap: '1) I liked the visuals on pages 86 and 89 the most. · 2) I learned how smart homes save energy and how to compare things using <em>as...as</em> and <em>the same as</em>. · 3) energy-efficient, renewable, ventilation, all-inclusive, appliances.' },
      ],
    }],
  },
];
