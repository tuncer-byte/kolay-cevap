import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf İngilizce (ÇYDEM) Ders Kitabı, Theme 7: Life in Nature & Global Problems (sayfa 123-138).
 * Dijital hikâye (s. 167-168) ve Track 33-39 dinleme metinleri (s. 181-183) esas alınmıştır.
 */
const G = '2026-12-05';

export const sayfalar123_138: CevapSayfasi[] = [
  {
    slug: 'sayfa-123', sayfalar: [123], guncelleme: G,
    konu: 'Theme 7 Overview: Life in Nature & Global Problems',
    giris: "7. temanın giriş sayfası olan 123. sayfada teknolojinin küresel sağlık ve çevre sorunları üzerindeki etkileri, ilgi cümlecikleri (which/where/when/whose/whom), fiilden isim türetme (-ing) ve sosyal dil ifadeleri tanıtılıyor.",
    konuOzeti: [
      'Let’s go green by using less plastic!: Daha az plastik kullanarak çevre dostu olalım!',
      'The writing on the wall is clear: we need to protect the environment!: Tehlike işaretleri açık: çevreyi korumamız gerekiyor!',
      'Her new idea about protecting green areas is making waves!: Yeşil alanları korumayla ilgili yeni fikri büyük yankı uyandırıyor!',
      'An urgent step in the right direction with technology is needed!: Teknolojiyle doğru yönde acil bir adım atılması gerekiyor!',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Sosyal dil ifadelerini pekiştir', sayfa: 123,
      sorular: [
        { no: '1', soru: '“Go green” ve “make waves” ifadeleri ne anlama gelir?',
          cevap: '<strong>Go green:</strong> Çevre dostu alışkanlıklar benimsemek.<br><strong>Make waves:</strong> Yeni bir fikir veya çalışmayla büyük etki / yankı uyandırmak.' },
        { no: '2', soru: '“The writing on the wall” deyimi burada neyi ifade eder?',
          cevap: 'Yaklaşan bir tehlikenin veya sorunun (çevre kirliliği gibi) açıkça ortada olması anlamına gelir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-124-125', sayfalar: [124, 125], guncelleme: G,
    konu: 'Theme 7 Digital Story: Teknoloji, Sağlık ve Çevre',
    giris: "Sayfa 124 ve 125'te Prof. Yılmaz'ın “Technology on Global Issues” sunumundaki sağlık ve doğa teknolojisi slaytları eşliğinde Theme 7 dijital hikâyesinin (s. 167-168) ana konusunu belirliyoruz.",
    etkinlikler: [{
      tur: 'Digital Story · Exercise 1', baslik: 'Dijital hikâyenin ana konusu', sayfa: 124,
      sorular: [
        { no: '1', soru: 'What is the topic mainly about? (a / b)',
          cevap: '<strong>a. Technology, Health and Environment</strong>',
          aciklama: 'Selin, Liam ve Dr. Miller biyoyakıtlar, yapay zekânın hastalıkları erken teşhis etmesi, veri gizliliği, ekran bağımlılığı ve karbon yakalama teknolojileri üzerine konuşmaktadır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-126', sayfalar: [126], guncelleme: G,
    konu: 'Theme 7 Listening & Watching: Görsel seçimi, tablo, Doğru/Yanlış ve sunum görseli',
    giris: "Sayfa 126'da dijital hikâyedeki resimleri işaretliyor (1), cümleleri Health/Nature olarak sınıflıyor (2), Doğru/Yanlış sorularını yanıtlıyor (3) ve 124-125. sayfa görsellerini inceliyoruz (4).",
    etkinlikler: [
      {
        tur: 'Listening & Watching · Ex. 1-2', baslik: 'Görsel seçimi ve etki şeması', sayfa: 126,
        sorular: [
          { no: '1', soru: 'Dijital hikâyeyle ilgili resimleri işaretleyiniz.',
            cevap: '<strong>✓ technology in health</strong> · <strong>✓ natural energy sources</strong> · <strong>✓ nature</strong>',
            aciklama: '<em>cooking</em> (yemek pişirme) hikâyede yer almaz.' },
          { no: '2', soru: '1-4 numaralı cümleleri Health ve Nature başlıklarına yerleştiriniz.',
            cevap: `<ul>
<li><strong>Health:</strong> 1) Doctors use technology to identify diseases. · 3) Smart systems help during medical emergencies.</li>
<li><strong>Nature:</strong> 2) New farming methods protect nature. · 4) Sustainable energy sources protect the planet.</li>
</ul>` },
        ],
      },
      {
        tur: 'Listening & Watching · Ex. 3-4', baslik: 'True / False ve 124-125. sayfa soruları', sayfa: 126,
        sorular: [
          { no: '3 (1-5)', soru: 'İfadelerin True (T) veya False (F) olduğunu belirleyiniz.',
            cevap: `<ul>
<li><strong>1. T</strong> (Liam biyoyakıtların karbon salımını azalttığını söyler.)</li>
<li><strong>2. T</strong> (Selin yapay zekânın mikropları ve hastalıkları tespit etmede kullanıldığını belirtir.)</li>
<li><strong>3. F</strong> (Dr. Miller teknoloji değil <strong>sağlık (healthcare)</strong> alanında uzmandır; veri güvenliğinin kritik olduğunu belirtmiştir.)</li>
<li><strong>4. T</strong> (Pandemi sürecinde aşırı kullanımın bağımlılık, obezite ve ruh sağlığı sorunlarına yol açtığını söyler.)</li>
<li><strong>5. F</strong> (Liam genetiği değiştirilmiş ürünlerin ekosistemleri <strong>tehdit edebileceğini</strong> söyler.)</li>
</ul>` },
          { no: '4', soru: '124-125. sayfalardaki görselde ne görüyorsunuz ve sağlıkla ilgili kaç slayt vardır?',
            cevap: '<strong>1.</strong> A speaker (Prof. Yılmaz) giving a presentation about technology, health and the environment to students/an audience in an auditorium.<br><strong>2.</strong> There are <strong>4</strong> slides specifically related to health care (CT/MRI scan, 6 medical checkup icons, mobile AI health app, and microscope/vaccine).' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-127', sayfalar: [127], guncelleme: G,
    konu: 'Theme 7 Sequence & Pronunciation: Olay sırası ve Track 33-35',
    giris: "Sayfa 127'de dijital hikâye cümlelerini sıraya koyuyor (5) ve Track 33-35 telaffuz alıştırmalarında ses eşleştirip farklı olan kelimeyi buluyoruz.",
    etkinlikler: [
      {
        tur: 'Listening & Watching · Ex. 5', baslik: 'Olay ekleme ve sıralama', sayfa: 127,
        sorular: [
          { no: '5a', soru: 'Eksik cümleyi (g) tamamlayınız.',
            cevap: '<strong>g.</strong> Dr Miller warns about the health risks of overusing technology and stresses the balance between technology and nature.', ornekCevap: true },
          { no: '5b', soru: 'Cümleleri dijital hikâyedeki sıraya koyunuz.',
            cevap: '<strong>1. d</strong> → <strong>2. e</strong> → <strong>3. c</strong> → <strong>4. a</strong> → <strong>5. b</strong> → <strong>6. g (aşırı kullanım ve denge)</strong> → <strong>7. f</strong>' },
        ],
      },
      {
        tur: 'Pronunciation · Ex. 2-3', baslik: 'Ses eşleştirme ve farklı sesi bulma (Track 34-35)', sayfa: 127,
        sorular: [
          { no: '2a', soru: 'A sütunundaki kelimeleri aynı sese sahip B sütunu kelimeleriyle eşleştiriniz.',
            cevap: '<strong>1) parent → d) party</strong> (/p/) · <strong>2) listen → f) fasten</strong> (sessiz t) · <strong>3) disease → g) reason</strong> (/z/) · <strong>4) sustainability → e) significant</strong> (/s/) · <strong>5) island → a) aisle</strong> (sessiz s) · <strong>6) chunk → c) jungle</strong> (/ʌŋ/) · <strong>7) true → h) clue</strong> (/uː/) · <strong>8) guess → b) guide</strong> (/g/, sessiz u)' },
          { no: '3a', soru: 'Track 35’e göre farklı sese sahip (odd one) kelimeyi işaretleyiniz.',
            cevap: '<strong>1. ✓ queue</strong> (/kjuː/; diğerleri /kw/) · <strong>2. ✓ show</strong> (/ʃ/; diğerleri /s/) · <strong>3. ✓ thought</strong> (/θ/; diğerleri /t/)' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-128', sayfalar: [128], guncelleme: G,
    konu: 'Theme 7 Vocabulary: Küresel sağlık ve çevre sorunları kelimeleri',
    giris: "Sayfa 128'de dijital hikâye için uygun başlığı seçiyor (1) ve metindeki ipuçlarından yararlanarak hedef kelimelerin anlam cümlelerini tamamlıyoruz (2).",
    etkinlikler: [{
      tur: 'Vocabulary · Ex. 1-2', baslik: 'Başlık seçimi ve metin ipuçları', sayfa: 128,
      sorular: [
        { no: '1a-b', soru: 'Uygun başlığı seçip hikâyeden doğa sorunlarıyla ilgili 3 ifade yazınız.',
          cevap: '<strong>1a: a. Technology, Health, and Nature</strong><br><strong>1b:</strong> <em>contamination, overproduction, wastefulness</em> (ayrıca <em>commercial farming, pollution, carbon emissions</em>)' },
        { no: '2b (1-6)', soru: 'Eğik yazılmış kelimelerle ilgili 1-6. cümleleri metindeki ipuçlarıyla tamamlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> ...<strong>organisms can spread to large populations</strong>.</li>
<li><strong>2.</strong> ...<strong>companies produce huge amounts of food</strong>.</li>
<li><strong>3.</strong> ...<strong>more food is produced than people actually need</strong>.</li>
<li><strong>4.</strong> ...<strong>large amounts of unused food are thrown away carelessly</strong>.</li>
<li><strong>5.</strong> ...<strong>harmful chemicals damage ecosystems and natural resources</strong>.</li>
<li><strong>6.</strong> ...<strong>taking in and trapping these gases to help protect the environment</strong>.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-129', sayfalar: [129], guncelleme: G,
    konu: 'Theme 7 Vocabulary: Tanımlar ve bilim projesi diyaloğu (Track 36)',
    giris: "Sayfa 129'da hedef kelimeleri tanımlarıyla eşleştiriyor (3), Kaan ve Nora'nın bilim projesi diyaloğunu Track 36 ile tamamlıyor (5) ve diyalog örnekleri oluşturuyoruz (4, 6).",
    etkinlikler: [
      {
        tur: 'Vocabulary · Ex. 3-4', baslik: 'Tanım tamamlama ve konuşma', sayfa: 129,
        sorular: [
          { no: '3 (1-7)', soru: '1-7. tanımları tamamlayınız (bir şık fazladır).',
            cevap: '<strong>1-f</strong> (Overproduction) · <strong>2-d</strong> (Germ) · <strong>3-g</strong> (Absorb) · <strong>4-a</strong> (Heal) · <strong>5-e</strong> (Wastefulness) · <strong>6-h</strong> (Detect) · <strong>7-b</strong> (Contamination)',
            aciklama: '<em>c. for business and profit</em> ifadesi (commercial farming) fazladır.' },
          { no: '4', soru: 'Küresel bir sorunu çözebilecek teknoloji hakkında konuşunuz.',
            cevap: '<strong>Örnek:</strong> Carbon capture machines absorb harmful gases from the air, while AI systems detect germs early and reduce suffering.', ornekCevap: true },
        ],
      },
      {
        tur: 'Vocabulary · Ex. 5-6', baslik: 'Kaan ve Nora diyaloğu (Track 36)', sayfa: 129,
        sorular: [
          { no: '5a (1-5)', soru: '1-5. boşlukları uygun kelimelerle doldurunuz.',
            cevap: '<strong>(1)</strong> contamination · <strong>(2)</strong> wastefulness · <strong>(3)</strong> overproduction · <strong>(4)</strong> Commercial farming · <strong>(5)</strong> absorb' },
          { no: '5a (6-10)', soru: '6-10. boşlukları doldurunuz.',
            cevap: '<strong>(6)</strong> germ · <strong>(7)</strong> detect · <strong>(8)</strong> heal · <strong>(9)</strong> suffering · <strong>(10)</strong> healthcare' },
          { no: '6', soru: 'Çevre uzmanı ve teknoloji geliştiricisi rolleriyle kısa bir diyalog kurunuz.',
            cevap: '<strong>Expert:</strong> Wastefulness and contamination destroy natural habitats.<br><strong>Developer:</strong> Yes, smart sensors detect water pollution early and help protect nature.', ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-130', sayfalar: [130], guncelleme: G,
    konu: 'Theme 7 Vocabulary Game: Kelime-Tanım Eşleştirme ve Cümleler',
    giris: "Sayfa 130'daki kelime oyununda 10 sorunun karşılığı olan hedef kelimeleri bulup her biriyle örnek birer cümle yazıyoruz.",
    etkinlikler: [{
      tur: 'Vocabulary Game · Ex. 2-4', baslik: '10 tanım eşleştirme ve örnek cümleler', sayfa: 130,
      sorular: [
        { no: '1-5', soru: '1-5. soruların karşılığı olan kelimeleri bulunuz.',
          cevap: '<strong>1.</strong> a germ · <strong>2.</strong> to detect · <strong>3.</strong> a suffering · <strong>4.</strong> to heal · <strong>5.</strong> healthcare' },
        { no: '6-10', soru: '6-10. soruların karşılığı olan kelimeleri bulunuz.',
          cevap: '<strong>6.</strong> commercial farming · <strong>7.</strong> wastefulness · <strong>8.</strong> overproduction · <strong>9.</strong> contamination · <strong>10.</strong> to absorb' },
        { no: '4', soru: 'Hedef kelimelerle örnek cümleler yazınız.',
          cevap: '<strong>Örnekler:</strong> AI helps doctors <em>detect</em> diseases early. Modern <em>healthcare</em> reduces human <em>suffering</em>. Trees <em>absorb</em> carbon dioxide and prevent <em>contamination</em> effects.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-131', sayfalar: [131], guncelleme: G,
    konu: 'Theme 7 Grammar: İlgi Cümlecikleri (which, where, when, whose, whom)',
    giris: "Sayfa 131'de bir isim hakkında temel veya ek bilgi veren ilgi zamirlerini/zarflarını (which, where, when, whose, whom) diyalog örnekleriyle analiz edip kuralları çıkarıyoruz.",
    etkinlikler: [{
      tur: 'Grammar · Ex. 1', baslik: 'Cümle numaralarını inceleme ve kurallar', sayfa: 131,
      sorular: [
        { no: '1c', soru: '1-8 numaralı diyalog cümlelerini işlevlerine göre sınıflandırınız.',
          cevap: `<ul>
<li><strong>information about a place:</strong> 1, 3</li>
<li><strong>information about a time:</strong> 5, 7</li>
<li><strong>information about a possession:</strong> 2, 4</li>
<li><strong>information about the object of a verb/preposition:</strong> 6, 8</li>
<li><strong>essential information (no commas):</strong> 2, 6</li>
<li><strong>extra information between commas:</strong> 1, 3, 4, 5, 7, 8</li>
</ul>` },
        { no: '1d', soru: '1-5. kuralları tamamlayınız.',
          cevap: '<strong>1. which</strong> · <strong>2. where</strong> · <strong>3. when</strong> · <strong>4. whose</strong> · <strong>5. whom</strong>' },
      ],
    }],
  },
  {
    slug: 'sayfa-132', sayfalar: [132], guncelleme: G,
    konu: 'Theme 7 Grammar: Metin tamamlama (when/where/whom/whose) ve Gerund (-ing)',
    giris: "Sayfa 132'de sağlık teknolojileri metnini ilgi zamirleriyle tamamlıyor (2) ve doğada yapılan etkinliklerde fiilden isim türeten -ing (gerund) yapısını Track 37 ile uyguluyoruz (4-6).",
    etkinlikler: [
      {
        tur: 'Grammar · Ex. 2-3', baslik: 'How Technology Is Changing Healthcare ve tahmin oyunu', sayfa: 132,
        sorular: [
          { no: '2a (1-4)', soru: '1-4. boşlukları “when, where, whom, whose” ile doldurunuz.',
            cevap: '<strong>(1)</strong> whom · <strong>(2)</strong> where · <strong>(3)</strong> when · <strong>(4)</strong> whom' },
          { no: '2a (5-8)', soru: '5-8. boşlukları doldurunuz.',
            cevap: '<strong>(5)</strong> when · <strong>(6)</strong> whose · <strong>(7)</strong> whose · <strong>(8)</strong> where' },
          { no: '3a', soru: 'where / when / whose / whom kullanarak bilmece cümleler kurunuz.',
            cevap: '<strong>A:</strong> It is a quiet place where people read or borrow books. <strong>B:</strong> A library!', ornekCevap: true },
        ],
      },
      {
        tur: 'Grammar · Ex. 4-6', baslik: 'Gerund (-ing) kuralı ve Track 37', sayfa: 132,
        sorular: [
          { no: '4b', soru: 'Fiil sonuna -ing eklenerek yapılan isimleri (gerund) ne zaman kullanırız?',
            cevap: 'Bir eylemin kendisinden isim (özne veya nesne) olarak bahsederken kullanırız (ör. <em>Swimming is refreshing</em>, <em>caring for plants</em>).' },
          { no: '5', soru: 'Doğru seçeneği yuvarlak içine alınız (Track 37).',
            cevap: '<strong>(1) Going</strong> · <strong>(2) sitting</strong> · <strong>(3) watch</strong> · <strong>(4) Camping</strong> · <strong>(5) to pick</strong> · <strong>(6) to observe</strong>' },
          { no: '6', soru: 'Doğadaki etkinliklerle ilgili kendi fikrinizi paylaşınız.',
            cevap: '<strong>Örnek:</strong> I think camping in the forest is exciting, and observing the stars at night is peaceful.', ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-133', sayfalar: [133], guncelleme: G,
    konu: 'Theme 7 Grammar Game: Relative Clause Detectives',
    giris: "Sayfa 133'teki dedektiflik oyununda kayıp kemanın gizemini çözmek için 10 ipucunu uygun ilgi zamiriyle (who, which/that, whom, whose, when) doğru şıkla birleştiriyoruz.",
    etkinlikler: [{
      tur: 'Grammar Game · Exercise 1', baslik: '10 dedektif ipucu ve Bonus Round', sayfa: 133,
      sorular: [
        { no: '1-5', soru: '1-5. ipuçlarını Suspect List (A-J) ve doğru zamirle tamamlayınız.',
          cevap: `<ul>
<li><strong>1 → E:</strong> The students <strong>who</strong> play the cello noticed something strange.</li>
<li><strong>2 → D:</strong> The locker <strong>which / that</strong> held the violin was empty on Monday morning.</li>
<li><strong>3 → A:</strong> The concert <strong>which / that</strong> took place on Saturday was a big success.</li>
<li><strong>4 → I:</strong> The teacher <strong>whom / who</strong> we all trusted helped everyone find the clues.</li>
<li><strong>5 → H:</strong> The room <strong>which / that</strong> was used for practice was left open.</li>
</ul>` },
        { no: '6-10', soru: '6-10. ipuçlarını tamamlayınız.',
          cevap: `<ul>
<li><strong>6 → B:</strong> The case <strong>which / that</strong> holds all the musical instruments was locked.</li>
<li><strong>7 → J:</strong> The moment <strong>when</strong> everyone left the hall was when it disappeared.</li>
<li><strong>8 → F:</strong> The boy <strong>whose</strong> shoes were muddy claimed he hadn’t been in the room.</li>
<li><strong>9 → C:</strong> The suspect <strong>who / that</strong> borrowed the violin without asking was caught.</li>
<li><strong>10 → G:</strong> The girl <strong>who / that</strong> helped organise the event said she saw nothing.</li>
</ul>` },
        { no: 'Bonus', soru: 'İlgi cümleciği (relative clause) içeren 2 yeni dedektif ipucu yazınız.',
          cevap: '<strong>1.</strong> The security camera <strong>which</strong> was near the door recorded a footprint.<br><strong>2.</strong> The student <strong>whose</strong> backpack was open returned the sheet music.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-134', sayfalar: [134], guncelleme: G,
    konu: 'Theme 7 Reading: Kral Kelebekleri ve Çevre Sorunları (Track 38)',
    giris: "Sayfa 134'te Kral (Monarch) kelebeklerinin Kuzey Amerika'dan Meksika'ya uzanan göç yolculuğunu, karşılaştıkları tehditleri ve teknolojinin sağladığı çözümleri okuyor ve paragraf başlıklarını eşleştiriyoruz.",
    etkinlikler: [{
      tur: 'Reading · Ex. 1', baslik: 'Ana fikir ve paragraf başlıkları', sayfa: 134,
      sorular: [
        { no: '1a', soru: 'Metnin ana fikri nedir?',
          cevap: 'The text is mainly about <strong>monarch butterflies, their long winter migration, the environmental threats they face, and how technology helps protect them</strong>.' },
        { no: '1b', soru: 'a-d başlıklarını Student A-D paragraflarıyla eşleştiriniz.',
          cevap: `<ul>
<li><strong>Student A → b) The Danger of Deforestation</strong></li>
<li><strong>Student B → d) Water Pollution and the Loss of Drinking Spots</strong></li>
<li><strong>Student C → c) Air Pollution and its Effects on Monarchs</strong></li>
<li><strong>Student D → a) Climate Change and Unexpected Weather</strong></li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-135', sayfalar: [135], guncelleme: G,
    konu: 'Theme 7 Reading & Writing: Küresel Çevre Sorunları ve Çözüm Paragrafı',
    giris: "Sayfa 135'te Kral kelebekleri metnindeki sayısal verileri dolduruyor (2b), ek bilgi veren cümleler kuruyor (3) ve teknoloji/yapay zekâ çözümü içeren sloganlı bir paragraf yazıyoruz (4).",
    etkinlikler: [
      {
        tur: 'Reading · Ex. 2b', baslik: 'Boşluk doldurma', sayfa: 135,
        sorular: [
          { no: '2b (1-4)', soru: 'Metindeki bilgilere göre 1-4. boşlukları doldurunuz.',
            cevap: '<strong>1. thousands of</strong> · <strong>2. 5</strong> · <strong>3. Over 80</strong> · <strong>4. 85</strong>' },
        ],
      },
      {
        tur: 'Writing · Ex. 1-4', baslik: 'Sorular, birleşik cümleler ve örnek paragraf', sayfa: 135,
        sorular: [
          { no: '1-2', soru: 'Kral kelebekleri hakkında sizi ne şaşırttı? Önemli küresel çevre sorunları nelerdir?',
            cevap: '<strong>Örnek:</strong> I was surprised that their population dropped by 85% and that they travel thousands of kilometres. Important global problems include <em>climate change, deforestation, air pollution, water pollution and wastefulness</em>.', ornekCevap: true },
          { no: '3', soru: 'Virgüller arasında ek bilgi veren cümleleri tamamlayınız.',
            cevap: '<strong>1.</strong> Air pollution, <strong>which comes from factories and exhaust gases</strong>, harms plants and living beings.<br><strong>2.</strong> Wild animals, <strong>whose habitats are shrinking due to deforestation</strong>, need protected green zones.', ornekCevap: true },
          { no: '4a', soru: 'Küresel bir çevre sorununu ve teknoloji/yapay zekâ ile çözümünü anlatan sloganlı bir paragraf yazınız.',
            cevap: '<strong>Örnek Paragraf:</strong> Water pollution, which is caused by plastic waste and harmful chemicals, threatens marine animals and clean drinking sources. Over 80% of freshwater sources contain plastic. Using AI-powered water filters and smart river sensors can help detect contamination early and remove pollutants automatically. This solution will protect ecosystems and keep water safe for both people and wildlife. <em>Clean Water Today, Healthy Planet Tomorrow!</em>', ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-136', sayfalar: [136], guncelleme: G,
    konu: 'Theme 7 CLIL & Culture: Sanal Doktor Uygulaması (SympTech)',
    giris: "Sayfa 136'da boğaz ağrısı ve ateş şikâyetiyle sanal doktor uygulaması kullanan Emma'nın hikâyesini okuyup soruları cevaplıyor ve hikâyeye bir son yazıyoruz.",
    etkinlikler: [{
      tur: 'CLIL & Culture · Ex. 1-4', baslik: 'SympTech okuma soruları ve hikâye tamamlama', sayfa: 136,
      sorular: [
        { no: '1-2', soru: 'Sağlıkla ilgili bir uygulama biliyor musunuz? Metinde geçen uygulamanın adı nedir?',
          cevap: '<strong>1. Örnek:</strong> e-Nabız helps users view their test results and appointments.<br><strong>2.</strong> The application’s name is <strong>SympTech</strong>.' },
        { no: '3 (1-5)', soru: '1-5. okuma sorularını metne göre yanıtlayınız.',
          cevap: `<ul>
<li><strong>1. Main characters:</strong> Emma, her mother, the virtual doctor, and Emma’s grandfather.</li>
<li><strong>2. Setting:</strong> At Emma’s home, in front of a screen.</li>
<li><strong>3. Emma’s problem:</strong> She had a sore throat and a fever (a mild throat infection).</li>
<li><strong>4. Why grandfather is worried:</strong> He worries technology could undermine the real doctor-patient relationship and that their medical data might be misused.</li>
<li><strong>5. Why virtual doctors are important:</strong> Patients don’t wait for hours in hospitals; they check allergies and test results quickly, monitor temperature, and support recovery.</li>
</ul>` },
        { no: '4', soru: 'Emma’nın son cümlesini tamamlayarak metne bir son yazınız.',
          cevap: '<em>“Perhaps in the future, virtual doctors and real doctors will work together as a team to offer safe, caring and efficient treatment for everyone.”</em>', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-137', sayfalar: [137], guncelleme: G,
    konu: 'Theme 7 Story: Kaya’nın Bilim Rüyası (Track 39)',
    giris: "Sayfa 137'de Kaya'nın rüyasında sağlık ve çevre sorunlarının teknolojiyle çözüldüğü bir dünyayı görüp bilim insanı olmaya karar vermesini anlatan çizgi hikâyeyi (Track 39) yanıtlıyoruz.",
    etkinlikler: [{
      tur: 'Story · Ex. 1-2', baslik: 'Çizgi hikâye soruları', sayfa: 137,
      sorular: [
        { no: '1', soru: 'Resimlerde kaç farklı yer görünmektedir?',
          cevap: 'There are <strong>4</strong> different places: (1-2) an AI healthcare room / hospital, (3) an eco-city with wind turbines and solar panels, (4) a green forest with scientists, and (5-6) Kaya’s bedroom.' },
        { no: '2 (1)', soru: 'How does technology help both humans and the environment in the story?',
          cevap: 'In healthcare, AI helps emergency services detect germs, heal infections and manage pandemics. For the environment, eco-cities use biofuel and alternative energy, reduce plastic, and scientists use tech to lower deforestation and carbon emissions.' },
        { no: '2 (2)', soru: 'Why do you think Kaya felt hopeful and excited when he woke up?',
          cevap: 'Because he dreamed of a bright, sustainable future where science and technology solve severe health and pollution crises, which inspired him to become a scientist.' },
      ],
    }],
  },
  {
    slug: 'sayfa-138', sayfalar: [138], guncelleme: G,
    konu: 'Theme 7 Reflection & Project: Çevre Dostu Teknolojiler ve Öz Değerlendirme',
    giris: "Sayfa 138'de küresel bir sorun üzerine sunum önerisi (1), doğaya yardımcı olan teknolojileri seçme (2), çevre dostu adımlar (3) ve tema değerlendirmesi (4) yer alıyor.",
    etkinlikler: [{
      tur: 'Reflection & Project · Ex. 1-4', baslik: 'Çevre dostu teknolojiler ve yansıtma', sayfa: 138,
      sorular: [
        { no: '2', soru: 'Doğaya yardımcı olan teknolojileri işaretleyiniz.',
          cevap: '<strong>✓ Solar panels</strong> · <strong>✓ Artificial intelligence</strong> · <strong>✓ Carbon capture technology</strong> · <strong>✓ Smart farming systems</strong> · <strong>✓ Electric cars</strong> · <strong>✓ Compost bins</strong> · <strong>✓ Drones for monitoring wildlife</strong> · <strong>✓ Biofuels</strong> · <strong>✓ Recycling machines</strong> · <strong>✓ Wind turbines</strong>',
          aciklama: '<em>Fossil fuels</em> (fosil yakıtlar) ve <em>Plastic packaging</em> (plastik ambalaj) doğaya zarar verir, işaretlenmez.' },
        { no: '3', soru: 'Şehrinizi daha yeşil (go green) yapmak için neler yapabilirsiniz?',
          cevap: '<strong>Örnek:</strong> We can use less plastic, sort rubbish for recycling bins, plant trees in parks, and use bicycles or public transport.', ornekCevap: true },
        { no: '4b', soru: '7. temayla ilgili 1-3. cümleleri tamamlayınız.',
          cevap: '<strong>1.</strong> My favourite part is the Monarch butterflies text (p. 134). · <strong>2.</strong> I like the visuals on pp. 124-125. · <strong>3.</strong> Five words I remember: <em>germ, detect, absorb, contamination, healthcare</em>.', ornekCevap: true },
      ],
    }],
  },
];
