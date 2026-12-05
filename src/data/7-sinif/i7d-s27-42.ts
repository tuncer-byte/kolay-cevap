import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf İngilizce (ÇYDEM) Ders Kitabı, Theme 1: School Life & Education (sayfa 27-42).
 * Dijital hikâye (s. 159-160) ve Track 1-6 dinleme metinleri (s. 171-172) esas alınmıştır.
 */
const G = '2026-12-05';

export const sayfalar27_42: CevapSayfasi[] = [
  {
    slug: 'sayfa-27', sayfalar: [27], guncelleme: G,
    konu: 'Theme 1 Overview: School Life & Education',
    giris: "1. temanın giriş sayfası olan 27. sayfada tema alt başlıkları, dilbilgisi işlevleri ve günlük okul yaşamında kullanılan sosyal dil ifadeleri tanıtılıyor. Aşağıda sosyal ifadelerin Türkçe anlamlarını ve pekiştirme alıştırmamızı bulabilirsiniz.",
    konuOzeti: [
      'Break time is over: Teneffüs bitti.',
      'I’m first in the queue for lunch: Öğle yemeği sırasında ilk sıradayım.',
      'Can we have golden time today as we have worked hard on the science project?: Fen projesi üzerinde çok çalıştığımız için bugün serbest/ödül zamanı alabilir miyiz?',
      'We passed the test at last! We nailed it!: Sonunda sınavı geçtik! Başardık!',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Sosyal dil ifadelerini pekiştir', sayfa: 27,
      sorular: [
        { no: '1', soru: 'Teneffüsün bittiğini ve sıranın başında olduğunuzu İngilizce nasıl söylersiniz?',
          cevap: '<strong>Break time is over.</strong> · <strong>I’m first in the queue for lunch.</strong>' },
        { no: '2', soru: 'Zor bir sınavı başarıyla geçtiğinizde kullanabileceğiniz sevinç ifadesi nedir?',
          cevap: '<strong>We passed the test at last! We nailed it!</strong>' },
      ],
    }],
  },
  {
    slug: 'sayfa-28-29', sayfalar: [28, 29], guncelleme: G,
    konu: 'Theme 1 Digital Story: Welcome Back to School',
    giris: "Sayfa 28 ve 29'da okul binası ve duyuru panosu görselleriyle birlikte Theme 1 dijital hikâyesine (s. 159-160) ait giriş sorularını cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Digital Story · Exercise 1', baslik: 'Dijital hikâye giriş soruları', sayfa: 28,
      sorular: [
        { no: 'a', soru: 'What is the digital story about?',
          cevap: 'It is about a new school year, educational school activities, club competitions, and a sponsored school trip to the forest by the lake.' },
        { no: 'b', soru: 'How many students are there in the digital story?',
          cevap: 'There are <strong>four</strong> students in the dialogue: <strong>Liam, Selin, Maya, and Ryan</strong> (with their teacher Ms Carter).' },
      ],
    }],
  },
  {
    slug: 'sayfa-30', sayfalar: [30], guncelleme: G,
    konu: 'Theme 1 Listening & Watching: Etkinlik sıralama ve metin seçimi',
    giris: "Sayfa 30'da Theme 1 dijital hikâyesine ve 28-29. sayfalardaki okul panosuna göre fotoğrafları sıralıyor (1), etkinlikleri sınıflandırıyor (2), ilgili görselleri ve duyuruları açıklıyor (3) ve doğru kelimeleri seçiyoruz (4).",
    etkinlikler: [
      {
        tur: 'Listening & Watching · Ex. 1-2', baslik: 'Fotoğraf sıralama ve sınıflandırma', sayfa: 30,
        sorular: [
          { no: '1', soru: 'Dijital hikâyedeki geçiş sırasına göre 6 fotoğrafı numaralandırınız.',
            cevap: '<strong>1. a ceramic workshop</strong> → <strong>2. a sack race</strong> → <strong>3. a prize</strong> → <strong>4. an adventurous activity</strong> → <strong>5. a view</strong> → <strong>6. a group photo</strong>',
            aciklama: 'Hikâyede önce Selin seramik atölyesini, ardından Maya çuval yarışını düzenler; sonra ödül töreni (prize-giving) yapılır; ardından orman yürüyüşü/macera gezisi, nefes kesen manzara ve göl kenarında grup fotoğrafı yer alır.' },
          { no: '2', soru: 'Etkinlikleri okul içi etkinlikler ve okul gezileri başlıkları altında gruplandırınız.',
            cevap: `<ul>
<li><strong>Educational Activities, Competitions and Celebrations at School:</strong> ceramics and sculpting workshops, sack race, tug-of-war, debate, prize-giving ceremony, science project.</li>
<li><strong>School Trips:</strong> educational trip to the forest, hillwalking by the lake, taking a group photo by the lake.</li>
</ul>` },
        ],
      },
      {
        tur: 'Listening & Watching · Ex. 3-4', baslik: 'İlgili fotoğraflar, pano ve doğru seçenekler', sayfa: 30,
        sorular: [
          { no: '3a', soru: 'Hem dijital hikâye hem de 28-29. sayfalardaki fotoğraflarla ilgili olanları işaretleyiniz.',
            cevap: '<strong>going on a school trip</strong>, <strong>working on a science project</strong>, <strong>playing tug-of-war</strong> ve <strong>walking in nature</strong> işaretlenir (<em>going to the cinema</em> hikâyede yoktur).' },
          { no: '3b', soru: '29. sayfadaki okul panosundaki duyurular neler hakkındadır?',
            cevap: `<ul>
<li><strong>Historical Sites Tour (20 April 2026):</strong> A guided tour to historical landmarks in the city.</li>
<li><strong>Discussion Challenge: "Technology in Education":</strong> A school debate competition.</li>
<li><strong>29 October Republic Day Celebration (Rehearsals start 1 October 2026):</strong> Joining the school choir, poetry, and performances.</li>
<li><strong>Science Fair 2026:</strong> Preparing and presenting science projects at school.</li>
</ul>` },
          { no: '4a', soru: 'Parçada koyu yazılan seçeneklerden doğrularını seçiniz.',
            cevap: '1. <strong>the beginning</strong> · 2. <strong>Liam</strong> · 3. <strong>Liam</strong> · 4. <strong>his</strong> · 5. <strong>go on a trip by the lake</strong>.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-31', sayfalar: [31], guncelleme: G,
    konu: 'Theme 1: Hikâye olay sıralaması ve Tonlama (Pronunciation)',
    giris: "Sayfa 31'de dijital hikâyedeki olayları doğru sıraya koyuyor (5) ve Track 1-3 ses kayıtlarına göre yükselen/alçalan tonlama kurallarını açıklıyoruz.",
    etkinlikler: [
      {
        tur: 'Listening & Watching · Ex. 5', baslik: 'Hikâye cümlelerini sıralama', sayfa: 31,
        sorular: [
          { no: '5a-b', soru: 'h maddesine hikâyeyle ilgili bir cümle ekleyip a-h cümlelerini sıraya koyunuz.',
            cevap: '<strong>Örnek ek cümle (h):</strong> <em>Ms Carter congratulates all the students for their hard work.</em><br><strong>Doğru sıra:</strong> <strong>1. d</strong> → <strong>2. e</strong> → <strong>3. f</strong> → <strong>4. h (veya a)</strong> → <strong>5. a</strong> → <strong>6. b</strong> → <strong>7. g</strong> → <strong>8. c</strong>' },
        ],
      },
      {
        tur: 'Pronunciation · Track 1-3', baslik: 'Yükselen ve alçalan tonlama', sayfa: 31,
        sorular: [
          { no: '1a-b', soru: 'Track 1 ve 2’deki diyaloglarda hangi cümlelerde alçalan tonlama (falling intonation) vardır?',
            cevap: 'Olumlu düz bildirim cümlelerinde alçalan tonlama kullanılır:<ul><li><strong>a:</strong> "There are 20 applicants for the school trip."</li><li><strong>b:</strong> "He is a very adventurous person."</li><li><strong>c:</strong> "My result is a total disappointment!" ve "Let’s think about what we can do next."</li><li><strong>d:</strong> "We are going to the amusement park."</li></ul>',
            aciklama: 'Evet/Hayır soruları ("Have you checked...?", "Have you got...?") ve onay soruları ("...right?") genellikle sonda yükselen tonlamayla söylenir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-32', sayfalar: [32], guncelleme: G,
    konu: 'Theme 1 Vocabulary: Hikâye özeti ve kelime tahmin tablosu',
    giris: "Sayfa 32'de dijital hikâyenin özetine göre çoktan seçmeli ve işaretleme sorularını çözüyor (1), ardından ipuçlarından yararlanarak 9 hedef kelimeyi tablodan buluyoruz (3).",
    etkinlikler: [{
      tur: 'Vocabulary · Ex. 1-3', baslik: 'Kelime çalışması', sayfa: 32,
      sorular: [
        { no: '1a', soru: 'Öğrenciler hikâyede ne hakkında konuşmaktadır?',
          cevap: '<strong>b. school activities, celebrations, and a trip</strong>' },
        { no: '1b', soru: 'Öğrencilerin odaklandığı fikirleri işaretleyiniz.',
          cevap: '<strong>organising school activities</strong>, <strong>competitions and games</strong>, <strong>school celebrations</strong> ve <strong>planning a school trip</strong>.' },
        { no: '3a', soru: 'İpuçlarına göre metindeki 1-9 numaralı hedef kelimeleri yazınız.',
          cevap: `<ul>
<li><strong>1.</strong> applicant</li>
<li><strong>2.</strong> disappoint</li>
<li><strong>3.</strong> negotiate</li>
<li><strong>4.</strong> sponsor</li>
<li><strong>5.</strong> expectations</li>
<li><strong>6.</strong> hillwalking</li>
<li><strong>7.</strong> fascinated</li>
<li><strong>8.</strong> breathtaking</li>
<li><strong>9.</strong> unforgettable</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-33', sayfalar: [33], guncelleme: G,
    konu: 'Theme 1 Vocabulary: Track 4 diyaloğu ve sınıf anketi',
    giris: "Sayfa 33'te örnek etkinlik diyaloğu kuruyor (4), Track 4 ses kaydına göre Lisa ve Tom arasındaki diyaloğu tamamlıyor (5) ve sınıf arkadaşlarına sorulacak 'Do you...?' sorularını yazıyoruz (6).",
    etkinlikler: [
      {
        tur: 'Vocabulary · Ex. 5 (Track 4)', baslik: 'Diyalog tamamlama', sayfa: 33,
        sorular: [
          { no: '5', soru: 'Lisa ve Tom arasındaki diyalogda 1-8 boşluklarını verilen kelimelerle tamamlayınız (1 ifade fazladır).',
            cevap: `<ul>
<li><strong>1.</strong> a workshop</li>
<li><strong>2.</strong> a contest</li>
<li><strong>3.</strong> a prize giving</li>
<li><strong>4.</strong> disappoint</li>
<li><strong>5.</strong> hillwalking</li>
<li><strong>6.</strong> mountain biking</li>
<li><strong>7.</strong> breathtaking</li>
<li><strong>8.</strong> memorable</li>
</ul>`,
            aciklama: '<em>debate</em> kelimesi fazladır (kullanılmaz).' },
        ],
      },
      {
        tur: 'Vocabulary · Ex. 4 & 6', baslik: 'Do you…? soruları ve konuşma', sayfa: 33,
        sorular: [
          { no: '6a', soru: '2-7 numaralı maddeler için “Do you…?” ile başlayan sorular yazınız.', ornekCevap: true,
            cevap: `<ul>
<li><strong>2.</strong> Do you like adventurous trips?</li>
<li><strong>3.</strong> Do you feel fascinated by forest and lake views?</li>
<li><strong>4.</strong> Do you think the views from a hill are breathtaking?</li>
<li><strong>5.</strong> Do you have an unforgettable school memory?</li>
<li><strong>6.</strong> Do you know a sponsor for a school event?</li>
<li><strong>7 (örnek).</strong> Do you want to join a chess tournament at school?</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-34', sayfalar: [34], guncelleme: G,
    konu: 'Theme 1 Vocabulary Game: Word Adventure ipuçları',
    giris: "Sayfa 34'teki Word Adventure oyunu için kelime kutusundaki sözcüklerin nasıl anlatılabileceğine dair örnek tanım ve ipuçları hazırladık.",
    etkinlikler: [{
      tur: 'Vocabulary Game', baslik: 'Örnek kelime tanımları', sayfa: 34,
      sorular: [
        { no: 'Örnekler', soru: 'Kutudaki kelimelerden birkaçını İngilizce kısa tanımlarla nasıl anlatabiliriz?', ornekCevap: true,
          cevap: `<ul>
<li><strong>a sponsor:</strong> A company or person that pays the costs of an event or trip.</li>
<li><strong>breathtaking:</strong> Extremely beautiful and exciting to look at.</li>
<li><strong>hillwalking:</strong> Walking on hills or mountains in nature as a fun activity.</li>
<li><strong>a banner:</strong> A long piece of cloth or paper with a message or announcement on it.</li>
<li><strong>expectation:</strong> A strong belief or hope that something good will happen.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-35', sayfalar: [35], guncelleme: G,
    konu: 'Theme 1 Grammar: Zamanlar, Used to ve Question Tags',
    giris: "Sayfa 35'te diyalogdaki benzer cümleleri belirliyor (1b), dijital hikâyedeki örnekleri eşleştiriyor (1d) ve dilbilgisi kurallarını tamamlıyoruz (1e).",
    etkinlikler: [{
      tur: 'Grammar · Exercise 1', baslik: 'Dilbilgisi işlevleri ve kurallar', sayfa: 35,
      sorular: [
        { no: '1b', soru: 'Anne ve Sarah’nın diyaloğunda 1a’daki yapılara benzeyen cümleler hangileridir?',
          cevap: `<ul>
<li>"You are up early today, <strong>aren’t you?</strong>" (Question tag)</li>
<li>"What <strong>have you been doing</strong>?" / "I <strong>have been running</strong> for about thirty minutes." / "I <strong>have really been enjoying</strong>..." / "I <strong>have been smiling</strong> ever since." (Present Perfect Continuous)</li>
<li>"I <strong>have just been</strong> for a run." (Present Perfect)</li>
<li>"It has been so relaxing, <strong>hasn’t it?</strong>" (Question tag)</li>
</ul>` },
        { no: '1d', soru: '1a’daki a-f cümleleri hangi işlevlere karşılık gelir?',
          cevap: `<ul>
<li><strong>Narrating an event / repeated actions:</strong> a. Our teacher usually organises exciting school events.</li>
<li><strong>Happening at that time:</strong> b. The students are decorating the school corridors for the celebration.</li>
<li><strong>Experiences connected to the present:</strong> c. The school has organised many Republic Day celebrations over the years.</li>
<li><strong>Focusing on duration:</strong> d. The students have been working hard all week for the celebration.</li>
<li><strong>Asking for confirmation:</strong> f. The school has organised many activities this week, hasn’t it?</li>
<li><strong>Becoming familiar with something:</strong> e. Emily is getting used to the school traditions in Türkiye.</li>
</ul>` },
        { no: '1e', soru: '1-5 numaralı dilbilgisi kurallarını tamamlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> the Simple Present Tense</li>
<li><strong>2.</strong> the Present Continuous Tense</li>
<li><strong>3.</strong> the Present Perfect Tense</li>
<li><strong>4.</strong> the Present Perfect Continuous Tense</li>
<li><strong>5.</strong> Question Tags</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-36', sayfalar: [36], guncelleme: G,
    konu: 'Theme 1 Grammar: Boşluk doldurma (Track 5) ve diyalog yazma',
    giris: "Sayfa 36'da cümlelerin anlamını seçiyor (2a), Track 5 dinleme metnine göre okul gezisi paragrafındaki fiilleri doğru zamanla çekimliyor (2b) ve kısa diyalog yazıyoruz (3).",
    etkinlikler: [
      {
        tur: 'Grammar · Ex. 2a-2b (Track 5)', baslik: 'Anlam seçimi ve fiil çekimleri', sayfa: 36,
        sorular: [
          { no: '2a', soru: '1-4 numaralı cümlelerin doğru işlevlerini seçiniz.',
            cevap: '<strong>1. b</strong> (an action happening now) · <strong>2. a</strong> (an experience connected to the present) · <strong>3. a</strong> (an action continuing for some time) · <strong>4. a</strong> (becoming familiar with something)' },
          { no: '2b', soru: 'Paragraftaki 1-9 numaralı boşlukları parantez içindeki fiillerin doğru hâliyle doldurunuz.',
            cevap: `<ul>
<li><strong>1.</strong> is having</li>
<li><strong>2.</strong> are exploring</li>
<li><strong>3.</strong> are taking</li>
<li><strong>4.</strong> haven’t seen</li>
<li><strong>5.</strong> says</li>
<li><strong>6.</strong> have visited</li>
<li><strong>7.</strong> have been walking</li>
<li><strong>8.</strong> have covered</li>
<li><strong>9.</strong> brings</li>
</ul>` },
        ],
      },
      {
        tur: 'Grammar · Ex. 3a-3b', baslik: 'Sorular ve örnek diyalog', sayfa: 36,
        sorular: [
          { no: '3a-b', soru: 'Okul etkinlikleri hakkında sorulara cevap verip istenen 4 yapıyı içeren kısa bir diyalog yazınız.', ornekCevap: true,
            cevap: `<ul>
<li><strong>3a (1):</strong> Our school is organising a chess tournament and a Republic Day celebration these days.</li>
<li><strong>3a (2):</strong> I have enjoyed our school trip to the botanical garden the most so far.</li>
<li><strong>3b Örnek Diyalog:</strong><br><em>A:</em> We usually have drama club rehearsals on Fridays. What are the club members doing right now?<br><em>B:</em> They are preparing the stage for the celebration. We have practised our lines for two weeks, haven’t we?<br><em>A:</em> Yes! And I think we’re getting used to performing in front of an audience.</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-37', sayfalar: [37], guncelleme: G,
    konu: 'Theme 1 Grammar Game: 16 görevli masa oyunu cevapları',
    giris: "Sayfa 37'deki masa oyununda (START-FINISH) yer alan dilbilgisi, cümle kurma ve konuşma görevlerinin tüm örnek ve kesin cevaplarını aşağıda sıraladık.",
    etkinlikler: [{
      tur: 'Grammar Game', baslik: 'Oyun kartları çözümleri', sayfa: 37,
      sorular: [
        { no: 'Dilbilgisi kartları', soru: 'Oyundaki boşluk doldurma, cümle sıralama ve doğru cümle seçme görevlerinin cevapları nelerdir?',
          cevap: `<ul>
<li><strong>There is no food ___ in the fridge, so we must order pizza:</strong> <strong>b) whatsoever</strong> (olumsuz cümlede "hiçbir şekilde" vurgusu).</li>
<li><strong>You don’t like mountain biking, ___?:</strong> <strong>do you?</strong></li>
<li><strong>You enjoy activities like hillwalking, ___?:</strong> <strong>don’t you?</strong></li>
<li><strong>Unscramble (still-about-dreaming-are-we-trip-school-our):</strong> <strong>We are still dreaming about our school trip.</strong></li>
<li><strong>Which sentence is correct? (a/b):</strong> <strong>a) The school hosts various competitions every year.</strong> (geniş zaman alışkanlık/tekrarlanan eylem).</li>
</ul>` },
        { no: 'Konuşma kartları', soru: 'Oyundaki açık uçlu konuşma ve cümle kurma görevlerine nasıl örnekler verilebilir?', ornekCevap: true,
          cevap: `<ul>
<li><strong>Unforgettable moment:</strong> My first school trip with my classmates was unforgettable because we walked by the lake and laughed all day.</li>
<li><strong>What is your teacher doing at the moment?:</strong> Our teacher is writing examples on the board right now.</li>
<li><strong>As soon as you come to school / wake up:</strong> As soon as I arrive at school, I greet my friends. / As soon as I wake up, I wash my face and have breakfast.</li>
<li><strong>Used to doing this year:</strong> I am used to studying English with group projects this year.</li>
<li><strong>Three sentences about weekends:</strong> I usually wake up late on Saturdays. I play basketball with my friends. On Sundays, I read a book and prepare my school bag.</li>
<li><strong>Competition at school:</strong> I joined the table tennis tournament last month. Everyone cheered loudly during the final match.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-38-39', sayfalar: [38, 39], guncelleme: G,
    konu: 'Theme 1 Reading & Writing: Days that Bring us Together (23 Nisan, 29 Ekim, 19 Mayıs)',
    giris: "Sayfa 38 ve 39'da millî ve dinî bayramlarımızı anlatan okuma metninin sorularını (1, 2a-c) ve okul dergisi için 19 Mayıs Atatürk'ü Anma, Gençlik ve Spor Bayramı tablo-yazı görevini çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Reading · Ex. 1-2', baslik: 'Millî ve dinî bayramlar', sayfa: 38,
        sorular: [
          { no: '1', soru: 'Resimlerde ne görüyorsunuz ve ortak noktaları nelerdir?',
            cevap: '1) An Atatürk statue with Turkish flags, a mosque illuminated for Ramadan (mahya), students celebrating with a large Turkish flag, and children reading poems/speeches.<br>2) They are all about <strong>national and religious celebrations in Türkiye</strong> that bring people together.' },
          { no: '2a', soru: 'Metne göre 1-5 numaralı cümleleri tamamlayınız.',
            cevap: `<ul>
<li><strong>1.</strong> national and religious days / celebrations in Türkiye</li>
<li><strong>2.</strong> 23 April (National Sovereignty and Children’s Day)</li>
<li><strong>3.</strong> Mustafa Kemal Atatürk</li>
<li><strong>4.</strong> 29 October (Republic Day)</li>
<li><strong>5.</strong> torchlight procession (evening of Republic Day)</li>
</ul>` },
          { no: '2b', soru: 'İki paragraf için ortak 1-5 sorularının cevapları nelerdir?',
            cevap: `<ul>
<li><strong>Paragraf 1 (23 April):</strong> Celebrated with the national anthem, speeches, poems, traditional dances, choir songs, symbolic leadership roles, games, and sports events. Common decorations: Turkish flags and Atatürk’s posters. Religious holiday mentioned: <strong>Eid al-Fitr</strong>.</li>
<li><strong>Paragraf 2 (29 October):</strong> Celebrated with ceremonies, national anthem, plays, folk dances, speeches, poetry recitals, essay competitions, and evening torchlight processions. Common decorations: Turkish flags and Atatürk’s posters. Religious holiday mentioned: <strong>Eid al-Adha</strong>.</li>
</ul>` },
          { no: '2c', soru: '23 Nisan ve 29 Ekim karşılaştırma tablosu nasıl doldurulur?',
            cevap: `<ul>
<li><strong>23 April (National Sovereignty and Children’s Day):</strong> <em>Date:</em> 23 April · <em>Key Activities:</em> National anthem, speeches, reading poems, traditional dances, choir songs, symbolic leadership roles, games and sports · <em>Emotions:</em> Excitement, joy, unity, honour.</li>
<li><strong>29 October (Republic Day):</strong> <em>Date:</em> 29 October · <em>Key Activities:</em> Ceremonies, plays, folk dances, speeches on democracy/freedom, poetry recitals, essay competitions, torchlight procession · <em>Emotions:</em> Pride, honour, excitement, unity.</li>
</ul>` },
        ],
      },
      {
        tur: 'Writing · Ex. 1', baslik: '19 Mayıs Atatürk’ü Anma, Gençlik ve Spor Bayramı yazısı', sayfa: 39,
        sorular: [
          { no: 'Writing', soru: '19 Mayıs için tabloyu doldurup okul dergisi için kısa bir köşe yazısı yazınız.', ornekCevap: true,
            cevap: `<ul>
<li><strong>Date:</strong> 19 May</li>
<li><strong>Key Activities:</strong> Ceremonies, gymnastics and sports shows, youth marches, folk dances, speeches, and competitions.</li>
<li><strong>Emotions and Feelings:</strong> Pride, enthusiasm, hope, gratitude, and unity.</li>
</ul>
<p><strong>Örnek Köşe Yazısı:</strong><br>Every year on 19 May, we celebrate the Commemoration of Atatürk, Youth and Sports Day across Türkiye. Schools are decorated with Turkish flags and Atatürk’s posters. Students perform gymnastic shows, sports tournaments, folk dances, and read poems. This meaningful day reminds young people of Atatürk’s trust in youth and fills everyone with pride, hope, and enthusiasm.</p>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-40', sayfalar: [40], guncelleme: G,
    konu: 'Theme 1 CLIL & Culture: My Travel Blog (Kyoto ve İtalya)',
    giris: "Sayfa 40'ta Adam'ın Japonya (Kyoto) ve Sue'nun İtalya gezi bloglarını inceleyip görsel sorularını (1), metin sorularını (3) ve kişisel tercih sorularını (4) cevaplıyoruz.",
    etkinlikler: [{
      tur: 'CLIL & Culture', baslik: 'Gezi blogu soruları', sayfa: 40,
      sorular: [
        { no: '1a-b', soru: 'Görseller hangi ülkeler hakkındadır ve başlıklar ne anlatır?',
          cevap: '<strong>a.</strong> Picture A is about <strong>Japan</strong> (Japanese calligraphy), and Picture B is about <strong>Italy</strong> (the Colosseum in Rome).<br><strong>b.</strong> "Culture &amp; Fun" tells us the blog focuses on traditional activities and enjoyment; "History &amp; Art" focuses on historical sites and artistic heritage.' },
        { no: '3', soru: 'Adam (A) ve Sue (B) için 1-3 numaralı metin sorularını cevaplayınız.',
          cevap: `<ul>
<li><strong>Adam (Japan):</strong> 1) He goes to Kyoto, Japan (and a mountain village near the Kitayama Mountains). 2) He participates in a traditional tea ceremony (and learns calligraphy). 3) Visiting ancient buildings, going mountain biking, and hiking.</li>
<li><strong>Sue (Italy):</strong> 1) She goes to Italy (Rome and Verona). 2) She attends the world’s oldest opera festival in the Verona Arena. 3) Visiting the Colosseum, Pantheon, and Roman Forum; taking a rowing boat along the Tiber River; admiring Renaissance and Baroque art; eating pasta.</li>
</ul>` },
        { no: '4', soru: 'Gezi blogları ve ziyaret etmek istediğiniz ülke sorularını cevaplayınız.', ornekCevap: true,
          cevap: '1) Yes, I like reading travel blogs because I learn about different cultures, food, and famous places.<br>2) I would like to visit Japan because I want to see Kyoto’s peaceful mountain villages and join a traditional tea ceremony.' },
      ],
    }],
  },
  {
    slug: 'sayfa-41', sayfalar: [41], guncelleme: G,
    konu: 'Theme 1 Story: Track 6 (Kaya ve Ava’nın çanta karışıklığı)',
    giris: "Sayfa 41'de Track 6 resimli hikâyesinde (s. 172) Kaya ile Ava arasında geçen çanta karışıklığıyla ilgili soruları cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Story · Track 6', baslik: 'Resimli hikâye soruları', sayfa: 41,
      sorular: [
        { no: '1a', soru: 'Hikâyede kaç karakter vardır ve bunlar kimlerdir?',
          cevap: 'There are <strong>three</strong> characters: <strong>Kaya, Ava, and their teacher</strong>.' },
        { no: '2a', soru: 'Kaya’nın yaşadığı karışıklık neydi ve sonrasında nasıl hissetti?',
          cevap: 'Kaya accidentally took Ava’s backpack instead of his own because they had the same backpacks. At first, he felt worried and embarrassed, but later he felt relieved and found it enjoyable and memorable.' },
        { no: '2b', soru: 'Okuldaki unutulmaz gününüz nedir?', ornekCevap: true,
          cevap: 'My unforgettable day at school was our 23 April celebration when our class performed a traditional folk dance in front of the whole school.' },
      ],
    }],
  },
  {
    slug: 'sayfa-42', sayfalar: [42], guncelleme: G,
    konu: 'Theme 1 Reflection & Project: Eğitim gezisi broşürü ve öz değerlendirme',
    giris: "Sayfa 42'de sınıf arkadaşlarımız için hazırlanacak bir eğitim gezisi broşürünün tüm maddelerini içeren örnek broşür metnini ve tema sonu öz değerlendirme ifadelerini (1a-b) paylaşıyoruz.",
    etkinlikler: [{
      tur: 'Reflection & Project', baslik: 'Gezi broşürü örneği ve tema değerlendirmesi', sayfa: 42,
      sorular: [
        { no: '1 (Broşür)', soru: '7 maddeyi kapsayan örnek bir okul gezisi broşürü nasıl hazırlanabilir?', ornekCevap: true,
          cevap: `<ul>
<li><strong>Banner:</strong> DISCOVER ANCIENT HISTORY IN EPHESUS!</li>
<li><strong>1. Kind of trip:</strong> A cultural and historical trip to the ancient city and museum in Ephesus, İzmir.</li>
<li><strong>2. Destination &amp; Date:</strong> Ephesus Archaeological Site &amp; Museum – 15 May 2026.</li>
<li><strong>3. Purpose:</strong> To immerse ourselves in ancient history, art, and architecture outside the classroom.</li>
<li><strong>4. How to join:</strong> Register at the school office and receive your e-ticket via our travel agency.</li>
<li><strong>5. Stay &amp; Relax:</strong> A comfortable hostel near the coast will accommodate everyone, with a common lounge for chatting and games.</li>
<li><strong>6. Fun part:</strong> An unforgettable adventure full of joy, photography contests, and guided discovery!</li>
<li><strong>7. Important reminders:</strong> Prioritise bringing comfortable walking shoes, a notebook, a camera, water, and sunscreen.</li>
</ul>` },
        { no: '1b', soru: 'Tema tarama cümlelerini nasıl tamamlayabilirsiniz?', ornekCevap: true,
          cevap: 'My favourite part of the theme is <strong>Reading / My Travel Blog</strong> and I like the visuals on pages <strong>28-29 and 40</strong> the most. Five new words I remember are <strong>breathtaking, sponsor, applicant, hillwalking, unforgettable</strong>.' },
      ],
    }],
  },
];
