import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf İngilizce (ÇYDEM) Ders Kitabı, Theme 8: Life in the Universe & Future (sayfa 139-154)
 * ve Well-Being etkinlikleri (sayfa 155-158).
 * Dijital hikâye (s. 168-169) ve Track 40-45 dinleme metinleri (s. 184-185) esas alınmıştır.
 */
const G = '2026-12-05';

export const sayfalar139_158: CevapSayfasi[] = [
  {
    slug: 'sayfa-139', sayfalar: [139], guncelleme: G,
    konu: 'Theme 8 Overview: Life in the Universe & Future',
    giris: "8. temanın giriş sayfası olan 139. sayfada zaman yolculuğu, gelecek teknolojileri (robotlar/robotik), gerçekleşmesi mümkün olmayan hayalî durumlar (Type 2), dilek/pişmanlık ifadeleri (wish / if only) ve sosyal dil ifadeleri tanıtılıyor.",
    konuOzeti: [
      'Building a space colony is like a leap in the dark!: Uzay kolonisi kurmak karanlığa atılan bir adım (bilinmeze yolculuk) gibidir!',
      'In robotics, the sky is the limit!: Robotik alanında sınır gökyüzüdür (imkânlar sınırsızdır)!',
      'I felt like I was lost in space when the teacher gave me that maths problem!: Öğretmen o matematik problemini verdiğinde kendimi uzayda kaybolmuş gibi (şaşkın) hissettim!',
      'The astronauts will shoot the stars and give the best effort!: Astronotlar yüksek hedeflere odaklanıp ellerinden gelenin en iyisini yapacaklar!',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Sosyal dil ifadelerini pekiştir', sayfa: 139,
      sorular: [
        { no: '1', soru: '“A leap in the dark” ve “the sky is the limit” deyimleri ne anlama gelir?',
          cevap: '<strong>A leap in the dark:</strong> Sonucu önceden bilinmeyen cesur bir adım atmak.<br><strong>The sky is the limit:</strong> Hiçbir sınır olmaması, her şeyin mümkün olması.' },
        { no: '2', soru: '“Lost in space” burada hangi anlamda kullanılmıştır?',
          cevap: 'Zor bir soru karşısında tamamen şaşkın, kafası karışmış ve ne yapacağını bilemez hâlde olmak anlamına gelir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-140-141', sayfalar: [140, 141], guncelleme: G,
    konu: 'Theme 8 Digital Story: Gelecek Teknolojileri ve Uzayda Yaşam',
    giris: "Sayfa 140 ve 141'de gelecek teknolojileri sergisi (yerçekimsiz itiş, gezegenler arası yolculuk, kuantum ışınlanma, insansı robotlar, dünyalaştırma/terraforming ve uzay taşı koleksiyonu) eşliğinde Theme 8 dijital hikâyesinin (s. 168-169) ana konusunu belirliyoruz.",
    etkinlikler: [{
      tur: 'Digital Story · Exercise 1', baslik: 'Dijital hikâyenin ana konusu', sayfa: 140,
      sorular: [
        { no: '1', soru: 'What is the topic mainly about? (a / b)',
          cevap: '<strong>a. Life in the future with advanced technology</strong>',
          aciklama: 'Hikâyede uzay kolonisi kurma, otonom insansı robotlar, zaman yönetimi, ışınlanma ve Dünya’yı korumanın önemi tartışılmaktadır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-142', sayfalar: [142], guncelleme: G,
    konu: 'Theme 8 Listening & Watching: Görseller, sınıflandırma ve Doğru/Yanlış',
    giris: "Sayfa 142'de dijital hikâyeyle ilgili görsel ve ifadeleri seçiyor (1), zaman yolculuğu ile gelecek teknolojilerini ayırıyor (2), müze görsellerini inceliyor (3) ve Doğru/Yanlış sorularını yanıtlıyoruz (4).",
    etkinlikler: [
      {
        tur: 'Listening & Watching · Ex. 1-2', baslik: 'Görsel/ifade seçimi ve şema', sayfa: 142,
        sorular: [
          { no: '1a', soru: 'Dijital hikâyeyle ilgili resimleri işaretleyiniz.',
            cevap: '<strong>✓ human robot interaction</strong> · <strong>✓ signals from space</strong> · <strong>✓ life in space</strong> · <strong>✓ technology in farming</strong>',
            aciklama: '<em>an underwater city</em> (su altı şehri) hikâyede geçmez.' },
          { no: '1b', soru: 'Dijital hikâyede duyduğunuz ifadeleri işaretleyiniz.',
            cevap: '<strong>✓ space colonies</strong> · <strong>✓ travelling in time</strong> · <strong>✓ robots</strong> · <strong>✓ future technologies</strong>',
            aciklama: '<em>ancient ruins</em> ve <em>travelling for holiday</em> ifadeleri hikâyede yer almaz.' },
          { no: '2', soru: '1-5 numaralı ifadeleri TIME TRAVEL ve FUTURE TECHNOLOGIES başlıklarına yerleştiriniz.',
            cevap: `<ul>
<li><strong>TIME TRAVEL:</strong> 1. Travelling back in time · 3. Visiting the future</li>
<li><strong>FUTURE TECHNOLOGIES:</strong> 2. Home assistant robots · 4. Building houses in space · 5. Agricultural robots</li>
</ul>` },
        ],
      },
      {
        tur: 'Listening & Watching · Ex. 3-4', baslik: 'Sergi görselleri ve True / False', sayfa: 142,
        sorular: [
          { no: '3', soru: '140-141. sayfalardaki insanlar nerededir ve hangi görseller geleceğe ait bir sahneyi göstermektedir?',
            cevap: '<strong>1.</strong> They are in a <strong>future technology and space museum / exhibition</strong>.<br><strong>2.</strong> The wall display panels show future scenes: <em>Future Technologies</em> (antigravity, cybernetic integration, quantum teleportation), <em>Autonomous Systems</em> (farm/medical/caregiver robots), <em>Cosmic Journeys</em> (wormhole), and <em>Terraforming</em>.' },
          { no: '4 (1-5)', soru: 'İfadelerin True (T) veya False (F) olduğunu yazınız.',
            cevap: `<ul>
<li><strong>1. F</strong> (Ms Carter eski icatlardan değil, gelecek teknolojileriyle uzay kolonisi kurmaktan bahseder.)</li>
<li><strong>2. T</strong> (Ryan robotların ev işleri ve inşaatlarda yardım etmesini ister.)</li>
<li><strong>3. F</strong> (Ms Carter uzay görevlerinde zamanlamanın çok kritik olduğunu, küçük bir hatanın felakete yol açabileceğini söyler.)</li>
<li><strong>4. T</strong> (Liam güvenli yolculuk için boyutsal haritalar tasarlamak ister.)</li>
<li><strong>5. T</strong> (Selin “keşke Dünya’dan kaçmadan önce ona daha çok değer verseydik” der.)</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-143', sayfalar: [143], guncelleme: G,
    konu: 'Theme 8 Sequence & Pronunciation: Olay sırası ve Track 40-42',
    giris: "Sayfa 143'te dijital hikâyedeki olayları sıraya koyuyor (5) ve Track 40-42 telaffuz etkinliklerinde ses eşleştirip farklı olan kelimeyi buluyoruz.",
    etkinlikler: [
      {
        tur: 'Listening & Watching · Ex. 5', baslik: 'Olay ekleme ve sıralama', sayfa: 143,
        sorular: [
          { no: '5a', soru: 'Eksik olayı (g) ekleyiniz.',
            cevap: '<strong>g.</strong> Maya talks about ethical robots that help humans emotionally and protect astronauts in space.', ornekCevap: true },
          { no: '5b', soru: 'Cümleleri dijital hikâyedeki oluş sırasına koyunuz.',
            cevap: '<strong>1. b</strong> → <strong>2. e</strong> → <strong>3. f</strong> → <strong>4. c</strong> → <strong>5. a</strong> → <strong>6. g (Maya/duygusal destek)</strong> → <strong>7. d</strong>' },
        ],
      },
      {
        tur: 'Pronunciation · Ex. 2-4', baslik: 'Ses eşleştirme, farklı kelime ve tekerleme (Track 41-42)', sayfa: 143,
        sorular: [
          { no: '2a', soru: 'A ve B sütunundaki aynı sese/özelliğe sahip kelimeleri eşleştiriniz.',
            cevap: '<strong>1) world → f) warm</strong> (/w/) · <strong>2) wrong → d) write</strong> (okunmayan w) · <strong>3) complex → e) explore</strong> (/ks/) · <strong>4) exist → g) exact</strong> (/gz/) · <strong>5) use → b) unite</strong> (/juː/) · <strong>6) system → a) only</strong> (/ɪ/ - /i/) · <strong>7) zone → c) puzzle</strong> (/z/)' },
          { no: '3a', soru: 'Track 42’ye göre okunuşu farklı (odd one) kelimeyi işaretleyiniz.',
            cevap: '<strong>1. ✓ company</strong> (sonu /i/; diğerleri /aɪ/) · <strong>2. ✓ exam</strong> (/gz/; diğerleri /ks/) · <strong>3. ✓ wrap</strong> (w okunmaz /r/; diğerleri /w/)' },
          { no: '4', soru: 'Tekerlemeyi hızlıca okuyunuz.',
            cevap: '<em>“Wendy went with Will to the wild woods.”</em> (/w/ sesini dudakları yuvarlayarak telaffuz ediniz.)', ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-144', sayfalar: [144], guncelleme: G,
    konu: 'Theme 8 Vocabulary: Uzay yolculuğu ve robotik kelimeleri',
    giris: "Sayfa 144'te Ryan ve Maya'nın konuşmalarını okuyarak ana başlığı seçiyor (1) ve metindeki ipuçlarından hedef kelimelerin anlam cümlelerini tamamlıyoruz (3).",
    etkinlikler: [{
      tur: 'Vocabulary · Ex. 1-3', baslik: 'Başlık seçimi ve metin ipuçları', sayfa: 144,
      sorular: [
        { no: '1a-b', soru: 'Uygun başlığı seçiniz ve robotikle ilgili iki ifade yazınız.',
          cevap: '<strong>1a: b. Future Life in Space</strong><br><strong>1b:</strong> <em>autonomous human-robots, industrial robots</em>' },
        { no: '3 (1-4)', soru: '1-4. cümleleri metindeki ipuçlarıyla tamamlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> ...<strong>move from one planet to another instantly</strong>.</li>
<li><strong>2.</strong> ...<strong>change the mistakes people made on Earth</strong>...</li>
<li><strong>3.</strong> ...<strong>a mythical legend</strong>...</li>
<li><strong>4.</strong> ...<strong>depend on technology</strong>...</li>
</ul>` },
        { no: '3 (5-8)', soru: '5-8. cümleleri tamamlayınız.',
          cevap: `<ul>
<li><strong>5.</strong> ...<strong>designing / producing</strong>...</li>
<li><strong>6.</strong> ...<strong>adapt to new environments</strong>...</li>
<li><strong>7.</strong> ...<strong>adjusts / changes its path so it</strong>...</li>
<li><strong>8.</strong> ...<strong>without making</strong>...</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-145', sayfalar: [145], guncelleme: G,
    konu: 'Theme 8 Vocabulary: Tanımlar ve Daisy-Mert diyaloğu (Track 43)',
    giris: "Sayfa 145'te hedef kelimeleri tanımlarıyla eşleştiriyor (4) ve Daisy ile Mert'in gelecek teknolojileri hakkındaki diyaloğunu Track 43 eşliğinde tamamlıyoruz (6).",
    etkinlikler: [
      {
        tur: 'Vocabulary · Ex. 4-5', baslik: 'Kelime-tanım eşleştirme', sayfa: 145,
        sorular: [
          { no: '4 (1-9)', soru: '1-9. tanımları doğru kelimelerle (a-i) eşleştiriniz.',
            cevap: '<strong>1-h</strong> (modify) · <strong>2-d</strong> (accurate) · <strong>3-i</strong> (manufacture — kitapta <em>manifacture</em> yazılmıştır) · <strong>4-b</strong> (over-reliance) · <strong>5-f</strong> (teleportation) · <strong>6-e</strong> (evolve) · <strong>7-a</strong> (mythical) · <strong>8-c</strong> (rewind) · <strong>9-g</strong> (wormhole)' },
          { no: '5', soru: 'Kullanmak istediğiniz gelecek teknolojisini nedenleriyle açıklayınız.',
            cevap: '<strong>Örnek:</strong> I’d like to manufacture accurate medical robots because they could evolve to treat difficult illnesses without errors.', ornekCevap: true },
        ],
      },
      {
        tur: 'Vocabulary · Ex. 6-7', baslik: 'Daisy ve Mert diyaloğu (Track 43)', sayfa: 145,
        sorular: [
          { no: '6a (1-5)', soru: '1-5. boşlukları tamamlayınız.',
            cevap: '<strong>1.</strong> wormhole · <strong>2.</strong> mythical · <strong>3.</strong> teleportation · <strong>4.</strong> over-reliance · <strong>5.</strong> manufacture' },
          { no: '6a (6-10)', soru: '6-10. boşlukları tamamlayınız.',
            cevap: '<strong>6.</strong> evolve · <strong>7.</strong> adjust · <strong>8.</strong> timeline · <strong>9.</strong> rewind · <strong>10.</strong> accurate' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-146', sayfalar: [146], guncelleme: G,
    konu: 'Theme 8 Vocabulary Game: Hazine Yolculuğu Cümleleri',
    giris: "Sayfa 146'daki hazine oyunu haritasında yer alan 10 hedef kelimenin her biri için anlamlı örnek cümleler kuruyoruz.",
    etkinlikler: [{
      tur: 'Vocabulary Game · Checkpoint', baslik: '10 kontrol noktası kelimesi için örnek cümleler', sayfa: 146,
      sorular: [
        { no: '1-5', soru: 'over-reliance, manufacture, mythical, accurate, adjust kelimeleriyle cümleler kurunuz.',
          cevap: `<ul>
<li><strong>over-reliance:</strong> Over-reliance on smartphones can make us less active.</li>
<li><strong>to manufacture:</strong> Engineers plan to manufacture eco-friendly space robots.</li>
<li><strong>mythical:</strong> Time machines used to feel like mythical ideas in old stories.</li>
<li><strong>accurate:</strong> Space navigation requires accurate calculations.</li>
<li><strong>to adjust:</strong> Astronauts need time to adjust to low gravity.</li>
</ul>`, ornekCevap: true },
        { no: '6-10', soru: 'timeline, evolve, rewind, wormhole, teleportation kelimeleriyle cümleler kurunuz.',
          cevap: `<ul>
<li><strong>a timeline:</strong> Changing one past event might alter our timeline.</li>
<li><strong>to evolve:</strong> Future robots may evolve to understand human emotions.</li>
<li><strong>to rewind:</strong> We cannot rewind time like a film to erase mistakes.</li>
<li><strong>a wormhole:</strong> A wormhole could connect two distant points in space.</li>
<li><strong>teleportation:</strong> Teleportation would make travelling between planets instant.</li>
</ul>`, ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-147', sayfalar: [147], guncelleme: G,
    konu: 'Theme 8 Grammar: Conditionals Type 2, Wish ve If Only',
    giris: "Sayfa 147'de şimdiki gerçeklikle çelişen hayalî durumları (If + V2, would + V1) ve dilek/pişmanlık kalıplarını (wish / if only) inceleyip Tom ile Anna'nın diyaloğunun ilk bölümünü çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Grammar · Ex. 1', baslik: 'Anlam analizi ve kurallar', sayfa: 147,
        sorular: [
          { no: '1d', soru: '1-5. inceleme sorularını yanıtlayınız.',
            cevap: '<strong>1.</strong> Imaginary (not real right now). · <strong>2.</strong> Present / future (wish + past tense); past regret when using past perfect / past reflection. · <strong>3.</strong> No, they want things to be different. · <strong>4.</strong> <em>If only</em> expresses a stronger feeling. · <strong>5. Present unreal:</strong> <em>I wish we could start... / If we had...</em>; <strong>Past regret:</strong> <em>If only we appreciated Earth more before trying to escape it.</em>' },
          { no: '1e', soru: '1-3. kuralları tamamlayınız.',
            cevap: `<ul>
<li><strong>1.</strong> “If + <strong>past simple (V2)</strong>, would + <strong>base verb (V1)</strong>” used to express <strong>an unreal or hypothetical situation</strong>.</li>
<li><strong>2.</strong> “wish + <strong>past (simple / perfect)</strong> tense” used to express <strong>a desire about the present or regret about the past</strong>.</li>
<li><strong>3.</strong> “If only + <strong>past (simple / perfect)</strong> tense” used to express <strong>a strong wish or regret</strong>.</li>
</ul>` },
        ],
      },
      {
        tur: 'Grammar · Ex. 2a', baslik: 'Tom ve Anna diyaloğu (1. bölüm)', sayfa: 147,
        sorular: [
          { no: '2a (1-6)', soru: 'Doğru ifadeleri seçiniz.',
            cevap: '<strong>(1) I wish</strong> · <strong>(2) I wish</strong> · <strong>(3) If</strong> · <strong>(4) If only</strong> · <strong>(5) I wish</strong> · <strong>(6) I wish</strong>' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-148', sayfalar: [148], guncelleme: G,
    konu: 'Theme 8 Grammar: Diyalog Tamamlama (Track 44) ve Dilek Cümleleri',
    giris: "Sayfa 148'de Tom ve Anna diyaloğunun ikinci bölümünü Track 44 eşliğinde dolduruyor (2c) ve gelecek teknolojileri hakkında dilek/koşul cümleleri kuruyoruz (3).",
    etkinlikler: [{
      tur: 'Grammar · Ex. 2c-3', baslik: 'Track 44 tamamlama ve dilekler', sayfa: 148,
      sorular: [
        { no: '2c (1-6)', soru: '1-6. boşlukları uygun fiil yapısıyla doldurunuz.',
          cevap: '<strong>(1)</strong> could travel · <strong>(2)</strong> would see · <strong>(3)</strong> could go · <strong>(4)</strong> had paid · <strong>(5)</strong> were · <strong>(6)</strong> might be' },
        { no: '2c (7-11)', soru: '7-11. boşlukları doldurunuz.',
          cevap: '<strong>(7)</strong> changed · <strong>(8)</strong> were · <strong>(9)</strong> would have to · <strong>(10)</strong> were · <strong>(11)</strong> had recorded' },
        { no: '3a', soru: 'Kutudaki ifadelerle dilek ve koşul cümleleri yazınız.',
          cevap: `<ul>
<li><strong>Time travel:</strong> I wish I could travel back in time. If I visited ancient times, I would take photos of historical wonders.</li>
<li><strong>Teleportation:</strong> If only teleportation were real! If we had teleportation gates, we would never get stuck in traffic.</li>
</ul>`, ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-149', sayfalar: [149], guncelleme: G,
    konu: 'Theme 8 Grammar Game: Time Travel & Robotics Senaryoları',
    giris: "Sayfa 149'daki grup tartışma oyununda 4 bilim kurgu senaryosunu Type 2 koşul cümleleriyle tartışmak için örnek konuşma metinleri sunuyoruz.",
    etkinlikler: [{
      tur: 'Grammar Game · Exercise 1', baslik: '4 senaryo için örnek tartışma cevapları', sayfa: 149,
      sorular: [
        { no: '1-2', soru: 'A Trip to the Future ve Working with Robots senaryolarını yanıtlayınız.',
          cevap: '<strong>1.</strong> If I had to live 100 years in the future, my life would be very fast and automated. We would live in green eco-cities and travel with flying cars, though I would miss old traditions.<br><strong>2.</strong> If robots worked side by side with humans, productivity would increase and dangerous jobs would be safer, but people might worry about unemployment.', ornekCevap: true },
        { no: '3-4', soru: 'Alternate Worlds ve AI-Managed Cities senaryolarını yanıtlayınız.',
          cevap: '<strong>3.</strong> If I visited a parallel universe, I would choose a peaceful world where technology and nature live in complete harmony.<br><strong>4.</strong> If a city were completely run by robots, streets would be spotless and traffic-free, giving humans more free time for painting, music and science.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-150', sayfalar: [150], guncelleme: G,
    konu: 'Theme 8 Reading: Zaman Yolculuğu Mümkün mü?',
    giris: "Sayfa 150'de “Is Time Travel Possible?” metnini okuyup yazarın amacını (1), mümkün gören bölümü (2) ve True / False / Not Mentioned ifadelerini (3) çözüyoruz.",
    etkinlikler: [{
      tur: 'Reading · Ex. 1-3', baslik: 'Ana amaç, paragraf tespiti ve T / F / NM', sayfa: 150,
      sorular: [
        { no: '1-2', soru: 'Yazarın temel amacı nedir ve hangi paragraf zaman yolculuğunun mümkün olabileceğini öne sürer?',
          cevap: '<strong>1: b) to inform</strong><br><strong>2:</strong> <strong>“Wormholes and Time Travel”</strong> (teorik olarak solucan deliklerinin mümkün kılabileceğini söyler) ve ileriye doğru zaman yavaşlamasını bilimsel gerçek olarak anlatan <strong>“Real Science: Relativity and Time Dilation”</strong>.' },
        { no: '3a (1-6)', soru: '1-6. cümleleri True (T), False (F) veya Not Mentioned (NM) olarak işaretleyiniz.',
          cevap: `<ul>
<li><strong>1. F</strong> (Sadece bilimde değil, kitaplarda ve filmlerde de geçmektedir.)</li>
<li><strong>2. T</strong> (Solucan delikleri iki farklı zaman anını bağlayabilen teorik yapılardır.)</li>
<li><strong>3. T</strong> (Büyükbaba paradoksu geçmişteki bir değişikliğin kişinin tüm yaşamını silebileceğini gösterir.)</li>
<li><strong>4. F</strong> (Metinde solucan deliklerinin henüz bulunmadığı açıkça belirtilir.)</li>
<li><strong>5. T</strong> (Işık hızına yakın hareket eden biri için zaman daha yavaş akar.)</li>
<li><strong>6. T</strong> (Bazıları zaman yolcularının varlıklarını gizlediğini düşünmektedir.)</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-151', sayfalar: [151], guncelleme: G,
    konu: 'Theme 8 Writing: Just My Imagination ve Zaman Yolculuğu Paragrafı',
    giris: "Sayfa 151'de Susan'ın Antik Mısır hayalini anlatan metni yanıtlıyor (1), koşul/dilek cümlelerini tamamlıyor (2) ve kendi zaman yolculuğu paragrafımızı yazıyoruz (3).",
    etkinlikler: [
      {
        tur: 'Writing · Ex. 1', baslik: 'Just My Imagination soruları', sayfa: 151,
        sorular: [
          { no: '1-4', soru: 'Susan’ın metnine göre 1-4. soruları yanıtlayınız.',
            cevap: `<ul>
<li><strong>1.</strong> She wants to travel to <strong>Ancient Egypt</strong>.</li>
<li><strong>2.</strong> She wants to see the construction of <strong>the pyramids</strong>.</li>
<li><strong>3.</strong> She wants to visit the local market to watch people trade goods like bread, onions, and pottery.</li>
<li><strong>4.</strong> She describes it as <strong>truly magnificent</strong>.</li>
</ul>` },
        ],
      },
      {
        tur: 'Writing · Ex. 2-3', baslik: 'Cümle tamamlama ve zaman yolculuğu paragrafı', sayfa: 151,
        sorular: [
          { no: '2a', soru: 'Örnek cümleleri kendi fikirlerinizle tamamlayınız.',
            cevap: `<ul>
<li>If I could travel through a wormhole, I would <strong>explore a distant star system</strong>.</li>
<li>I wish I could meet my ancestor and ask <strong>what daily life was like 200 years ago</strong>.</li>
<li>If I could observe a moment in history, it would be <strong>the invention of the first printing press</strong>.</li>
<li>I believe time travel is a widely held dream because <strong>people are curious about both the past and the future</strong>.</li>
</ul>`, ornekCevap: true },
          { no: '3', soru: 'Zaman yolculuğu hakkındaki soruları yanıtlayan bir paragraf yazınız.',
            cevap: '<strong>Örnek Paragraf:</strong> If I could travel in time, I would go to Istanbul in the 16th century. I would walk through lively markets, admire historic mosques and watch skilled craftspeople at work. I would love to meet Mimar Sinan and ask him how he designed such magnificent buildings without modern computers. It would be unforgettable to witness history with my own eyes.', ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-152', sayfalar: [152], guncelleme: G,
    konu: 'Theme 8 CLIL & Culture: İnsansı Robotlar (Humanoid Robots)',
    giris: "Sayfa 152'de görsellerdeki robotların ne yaptığını inceliyor (1) ve “Our Future Co-Workers: Humanoid Robots” metnindeki soruları yanıtlıyoruz (2-4).",
    etkinlikler: [{
      tur: 'CLIL & Culture · Ex. 1-4', baslik: 'Görsel analizi ve okuma soruları', sayfa: 152,
      sorular: [
        { no: '1', soru: '1 ve 2 numaralı resimlerde robotlar ne yapmaktadır?',
          cevap: '<strong>1.</strong> A humanoid robot is preparing / serving coffee (working as a barista).<br><strong>2.</strong> Humanoid robots are serving meals as waiters in a restaurant.' },
        { no: '2', soru: 'Metinden robotların çalıştığı 3 yer veya alan yazınız.',
          cevap: '<strong>1.</strong> Hospitals (healthcare) · <strong>2.</strong> Restaurants (hospitality) · <strong>3.</strong> Offices / Farms (agriculture)' },
        { no: '3a (1-4)', soru: '1-4. okuma sorularını metne göre yanıtlayınız.',
          cevap: `<ul>
<li><strong>1. Environments:</strong> In healthcare (hospitals), hospitality (restaurants), offices, agriculture (farms), and homes.</li>
<li><strong>2. Abilities:</strong> They have AI systems that allow them to detect, observe, and adjust to new situations.</li>
<li><strong>3. Support for people living alone:</strong> They offer companionship as well as helping with cleaning and daily support.</li>
<li><strong>4. Actions needed by authorities:</strong> Governments and companies should evaluate both risks and benefits, consider ethical implications so humans aren’t completely replaced, and ensure safe, fair, and realistic use.</li>
</ul>` },
        { no: '4', soru: 'İnsansı bir robotu arkadaş veya iş arkadaşı olarak ister miydiniz?',
          cevap: '<strong>Örnek:</strong> Robot co-workers make repetitive tasks faster and reduce human error. Having one at home would be helpful for chores, though real human friends are always irreplaceable.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-153', sayfalar: [153], guncelleme: G,
    konu: 'Theme 8 Story: Akıllı Ev ve İnsansı Robot Hayali (Track 45)',
    giris: "Sayfa 153'te Emma ve Ava'nın televizyon izlerken insansı bir robot dilemesini ve akıllı ev aletlerinin kendi kendine meyve suyu hazırlayıp getirmesini anlatan resimli hikâyeyi (Track 45) cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Story · Ex. 1', baslik: 'Resimli hikâye soruları', sayfa: 153,
      sorular: [
        { no: '1', soru: 'Where are they?',
          cevap: 'They are at home, sitting on a sofa in the living room in front of the TV (with the kitchen right behind them).' },
        { no: '2', soru: 'What are they doing?',
          cevap: 'They are watching a TV programme about humanoid robots and wishing they had a human robot to do homework, housework, errands and bring a drink—then their smart juicer and robot vacuum bring them fresh juice automatically!' },
        { no: '3', soru: 'Bir insansı robotunuz olsaydı ondan ne isterdiniz?',
          cevap: '<strong>Örnek:</strong> If I had a human robot, I would ask it to help me practise English speaking, organise my desk and water my plants.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-154', sayfalar: [154], guncelleme: G,
    konu: 'Theme 8 Reflection & Project: Robot Hikâyesi ve Öz Değerlendirme',
    giris: "Sayfa 154'te robotların iş, okul veya evde insanlara nasıl yardım edebileceğini anlatan yaratıcı hikâye örneği (1), tercihler (2-4) ve tema değerlendirmesi (5-6) sunulmaktadır.",
    etkinlikler: [{
      tur: 'Reflection & Project · Ex. 1-6', baslik: 'Yaratıcı hikâye ve öz değerlendirme', sayfa: 154,
      sorular: [
        { no: '1', soru: 'Robotların okulda veya evde insanlara nasıl yardım ettiğine dair kısa bir hikâye yazınız.',
          cevap: '<strong>Örnek Hikâye:</strong> One morning at Eco-School, a friendly helper robot named Robo-7 arrived in Class 7B. It sorted the recycling bins, watered the school greenhouse and helped students test their science models accurately. Soon, the students realised that working alongside robots made learning faster, cleaner and much more fun.', ornekCevap: true },
        { no: '4', soru: 'Gelecek sorunlarını mı çözmek, geçmiş hataları mı düzeltmek isterdiniz?',
          cevap: '<strong>Örnek:</strong> I would rather solve future problems because protecting Earth’s climate and building clean technologies can help billions of people live better lives.', ornekCevap: true },
        { no: '6', soru: '8. temadan aklınızda kalan 5 kelime nedir?',
          cevap: '<strong>Örnek:</strong> <em>wormhole, teleportation, manufacture, accurate, evolve</em>.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-155', sayfalar: [155], guncelleme: G,
    konu: 'Well-Being Themes 1-3: Find a New Spot, Birthday Calendar, Folded Story',
    giris: "Sayfa 155'te 1-3. temalarla bağlantılı sınıf içi iyi oluş (Well-Being) oyunlarının Türkçe açıklamaları ve konuşma örnekleri yer almaktadır.",
    etkinlikler: [{
      tur: 'Well-Being · Themes 1-3', baslik: 'Oyun rehberi ve örnek ifadeler', sayfa: 155,
      sorular: [
        { no: 'Theme 1', soru: 'Find a New Spot oyunu nasıl oynanır?',
          cevap: 'Öğrenciler büyük bir halka oluşturur; ortadaki Lider “Who has a bike?” / “Who likes pizza?” gibi sorular sorar. Cevabı “evet” olanlar yer değiştirir; Lider de boş yer kapmaya çalışır. Ayakta kalan yeni Lider olur.' },
        { no: 'Theme 2', soru: 'Birthday Calendar etkinliğinde sorulan sorulara örnek cevaplar veriniz.',
          cevap: '<strong>Örnek:</strong> “In which month are there the most birthdays?” → <em>There are five birthdays in May.</em> · “How many students were born in March?” → <em>Three students were born in March.</em>', ornekCevap: true },
        { no: 'Theme 3', soru: 'Folded Story (Katlanmış Hikâye) etkinliği için örnek devam cümlesi yazınız.',
          cevap: '<strong>Başlangıç:</strong> <em>I found a tiny door in my bedroom wall and when I opened it...</em><br><strong>Örnek Devam:</strong> ...a glowing silver squirrel invited me into a library full of talking books!', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-156', sayfalar: [156], guncelleme: G,
    konu: 'Well-Being Themes 4-5: One Step Forward ve Three Truths and a Trick',
    giris: "Sayfa 156'da 4. ve 5. temaların Well-Being oyunları olan “One Step Forward” (Bir Adım İleri) ile “Three Truths and a Trick” (Üç Doğru Bir Şaşırtmaca) etkinliklerinin açıklamaları ve örnekleri yer alır.",
    etkinlikler: [{
      tur: 'Well-Being · Themes 4-5', baslik: 'Oyun açıklaması ve örnek cümleler', sayfa: 156,
      sorular: [
        { no: 'Theme 4', soru: 'One Step Forward oyunu nasıl oynanır?',
          cevap: 'Öğrenciler sınıf/bahçe ortasında yatay bir çizgide dizilir. Öğretmen “One step forward if you can ride a bicycle / swim in the river / say hello in 3 languages...” cümlelerini okur; yapabilenler bir adım öne, yapamayanlar bir adım geri gider. En öndeki kazanır.' },
        { no: 'Theme 5', soru: 'Three Truths and a Trick etkinliği için kendinizle ilgili 3 doğru 1 yanlış bilgi yazınız.',
          cevap: '<strong>Örnek:</strong> “I love playing chess.” (True) · “I have got one sister.” (True) · “I help water our street plants.” (True) · “I can fly a helicopter.” (Trick / Unreal)', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-157', sayfalar: [157], guncelleme: G,
    konu: 'Well-Being Themes 6-7: Say This, Do That ve Mini Compliments',
    giris: "Sayfa 157'de 6. tema dikkat oyunu “Say This, Do That” ile 7. tema olumlu iletişim etkinliği “Mini Compliments” (Küçük İltifatlar) açıklamalarını bulabilirsiniz.",
    etkinlikler: [{
      tur: 'Well-Being · Themes 6-7', baslik: 'Oyun kuralları ve iltifat örnekleri', sayfa: 157,
      sorular: [
        { no: 'Theme 6', soru: 'Say This, Do That oyunundaki temel kural nedir?',
          cevap: 'Ebe bir hareketi pandomimle yaparken (ör. yüzme) ağzıyla başka bir şey söyler (ör. “I am washing my hair”). Oyuncular ebenin <strong>yaptığını değil söylediğini</strong> canlandırmalıdır; şaşıran veya geciken elenir.' },
        { no: 'Theme 7', soru: 'Mini Compliments etkinliği için arkadaşlarınıza yazabileceğiniz yeni iltifat örnekleri nelerdir?',
          cevap: '<strong>Örnekler:</strong> “You always listen kindly.” · “Your drawings are very creative!” · “You make group work enjoyable.”', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-158', sayfalar: [158], guncelleme: G,
    konu: 'Well-Being Theme 8: Think of Five Things',
    giris: "Sayfa 158'de 8. tema kelime tahmin oyunu “Think of Five Things” kuralları ile verilen kategorilere ait örnek 5'li kelime listeleri yer almaktadır.",
    etkinlikler: [{
      tur: 'Well-Being · Theme 8', baslik: 'Oyun kuralı ve kategorilere örnek 5 kelime', sayfa: 158,
      sorular: [
        { no: 'Oyun Kuralı', soru: 'Think of Five Things oyununda puan nasıl kazanılır?',
          cevap: 'Her grup gizlice seçtiği kategoriye uygun daha az tahmin edilebilir 5 öğe yazar. Diğer öğrenciler sırayla tahminde bulunur; <strong>tahmin edilemeyen her öğe için</strong> grup 1 puan alır.' },
        { no: 'Örnek Listeler', soru: 'Bazı kategoriler için daha az akla gelen 5’er örnek yazınız.',
          cevap: `<ul>
<li><strong>Things you find in nature:</strong> moss, pinecone, pebble, waterfall, fern</li>
<li><strong>Things you can recycle:</strong> glass jar, tin can, cardboard box, newspaper, plastic bottle</li>
<li><strong>Things that use electricity:</strong> toaster, vacuum robot, microscope, smartboard, 3D printer</li>
<li><strong>Things in a Turkish breakfast:</strong> simit, olives, cucumber, menemen, herbal tea</li>
</ul>`, ornekCevap: true },
      ],
    }],
  },
];
