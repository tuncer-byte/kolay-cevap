import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf İngilizce (ÇYDEM) Ders Kitabı, Theme 2: Classroom Life & Learning (sayfa 43-58).
 * Dijital hikâye (s. 160-161) ve Track 7-10 dinleme metinleri (s. 172-174) esas alınmıştır.
 */
const G = '2026-12-05';

export const sayfalar43_58: CevapSayfasi[] = [
  {
    slug: 'sayfa-43', sayfalar: [43], guncelleme: G,
    konu: 'Theme 2 Overview: Classroom Life & Learning',
    giris: "2. temanın giriş sayfası olan 43. sayfada öğrenme güçlükleri, sağlıklı sınıf atmosferi ve sosyal dil ifadeleri tanıtılıyor. Aşağıda sosyal ifadelerin anlamlarını ve pekiştirme sorularımızı bulabilirsiniz.",
    konuOzeti: [
      'That’s a brilliant idea!: Bu harika bir fikir!',
      'I’ll back you up on this task!: Bu görevde sana destek olacağım / arkanda olacağım!',
      'Can we take a brain break?: Kısa bir zihin molası verebilir miyiz?',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Sosyal dil ifadelerini pekiştir', sayfa: 43,
      sorular: [
        { no: '1', soru: 'Bir arkadaşınıza ödevinde veya projesinde destek olacağınızı İngilizce nasıl söylersiniz?',
          cevap: '<strong>I’ll back you up on this task!</strong>' },
        { no: '2', soru: 'Derste dikkatiniz dağıldığında kısa mola istemek için hangi ifadeyi kullanırsınız?',
          cevap: '<strong>Can we take a brain break?</strong>' },
      ],
    }],
  },
  {
    slug: 'sayfa-44-45', sayfalar: [44, 45], guncelleme: G,
    konu: 'Theme 2 Digital Story: Kindness Begins With You',
    giris: "Sayfa 44 ve 45'te sınıf ortamı fotoğrafları ve motive edici çıkartmalarla birlikte Theme 2 dijital hikâyesine (s. 160-161) ait giriş sorularını cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Digital Story · Exercise 1', baslik: 'Dijital hikâye giriş soruları', sayfa: 44,
      sorular: [
        { no: 'a', soru: 'What are they talking about in the digital story?',
          cevap: 'They are talking about classroom values, teamwork, helping peers with learning difficulties (like dyslexia and distraction), and maintaining a peaceful classroom environment.' },
        { no: 'b', soru: 'Where are they?',
          cevap: 'They are in their <strong>classroom</strong> at school.' },
      ],
    }],
  },
  {
    slug: 'sayfa-46', sayfalar: [46], guncelleme: G,
    konu: 'Theme 2 Listening & Watching: Görsel seçimi, özlü sözler ve hata düzeltme',
    giris: "Sayfa 46'da dijital hikâyeye göre ilgili fotoğrafları ve duyulan ifadeleri seçiyor (1), 44-45. sayfalardaki görsellerle çıkartmaları özlü sözlerle eşleştiriyor (2) ve cümlelerdeki hataları düzeltiyoruz (3).",
    etkinlikler: [
      {
        tur: 'Listening & Watching · Ex. 1-2', baslik: 'Görseller, ifadeler ve özlü sözler', sayfa: 46,
        sorular: [
          { no: '1a-b', soru: 'Hikâyeyle ilgili fotoğrafları ve duyduğunuz ifadeleri seçiniz.',
            cevap: '<strong>1a:</strong> <strong>a healthy classroom atmosphere</strong> ve <strong>learning difficulties</strong> işaretlenir (<em>a road trip</em> yoktur).<br><strong>1b:</strong> <strong>learning difficulties</strong> ve <strong>a peaceful learning environment</strong> daire içine alınır.' },
          { no: '2a-b', soru: '44-45. sayfalardaki görselleri verilen sorular ve ifadelerle eşleştiriniz.',
            cevap: `<ul>
<li><strong>2a:</strong> We see students studying together, raising hands, smiling, and a girl standing alone with jumbled letters. They are at school/in the classroom. Not all of them are happy because the girl on page 45 looks sad/confused.</li>
<li><strong>2b:</strong> <em>participation</em> → el kaldıran öğrenciler (s.45) · <em>working hard</em> → masada çalışan ve test çözen öğrenciler (s.45) · <em>a student feeling isolated</em> → tek başına üzgün duran kız (s.45) · <em>being kind to each other</em> → gülümseyen arkadaş grubu / "Kindness begins with you" (s.44-45) · <em>a motivating atmosphere</em> → "You did it!", "Amazing!", "Stay positive!" çıkartmaları · <em>teamwork</em> → birleşen eller ve birlikte çalışan grup (s.44).</li>
</ul>` },
          { no: '2c', soru: '1-3 numaralı özlü sözler 44-45. sayfalardaki hangi çıkartma veya ifadelerle ilgilidir?',
            cevap: `<ul>
<li><strong>1 (Walt Whitman – sunshine/shadows):</strong> "STAY POSITIVE!" ve "DREAM BIG!" çıkartmaları.</li>
<li><strong>2 (Mark Twain – kindness):</strong> "KINDNESS BEGINS WITH YOU." başlığı ve "IT'S OK." çıkartması.</li>
<li><strong>3 (Mevlana – seem/be):</strong> "BE YOURSELF" ahşap harf blokları.</li>
</ul>` },
        ],
      },
      {
        tur: 'Listening & Watching · Ex. 3', baslik: 'Cümlelerdeki hataları düzeltme', sayfa: 46,
        sorular: [
          { no: '3', soru: '1-4 numaralı cümlelerdeki hatalı kelimeleri dijital hikâyeye göre düzeltiniz.',
            cevap: `<ul>
<li><strong>1.</strong> Ms Carter: What makes a classroom a great place to <strong>learn</strong>? (<em>have fun</em> değil)</li>
<li><strong>2.</strong> Maya: Why is this so <strong>hard</strong> for me? (<em>easy</em> değil)</li>
<li><strong>3.</strong> Ms Carter: These <strong>glasses</strong> are designed to show us how people with dyslexia see texts. (<em>headphones</em> değil)</li>
<li><strong>4.</strong> Liam: If someone feels <strong>stressed</strong>, they can use the calming corner. (<em>tired</em> değil)</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-47', sayfalar: [47], guncelleme: G,
    konu: 'Theme 2: Olay sıralama ve Olumsuz cümlelerde alçalan tonlama (Track 7-8)',
    giris: "Sayfa 47'de dijital hikâye olaylarını sıraya koyuyor (4), Track 7-8 kayıtlarına göre olumsuz cümlelerdeki alçalan tonlamayı inceliyor (1) ve olumsuz yapıyla olumlu anlam veren 5 cümle yazıyoruz (2).",
    etkinlikler: [
      {
        tur: 'Listening & Watching · Ex. 4', baslik: 'Olayları sıralama', sayfa: 47,
        sorular: [
          { no: '4a-b', soru: 'f maddesine bir olay cümlesi ekleyip a-f cümlelerini sıraya koyunuz.',
            cevap: '<strong>Örnek ek cümle (f):</strong> <em>The teacher creates a quiet area for Liam and his friends.</em><br><strong>Doğru sıra:</strong> <strong>1. d</strong> → <strong>2. e</strong> → <strong>3. f (quiet area)</strong> → <strong>4. b</strong> → <strong>5. c</strong> → <strong>6. a</strong>' },
        ],
      },
      {
        tur: 'Pronunciation · Track 7-8', baslik: 'Tonlama ve örnek cümleler', sayfa: 47,
        sorular: [
          { no: '1b', soru: 'Track 7-8’deki 1-7 numaralı cümlelerden hangilerinde alçalan tonlama (falling intonation) vardır?',
            cevap: 'Olumsuz düz bildirim cümleleri olan <strong>1, 2, 4, 5 ve 7</strong> numaralı cümlelerde alçalan tonlama (↘) vardır. <em>(3 numaralı Yes/No sorusu yükselen, 6 numaralı onay sorusu duruma göre yükselen/alçalan tonlama taşır.)</em>' },
          { no: '2', soru: 'Olumsuz biçimde yazılıp olumlu anlam veren 5 okul cümlesi yazınız.', ornekCevap: true,
            cevap: `<ul>
<li><strong>1.</strong> My classmates are not unkind to each other.</li>
<li><strong>2.</strong> Our classroom is never noisy during quiet reading time.</li>
<li><strong>3.</strong> We don’t ignore students who need help.</li>
<li><strong>4.</strong> Learning with teamwork is not difficult at all.</li>
<li><strong>5.</strong> Our teachers don’t forget to encourage us.</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-48', sayfalar: [48], guncelleme: G,
    konu: 'Theme 2 Vocabulary: Sınıf değerleri, gruplama ve kelime eşleştirme',
    giris: "Sayfa 48'de dijital hikâyenin ana fikrini seçiyor (1), 8 kelimeyi öğrenme güçlüğü / sağlıklı sınıf atmosferi başlıklarına ayırıyor (3) ve 10 ipucunu a-j kelimeleriyle eşleştiriyoruz (4).",
    etkinlikler: [{
      tur: 'Vocabulary · Ex. 1-4', baslik: 'Kelime gruplama ve eşleştirme', sayfa: 48,
      sorular: [
        { no: '1', soru: 'Dijital hikâyenin ana konusu nedir?',
          cevap: '<strong>b. Helping each other and classroom values</strong>' },
        { no: '3', soru: 'Verilen 8 kelimeyi iki başlık altına doğru şekilde gruplayınız.',
          cevap: `<ul>
<li><strong>Learning Challenges:</strong> Dyslexia, Conflict, Tension, Distracted.</li>
<li><strong>Healthy Classroom Atmosphere:</strong> Motivation, Self-esteem, Interaction, Accuracy.</li>
</ul>` },
        { no: '4', soru: '1-10 numaralı cümle ipuçlarını a-j kelimeleriyle eşleştiriniz.',
          cevap: '<strong>1 – i</strong> (overcome) · <strong>2 – e</strong> (self-esteem) · <strong>3 – c</strong> (adapt) · <strong>4 – g</strong> (maintain) · <strong>5 – h</strong> (dyslexia) · <strong>6 – a</strong> (interaction) · <strong>7 – b</strong> (conflict) · <strong>8 – d</strong> (motivated) · <strong>9 – f</strong> (enthusiasm) · <strong>10 – j</strong> (accuracy).' },
      ],
    }],
  },
  {
    slug: 'sayfa-49', sayfalar: [49], guncelleme: G,
    konu: 'Theme 2 Vocabulary: Track 9 diyaloğu ve durum diyalogları',
    giris: "Sayfa 49'da Ali ile Zeynep'in diyaloğunu verilen 8 kelimeyle tamamlayıp Track 9 ile kontrol ediyor (5) ve seçilen bir okul durumu için örnek kısa diyalog yazıyoruz (6).",
    etkinlikler: [{
      tur: 'Vocabulary · Ex. 5-6 (Track 9)', baslik: 'Diyalog tamamlama ve oluşturma', sayfa: 49,
      sorular: [
        { no: '5a-b', soru: 'Ali ve Zeynep’in diyaloğundaki 1-8 boşluklarını doldurunuz.',
          cevap: `<ul>
<li><strong>1.</strong> dyslexia</li>
<li><strong>2.</strong> maintain</li>
<li><strong>3.</strong> overcome</li>
<li><strong>4.</strong> interaction</li>
<li><strong>5.</strong> enthusiasm</li>
<li><strong>6.</strong> self-esteem</li>
<li><strong>7.</strong> adapt</li>
<li><strong>8.</strong> accuracy</li>
</ul>`,
          aciklama: '<em>Not:</em> Track 9 ses kaydında (s. 173) farklı örnek cümleler yer alırken diyalog bu 8 kelimeyle yukarıdaki sırayla eksiksiz tamamlanır.' },
        { no: '6', soru: 'Verilen durumlardan birini seçip kelime havuzundan en az üç kelime kullanarak kısa diyalog yazınız.', ornekCevap: true,
          cevap: '<strong>Student A (new student):</strong> I find it hard to <em>adapt</em> to this new school and I feel a bit lonely.<br><strong>Teacher:</strong> Don’t worry, we’ll help you build your <em>self-esteem</em> and <em>overcome</em> this together. Join our group project to increase <em>interaction</em>!' },
      ],
    }],
  },
  {
    slug: 'sayfa-50', sayfalar: [50], guncelleme: G,
    konu: 'Theme 2 Vocabulary Game: Gizli kelime (MOTIVATION)',
    giris: "Sayfa 50'deki eşleştirme oyununda 1-10 numaralı ifadeleri karşısındaki durumlarla eşleştirip gizli kelimeyi buluyoruz.",
    etkinlikler: [{
      tur: 'Vocabulary Game · Ex. 1', baslik: 'İfade-durum eşleştirmesi ve gizli kelime', sayfa: 50,
      sorular: [
        { no: '1-10', soru: '1-10 numaralı ifadeleri durumlarla eşleştirince kutucuklarda hangi gizli kelime oluşur?',
          cevap: 'Gizli kelime: <strong>M O T I V A T I O N</strong><ul><li>1 → <strong>M</strong> (A student loses his/her resolution on a task.)</li><li>2 → <strong>O</strong> (A teacher tries to raise participation in the classroom.)</li><li>3 → <strong>T</strong> (A teacher wants to maintain accuracy with pronunciation.)</li><li>4 → <strong>I</strong> (The counsellor is warning the students.)</li><li>5 → <strong>V</strong> (A student has failed in an English exam.)</li><li>6 → <strong>A</strong> (A classmate appreciates her / his friend.)</li><li>7 → <strong>T</strong> (A friend wants to work together.)</li><li>8 → <strong>I</strong> (A teacher wants to regulate the tone of the class.)</li><li>9 → <strong>O</strong> (A teacher welcomes a newcomer.)</li><li>10 → <strong>N</strong> (A student tries to adapt to her / his new schedule.)</li></ul>' },
      ],
    }],
  },
  {
    slug: 'sayfa-51', sayfalar: [51], guncelleme: G,
    konu: 'Theme 2 Grammar: Causative (have something done) ve Passive',
    giris: "Sayfa 51'de ettirgen yapı (have something done) kurallarını keşfediyor (1a-d) ve Ece ile Bill arasındaki diyaloğu a-c cümleleriyle tamamlıyoruz (2a).",
    etkinlikler: [
      {
        tur: 'Grammar · Ex. 1', baslik: 'Ettirgen yapı (Have something done)', sayfa: 51,
        sorular: [
          { no: '1b', soru: 'Konuşmada 1a’dakilere benzer ettirgen yapı cümleleri hangileridir?',
            cevap: '• "We can <strong>have the pictures printed</strong> after school."<br>• "...we should <strong>have the classroom decorated</strong> before the presentation day."<br>• "I’ll also <strong>have the project boards prepared</strong> for your groups."' },
          { no: '1c-d', soru: '1-3 sorularını cevaplayıp kuralı tamamlayınız.',
            cevap: `<ul>
<li><strong>1:</strong> Another person (a print shop/someone else), not Maya directly.</li>
<li><strong>2:</strong> It means we arranged or asked someone else to print the posters for us.</li>
<li><strong>3:</strong> An object ("the posters"), followed by the past participle (V3).</li>
<li><strong>1d Rule:</strong> We use <em>have something</em> <strong>done (past participle / V3)</strong>.</li>
</ul>` },
        ],
      },
      {
        tur: 'Grammar · Ex. 2a', baslik: 'Ece ve Bill diyaloğu tamamlama', sayfa: 51,
        sorular: [
          { no: '2a', soru: '1-3 boşluklarını a, b, c cümleleriyle tamamlayınız.',
            cevap: '<strong>1 – c</strong> (I have my homework checked every morning) · <strong>2 – b</strong> (When I have some difficult topics explained again) · <strong>3 – a</strong> (You can also have your feelings regulated with some relaxation sessions)' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-52', sayfalar: [52], guncelleme: G,
    konu: 'Theme 2 Grammar: Active, Passive ve Causative alıştırmaları',
    giris: "Sayfa 52'de Bill ile Mr Harmon'ın diyaloğunda doğru dilbilgisi yapısını seçiyor (2b), Active/Passive/Causative cümlelerini karşılaştırıyor (2c-d) ve verilen ipuçlarıyla kısa diyaloglar kuruyoruz (2e-f).",
    etkinlikler: [{
      tur: 'Grammar · Ex. 2b-2f', baslik: 'Diyalog seçimi ve cümle türleri', sayfa: 52,
      sorular: [
        { no: '2b', soru: '1-5 numaralı boşluklarda doğru ifadeyi seçiniz.',
          cevap: '1. <strong>are organised</strong> · 2. <strong>have the questions explained</strong> · 3. <strong>is checked</strong> · 4. <strong>have a meeting scheduled</strong> · 5. <strong>have some extra practice activities arranged</strong>.' },
        { no: '2c-d', soru: '1, 2, 3 numaralı cümleleri a, b, c sorularıyla ve türleriyle (active, causative, passive) eşleştiriniz.',
          cevap: `<ul>
<li><strong>1. The teacher prints the graphic organisers...</strong> → <strong>a</strong> (focuses on the doer) → <strong>a. active</strong></li>
<li><strong>2. The graphic organisers are printed...</strong> → <strong>b</strong> (focuses on the action/result) → <strong>c. passive</strong></li>
<li><strong>3. The teacher has the graphic organisers printed...</strong> → <strong>c</strong> (someone arranges another person to do it) → <strong>b. causative</strong></li>
</ul>` },
        { no: '2e-f', soru: 'Verilen ipuçlarıyla kısa diyaloglar oluşturunuz.', ornekCevap: true,
          cevap: `<ul>
<li><strong>ears / examine:</strong> I can’t hear the teacher well in class. → You should have your ears examined.</li>
<li><strong>assignment / check:</strong> I’m not sure if my answers are correct. → You can have your assignment checked by the teacher.</li>
<li><strong>study plan / prepare:</strong> I can’t manage my study time well. → You can have a weekly study plan prepared by the school counsellor.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-53', sayfalar: [53], guncelleme: G,
    konu: 'Theme 2 Grammar Game: Rol kartları ve sınıf anketi',
    giris: "Sayfa 53'teki yeni öğrenci diyalogları (1) ile sınıf anketi (2-3) için örnek soru-cevaplar ve paylaşım cümleleri hazırladık.",
    etkinlikler: [{
      tur: 'Grammar Game', baslik: 'Diyaloglar ve sınıf anketi', sayfa: 53,
      sorular: [
        { no: '1', soru: 'Verilen ipuçlarıyla (name tags, classroom, worksheets) örnek soru-cevaplar yazınız.', ornekCevap: true,
          cevap: `<ul>
<li><strong>A:</strong> Do you have name tags made for new students? · <strong>B:</strong> Yes, our teacher has them made on the first day.</li>
<li><strong>A:</strong> Is the classroom tidied every afternoon? · <strong>B:</strong> Yes, it is tidied after the last lesson.</li>
<li><strong>A:</strong> Do the teachers have worksheets photocopied before lessons? · <strong>B:</strong> Yes, they have them photocopied every morning.</li>
</ul>` },
        { no: '2-3', soru: 'Ankete 7. soru ekleyip örnek sonuç paylaşımı yazınız.', ornekCevap: true,
          cevap: '<strong>7. soru örneği:</strong> Do you have your school bag organised every evening?<br><strong>Sonuç paylaşımı örneği:</strong> My friend has her teeth checked every six months, and we both have our hair cut every month.' },
      ],
    }],
  },
  {
    slug: 'sayfa-54', sayfalar: [54], guncelleme: G,
    konu: 'Theme 2 Reading: Summary of the Week (Öğretmen günlüğü)',
    giris: "Sayfa 54'te bir öğretmenin haftalık günlüğünü inceleyip metnin kaynağını, yazarını (1a) ve Pazartesi'den Cuma'ya günlerin ana konularını eşleştiriyoruz (2).",
    etkinlikler: [{
      tur: 'Reading · Ex. 1-2', baslik: 'Haftalık günlük ve gün eşleştirme', sayfa: 54,
      sorular: [
        { no: '1a', soru: 'Metin nereden alınmıştır ve kim yazmıştır?',
          cevap: '<strong>1. b) a diary</strong> · <strong>2. A teacher</strong> wrote it.' },
        { no: '2', soru: 'Günleri a-f ana konularıyla eşleştiriniz (1 konu fazladır).',
          cevap: `<ul>
<li><strong>Monday: c)</strong> Deciding to find a solution</li>
<li><strong>Tuesday: d)</strong> Receiving support from the teacher</li>
<li><strong>Wednesday: a)</strong> Using a role-playing method</li>
<li><strong>Thursday: f)</strong> Receiving support from a peer</li>
<li><strong>Friday: b)</strong> Suggesting a break</li>
</ul>`,
          aciklama: '<em>e) deciding on a school trip</em> metinde yer almadığı için fazladır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-55', sayfalar: [55], guncelleme: G,
    konu: 'Theme 2 Reading & Writing: Stratejiler ve Jane’in günlüğü',
    giris: "Sayfa 55'te metinde cevabı bulunan soruları işaretliyor (3), öğrenme stratejilerini sıralıyor (4) ve Jane'in günlüğüyle ilgili soruları (2) + kendi günlük yazımızı (3) çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Reading · Ex. 3-4', baslik: 'Metin soruları ve öğrenme stratejileri', sayfa: 55,
        sorular: [
          { no: '3a', soru: '1-6 numaralı sorulardan hangilerinin metinde cevabı vardır?',
            cevap: '<strong>1, 3, 4 ve 5</strong> numaralı soruların cevabı metinde vardır (2 ve 6’nın cevabı metinde yoktur).' },
          { no: '4a', soru: 'Metindeki altı çizili cümleye göre hafta boyunca kullanılan stratejiler nelerdir?',
            cevap: '<strong>1)</strong> Teacher encouragement/support (backing Tuncay up), <strong>2)</strong> Role-playing technique (students acting as teachers), <strong>3)</strong> Peer help/simplifying activities (Linda helping Jane), <strong>4)</strong> Taking a brain break (Emre’s suggestion).' },
        ],
      },
      {
        tur: 'Writing · Ex. 1-3', baslik: 'Jane’in günlüğü ve örnek günlük yazısı', sayfa: 55,
        sorular: [
          { no: '1', soru: 'Jane’in günlüğü ne hakkındadır?',
            cevap: 'It is about a group project in science class and how Linda helped Jane understand her part.' },
          { no: '2', soru: 'Jane’in günlüğüne göre 1-5 numaralı soruları cevaplayınız.',
            cevap: `<ul>
<li><strong>1.</strong> She was in science class.</li>
<li><strong>2.</strong> She didn’t completely understand her part of the group project task.</li>
<li><strong>3.</strong> She felt unsure (and confused) at first.</li>
<li><strong>4.</strong> Her friend Linda noticed her confusion and kindly explained the task with more examples.</li>
<li><strong>5.</strong> She felt more confident and was able to contribute better; they made great progress.</li>
</ul>` },
          { no: '3', soru: 'Benzer bir deneyiminizi anlatan kısa bir günlük yazınız.', ornekCevap: true,
            cevap: '<strong>Wednesday, 8 October:</strong> Today, we had a difficult English reading task. At first, I felt distracted because there were many new words. Then my deskmate Ali shared his notes and explained the main idea with simple examples. His kindness motivated me, and we finished the activity happily together!' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-56', sayfalar: [56], guncelleme: G,
    konu: 'Theme 2 CLIL & Culture: Disleksi ve Başarı Öyküleri',
    giris: "Sayfa 56'da Agatha Christie, Muhammad Ali ve Albert Einstein'ın görsellerini ve disleksiyle başa çıkma öykülerini inceleyip başlık seçimi (2a) ile zorluklar-güçlü yönler tablosunu (2b) dolduruyoruz.",
    etkinlikler: [{
      tur: 'CLIL & Culture', baslik: 'Ünlü isimler ve disleksi tablosu', sayfa: 56,
      sorular: [
        { no: '1', soru: '1, 2 ve 3 numaralı fotoğraflardaki kişiler kimdir ve neyle ünlüdür?',
          cevap: '<strong>1. Agatha Christie:</strong> Famous British author of detective novels.<br><strong>2. Muhammad Ali:</strong> World-famous heavyweight boxing champion.<br><strong>3. Albert Einstein:</strong> Famous physicist known for his theories in physics.' },
        { no: '2a', soru: 'Metin için en uygun başlık hangisidir?',
          cevap: '<strong>A) From Struggle to Success</strong> (her üç ismin de disleksi zorluklarını aşıp başarıya ulaşmasını anlattığı için).' },
        { no: '2b', soru: 'Albert Einstein, Agatha Christie ve Muhammad Ali’nin zorluklarını ve güçlü yönlerini tabloya yazınız.',
          cevap: `<ul>
<li><strong>Albert Einstein:</strong> <em>Difficulties:</em> Had dyslexia and trouble with words as a child; didn’t talk much to others. · <em>Strengths:</em> Loved geometry and maths; became famous for brilliant physics theories.</li>
<li><strong>Agatha Christie:</strong> <em>Difficulties:</em> Struggled with reading, writing, and spelling as a child. · <em>Strengths:</em> Dictated her stories and became one of the most famous detective novel authors.</li>
<li><strong>Muhammad Ali:</strong> <em>Difficulties:</em> Struggled with reading in high school due to dyslexia. · <em>Strengths:</em> Worked hard (memorised passages, read aloud), became a very successful athlete, and inspired young people with magazines.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-57', sayfalar: [57], guncelleme: G,
    konu: 'Theme 2 Story: Track 10 (Pizza ile Matematik)',
    giris: "Sayfa 57'de Track 10 resimli hikâyesinde (s. 173-174) Kaya, Ava ve Mr Yılmaz arasında geçen kesir-yüzde diyaloğuyla ilgili soruları cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Story · Track 10', baslik: 'Resimli hikâye soruları', sayfa: 57,
      sorular: [
        { no: '1.1', soru: 'Where are the people?',
          cevap: 'They are in the <strong>classroom</strong> (in a maths lesson).' },
        { no: '1.2', soru: 'What food are the students talking about?',
          cevap: 'They are talking about <strong>pizza</strong>.' },
        { no: '2', soru: 'Matematik dersinde nasıl hissediyorsunuz ve zorluklarla nasıl başa çıkabilirsiniz?', ornekCevap: true,
          cevap: '1) Sometimes I feel nervous about difficult problems, but I feel happy when I understand them.<br>2) We can use visual models, real-life examples like pizza slices, take brain breaks, and ask our friends or teacher for help.' },
      ],
    }],
  },
  {
    slug: 'sayfa-58', sayfalar: [58], guncelleme: G,
    konu: 'Theme 2 Reflection & Project: Sınıf atmosferi anketi ve öz değerlendirme',
    giris: "Sayfa 58'de sağlıklı sınıf atmosferi anketine 5 yeni ifade ekliyor (1) ve tema sonu öz değerlendirme ifadelerini (2b) örneklendiriyoruz.",
    etkinlikler: [{
      tur: 'Reflection & Project', baslik: 'Sınıf anketi ve tema değerlendirmesi', sayfa: 58,
      sorular: [
        { no: '1', soru: 'Sağlıklı sınıf atmosferi anketine 5 yeni madde ekleyiniz.', ornekCevap: true,
          cevap: `<ul>
<li><strong>3.</strong> Students listen to each other without interrupting.</li>
<li><strong>4.</strong> Everyone helps classmates who have difficulty in lessons.</li>
<li><strong>5.</strong> We are allowed to take short brain breaks when we lose focus.</li>
<li><strong>6.</strong> The classroom is quiet enough to study comfortably.</li>
<li><strong>7.</strong> Teachers and friends appreciate our effort and encourage us.</li>
</ul>` },
        { no: '2b', soru: 'Tema tarama cümlelerini nasıl tamamlayabilirsiniz?', ornekCevap: true,
          cevap: '1. My favourite part of the theme is <strong>CLIL &amp; Culture (dyslexia success stories)</strong>. · 2. I like the visuals on page <strong>44 and 45</strong> the most. · 3. Five new words I remember are <strong>self-esteem, dyslexia, overcome, enthusiasm, accuracy</strong>.' },
      ],
    }],
  },
];
