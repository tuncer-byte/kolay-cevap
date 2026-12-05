import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf İngilizce (ÇYDEM) Ders Kitabı (MultiEnglish Year 7), Revision 1 & 2 (sayfa 16-25).
 * Dinleme metinleri kitabın 170. sayfasındaki Revision Track 1-3 kayıtlarından doğrulanmıştır.
 */
const G = '2026-12-05';

export const sayfalar16_25: CevapSayfasi[] = [
  {
    slug: 'sayfa-16-17', sayfalar: [16, 17], guncelleme: G,
    konu: 'Revision 1: School activities, picture matching and speeches',
    giris: "Revision 1 bölümünün 16 ve 17. sayfalarında 6. sınıf konularını hatırlıyor; görsellerle okul etkinliklerini eşleştiriyor (1a-b) ve beş kişinin konuşmasını konularla eşleştiriyoruz (2a).",
    etkinlikler: [
      {
        tur: 'Revision 1 · Exercise 1', baslik: 'Görsellerle ifadeleri eşleştirme', sayfa: 17,
        sorular: [
          { no: '1a', soru: 'Soldan sağa doğru verilen 5 görseli a-f ifadeleriyle eşleştiriniz (1 ifade fazladır).',
            cevap: `<ul>
<li>1. görsel (üst sol – masasında çalışan müdire): <strong>e. managing the school</strong></li>
<li>2. görsel (üst orta – Türk bayrakları): <strong>a. a national day</strong></li>
<li>3. görsel (üst sağ – çiçek verip kutlayan çift): <strong>f. an anniversary celebration</strong></li>
<li>4. görsel (alt sol – satranç tahtası): <strong>b. a chess tournament</strong></li>
<li>5. görsel (alt sağ – okula zamanında giren öğrenciler): <strong>c. arriving at school on time</strong></li>
</ul>`,
            aciklama: '<em>d. a debate event</em> (münazara etkinliği) görseller arasında yer almadığı için fazladır.' },
          { no: '1b', soru: 'Bu ifadelerden hangileri okulunuz ve okul hayatınızla ilgilidir?', ornekCevap: true,
            cevap: '<em>Arriving at school on time</em>, <em>a national day</em>, <em>a chess tournament</em>, <em>a debate event</em> and <em>managing the school</em> are related to school life. For example, we celebrate national days and join chess tournaments at our school.' },
        ],
      },
      {
        tur: 'Revision 1 · Exercise 2a', baslik: 'Konuşmaları başlıklarla eşleştirme', sayfa: 17,
        sorular: [
          { no: '2a', soru: 'Ali, Mrs Acar, Fatma, Mr Göktürk ve Tuba’nın konuşmalarını a-f konularıyla eşleştiriniz (1 konu fazladır).',
            cevap: `<ul>
<li><strong>Ali:</strong> <strong>f. Celebrations</strong> (yeni öğrenciler için açılış töreni ve şenlik havasındaki etkinlikler)</li>
<li><strong>Mrs Acar:</strong> <strong>b. Roles &amp; Responsibilities at school</strong> (okul müdiresi olarak görev ve sorumlulukları)</li>
<li><strong>Fatma:</strong> <strong>c. School routines and school activities</strong> (sabah töreni, dersler ve tiyatro kulübü provası)</li>
<li><strong>Mr Göktürk:</strong> <strong>a. Making school a better place</strong> (satranç turnuvası ve erişilebilirlik iyileştirmeleri)</li>
<li><strong>Tuba:</strong> <strong>e. Preferences for learning activities and technologies</strong> (dizüstü bilgisayar, rol yapma gibi öğrenme tercihleri)</li>
</ul>`,
            aciklama: '<em>d. International food</em> (uluslararası yemekler) konuşmalarda geçmediği için dışarıda kalır.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-18', sayfalar: [18], guncelleme: G,
    konu: 'Revision 1: Okuma soruları, kibar ricalar ve diyaloglar',
    giris: "Sayfa 18'de Ali, Mrs Acar, Fatma, Mr Göktürk ve Tuba'nın konuşmalarıyla ilgili okuduğunu anlama sorularını (2b-c), may/might/can/could ile kibar rica cümlelerini (3a-b) ve kelime kutusu diyaloglarını (4) çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Revision 1 · Exercise 2b-2c', baslik: 'Konuşmalarla ilgili sorular', sayfa: 18,
        sorular: [
          { no: '2b.1', soru: 'Ali’nin konuşmasında hangi etkinliklerden söz ediliyor ve ne zaman yapılıyor?',
            cevap: 'An opening ceremony and diverse sporting competitions are mentioned. They take place on the first day of school.' },
          { no: '2b.2', soru: 'Bu etkinlikler yeni öğrencilere nasıl yardımcı oluyor?',
            cevap: 'They create a warm atmosphere and help new students socialise.' },
          { no: '2b.3', soru: 'Mrs Acar’ın okuldaki görevi nedir ve neler düzenler?',
            cevap: 'She is the headmistress. She manages the school and assists in organising competitions, tournaments, festivals, events, and celebrations.' },
          { no: '2b.4', soru: 'Fatma hangi kulübün üyesidir ve bugün ne etkinliği vardır?',
            cevap: 'She is a member of the drama club, and today she has a rehearsal.' },
          { no: '2b.5', soru: 'Mr Göktürk okulda ne düzenlemiştir?',
            cevap: 'He and his team have organised a chess tournament.' },
          { no: '2b.6', soru: 'Tuba hangi öğrenme araçlarını tercih ediyor ve neden?',
            cevap: 'She prefers using technological tools like laptops because they make learning easier and quicker.' },
          { no: '2c', soru: 'Okulunuz hakkında 3 soruyu kendi deneyiminize göre cevaplayınız.', ornekCevap: true,
            cevap: `<ul>
<li><strong>1:</strong> I participate in the science club. We do experiments and prepare projects there.</li>
<li><strong>2:</strong> Yes, I prefer using technology while learning because it helps me find information quickly and practise visually.</li>
<li><strong>3:</strong> Sports tournaments, recycling campaigns, and reading clubs help make our school a better place.</li>
</ul>` },
        ],
      },
      {
        tur: 'Revision 1 · Exercise 3-4', baslik: 'Kibar rica cümleleri ve kelime oyunu', sayfa: 18,
        sorular: [
          { no: '3a', soru: 'Verilen durumlar için may / might / can / could kullanarak kibar rica cümleleri kurunuz.',
            cevap: `<ul>
<li><strong>a:</strong> Could you help me carry these heavy boxes, please?</li>
<li><strong>b:</strong> May I borrow your mobile phone to call my mum, please? / Could you lend me your mobile phone, please?</li>
<li><strong>c:</strong> Can / Could you take me to the central library for my project, please?</li>
</ul>` },
          { no: '3b', soru: 'İki yeni durum ve kibar rica cümlesi yazınız.', ornekCevap: true,
            cevap: `<ul>
<li><strong>d:</strong> You forgot your notebook at home. → Could you lend me a sheet of paper, please?</li>
<li><strong>e:</strong> It is hot in the classroom. → May I open the window, please?</li>
</ul>` },
          { no: '4', soru: 'Tablodaki kelimeler ve zaman ifadeleriyle örnek diyaloglar kurunuz.', ornekCevap: true,
            cevap: '<strong>A:</strong> What are you doing right now? · <strong>B:</strong> I am working on a debate preparation with my teammate. We always practise every day to build strong motivation.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-19', sayfalar: [19], guncelleme: G,
    konu: 'Revision 1: Görsel eşleştirme, dinleme sıralaması ve Doğru/Yanlış',
    giris: "Sayfa 19'da görsel-kavram eşleştirmesini (5a-b) ve kitabın sonundaki Revision Track 1-2 dinleme metnine göre cümle sıralaması (6) ile Doğru/Yanlış sorularını (7) çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Revision 1 · Exercise 5', baslik: 'Görselleri eşleştirme ve kısa diyalog', sayfa: 19,
        sorular: [
          { no: '5a', soru: '5 görseli a-f ifadeleriyle eşleştiriniz (1 ifade fazladır).',
            cevap: `<ul>
<li>1. görsel (üst sol – uzay gemileri): <strong>e. a sci-fi</strong></li>
<li>2. görsel (üst orta – ikiz kız kardeşler): <strong>c. identical twins</strong></li>
<li>3. görsel (üst sağ – kilit ve şifre kutusu): <strong>d. a password</strong></li>
<li>4. görsel (alt sol – telefona bakan çocuk): <strong>a. addiction</strong></li>
<li>5. görsel (alt sağ – sırtını dönmüş tartışan çift): <strong>f. a disagreement</strong></li>
</ul>`,
            aciklama: '<em>b. an animation</em> görseller arasında yer almadığı için fazladır.' },
        ],
      },
      {
        tur: 'Revision 1 · Track 1 & 2 (Ex. 6-7)', baslik: 'Dinleme sıralaması ve T/F', sayfa: 19,
        sorular: [
          { no: '6', soru: 'Diyalogda geçen cümleleri duyduğunuz sıraya göre 1-8 numaralandırınız.',
            cevap: `<ul>
<li><strong>1.</strong> You have been living in your house for a long time, haven’t you?</li>
<li><strong>2.</strong> We’ve been living here for six months.</li>
<li><strong>3.</strong> You were living somewhere else when we started school two years ago.</li>
<li><strong>4.</strong> We used to live in a tiny house.</li>
<li><strong>5.</strong> It was farther from school than the current one.</li>
<li><strong>6.</strong> I had my own room, and I decorated it myself with posters.</li>
<li><strong>7.</strong> I have asked him many times, but he refuses.</li>
<li><strong>8.</strong> He is the most stubborn boy I have ever known.</li>
</ul>` },
          { no: '7', soru: 'Diyaloga göre ifadeleri T (True) veya F (False) işaretleyip yanlışları düzeltiniz.',
            cevap: `<ul>
<li><strong>a. (F)</strong> Melek has been living in her current house for six months (Leo has been living in the same house since he was born).</li>
<li><strong>b. (F)</strong> Only Melek (and her family) used to live in a tiny house.</li>
<li><strong>c. (F)</strong> Melek used to have her own room (and decorated it herself with posters).</li>
<li><strong>d. (F)</strong> Leo shares his room with his brother.</li>
<li><strong>e. (T)</strong></li>
<li><strong>f. (T)</strong></li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-20', sayfalar: [20], guncelleme: G,
    konu: 'Revision 1: Dilbilgisi işlev kutuları ve diyalog yazma',
    giris: "Sayfa 20'de 6. alıştırmadaki cümleleri doğru dilbilgisi işlev kutularına yerleştiriyor (8) ve iki eski arkadaş arasında örnek bir karşılaşma diyaloğu yazıyoruz (9).",
    etkinlikler: [{
      tur: 'Revision 1 · Exercise 8-9', baslik: 'Dilbilgisi işlevleri ve örnek diyalog', sayfa: 20,
      sorular: [
        { no: '8', soru: 'Exercise 6’daki cümleleri uygun dilbilgisi kutularına yazınız.',
          cevap: `<ul>
<li><strong>Describing past habits (used to):</strong> We used to live in a tiny house.</li>
<li><strong>Making comparisons (Comparative):</strong> It was farther from school than the current one.</li>
<li><strong>Ongoing past action (Present perfect progressive):</strong> We’ve been living here for six months.</li>
<li><strong>Asking for confirmation (Question tags):</strong> You have been living in your house for a long time, haven’t you?</li>
<li><strong>Interrupted past actions (Simple past vs Past progressive):</strong> You were living somewhere else when we started school two years ago.</li>
<li><strong>Recently happened actions (Present perfect):</strong> I have asked him many times, but he refuses.</li>
<li><strong>Making comparisons (Superlative):</strong> He is the most stubborn boy I have ever known.</li>
<li><strong>Performing an action oneself (Reflexive pronouns):</strong> I had my own room, and I decorated it myself with posters.</li>
</ul>` },
        { no: '9', soru: 'Exercise 8’deki en az beş işlevi kullanarak eski iki arkadaş arasında kısa bir diyalog yazınız.', ornekCevap: true,
          cevap: `<ul>
<li><strong>Elif:</strong> Wow, Arda! I haven’t seen you since primary school. What have you been doing?</li>
<li><strong>Arda:</strong> I’ve been living in Berlin for three years. I used to live in Ankara, you know.</li>
<li><strong>Elif:</strong> Really? You were living in Ankara when we finished grade 4, weren’t you?</li>
<li><strong>Arda:</strong> Yes! Berlin is bigger than Ankara, and it’s the coldest city I have ever visited.</li>
<li><strong>Elif:</strong> Did someone help you decorate your new room?</li>
<li><strong>Arda:</strong> No, I painted and decorated it myself!</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-21-22', sayfalar: [21, 22], guncelleme: G,
    konu: 'Revision 2: Uluslararası yemek festivali blogu',
    giris: "Revision 2 bölümünün 21 ve 22. sayfalarında uluslararası yemek festivali görselini yorumluyor (1) ve blog metnindeki 8 boşluğu doğru dilbilgisi/kelime seçeneğiyle tamamlıyoruz (2).",
    etkinlikler: [{
      tur: 'Revision 2 · Exercise 1-2', baslik: 'Blog metni boşluk doldurma', sayfa: 22,
      sorular: [
        { no: '1', soru: 'Resme bakarak metnin ne hakkında olduğunu tahmin ediniz.', ornekCevap: true,
          cevap: 'The text is about an international food festival where chefs from different countries cook and serve traditional meals.' },
        { no: '2', soru: 'Blog metnindeki 1-8 numaralı boşluklar için doğru seçenekleri belirleyiniz.',
          cevap: `<ul>
<li><strong>1. a) the best</strong> (en iyi uluslararası yemek festivali)</li>
<li><strong>2. b) have ever seen</strong> (hayatımda gördüğüm)</li>
<li><strong>3. c) more</strong> (<em>... than</em> karşılaştırma yapısı)</li>
<li><strong>4. b) have been tasting</strong> ("I" öznesi ile tek uyumlu seçenek)</li>
<li><strong>5. c) can</strong> (baharatlı yemek seviyorsan tadını çıkarabilirsin)</li>
<li><strong>6. b) are going to prepare</strong> (<em>at 1 p.m. tomorrow</em> — planlanmış gelecek zaman)</li>
<li><strong>7. a) will share</strong> (deneyimimi sizinle paylaşacağım)</li>
<li><strong>8. a) should come</strong> (gelip festivali ziyaret etmelisiniz)</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-23', sayfalar: [23], guncelleme: G,
    konu: 'Revision 2: Kelime eşleştirme, metin soruları ve kategori tablosu',
    giris: "Sayfa 23'te kelimeleri tanımlarıyla eşleştiriyor (3), yemek festivali bloguyla ilgili soruları cevaplıyor (4-5) ve kelimeleri şehir/kırsal/spor/yemek sütunlarına ayırıyoruz (6-7).",
    etkinlikler: [
      {
        tur: 'Revision 2 · Exercise 3-5', baslik: 'Kelime eşleştirme ve okuma soruları', sayfa: 23,
        sorular: [
          { no: '3', soru: 'a-e kelimelerini 1-6 tanımlarıyla eşleştiriniz (1 tanım fazladır).',
            cevap: '<strong>a – 5</strong> (distinct: clearly different) · <strong>b – 3</strong> (urban: connected with a town/city) · <strong>c – 2</strong> (a challenge: new/difficult task) · <strong>d – 1</strong> (diversity: range of many different people/things) · <strong>e – 4</strong> (to flavour: add taste to food). <em>(6 fazladır.)</em>' },
          { no: '4', soru: 'Blog metnine göre a-e sorularını cevaplayıp iki soru daha ekleyiniz.',
            cevap: `<ul>
<li><strong>a:</strong> It is an international food festival.</li>
<li><strong>b:</strong> Participants come from both urban and rural areas of different countries.</li>
<li><strong>c:</strong> They eliminate the negative effects of challenges such as stress and inflation.</li>
<li><strong>d:</strong> They flavour meals with spices.</li>
<li><strong>e:</strong> They are going to prepare their traditional food at 1 p.m. tomorrow.</li>
<li><strong>f (örnek):</strong> What is available at the entrance? → Maps and schedules are available at the information desk.</li>
<li><strong>g (örnek):</strong> Who checks the food stands? → An inspector checks the food stands.</li>
</ul>` },
          { no: '5', soru: 'Mahallenizdeki festivaller hakkındaki a-d sorularına örnek cevaplar veriniz.', ornekCevap: true,
            cevap: `<ul>
<li><strong>a:</strong> Book fairs, spring festivals, and local food festivals are held in our neighbourhood.</li>
<li><strong>b:</strong> They bring people together and help local shops and artists earn more money.</li>
<li><strong>c:</strong> I like food and culture festivals the most because we can taste different dishes and learn about traditions.</li>
<li><strong>d:</strong> I prefer watching folk dances, tasting traditional meals, and visiting craft stands.</li>
</ul>` },
        ],
      },
      {
        tur: 'Revision 2 · Exercise 6-7', baslik: 'Kelimeleri gruplama ve karşılaştırma', sayfa: 23,
        sorular: [
          { no: '6', soru: 'Verilen kelimeleri doğru sütunlara ayırıp her gruba bir kelime ekleyiniz.',
            cevap: `<ul>
<li><strong>Urban lifestyle:</strong> an opera, dynamic, industrial, downtown + <em>(ör. skyscraper / subway)</em></li>
<li><strong>Rural lifestyle:</strong> agriculture, cornfield, greenhouse, organic farming + <em>(ör. barn / village)</em></li>
<li><strong>Sports events:</strong> a victory, a championship, weightlifting, lean (veya a register: kayıt/skor) + <em>(ör. a tournament)</em></li>
<li><strong>Food &amp; Cooking styles:</strong> a flavour, nutrition, steam, lean (yağsız et/beslenme) + <em>(ör. roast / spicy)</em></li>
</ul>` },
          { no: '7', soru: 'Yaşadığınız yerdeki şehir ve kırsal yaşamı karşılaştıran örnek cümleler kurunuz.', ornekCevap: true,
            cevap: 'Life in the downtown area is dynamic and industrial, with events like operas. In contrast, rural areas focus on agriculture and organic farming in cornfields and greenhouses, where people enjoy fresh nutrition.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-24', sayfalar: [24], guncelleme: G,
    konu: 'Revision 2: Doğa ve uzay kelimeleri + Track 3 dinleme',
    giris: "Sayfa 24'te doğa olayları ve uzay kavramlarını tanımlarıyla eşleştiriyor (8) ve Revision Track 3 dinleme metnine göre Sinan'ın konuşmasındaki boşlukları tamamlıyoruz (10).",
    etkinlikler: [
      {
        tur: 'Revision 2 · Exercise 8', baslik: 'Kelime-tanım eşleştirmesi', sayfa: 24,
        sorular: [
          { no: '8', soru: 'a-g kelimelerini 1-8 tanımlarıyla eşleştiriniz (1 tanım fazladır).',
            cevap: '<strong>a – 4</strong> (deforestation) · <strong>b – 6</strong> (satellite) · <strong>c – 8</strong> (a drought) · <strong>d – 1</strong> (The Earth) · <strong>e – 7</strong> (floodwater) · <strong>f – 5</strong> (to launch) · <strong>g – 2</strong> (the solar system). <em>(3 numaralı çığ tanımı fazladır.)</em>' },
        ],
      },
      {
        tur: 'Revision 2 · Track 3 (Ex. 10)', baslik: 'Dinleme metni boşluk doldurma', sayfa: 24,
        sorular: [
          { no: '10', soru: 'Sinan’ın konuşmasındaki 1-8 boşluklarını dinleme metnine göre doldurunuz.',
            cevap: `<ul>
<li><strong>1.</strong> deforestation</li>
<li><strong>2.</strong> cutting down</li>
<li><strong>3.</strong> habitable</li>
<li><strong>4.</strong> natural disasters</li>
<li><strong>5.</strong> solar system</li>
<li><strong>6.</strong> launch</li>
<li><strong>7.</strong> technological</li>
<li><strong>8.</strong> climate change</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-25', sayfalar: [25], guncelleme: G,
    konu: 'Revision 2: Koşul cümleleri (Zero/First) ve Relative Clauses',
    giris: "Sayfa 25'te 10. alıştırmadaki cümleleri dilbilgisi işlevlerine göre sınıflandırıyor (11) ve 12. alıştırmadaki cümlelerin doğru olup olmadığını kontrol edip hatalıları düzeltiyoruz.",
    etkinlikler: [
      {
        tur: 'Revision 2 · Exercise 11', baslik: 'Cümleleri işlev kutularına yerleştirme', sayfa: 25,
        sorular: [
          { no: '11', soru: 'Exercise 10 metnindeki cümleleri doğru işlev kutusuna yazınız.',
            cevap: `<ul>
<li><strong>Zero conditional (general truths):</strong> If we keep on cutting down too many trees, this harms nature severely.</li>
<li><strong>First conditional (probable outcomes):</strong> If we don’t stop climate change, natural disasters will get worse. / If we keep sending too many of them, space will fill up with technological trash. / If we take better care of the Earth, we can slow down climate change.</li>
<li><strong>Defining relative clauses:</strong> Satellites that orbit Earth help us in many cases.</li>
<li><strong>Non-defining relative clauses:</strong> Trees, which produce clean air, support a habitable world for all of us. / ...our solar system, which includes Earth and seven other planets.</li>
</ul>` },
        ],
      },
      {
        tur: 'Revision 2 · Exercise 12', baslik: 'Dilbilgisi doğruluk kontrolü ve düzeltme', sayfa: 25,
        sorular: [
          { no: '1', soru: 'If people exercise regularly, they stay healthy.',
            cevap: '<strong>Yes.</strong> Both clauses use the Simple Present tense to state a general truth (Zero Conditional).' },
          { no: '2', soru: 'If the sun will rise, the sky becomes brighter.',
            cevap: '<strong>No.</strong> "will" is not used in the if-clause of a Zero Conditional. → <em>Correction:</em> <strong>If the sun rises, the sky becomes brighter.</strong>' },
          { no: '3', soru: 'If we don’t take action now, the situation will get worse.',
            cevap: '<strong>Yes.</strong> Simple Present in the if-clause and "will + verb" in the main clause correctly express a probable outcome (First Conditional).' },
          { no: '4', soru: 'If she would arrive early, we will start the meeting.',
            cevap: '<strong>No.</strong> "would" cannot be used in the if-clause of a First Conditional. → <em>Correction:</em> <strong>If she arrives early, we will start the meeting.</strong>' },
          { no: '5', soru: 'The company that produces electric cars is based in Germany.',
            cevap: '<strong>Yes.</strong> No commas are used, and the clause defines which company we mean (Defining Relative Clause).' },
          { no: '6', soru: 'The manager, who hired me, is very supportive.',
            cevap: '<strong>No (for Defining).</strong> Commas make it a non-defining clause instead of a defining one. → <em>Correction:</em> <strong>The manager who hired me is very supportive.</strong>' },
          { no: '7', soru: 'My aunt, who speaks four languages, travels a lot.',
            cevap: '<strong>Yes.</strong> The extra information is correctly set off by commas (Non-Defining Relative Clause).' },
          { no: '8', soru: 'The teacher who lives in our neighborhood is retiring this year.',
            cevap: '<strong>No (for Non-Defining).</strong> Non-defining relative clauses require commas around the extra information. → <em>Correction:</em> <strong>The teacher, who lives in our neighborhood, is retiring this year.</strong>' },
        ],
      },
    ],
  },
];
