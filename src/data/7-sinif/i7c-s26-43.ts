import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf İngilizce (ÇYDEM) Çalışma Kitabı, Themes 3-4 (sayfa 26-43).
 * Theme 3: Personal Life & Well-Being (s. 26-34), Theme 4: Family Life & Home (s. 35-43).
 */
const G = '2026-12-05';

export const calisma26_43: CevapSayfasi[] = [
  {
    slug: 'sayfa-26', sayfalar: [26], guncelleme: G,
    konu: 'Theme 3 Overview: Personal Life & Well-Being',
    giris: "Sayfa 26'da 3. tema olan “Personal Life & Well-Being” kapsamında sosyal medyanın avantaj ve dezavantajları, sağlıklı ve zinde kalma ile geçmiş alışkanlıkları ve olay sırasını anlatma hedefleri tanıtılıyor.",
    konuOzeti: [
      'Advantages and disadvantages of social media: Sosyal medyanın yararları ve zararları',
      'Staying healthy and fit: Sağlıklı ve zinde kalma',
      'Grammar focus: Past Simple, Past Continuous, Past Perfect, Past Perfect Continuous, used to / would, question tags',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Tema 3 çalışma hedefleri', sayfa: 26,
      sorular: [
        { no: '1', soru: 'Geçmişteki düzenli alışkanlıkları anlatmak için hangi iki yapı kullanılır?',
          cevap: '<strong>used to + V1</strong> (hem durum hem eylem) ve <strong>would + V1</strong> (yalnızca tekrar eden geçmiş eylemler).' },
      ],
    }],
  },
  {
    slug: 'sayfa-27', sayfalar: [27], guncelleme: G,
    konu: 'Theme 3 Vocabulary: Kelime Tamamlama, Eş/Zıt Anlam ve Kelime Türleri',
    giris: "Sayfa 27'de sağlık ve dijital yaşam kelimelerini cümlelere yerleştiriyor (1), eş ve zıt anlamlılarını seçiyor (2) ve fiil-isim-sıfat tablosunu dolduruyoruz (3).",
    etkinlikler: [{
      tur: '3 Vocabulary · Ex. 1-3', baslik: 'Boşluk doldurma, eş/zıt anlam ve kelime ailesi', sayfa: 27,
      sorular: [
        { no: '1 (1-8)', soru: '1-8. cümleleri kutudaki kelimelerle tamamlayınız (bir kelime fazla).',
          cevap: '<strong>1.</strong> nutrition · <strong>2.</strong> feedback · <strong>3.</strong> relaxation · <strong>4.</strong> distracting · <strong>5.</strong> privacy · <strong>6.</strong> awareness · <strong>7.</strong> remedy · <strong>8.</strong> restriction',
          aciklama: '<em>harmful</em> kelimesi fazladır.' },
        { no: '2', soru: 'Her kelimenin eş anlamlısını (synonym) ve zıt anlamlısını (antonym) seçiniz.',
          cevap: `<ul>
<li><strong>harmful:</strong> Syn: b) dangerous | Ant: a) beneficial</li>
<li><strong>beneficial:</strong> Syn: a) useful | Ant: a) harmful</li>
<li><strong>lonely:</strong> Syn: a) isolated | Ant: b) connected</li>
<li><strong>ethical:</strong> Syn: a) moral | Ant: a) unfair</li>
<li><strong>hydrated:</strong> Syn: c) refreshed | Ant: a) dehydrated</li>
</ul>` },
        { no: '3', soru: 'Fiil, isim ve sıfat tablosunu tamamlayınız.',
          cevap: `<ul>
<li><strong>to restrict</strong> | restriction | <strong>restricted / restrictive</strong></li>
<li><strong>to inform</strong> | information | <strong>informed / informative</strong></li>
<li><strong>to strengthen</strong> | <strong>strength</strong> | <strong>strong</strong></li>
<li><strong>to motivate</strong> | <strong>motivation</strong> | <strong>motivated / motivating</strong></li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-28', sayfalar: [28], guncelleme: G,
    konu: 'Theme 3 Vocabulary: Gruplama, Hata Düzeltme ve Paragraf Tamamlama',
    giris: "Sayfa 28'de kelimeleri Sosyal Medya / Sağlıklı Yaşam olarak grupluyor (4), yanlış kelimeleri düzeltiyor (5), paragrafı tamamlıyor (6) ve açık uçlu soruları yanıtlıyoruz (7).",
    etkinlikler: [{
      tur: '3 Vocabulary · Ex. 4-7', baslik: 'Gruplama, düzeltme ve boşluk doldurma', sayfa: 28,
      sorular: [
        { no: '4', soru: 'Kelimeleri Social Media ve Healthy Living sütunlarına ayırınız.',
          cevap: `<ul>
<li><strong>Social Media:</strong> privacy, feedback, to interact, addiction, to ignore, ethical</li>
<li><strong>Healthy Living:</strong> hydration, heartbeat, cure, check-up, nutritious, remedy</li>
</ul>` },
        { no: '5 (1-4)', soru: '1-4. cümlelerdeki hatalı kelimeyi bulup doğru kelimeyle yeniden yazınız.',
          cevap: `<ul>
<li><strong>1.</strong> <em>A painkiller</em> → A <strong>workshop / campaign</strong> can raise awareness about mental health.</li>
<li><strong>2.</strong> <em>Nutrition</em> → <strong>Privacy settings / Data tracking / Cyberbullying</strong> (veya <strong>Screen addiction</strong>) is a major privacy concern.</li>
<li><strong>3.</strong> <em>cure</em> → You should <strong>restrict / limit</strong> your screen time before it becomes an addiction.</li>
<li><strong>4.</strong> <em>heartbeat</em> → Influencers often check their <strong>followers / feedback / notifications</strong> to stay popular.</li>
</ul>` },
        { no: '6 (1-8)', soru: 'Paragrafı uygun kelimelerle tamamlayınız (bir kelime fazla).',
          cevap: '<strong>(1)</strong> beneficial · <strong>(2)</strong> distracting · <strong>(3)</strong> concentration · <strong>(4)</strong> addiction · <strong>(5)</strong> restriction · <strong>(6)</strong> awareness · <strong>(7)</strong> ethical · <strong>(8)</strong> interaction',
          aciklama: '<em>relaxation</em> kelimesi fazladır.' },
        { no: '7 (1-4)', soru: 'Ekran süresi, gizlilik ve beslenme hakkındaki soruları yanıtlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> Setting screen time restrictions protects students’ concentration, sleep quality and physical health.</li>
<li><strong>2.</strong> I use strong passwords, keep my profile private and avoid sharing personal information online.</li>
<li><strong>3.</strong> Nutrition means eating balanced meals with vitamins and minerals. At school, I bring fruit and nuts instead of sugary snacks.</li>
<li><strong>4.</strong> Going for walks, drinking enough water and limiting my phone time before bed improve my well-being.</li>
</ul>`, ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-29', sayfalar: [29], guncelleme: G,
    konu: 'Theme 3 Grammar: Dijital Dünyada Sağlıklı Kalma (Past Tenses)',
    giris: "Sayfa 29'da Ayşe'nin ekran bağımlılığından kurtulmasını anlatan metni doğru geçmiş zaman kipleriyle dolduruyor (1) ve kısa paragraftaki 4 dil bilgisi hatasını düzeltiyoruz (2).",
    etkinlikler: [{
      tur: '3 Grammar · Ex. 1-2', baslik: 'Geçmiş zaman kipleri ve hata düzeltme', sayfa: 29,
      sorular: [
        { no: '1 (1-5)', soru: '1-5. boşluklar için doğru fiil biçimini seçiniz.',
          cevap: '<strong>(1)</strong> had noticed · <strong>(2)</strong> woke up · <strong>(3)</strong> had been using · <strong>(4)</strong> had talked · <strong>(5)</strong> decided' },
        { no: '1 (6-10)', soru: '6-10. boşluklar için doğru fiil biçimini seçiniz.',
          cevap: '<strong>(6)</strong> followed · <strong>(7)</strong> did · <strong>(8)</strong> felt · <strong>(9)</strong> had become · <strong>(10)</strong> started' },
        { no: '2 (2-5)', soru: 'Paragraftaki diğer 4 zaman hatasını bulup düzeltiniz.',
          cevap: `<ul>
<li><strong>2. had ate</strong> → ate / had eaten</li>
<li><strong>3. While I took</strong> → While I was taking</li>
<li><strong>4. had interact</strong> → had been interacting / had interacted</li>
<li><strong>5. was used to do</strong> → used to do</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-30', sayfalar: [30], guncelleme: G,
    konu: 'Theme 3 Grammar: Be/Get Used To, Question Tags ve Hikâye Sıralama',
    giris: "Sayfa 30'da alışma durumlarını ifade ediyor (3), soru eklentilerini düzeltip tamamlıyor (4-5) ve cümleleri sıraya koyarak kısa bir hikâye yazıyoruz (6).",
    etkinlikler: [
      {
        tur: '3 Grammar · Ex. 3-5', baslik: 'Used to kalıpları ve question tags', sayfa: 30,
        sorular: [
          { no: '3 (1-3)', soru: 'Durumlara uygun “get used to / be used to” cümleleri kurunuz.',
            cevap: `<ul>
<li><strong>1.</strong> She wasn’t used to waking up early, so she had to get used to doing gymnastics every morning.</li>
<li><strong>2.</strong> She wasn’t used to taking the bus; she was used to walking to school with her best friend.</li>
<li><strong>3.</strong> They are trying to get used to spending weekends without the internet or social media.</li>
</ul>` },
          { no: '4 (1-4)', soru: 'Altı çizili hatalı soru eklentilerini düzeltiniz.',
            cevap: '<strong>1.</strong> hadn’t she? · <strong>2.</strong> weren’t they? · <strong>3.</strong> didn’t he? · <strong>4.</strong> wasn’t she?' },
          { no: '5 (1-4)', soru: 'Cümlelere uygun soru eklentisi ekleyiniz.',
            cevap: '<strong>1.</strong> didn’t she · <strong>2.</strong> weren’t they · <strong>3.</strong> had he · <strong>4.</strong> wasn’t she' },
        ],
      },
      {
        tur: '3 Grammar · Ex. 6', baslik: 'Olay sıralama ve devam paragrafı', sayfa: 30,
        sorular: [
          { no: '6', soru: 'A-E olaylarını doğru sıraya koyup hikâyeyi tamamlayınız.',
            cevap: '<strong>Sıralama: 1. C → 2. B → 3. A → 4. E → 5. D</strong><br><strong>Örnek Hikâye:</strong> She had been interacting with unhealthy online content for months, so she got addicted to social media gradually. Soon she started ignoring her friends and skipping meals. One day, she burst into tears when her mum took her phone away. Her parents decided to limit her screen time and support her recovery. After two weeks, she felt healthier and started meeting her friends again.', ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-31', sayfalar: [31], guncelleme: G,
    konu: 'Theme 3 Reading: Sağlıklı Yaşam Değişimi (The Change That Saved Me)',
    giris: "Sayfa 31'de sağlıklı yaşama geçiş hikâyesini anlatan “The Change That Saved Me” metnini okuyup çoktan seçmeli 3 soruyu yanıtlıyoruz.",
    etkinlikler: [{
      tur: '3 Reading · Ex. 1', baslik: 'Okuma parçası seçmeli soruları', sayfa: 31,
      sorular: [
        { no: '1-3', soru: '1-3. soruları metne göre cevaplayınız.',
          cevap: '<strong>1. c)</strong> She joined a wellness workshop. · <strong>2. b)</strong> Drinking more water · <strong>3. b)</strong> It became normal for her to wake up early.' },
      ],
    }],
  },
  {
    slug: 'sayfa-32', sayfalar: [32], guncelleme: G,
    konu: 'Theme 3 Reading: Boşluk Doldurma ve Sağlık Alışkanlıkları',
    giris: "Sayfa 32'de önceki okuma metnine göre en fazla 3 kelimeyle boşlukları dolduruyor (2) ve teknoloji-sağlık ilişkisi üzerine açık uçlu soruları yanıtlıyoruz (3-4).",
    etkinlikler: [{
      tur: '3 Reading · Ex. 2-4', baslik: 'Metin tamamlama ve değerlendirme soruları', sayfa: 32,
      sorular: [
        { no: '2 (1-8)', soru: '1-8. cümleleri metne göre en fazla 3 kelimeyle tamamlayınız.',
          cevap: '<strong>1.</strong> fast food · <strong>2.</strong> rarely exercised · <strong>3.</strong> wellness workshop · <strong>4.</strong> cheerful · <strong>5.</strong> cousin · <strong>6.</strong> heartbeat · <strong>7.</strong> overusing · <strong>8.</strong> sustainable' },
        { no: '3 (1-7)', soru: '1-7. soruları sağlıklı yaşam alışkanlıklarına göre yanıtlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> We may lose concentration, feel tired, sleep poorly and get addicted to screens.</li>
<li><strong>2.</strong> Because our bodies lose more water through sweat, so drinking water keeps us energetic and refreshed.</li>
<li><strong>3.</strong> I enjoy homemade yoghurt with fresh fruit because it is nutritious and supports my immune system.</li>
<li><strong>4.</strong> I read a novel, listen to calm music and go for a walk in nature.</li>
<li><strong>5.</strong> Regular exercise, balanced meals and enough sleep strengthen both body and mind.</li>
<li><strong>6.</strong> Resting, spending time outdoors and eating healthy meals help you recover after exams.</li>
<li><strong>7.</strong> I limit my screen time to one hour and drink plenty of water every day.</li>
</ul>`, ornekCevap: true },
        { no: '4 (1-3)', soru: 'Sağlıklı beslenme ve zinde kalma sorularını yanıtlayınız.',
          cevap: '<strong>Örnek:</strong> Yes, I enjoy healthy food because it gives me energy. I ride my bike three times a week and take short stretching breaks when studying.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-33', sayfalar: [33], guncelleme: G,
    konu: 'Theme 3 Writing: Okulda Sosyal Medya Endişesi E-postası',
    giris: "Sayfa 33'te veli Aylin Demir'in okul müdürüne yazdığı e-postadaki kelimeleri anlamlarıyla eşleştiriyor (1), örnek cümleler yazıyor (2) ve e-postanın amacını belirliyoruz (3).",
    etkinlikler: [{
      tur: '3 Writing · Ex. 1-3', baslik: 'Kelime eşleştirme ve e-posta analizi', sayfa: 33,
      sorular: [
        { no: '1', soru: '1-4. kelimeleri anlamlarıyla (A-E) eşleştiriniz (bir şık fazladır).',
          cevap: '<strong>1. concern → E.</strong> a feeling of worry or care · <strong>2. distraction → B.</strong> something that makes it hard to focus · <strong>3. well-being → D.</strong> general health and happiness · <strong>4. suggest → A.</strong> to bring something to someone’s attention',
          aciklama: '<em>C. a place where people buy and sell goods</em> fazladır.' },
        { no: '2', soru: 'Yukarıdaki kelimelerden ikisiyle örnek cümleler yazınız.',
          cevap: '<strong>1.</strong> Phone notifications are a big distraction when I study.<br><strong>2.</strong> Teachers care about students’ mental well-being.', ornekCevap: true },
        { no: '3', soru: 'E-postanın amacı nedir?',
          cevap: '<strong>c) To suggest solutions to a problem</strong>' },
      ],
    }],
  },
  {
    slug: 'sayfa-34', sayfalar: [34], guncelleme: G,
    konu: 'Theme 3 Writing & Reflection: Resmî Yanıt, E-posta ve Değerlendirme',
    giris: "Sayfa 34'te okul müdürü olarak resmî bir yanıt (4), Gençlik ve Teknoloji Derneği'ne öneri e-postası (5) yazıyor ve 3. tema Reflection sorularını tamamlıyoruz.",
    etkinlikler: [
      {
        tur: '3 Writing · Ex. 4-5', baslik: 'Resmî yanıt ve öneri e-postası örnekleri', sayfa: 34,
        sorular: [
          { no: '4', soru: 'Okul müdürü rolüyle 3-4 cümlelik kısa bir resmî yanıt yazınız.',
            cevap: 'Dear Ms Demir, Thank you for sharing your concern about social media use during school hours. We agree that protecting students’ focus and well-being is our top priority. We will definitely take your suggestions about phone-free hours and awareness seminars into account. Yours sincerely, Hasan Aydın.', ornekCevap: true },
          { no: '5', soru: 'Gençlik ve Teknoloji Derneği’ne sosyal medyanın etkileri hakkında çözüm öneren bir e-posta yazınız.',
            cevap: 'Dear Youth and Technology Association, I am writing to share my concern about how excessive social media affects teenagers. Many students feel distracted, anxious and tired because they stay online late at night. To reduce these harmful effects, I suggest organising digital detox challenges and school workshops on screen-time management. Thank you for considering my ideas. Best regards, Deniz.', ornekCevap: true },
        ],
      },
      {
        tur: 'Reflection · Ex. 1', baslik: '3. Tema öz değerlendirme cevapları', sayfa: 34,
        sorular: [
          { no: '1-4', soru: '1-4. değerlendirme sorularını yanıtlayınız.',
            cevap: `<ul>
<li><strong>1a.</strong> concentration (veya academic performance) · <strong>1b.</strong> healthy nutrition / regular exercise</li>
<li><strong>2a.</strong> When I was younger, I would play outside every afternoon. (örnek) · <strong>2b.</strong> Elif has got used to checking (veya is used to checking) her privacy settings.</li>
<li><strong>3a.</strong> ...was reading a book. (örnek) · <strong>3b.</strong> had been monitoring / had monitored</li>
<li><strong>4a.</strong> ...setting daily time limits on phone apps. (örnek)</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-35', sayfalar: [35], guncelleme: G,
    konu: 'Theme 4 Overview: Family Life & Home',
    giris: "Sayfa 35'te 4. tema olan “Family Life & Home” kapsamında geleceğin evleri, aile üyelerinin gelecek planları, karşılaştırma dereceleri ve modal edilgen yapı hedefleri tanıtılıyor.",
    konuOzeti: [
      'Future houses & family members’ plans for the future: Geleceğin evleri ve aile bireylerinin gelecek planları',
      'Grammar focus: Comparatives, superlatives, passive voice with modals (can/must/should/may/might/could be V3)',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Tema 4 çalışma hedefleri', sayfa: 35,
      sorular: [
        { no: '1', soru: 'Modal fiillerle edilgen yapı (Passive with Modals) nasıl kurulur?',
          cevap: '<code>modal (can / should / must / might / may / could) + be + fiilin 3. hâli (V3)</code> şeklinde kurulur (ör. <em>should be confirmed</em>).' },
      ],
    }],
  },
  {
    slug: 'sayfa-36', sayfalar: [36], guncelleme: G,
    konu: 'Theme 4 Vocabulary: Akıllı ve Çevre Dostu Gelecek Evleri',
    giris: "Sayfa 36'da geleceğin evlerini anlatan metindeki 9 boşluğu seçiyor (1) ve akıllı ev sistemleriyle ilgili cümleleri tamamlıyoruz (2).",
    etkinlikler: [{
      tur: '4 Vocabulary · Ex. 1-2', baslik: 'Çoktan seçmeli metin ve cümle tamamlama', sayfa: 36,
      sorular: [
        { no: '1 (1-9)', soru: '1-9. boşluklar için en uygun seçeneği işaretleyiniz.',
          cevap: '<strong>1. c)</strong> energy-efficient · <strong>2. b)</strong> automatically · <strong>3. d)</strong> innovation · <strong>4. c)</strong> generate · <strong>5. c)</strong> appliances · <strong>6. b)</strong> integrated · <strong>7. b)</strong> ventilation · <strong>8. c)</strong> insulation · <strong>9. a)</strong> impressed' },
        { no: '2 (1-5)', soru: '1-5. cümleleri kendi fikirlerinizle tamamlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> ...they save energy and make daily chores much easier.</li>
<li><strong>2.</strong> ...generate clean electricity from sunlight and lower bills.</li>
<li><strong>3.</strong> ...it cleans floors automatically and saves time for families.</li>
<li><strong>4.</strong> ...they can use smart appliances safely and efficiently.</li>
<li><strong>5.</strong> ...it keeps indoor air clean, fresh and healthy.</li>
</ul>`, ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-37', sayfalar: [37], guncelleme: G,
    konu: 'Theme 4 Vocabulary: Tatil Planlama Diyaloğu ve Zıt Anlamlar',
    giris: "Sayfa 37'de Anna ve Tom'un hafta sonu gezisi planladığı diyaloğu dolduruyor (3) ve 9 kelimenin zıt anlamlılarını eşleştiriyoruz (4).",
    etkinlikler: [{
      tur: '4 Vocabulary · Ex. 3-4', baslik: 'Diyalog tamamlama ve zıt anlamlı kelimeler', sayfa: 37,
      sorular: [
        { no: '3 (1-10)', soru: '1-10. boşlukları kutudaki kelimelerle tamamlayınız (bir kelime fazla).',
          cevap: '<strong>(1)</strong> prepare · <strong>(2)</strong> bookings · <strong>(3)</strong> budget · <strong>(4)</strong> preference · <strong>(5)</strong> accommodation · <strong>(6)</strong> reservation · <strong>(7)</strong> excursion · <strong>(8)</strong> relieve · <strong>(9)</strong> negotiate · <strong>(10)</strong> expectations',
          aciklama: '<em>finalise</em> kelimesi fazladır (5. boşlukta kitap “a” artikeli kullanmış olsa da bağlamca <em>accommodation</em> uyar).' },
        { no: '4 (1-9)', soru: '1-9. kelimeleri zıt anlamlılarıyla (a-j) eşleştiriniz (bir şık fazladır).',
          cevap: '<strong>1-e</strong> (Simple) · <strong>2-f</strong> (Cancel) · <strong>3-a</strong> (Stressed) · <strong>4-g</strong> (Expensive) · <strong>5-b</strong> (Energy-consuming) · <strong>6-i</strong> (Conventional) · <strong>7-h</strong> (Harmful) · <strong>8-c</strong> (Refuse) · <strong>9-d</strong> (Forgettable)',
          aciklama: '<em>j) Valid</em> fazladır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-38', sayfalar: [38], guncelleme: G,
    konu: 'Theme 4 Grammar: Modal Fiillerle Edilgen Çatı (Modal Passives)',
    giris: "Sayfa 38'de can, could, might, may, must ve should fiilleriyle edilgen cümle kurma (1), hataları düzeltme (2) ve verilen durumları edilgen yapıya dönüştürme (3) alıştırmalarını çözüyoruz.",
    etkinlikler: [{
      tur: '4 Grammar · Ex. 1-3', baslik: 'Modal Passive alıştırmaları', sayfa: 38,
      sorular: [
        { no: '1 (1-9)', soru: 'Parantez içindeki ifadeleri edilgen (passive) biçimde yazınız.',
          cevap: '<strong>1.</strong> can be automated · <strong>2.</strong> should be confirmed · <strong>3.</strong> must be designed · <strong>4.</strong> could be finalised · <strong>5.</strong> should be improved · <strong>6.</strong> may be offered · <strong>7.</strong> must be made · <strong>8.</strong> might be controlled · <strong>9.</strong> can be installed' },
        { no: '2 (1-7)', soru: 'Cümlelerdeki etken/edilgen hatalarını düzeltip yeniden yazınız.',
          cevap: `<ul>
<li><strong>1.</strong> Smart lighting systems can be <strong>adjusted</strong> automatically at night.</li>
<li><strong>2.</strong> Guests could <strong>prepare</strong> their meals using the smart oven.</li>
<li><strong>3.</strong> <em>The family trip must be organised before school starts</em> (dil bilgisi açısından doğrudur; etken istenirse: <em>The family must organise the trip before school starts</em>).</li>
<li><strong>4.</strong> They should <strong>arrange</strong> the transportation ahead of time.</li>
<li><strong>5.</strong> Energy-saving features might be <strong>added</strong> to future homes.</li>
<li><strong>6.</strong> Travel agents should <strong>be</strong> contacted early to avoid last-minute stress.</li>
<li><strong>7.</strong> Homeowners must <strong>replace</strong> outdated heaters with eco-friendly ones.</li>
</ul>` },
        { no: '3 (1-5)', soru: 'Verilen etken cümleleri modal edilgen cümlelere dönüştürünüz.',
          cevap: `<ul>
<li><strong>1.</strong> The holiday bookings can be finished well in advance to avoid problems.</li>
<li><strong>2.</strong> The smart appliances in the home should be set up to increase energy efficiency.</li>
<li><strong>3.</strong> New technology could be used by engineers to make the house more sustainable.</li>
<li><strong>4.</strong> The travel plans must be finalised before next month to avoid complications.</li>
<li><strong>5.</strong> The family’s preferences may be considered by the travel agency when they choose the resort.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-39', sayfalar: [39], guncelleme: G,
    konu: 'Theme 4 Grammar: Sıfatların Karşılaştırma ve Üstünlük Dereceleri',
    giris: "Sayfa 39'da sıfatların comparative (-er / more) ve superlative (the -est / the most) biçimlerini tabloya yazıyor (4), boşlukları dolduruyor (5) ve ipuçlarıyla cümle kuruyoruz (6).",
    etkinlikler: [{
      tur: '4 Grammar · Ex. 4-6', baslik: 'Comparative ve Superlative alıştırmaları', sayfa: 39,
      sorular: [
        { no: '4', soru: 'Sıfatların Comparative ve Superlative hâllerini yazınız.',
          cevap: `<ul>
<li><strong>Sustainable:</strong> more sustainable | the most sustainable</li>
<li><strong>Cheap:</strong> cheaper | the cheapest</li>
<li><strong>Big:</strong> bigger | the biggest</li>
<li><strong>Affordable:</strong> more affordable | the most affordable</li>
<li><strong>Modern:</strong> more modern | the most modern</li>
<li><strong>Cute:</strong> cuter | the cutest</li>
<li><strong>Smart:</strong> smarter | the smartest</li>
</ul>` },
        { no: '5 (1-9)', soru: '1-9. boşlukları comparative veya superlative ile tamamlayınız.',
          cevap: '<strong>1.</strong> most exciting · <strong>2.</strong> more comfortable · <strong>3.</strong> the most detailed · <strong>4.</strong> the most modern · <strong>5.</strong> more sustainable · <strong>6.</strong> more dynamic · <strong>7.</strong> the cheapest · <strong>8.</strong> more efficient · <strong>9.</strong> the smartest' },
        { no: '6 (1-5)', soru: 'Sıfat ve ipuçlarına göre tam cümleler yazınız.',
          cevap: `<ul>
<li><strong>1.</strong> Solar panels are <strong>more efficient</strong> than gas heaters.</li>
<li><strong>2.</strong> Wind power is <strong>cleaner</strong> than coal.</li>
<li><strong>3.</strong> This new machine produces electricity <strong>faster</strong> than the old one.</li>
<li><strong>4.</strong> Solar energy is one of <strong>the most sustainable</strong> ways to produce energy.</li>
<li><strong>5.</strong> Hydroelectric power produces <strong>the cheapest</strong> energy among these systems.</li>
</ul>`, ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-40', sayfalar: [40], guncelleme: G,
    konu: 'Theme 4 Reading: Geleceğin Evi Projesi (The Harmony House)',
    giris: "Sayfa 40'ta Elif'in geleceğin evi projesi “The Harmony House” metnini okuyup hazırlık (1) ve okuma-anlama sorularını (3) yanıtlıyoruz.",
    etkinlikler: [{
      tur: '4 Reading · Ex. 1-3', baslik: 'Okuma öncesi tahminler ve metin soruları', sayfa: 40,
      sorular: [
        { no: '1 (1-3)', soru: 'Başlığa göre metnin konusunu ve enerji/su tasarrufu yollarını yazınız.',
          cevap: `<ul>
<li><strong>1.</strong> It is about an eco-friendly, automated future house that works in harmony with people and nature.</li>
<li><strong>2.</strong> By using solar panels, automated appliances and strong insulation.</li>
<li><strong>3.</strong> By collecting rainwater and using smart taps that turn off automatically.</li>
</ul>`, ornekCevap: true },
        { no: '3 (1-3)', soru: '1-3. soruları The Harmony House metnine göre yanıtlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> The fridge recognises food that is about to expire and suggests recipes, and the oven sets itself to the right temperature automatically.</li>
<li><strong>2.</strong> Because rainwater is collected and reused, smart taps save water, and solar panels generate clean energy efficiently.</li>
<li><strong>3.</strong> The air filters adapt to help with allergies; this is important because it keeps indoor air dust-free and safe for the family’s health.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-41', sayfalar: [41], guncelleme: G,
    konu: 'Theme 4 Reading: Harmony House (D/Y) ve Tatil Planlama Diyaloğu',
    giris: "Sayfa 41'de Harmony House metniyle ilgili Doğru/Yanlış sorularını (4) çözüp Lily ile ailesinin “Let's Plan the Perfect Holiday!” diyaloğunu yanıtlıyoruz (6-7).",
    etkinlikler: [
      {
        tur: '4 Reading · Ex. 4-5', baslik: 'True/False ve açık uçlu değerlendirme', sayfa: 41,
        sorular: [
          { no: '4 (1-5)', soru: 'Cümlelerin True (T) veya False (F) olduğunu belirtiniz.',
            cevap: '<strong>1. F</strong> (fırın kendini otomatik ayarlar) · <strong>2. T</strong> · <strong>3. F</strong> (gerekmediğinde akıllı musluklar kapanır) · <strong>4. T</strong> · <strong>5. F</strong> (güneş panelleri evin enerjisini üretir)' },
          { no: '5 (1-2)', soru: 'Böyle bir evde yaşamak ister miydiniz ve hangi yeni özelliği eklerdiniz?',
            cevap: '<strong>1.</strong> Yes, because it saves energy, reduces water waste and makes life easier.<br><strong>2.</strong> I would add a smart greenhouse balcony that waters herbs automatically.', ornekCevap: true },
        ],
      },
      {
        tur: '4 Reading · Ex. 6-7', baslik: 'Let’s Plan the Perfect Holiday!', sayfa: 41,
        sorular: [
          { no: '6 (1-3)', soru: 'Lily ve ailesinin diyaloğuna göre 1-3. soruları yanıtlayınız.',
            cevap: '<strong>1. b)</strong> the money · <strong>2. c)</strong> She makes a list and does the bookings. · <strong>3. c)</strong> It includes something for everyone' },
          { no: '7', soru: 'Plaj tesisi, şehir turu ve gemi turu (cruise) arasından hangisini seçerdiniz?',
            cevap: '<strong>Örnek:</strong> I would choose a city tour because I love exploring museums, local markets and historical buildings with my family.', ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-42', sayfalar: [42], guncelleme: G,
    konu: 'Theme 4 Writing: İdeal Tatil Paragrafı İnceleme ve Yazma',
    giris: "Sayfa 42'de sahil kasabasında uygun bütçeli ideal bir tatili anlatan metnin konusunu (1) ve boşluklarını (2) tamamlayıp kendi ideal tatil paragrafımızı planlıyoruz (3).",
    etkinlikler: [{
      tur: '4 Writing · Ex. 1-3', baslik: 'Okuma analizi ve ideal tatil paragrafı', sayfa: 42,
      sorular: [
        { no: '1', soru: 'Paragraf ne hakkındadır? (a / b)',
          cevap: '<strong>b. the writer’s plans for an ideal holiday in a beach town</strong>' },
        { no: '2 (1-5)', soru: 'Metindeki kelimelerle 1-5. boşlukları doldurunuz.',
          cevap: '<strong>1.</strong> walk · <strong>2.</strong> fresh · <strong>3.</strong> family · <strong>4.</strong> relax / sit on the beach · <strong>5.</strong> simple, affordable' },
        { no: '3', soru: 'Soruları yanıtlayan kısa bir ideal tatil paragrafı yazınız.',
          cevap: '<strong>Örnek Paragraf:</strong> My ideal holiday would be a peaceful trip to the Black Sea mountains with my family. To keep it affordable, we would stay at a cosy bed and breakfast instead of an expensive resort. During the day, we would go hillwalking in green forests, take photos of waterfalls and taste local food. In the evenings, we would drink herbal tea together and share stories. Choosing a quiet, budget-friendly place helps everyone relax and enjoy nature.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-43', sayfalar: [43], guncelleme: G,
    konu: 'Theme 4 Reflection: Öz Değerlendirme ve MY IDEAL HOLIDAY',
    giris: "Sayfa 43'te 4. temanın dil bilgisi ve kelime kazanımlarını ölçen Reflection sorularını (1) çözüp “My Ideal Holiday” yazma bölümünü tamamlıyoruz.",
    etkinlikler: [{
      tur: 'Reflection · Ex. 1', baslik: '4. Tema öz değerlendirme cevapları', sayfa: 43,
      sorular: [
        { no: '1-3', soru: '1-3. dil bilgisi ve kelime sorularını yanıtlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> insulation / reservation</li>
<li><strong>2.</strong> İlk cümle <strong>Active Voice</strong> (<em>The family may consider...</em>); ikinci cümle <strong>Passive Voice</strong> (<em>The family’s preferences may be considered...</em>).</li>
<li><strong>3.</strong> more extraordinary / the most extraordinary</li>
</ul>` },
        { no: '4-5', soru: 'Tercih cümlesi ile gelecek evleri ve yaz planları hakkında 5’er kelime yazınız.',
          cevap: `<ul>
<li><strong>4. Örnek:</strong> I prefer a small bed and breakfast resort because it is quieter and more affordable.</li>
<li><strong>5. Future houses:</strong> solar panels, smart fridge, ventilation, insulation, robotic cleaner · <strong>Summer plans:</strong> reservation, budget, excursion, accommodation, cruise</li>
</ul>`, ornekCevap: true },
      ],
    }],
  },
];
