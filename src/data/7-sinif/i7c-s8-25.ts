import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf İngilizce (ÇYDEM) Çalışma Kitabı, Themes 1-2 (sayfa 8-25).
 * Theme 1: School Life & Education (s. 8-16), Theme 2: Classroom Life & Learning (s. 17-25).
 */
const G = '2026-12-05';

export const calisma8_25: CevapSayfasi[] = [
  {
    slug: 'sayfa-8', sayfalar: [8], guncelleme: G,
    konu: 'Theme 1 Overview: School Life & Education',
    giris: "Çalışma kitabının 8. sayfasında 1. temanın (School Life & Education) alt konuları olan okul etkinlikleri, okul gezileri ve millî/dinî bayramlar ile dil bilgisi hedefleri tanıtılıyor.",
    konuOzeti: [
      'Educational activities, competitions, and celebrations at school: Okulda eğitsel etkinlikler, yarışmalar ve kutlamalar',
      'National and religious days, festivals and celebrations: Millî ve dinî günler, festivaller ve kutlamalar',
      'Grammar focus: Present tenses, be/get used to, linking words, question tags',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Tema 1 çalışma hedefleri', sayfa: 8,
      sorular: [
        { no: '1', soru: '1. temada hangi dil bilgisi yapıları tekrar edilmektedir?',
          cevap: 'Süren ve güncel eylemler için <strong>Present Perfect / Continuous</strong>, alışkanlıklar için <strong>be used to / get used to</strong>, bağlaçlar (<em>as soon as, not only... but also</em>) ve onay soruları (<strong>question tags</strong>).' },
      ],
    }],
  },
  {
    slug: 'sayfa-9', sayfalar: [9], guncelleme: G,
    konu: 'Theme 1 Vocabulary: Boşluk Doldurma ve The Spirit Week',
    giris: "Sayfa 9'da okul etkinlikleri ve yarışmalarla ilgili kelimeleri cümlelere yerleştiriyor (1) ve Spirit Week metnindeki boşluklar için doğru şıkkı seçiyoruz (2).",
    etkinlikler: [
      {
        tur: '1 Vocabulary · Ex. 1', baslik: 'Cümle tamamlama (bir kelime fazla)', sayfa: 9,
        sorular: [
          { no: '1-6', soru: '1-6. cümleleri uygun kelimelerle tamamlayınız.',
            cevap: '<strong>1.</strong> sponsor · <strong>2.</strong> applicant · <strong>3.</strong> fascinated · <strong>4.</strong> banner · <strong>5.</strong> disappointment · <strong>6.</strong> prize',
            aciklama: '<em>exhausting</em> kelimesi fazladır.' },
        ],
      },
      {
        tur: '1 Vocabulary · Ex. 2', baslik: 'The Spirit Week çoktan seçmeli', sayfa: 9,
        sorular: [
          { no: '1-6', soru: 'Metindeki 1-6. boşluklar için doğru seçeneği işaretleyiniz.',
            cevap: '<strong>1. A)</strong> workshop · <strong>2. A)</strong> debate · <strong>3. B)</strong> prize giving · <strong>4. A)</strong> sponsor · <strong>5. B)</strong> procession · <strong>6. B)</strong> exhausted' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-10', sayfalar: [10], guncelleme: G,
    konu: 'Theme 1 Vocabulary: Okul Gezileri ve Diyalog Tamamlama',
    giris: "Sayfa 10'da kelime havuzunu kullanarak okul gezileriyle ilgili sorulara tam cümlelerle yanıt veriyor (3) ve kutudaki ifadelerle 4 diyaloğu tamamlıyoruz (4).",
    etkinlikler: [
      {
        tur: '1 Vocabulary · Ex. 3', baslik: 'Okul gezileri soruları', sayfa: 10,
        sorular: [
          { no: '1-4', soru: 'Sevdiğiniz okul gezilerini, etkinlikleri, ekipmanları ve unutulmaz bir gezinizi yazınız.',
            cevap: `<ul>
<li><strong>1.</strong> I like educational trips to science museums and historical places.</li>
<li><strong>2.</strong> During school trips, I join workshops and go hillwalking with my friends.</li>
<li><strong>3.</strong> I take my backpack, sunscreen, water bottle and boarding card if we travel far.</li>
<li><strong>4.</strong> My unforgettable school trip was to Ephesus because I was fascinated by its ancient theatre.</li>
</ul>`, ornekCevap: true },
        ],
      },
      {
        tur: '1 Vocabulary · Ex. 4', baslik: 'Diyalog tamamlama (bir ifade fazla)', sayfa: 10,
        sorular: [
          { no: '1-4', soru: 'Diyaloglardaki boşlukları tamamlayınız.',
            cevap: '<strong>1.</strong> time (break time) · <strong>2.</strong> golden time · <strong>3.</strong> nailed · <strong>4.</strong> queue',
            aciklama: '<em>motivated</em> kelimesi fazladır.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-11', sayfalar: [11], guncelleme: G,
    konu: 'Theme 1 Grammar: Bağlaçlar ve Present Perfect / Continuous',
    giris: "Sayfa 11'de “as soon as, still, so far, not only, whatsoever” kalıplarını yerleştiriyor (1), “Life without My Phone” metnini seçiyor (2) ve Present Perfect / Continuous boşluklarını dolduruyoruz (3).",
    etkinlikler: [
      {
        tur: '1 Grammar · Ex. 1', baslik: 'Bağlaç ve zaman zarfları', sayfa: 11,
        sorular: [
          { no: '1-7', soru: '1-7. cümleleri verilen ifadelerle tamamlayınız.',
            cevap: '<strong>1.</strong> as soon as · <strong>2.</strong> So far · <strong>3.</strong> still · <strong>4.</strong> not only · <strong>5.</strong> whatsoever · <strong>6.</strong> as soon as · <strong>7.</strong> whatsoever' },
        ],
      },
      {
        tur: '1 Grammar · Ex. 2-3', baslik: 'Life without My Phone ve Present Perfect', sayfa: 11,
        sorular: [
          { no: '2 (1-7)', soru: 'Metindeki 1-7. boşluklar için en uygun seçeneği işaretleyiniz.',
            cevap: '<strong>1. A)</strong> use · <strong>2. C)</strong> has changed · <strong>3. D)</strong> have been asking · <strong>4. B)</strong> am spending · <strong>5. C)</strong> have eaten · <strong>6. A)</strong> think · <strong>7. D)</strong> have been trying' },
          { no: '3 (1-4)', soru: '1-4. cümleleri Present Perfect Simple veya Continuous ile tamamlayınız.',
            cevap: '<strong>1.</strong> have been reading · <strong>2.</strong> have been playing · <strong>3.</strong> have had · <strong>4.</strong> has (already) sent',
            aciklama: '5. soru 12. sayfada devam etmektedir.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-12', sayfalar: [12], guncelleme: G,
    konu: 'Theme 1 Grammar: Be/Get Used To ve Question Tags',
    giris: "Sayfa 12'de 3. alıştırmanın 5. sorusunu tamamlayıp “be used to / get used to” kalıplarını uyguluyor (4-6) ve cümle sonuna doğrulama soruları (question tags) ekliyoruz (7).",
    etkinlikler: [
      {
        tur: '1 Grammar · Ex. 3 (5)-6', baslik: 'Present Perfect (devam) ve be/get used to', sayfa: 12,
        sorular: [
          { no: '3 (5)', soru: 'You’re all wet! _______ you _______________ in the rain? (walk)',
            cevap: '<strong>Have</strong> you <strong>been walking</strong>' },
          { no: '4 (1-5)', soru: 'Doğru seçeneği (be used to / get used to) belirleyiniz.',
            cevap: '<strong>1. is used to</strong> · <strong>2. is used to</strong> · <strong>3. get used to</strong> · <strong>4. get used to</strong> · <strong>5. are used to</strong>' },
          { no: '5 (1-5)', soru: 'Durumlara uygun “be used to” veya “get used to” cümleleri yazınız.',
            cevap: `<ul>
<li><strong>1.</strong> My younger brother is used to waking up early.</li>
<li><strong>2.</strong> I am still trying to get used to making new friends at my new school.</li>
<li><strong>3.</strong> I am finding it hard to get used to doing homework again.</li>
<li><strong>4.</strong> I got used to / am used to eating the food in this country.</li>
<li><strong>5.</strong> I used to be scared of the dark, but I am used to it now.</li>
</ul>` },
          { no: '6', soru: 'Kendinizle ilgili “be used to” ve “get used to” cümleleri yazınız.',
            cevap: '<strong>1.</strong> I am used to doing my English homework right after school.<br><strong>2.</strong> I am trying to get used to reading books before sleeping.', ornekCevap: true },
        ],
      },
      {
        tur: '1 Grammar · Ex. 7', baslik: 'Question tags (doğrulama soruları)', sayfa: 12,
        sorular: [
          { no: '1-6', soru: '1-6. cümlelere uygun soru eklentileri ekleyiniz.',
            cevap: '<strong>1.</strong> can they · <strong>2.</strong> hasn’t he · <strong>3.</strong> doesn’t she · <strong>4.</strong> is she · <strong>5.</strong> have you · <strong>6.</strong> don’t they' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-13', sayfalar: [13], guncelleme: G,
    konu: 'Theme 1 Reading: 18 Mart Çanakkale Zaferi Anması (Remembering the Bravery)',
    giris: "Sayfa 13'te ülkemizdeki millî bayramları yazıyor (1) ve 18 Mart Çanakkale Şehitlerini Anma Günü hakkındaki “Remembering the Bravery” okuma parçasının sorularını yanıtlıyoruz (2-4).",
    etkinlikler: [{
      tur: '1 Reading · Ex. 1-4', baslik: 'Okuma parçası soruları', sayfa: 13,
      sorular: [
        { no: '1', soru: 'Ülkemizde her yıl kutlanan 4 millî günü yazınız.',
          cevap: '1. <strong>23 April</strong> (National Sovereignty and Children’s Day) · 2. <strong>19 May</strong> (Commemoration of Atatürk, Youth and Sports Day) · 3. <strong>30 August</strong> (Victory Day) · 4. <strong>29 October</strong> (Republic Day)' },
        { no: '2', soru: 'Metin ne hakkındadır? (A / B / C)',
          cevap: '<strong>B)</strong> the ways Turkish people, especially students, commemorate the Battle of Gallipoli on 18 March.' },
        { no: '3 (1-5)', soru: 'İfadelerin True (T) veya False (F) olduğunu yazınız.',
          cevap: '<strong>1. T</strong> · <strong>2. T</strong> · <strong>3. F</strong> (amaç turizm reklamı değil saygı ve tarihsel bilinçtir) · <strong>4. F</strong> (sevinçten ziyade gurur, saygı ve duygusal anma hâkimdir) · <strong>5. T</strong>' },
        { no: '4 (1-3)', soru: '1-3. soruları metne göre cevaplayınız.',
          cevap: `<ul>
<li><strong>1.</strong> They gather around a flag-covered monument, prepare banners, perform poems, give presentations, join torchlight processions, and hold prize-giving ceremonies for essays or artwork.</li>
<li><strong>2.</strong> They help students immerse themselves in history and inspire a deeper understanding of national identity.</li>
<li><strong>3.</strong> They provide an unforgettable chance to connect with the past and encourage unity, pride, and hope.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-14', sayfalar: [14], guncelleme: G,
    konu: 'Theme 1 Reading: Geleneksel Oyunlar ve Halat Çekme (Tug-of-War)',
    giris: "Sayfa 14'te oyunları görsellerle eşleştiriyor (6) ve “Rope, Strength, and Team Spirit: The Tug-of-War Challenge” okuma parçasının sorularını yanıtlıyoruz (7-9).",
    etkinlikler: [{
      tur: '1 Reading · Ex. 5-9', baslik: 'Oyun eşleştirme ve okuma soruları', sayfa: 14,
      sorular: [
        { no: '5', soru: 'Okulunuzda anma günlerinde başka hangi etkinlikleri yaparsınız?',
          cevap: '<strong>Örnek:</strong> We sing historical songs with the school choir, decorate noticeboards with photos and invite veterans or guests to share memories.', ornekCevap: true },
        { no: '6', soru: 'a-d oyunlarını resimlerle eşleştiriniz (bir resim fazladır).',
          cevap: `<ul>
<li><strong>Üst sol:</strong> b. Hopscotch (Seksek)</li>
<li><strong>Üst orta:</strong> a. Tug-of-War (Halat Çekme)</li>
<li><strong>Üst sağ:</strong> c. Sack Race (Çuval Yarışı)</li>
<li><strong>Alt sol:</strong> d. Hide and Seek (Saklambaç)</li>
<li><em>Alt sağdaki resim (el ele halka oyunu) fazladır.</em></li>
</ul>` },
        { no: '7-8', soru: 'Başlıktan metni tahmin ediniz ve 1-3. soruları tam cümleyle yanıtlayınız.',
          cevap: `<ul>
<li><strong>7:</strong> It is about tug-of-war, teamwork, strategy and fun at school sports days.</li>
<li><strong>8 (1):</strong> Teamwork, strategy and energy are most important because pulling together as a team helps you win.</li>
<li><strong>8 (2):</strong> Schools include it because it is exciting, inclusive, fun and teaches the power of teamwork.</li>
<li><strong>8 (3):</strong> Yes, because cheering on friends and cooperating towards one goal builds strong friendships.</li>
</ul>` },
        { no: '9', soru: '6. etkinlikten bir oyunu kısaca tanıtınız.',
          cevap: '<strong>Örnek (Hopscotch):</strong> Players draw numbered squares on the ground with chalk, toss a small stone into a square, and hop through the course on one foot without touching the lines.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-15', sayfalar: [15], guncelleme: G,
    konu: 'Theme 1 Writing: Okul Festivali Duyurusu (Summer Fest)',
    giris: "Sayfa 15'te yaz festivali duyurusunun paragraflarını amaçlarıyla eşleştiriyor (1) ve kendi festival duyurumuz için planlama sorularını yanıtlıyoruz (2).",
    etkinlikler: [{
      tur: '1 Writing · Ex. 1-2', baslik: 'Paragraf eşleştirme ve festival planı', sayfa: 15,
      sorular: [
        { no: '1', soru: '1-3. paragrafları amaçlarıyla eşleştiriniz (bir şık fazladır).',
          cevap: '<strong>Paragraph 1 → b.</strong> General Introduction · <strong>Paragraph 2 → d.</strong> Preparation and Festival Activities · <strong>Paragraph 3 → a.</strong> Invitation to the event',
          aciklama: '<em>c. Preparation Challenges</em> fazladır.' },
        { no: '2 (1-5)', soru: 'Kendi okul festivali duyurunuz için 1-5. planlama sorularını yanıtlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> Atatürk Spring Culture &amp; Science Fest</li>
<li><strong>2.</strong> Next Saturday at 11 a.m. in our school garden.</li>
<li><strong>3.</strong> Music performances, tug-of-war races, a robotics booth and art stands.</li>
<li><strong>4.</strong> Students have painted colourful banners and prepared science experiments.</li>
<li><strong>5.</strong> Join us for an unforgettable day of fun, creativity and teamwork!</li>
</ul>`, ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-16', sayfalar: [16], guncelleme: G,
    konu: 'Theme 1 Writing & Reflection: Duyuru Yazma ve Tema Değerlendirmesi',
    giris: "Sayfa 16'da okul web sitesi için festival duyurusu örneği yazıyor (3) ve 1. tema Reflection sorularını tamamlıyoruz.",
    etkinlikler: [
      {
        tur: '1 Writing · Ex. 3', baslik: 'Okul festivali duyurusu örneği', sayfa: 16,
        sorular: [
          { no: '3', soru: 'Şimdiki zaman yapılarını kullanarak okul festivaliniz için kısa bir web sitesi duyurusu yazınız.',
            cevap: '<strong>Örnek Duyuru:</strong> <em>GET READY FOR OUR SPRING SCIENCE &amp; ART FEST!</em> Our school is preparing for its most colourful celebration of the year! Teachers and students are working together to create a lively festival atmosphere. Right now, the art club is designing bright banners and decorating the main hall, while our school choir is rehearsing popular songs for the opening ceremony. Also, Class 7 students have already set up a robotics workshop, food stands and a tug-of-war tournament in the garden. Don’t miss out! Join us next Friday at 1 p.m. for music, sports and creative exhibitions!', ornekCevap: true },
        ],
      },
      {
        tur: 'Reflection · Ex. 1', baslik: '1. Tema öz değerlendirme soruları', sayfa: 16,
        sorular: [
          { no: '1-6', soru: '1-6. değerlendirme cümlelerini tamamlayınız.',
            cevap: `<ul>
<li><strong>1.</strong> enjoyable and educational (örnek cevap)</li>
<li><strong>2.</strong> have / am eating</li>
<li><strong>3.</strong> have been preparing</li>
<li><strong>4.</strong> am used to studying</li>
<li><strong>5.</strong> haven’t you</li>
<li><strong>6.</strong> Hopscotch (veya Tug-of-War) / it is fun and encourages teamwork (örnek cevap)</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-17', sayfalar: [17], guncelleme: G,
    konu: 'Theme 2 Overview: Classroom Life & Learning',
    giris: "Sayfa 17'de 2. tema olan “Classroom Life & Learning” kapsamında öğrenme güçlükleri, huzurlu sınıf ortamı, edilgen çatı (Passive Voice) ve ettirgen yapı (have something done) hedefleri tanıtılıyor.",
    konuOzeti: [
      'Learning difficulties and problems for teenagers: Gençler için öğrenme güçlükleri ve sorunlar',
      'Healthy classroom atmosphere for peaceful learning: Huzurlu öğrenme için sağlıklı sınıf atmosferi',
      'Grammar focus: Present Simple / Continuous Passive & Causative (have something done)',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Tema 2 çalışma hedefleri', sayfa: 17,
      sorular: [
        { no: '1', soru: 'Edilgen çatı (Passive Voice) ne zaman tercih edilir?',
          cevap: 'Eylemi kimin yaptığından çok yapılan işin, sürecin veya sonucun kendisi önemli olduğunda kullanılır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-18', sayfalar: [18], guncelleme: G,
    konu: 'Theme 2 Vocabulary: Sınıf İçi Sorunlar, Çözümler ve Sarah’nın Mücadelesi',
    giris: "Sayfa 18'de kelimeleri sorun/çözüm kutularına ayırıyor (1), Sarah'nın sınav kaygısını anlatan paragrafı dolduruyor (2) ve öğrenme hedefleriyle ilgili soruları yanıtlıyoruz (3).",
    etkinlikler: [
      {
        tur: '2 Vocabulary · Ex. 1-2', baslik: 'Gruplama ve boşluk doldurma', sayfa: 18,
        sorular: [
          { no: '1', soru: 'Verilen kelimeleri “a part of a problem” ve “a part of a solution” kutularına ayırınız.',
            cevap: `<ul>
<li><strong>A part of a solution:</strong> accuracy, a resolution, engaging, motivation, self-esteem, to accomplish, to overcome</li>
<li><strong>A part of a problem:</strong> complicated, distracted, overwhelmed, anxiety, to disappoint</li>
</ul>` },
          { no: '2 (1-9)', soru: '“Sarah and Her Struggle” metnindeki boşlukları doldurunuz (bir kelime fazla).',
            cevap: '<strong>(1)</strong> anxiety · <strong>(2)</strong> distracted · <strong>(3)</strong> diary · <strong>(4)</strong> resolution · <strong>(5)</strong> complicated · <strong>(6)</strong> deadline · <strong>(7)</strong> motivation · <strong>(8)</strong> to cope · <strong>(9)</strong> self-esteem',
            aciklama: '<em>to assess</em> kelimesi fazladır (7 ve 9 numaralı boşluklarda anlamca <em>self-esteem / motivation</em> yer değiştirebilir; cümledeki “believe in herself again → self-esteem improved” bağlantısı bu sırayı destekler).' },
        ],
      },
      {
        tur: '2 Vocabulary · Ex. 3', baslik: 'Öğrenme güçlüğü ve hedefler', sayfa: 18,
        sorular: [
          { no: '3 (1-3)', soru: '1-3. soruları kelime havuzunu kullanarak yanıtlayınız.',
            cevap: `<ul>
<li><strong>1.</strong> Teachers can give extra time, use visual materials and assess students with dyslexia patiently to support their self-esteem.</li>
<li><strong>2.</strong> Yes, keeping a diary helps teenagers lower anxiety and cope with pressure by organising their feelings.</li>
<li><strong>3.</strong> One academic goal I want to accomplish is improving my speaking accuracy by practising 15 minutes every day without getting distracted.</li>
</ul>`, ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-19', sayfalar: [19], guncelleme: G,
    konu: 'Theme 2 Vocabulary: Çoktan Seçmeli ve Huzurlu Sınıf Ortamı',
    giris: "Sayfa 19'da doğru kelimeyi seçiyor (4), sınıf ortamıyla ilgili cümleleri tamamlıyor (5) ve kısa bir değerlendirme paragrafı yazıyoruz (6).",
    etkinlikler: [{
      tur: '2 Vocabulary · Ex. 4-6', baslik: 'Seçmeli sorular ve cümle tamamlama', sayfa: 19,
      sorular: [
        { no: '4 (1-5)', soru: '1-5. cümleler için en uygun seçeneği işaretleyiniz.',
          cevap: '<strong>1. c)</strong> interact · <strong>2. a)</strong> appropriately · <strong>3. b)</strong> diversity · <strong>4. c)</strong> resolution · <strong>5. a)</strong> enthusiasm' },
        { no: '5 (1-5)', soru: 'Cümleleri kendi kelimelerinizle tamamlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> ...help them make a weekly study checklist and set clear deadlines.</li>
<li><strong>2.</strong> ...gives encouraging feedback and designs engaging activities.</li>
<li><strong>3.</strong> ...respecting everyone’s background and listening politely.</li>
<li><strong>4.</strong> ...talk calmly and look for a fair resolution together.</li>
<li><strong>5.</strong> ...a safer and more motivating place for learning.</li>
</ul>`, ornekCevap: true },
        { no: '6', soru: 'Kutudan en az dört kelime kullanarak sınıf ortamınızı anlatan 2-3 cümle yazınız.',
          cevap: 'A peaceful classroom depends on respectful <strong>interaction</strong> and mutual <strong>support</strong>. Even when a <strong>disagreement</strong> happens, we respond <strong>appropriately</strong> to find a quick <strong>resolution</strong>, which increases our <strong>motivation</strong>.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-20', sayfalar: [20], guncelleme: G,
    konu: 'Theme 2 Grammar: Edilgen Çatı (Present Simple & Continuous Passive)',
    giris: "Sayfa 20'de geniş zaman ve şimdiki zaman edilgen (Passive Voice) yapılarını çoktan seçmeli (1), cümle dönüştürme (2) ve parça tamamlama (3) alıştırmalarıyla pekiştiriyoruz.",
    etkinlikler: [{
      tur: '2 Grammar · Ex. 1-3', baslik: 'Passive Voice alıştırmaları', sayfa: 20,
      sorular: [
        { no: '1 (1-5)', soru: 'Doğru fiil biçimini seçiniz.',
          cevap: '<strong>1. a)</strong> are joined · <strong>2. d)</strong> are designed · <strong>3. b)</strong> is being prepared · <strong>4. d)</strong> are supported · <strong>5. a)</strong> are explained' },
        { no: '2 (1-5)', soru: 'Cümleleri edilgen çatı (Passive Voice) ile yeniden yazınız.',
          cevap: `<ul>
<li><strong>1.</strong> Students with learning difficulties <strong>are helped by</strong> teachers.</li>
<li><strong>2.</strong> Group interaction <strong>is being observed by</strong> the counsellor now.</li>
<li><strong>3.</strong> Conflicts <strong>are discussed</strong> in weekly meetings.</li>
<li><strong>4.</strong> Extra time <strong>is being given</strong> for students with dyslexia <strong>by</strong> the assistant.</li>
<li><strong>5.</strong> The peaceful learning wall <strong>is organised by</strong> students.</li>
</ul>` },
        { no: '3 (1-5)', soru: 'Harmony Secondary School metnindeki boşlukları edilgen çatıyla tamamlayınız.',
          cevap: '<strong>(1)</strong> are welcomed · <strong>(2)</strong> are provided · <strong>(3)</strong> are resolved · <strong>(4)</strong> is encouraged · <strong>(5)</strong> is being installed' },
      ],
    }],
  },
  {
    slug: 'sayfa-21', sayfalar: [21], guncelleme: G,
    konu: 'Theme 2 Grammar: Paragraf Soruları ve Ettirgen Çatı (have something done)',
    giris: "Sayfa 21'de okul meclisi paragrafındaki soruları cevaplıyor (4) ve başkasına iş yaptırmayı anlatan “have something done” yapısını uyguluyoruz (5-6).",
    etkinlikler: [
      {
        tur: '2 Grammar · Ex. 4', baslik: 'Paragraf okuma soruları', sayfa: 21,
        sorular: [
          { no: '1-5', soru: '1-5. soruları paragrafa göre yanıtlayınız.',
            cevap: `<ul>
<li><strong>1.</strong> It is discussed by both teachers and students.</li>
<li><strong>2.</strong> A student committee is preparing it.</li>
<li><strong>3.</strong> Peaceful discussions are held every month.</li>
<li><strong>4.</strong> Students are being trained to become peer supporters.</li>
<li><strong>5.</strong> They are encouraged during monthly peaceful discussions.</li>
</ul>` },
        ],
      },
      {
        tur: '2 Grammar · Ex. 5-6', baslik: 'Have something done alıştırmaları', sayfa: 21,
        sorular: [
          { no: '5 (1-5)', soru: 'Parantez içindeki fiillerle ettirgen yapıyı tamamlayınız.',
            cevap: '<strong>1.</strong> have (our classroom) cleaned · <strong>2.</strong> had (it) repaired · <strong>3.</strong> have (my school uniform) washed · <strong>4.</strong> have (your photo) taken · <strong>5.</strong> have (the posters) hung' },
          { no: '6 (2-5)', soru: '2-5. soruları “have something done” ile yanıtlayınız.',
            cevap: `<ul>
<li><strong>2.</strong> Yes, I had my bicycle repaired by a mechanic last summer.</li>
<li><strong>3.</strong> Our teacher usually has the classroom decorated with balloons and banners by us.</li>
<li><strong>4.</strong> No, I pack it myself; I never have it packed by someone else.</li>
<li><strong>5.</strong> I sometimes use a grammar checker app to have my spelling checked after I finish writing.</li>
</ul>`, ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-22-23', sayfalar: [22, 23], guncelleme: G,
    konu: 'Theme 2 Reading: Kıvanç’s Project: Different but Equal',
    giris: "Sayfa 22'de Asperger Sendromlu Kıvanç'ın okulda empati projesine nasıl katıldığını anlatan okuma metnini inceleyip 23. sayfadaki tüm soruları yanıtlıyoruz.",
    etkinlikler: [{
      tur: '2 Reading · Ex. 1-3', baslik: 'Okuma parçası soruları (s. 23)', sayfa: 23,
      sorular: [
        { no: '1 (1-5)', soru: 'Çoktan seçmeli 1-5. soruları yanıtlayınız.',
          cevap: '<strong>1. b)</strong> He had trouble focusing in noisy settings. · <strong>2. c)</strong> The classroom environment was adjusted for him. · <strong>3. c)</strong> How people express their feelings. · <strong>4. b)</strong> It was creative and meaningful. · <strong>5. c)</strong> Bravery' },
        { no: '2 (1-4)', soru: 'Metindeki bilgilere göre 1-4. cümleleri kendi sözcüklerinizle tamamlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> ...encouraging students to understand different learning needs and displaying awareness posters.</li>
<li><strong>2.</strong> ...his teacher, a classmate who invited him personally, and his supportive team.</li>
<li><strong>3.</strong> ...Shall we add real-life examples?</li>
<li><strong>4.</strong> ...mutual respect, empathy, and motivation...</li>
</ul>` },
        { no: '3 (1-3)', soru: 'Farklı öğrenme tarzlarına sahip arkadaşlarla çalışma soruları',
          cevap: `<ul>
<li><strong>1.</strong> Yes, I worked on a science poster with a classmate who prefers drawing instead of speaking in front of the class.</li>
<li><strong>2.</strong> I learned that everyone has unique strengths and teamwork works best when roles are shared fairly.</li>
<li><strong>3.</strong> Classmates should be patient, listen respectfully and adjust the environment so everyone feels included.</li>
</ul>`, ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-24', sayfalar: [24], guncelleme: G,
    konu: 'Theme 2 Writing: Okul Sorunları ve Kütüphane İyileştirme Metni',
    giris: "Sayfa 24'te okul ve kantin/kütüphane öneri diyaloglarını tamamlıyor (1) ve okul kütüphanesinin sorunlarını anlatan kısa metnin 5 sorusunu yanıtlıyoruz (2).",
    etkinlikler: [
      {
        tur: '2 Writing · Ex. 1', baslik: 'Okul önerileri diyalogları', sayfa: 24,
        sorular: [
          { no: 'a-d', soru: 'a-d diyaloglarına birer cümle daha ekleyiniz.',
            cevap: `<ul>
<li><strong>a:</strong> Some noticeboards are outdated and noisy corridors distract classes.</li>
<li><strong>b:</strong> We want the principal to have new lockers installed in the hallway.</li>
<li><strong>c:</strong> We would like the school to have healthy snack stands added and broken chairs fixed in the cafeteria.</li>
<li><strong>d:</strong> We suggest having more science magazines placed in the quiet reading corner.</li>
</ul>`, ornekCevap: true },
        ],
      },
      {
        tur: '2 Writing · Ex. 2', baslik: 'Why Our School Library Needs to Be Improved!', sayfa: 24,
        sorular: [
          { no: '1-5', soru: '1-5. okuma sorularını kısa paragrafa göre yanıtlayınız.',
            cevap: `<ul>
<li><strong>1.</strong> The library needs improvement because books are unorganised, chairs are broken, energy is wasted, and windows are dirty.</li>
<li><strong>2.</strong> The chairs are broken.</li>
<li><strong>3.</strong> A librarian is needed to rearrange the shelves.</li>
<li><strong>4.</strong> The lights are always left on, which wastes energy.</li>
<li><strong>5.</strong> The principal should have the windows cleaned (and ensure the shelves and furniture are improved).</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-25', sayfalar: [25], guncelleme: G,
    konu: 'Theme 2 Writing & Reflection: Dilek Kutusu Yazısı ve Öz Değerlendirme',
    giris: "Sayfa 25'te okul müdürünün istek ve şikâyet kutusu için sorun ve çözüm önerileri içeren kısa bir yazı (3) ile 2. tema Reflection sorularını tamamlıyoruz.",
    etkinlikler: [
      {
        tur: '2 Writing · Ex. 3', baslik: 'Okul müdürüne örnek iyileştirme yazısı', sayfa: 25,
        sorular: [
          { no: '3', soru: 'Okuldaki bir sorunu ve çözüm önerilerini içeren bir paragraf yazınız.',
            cevap: '<strong>Örnek Paragraf:</strong> Dear Principal, we noticed a few problems in our school garden and corridors. Some benches are broken and there are not enough recycling bins, so rubbish is sometimes left around. Also, the noticeboards look old. We suggest having the broken benches repaired and new recycling bins placed in every corner. We would also like to have the noticeboards repainted with positive learning posters. Thank you for making our school a cleaner and more welcoming place!', ornekCevap: true },
        ],
      },
      {
        tur: 'Reflection · Ex. 1', baslik: '2. Tema öz değerlendirme cevapları', sayfa: 25,
        sorular: [
          { no: '1-3', soru: '1-3. değerlendirme boşluklarını doldurunuz.',
            cevap: '<strong>1.</strong> motivate · <strong>2.</strong> is painted · <strong>3.</strong> has (the classroom) cleaned' },
        ],
      },
    ],
  },
];
