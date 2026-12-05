import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf İngilizce (ÇYDEM) Çalışma Kitabı, Themes 5-6 (sayfa 44-61).
 * Theme 5: Life in the Neighbourhood, City & Social Life (s. 44-52),
 * Theme 6: Life in the World & Culture (s. 53-61).
 */
const G = '2026-12-05';

export const calisma44_61: CevapSayfasi[] = [
  {
    slug: 'sayfa-44', sayfalar: [44], guncelleme: G,
    konu: 'Theme 5 Overview: Life in the Neighbourhood, City & Social Life',
    giris: "Sayfa 44'te 5. temanın alt konuları olan mahalle ve şehirde ihtiyaç sahiplerine yardım etme, kırsal ve kentsel alanlarda teknoloji kullanımı ile dil bilgisi hedefleri tanıtılıyor.",
    konuOzeti: [
      'Helping people in need in the neighbourhood and the city: Mahallede ve şehirde ihtiyaç sahiplerine yardım etme',
      'Technology in cities and rural areas: Şehirlerde ve kırsal alanlarda teknoloji',
      'Grammar focus: Passive Voice, Active/Passive Causative (have someone do / have something done), be able to',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Tema 5 çalışma hedefleri', sayfa: 44,
      sorular: [
        { no: '1', soru: 'Bir işi başkasına yaptırdığımızı iki farklı şekilde nasıl söyleriz?',
          cevap: '<strong>Active causative:</strong> <code>have + kişi + V1</code> (ör. <em>had my driver pick them up</em>); <strong>Passive causative:</strong> <code>have + nesne + V3</code> (ör. <em>had the roads repaired</em>).' },
      ],
    }],
  },
  {
    slug: 'sayfa-45', sayfalar: [45], guncelleme: G,
    konu: 'Theme 5 Vocabulary: Görsel, Eş Anlam ve Zıt Anlam Eşleştirme',
    giris: "Sayfa 45'te verilen kelimeleri 8 fotoğrafla eşleştiriyor (1) ve 8'er kelimelik eş anlamlı (2) ile zıt anlamlı (3) tabloları çözüyoruz.",
    etkinlikler: [{
      tur: '5 Vocabulary · Ex. 1-3', baslik: 'Görsel, eş anlam ve zıt anlam eşleştirme', sayfa: 45,
      sorular: [
        { no: '1', soru: 'a-g kelimelerini resimlerle eşleştiriniz (1 resim fazladır).',
          cevap: `<ul>
<li><strong>Üst sıra (soldan sağa):</strong> 1. f. infrastructure (köprü/yol) · 2. g. assistance (yardım eli) · 3. <em>(Robot görseli fazladır)</em> · 4. b. rural (kırsal yeşillik)</li>
<li><strong>Alt sıra (soldan sağa):</strong> 5. c. distribute (yemek dağıtma) · 6. a. disability (tekerlekli sandalye) · 7. d. screening (tıbbi tarama/röntgen) · 8. e. fundraiser (kermes/bake sale)</li>
</ul>` },
        { no: '2 (1-8)', soru: '1-8. kelimeleri eş anlamlılarıyla (a-i) eşleştiriniz (bir şık fazla).',
          cevap: '<strong>1-c</strong> (kind-hearted) · <strong>2-g</strong> (emergency) · <strong>3-b</strong> (eco-friendly) · <strong>4-e</strong> (deliver) · <strong>5-f</strong> (help) · <strong>6-d</strong> (comfort) · <strong>7-h</strong> (technological) · <strong>8-a</strong> (apply)',
          aciklama: '<em>i) voluntary</em> fazladır.' },
        { no: '3 (1-8)', soru: '1-8. kelimeleri zıt anlamlılarıyla (a-i) eşleştiriniz (bir şık fazla).',
          cevap: '<strong>1-b</strong> (forced) · <strong>2-e</strong> (limited) · <strong>3-i</strong> (damage) · <strong>4-d</strong> (cruel) · <strong>5-a</strong> (rural) · <strong>6-c</strong> (separate) · <strong>7-g</strong> (disappointing) · <strong>8-h</strong> (collect)',
          aciklama: '<em>f) act</em> fazladır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-46', sayfalar: [46], guncelleme: G,
    konu: 'Theme 5 Vocabulary: Greenhill Bağış Kampanyası ve Çoktan Seçmeli',
    giris: "Sayfa 46'da Greenhill Ortaokulu'nun yardım etkinliği metnini dolduruyor (4) ve 11 çoktan seçmeli kelime sorusunu çözüyoruz (5).",
    etkinlikler: [
      {
        tur: '5 Vocabulary · Ex. 4', baslik: 'Paragraf tamamlama (2 kelime fazla)', sayfa: 46,
        sorular: [
          { no: '1-8', soru: '1-8. boşlukları kutudaki kelimelerle tamamlayınız.',
            cevap: '<strong>(1)</strong> fundraiser · <strong>(2)</strong> crisis · <strong>(3)</strong> distributed · <strong>(4)</strong> homeless shelter · <strong>(5)</strong> support · <strong>(6)</strong> voluntary · <strong>(7)</strong> compassion (veya <em>concern</em>) · <strong>(8)</strong> concern (veya <em>compassion</em>)',
            aciklama: '<em>infrastructure</em> kelimesi kullanılmaz (10 kelimeden <em>homeless shelter</em> tek öbek, toplam 8 boşluk vardır).' },
        ],
      },
      {
        tur: '5 Vocabulary · Ex. 5', baslik: 'Çoktan seçmeli kelime soruları (1-11)', sayfa: 46,
        sorular: [
          { no: '1-6', soru: '1-6. soruların doğru seçeneklerini belirleyiniz.',
            cevap: '<strong>1. b)</strong> assistance · <strong>2. c)</strong> solar panels · <strong>3. b)</strong> raise · <strong>4. d)</strong> improve · <strong>5. d)</strong> rewarding · <strong>6. c)</strong> to take action' },
          { no: '7-11', soru: '7-11. soruların doğru seçeneklerini belirleyiniz.',
            cevap: '<strong>7. b)</strong> integrate · <strong>8. c)</strong> infrastructure · <strong>9. d)</strong> collaboration · <strong>10. c)</strong> initiatives · <strong>11. b)</strong> sustainable' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-47', sayfalar: [47], guncelleme: G,
    konu: 'Theme 5 Grammar: Cümle Tamamlama ve Karışık Kelimelerle Cümle Kurma',
    giris: "Sayfa 47'de ettirgen ve edilgen cümleleri doğru bitişlerle eşleştiriyor (1) ve karışık kelimelerden anlamlı cevap cümleleri oluşturuyoruz (2).",
    etkinlikler: [{
      tur: '5 Grammar · Ex. 1-2', baslik: 'Cümle eşleştirme ve kelime sıralama', sayfa: 47,
      sorular: [
        { no: '1 (1-7)', soru: '1-7. cümle başlangıçlarını doğru sonlarla (a-h) eşleştiriniz (bir şık fazla).',
          cevap: '<strong>1-a</strong> (repaired by a technician) · <strong>2-h</strong> (to distribute medicine) · <strong>3-f</strong> (designed by a web team) · <strong>4-b</strong> (delivered to the shelter) · <strong>5-g</strong> (a new homeless shelter) · <strong>6-d</strong> (by the students) · <strong>7-e</strong> (repaired before the winter)',
          aciklama: '<em>c. installed on the school roof</em> fazladır (2-h / 1-a yerine 1-a elektrik tamiri ile en doğal eşleşmedir).' },
        { no: '2 (1-2)', soru: '1. ve 2. diyaloglardaki kelimeleri doğru sıraya koyunuz.',
          cevap: `<ul>
<li><strong>1B-1:</strong> Yes! Solar panels were installed on the roof of our school last year.</li>
<li><strong>1B-2:</strong> Engineers from Green Energy Company installed them.</li>
<li><strong>2B-1:</strong> Public Wi-Fi was not enhanced in rural areas until last year.</li>
<li><strong>2B-2:</strong> The mayor had the infrastructure improved after complaints.</li>
</ul>` },
        { no: '2 (3-4)', soru: '3. ve 4. diyaloglardaki kelimeleri doğru sıraya koyunuz.',
          cevap: `<ul>
<li><strong>3B-1:</strong> The urban transportation system was transformed into a sustainable one.</li>
<li><strong>3B-2:</strong> Yes, the mayor planned this project with experts.</li>
<li><strong>4B-1:</strong> Drones were used to monitor the flames.</li>
<li><strong>4B-2:</strong> Drones could reach dangerous areas safely.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-48', sayfalar: [48], guncelleme: G,
    konu: 'Theme 5 Grammar: Be Able To (Past Simple / Present Perfect) ve Parça',
    giris: "Sayfa 48'de “be able to” yapısını Past Simple (was/were able to) veya Present Perfect (have/has been able to) ile çekimliyor (3) ve 8 boşluklu çoktan seçmeli metni çözüyoruz (4).",
    etkinlikler: [{
      tur: '5 Grammar · Ex. 3-4', baslik: 'Be able to ve çoktan seçmeli fiil biçimleri', sayfa: 48,
      sorular: [
        { no: '3 (1-5)', soru: '1-5. boşlukları Past Simple veya Present Perfect “be able to” ile tamamlayınız.',
          cevap: '<strong>1.</strong> have been able to find · <strong>2.</strong> were able to reach · <strong>3.</strong> was not able to attend (wasn’t able to attend) · <strong>4.</strong> have been able to connect · <strong>5.</strong> were able to escape' },
        { no: '3 (6-10)', soru: '6-10. boşlukları tamamlayınız.',
          cevap: '<strong>6.</strong> have been able to organise · <strong>7.</strong> was able to get · <strong>8.</strong> has been able to implement · <strong>9.</strong> were able to distribute · <strong>10.</strong> have not been able to speak (haven’t been able to speak)' },
        { no: '4 (1-8)', soru: 'Metindeki 1-8. boşluklar için doğru şıkkı seçiniz.',
          cevap: '<strong>1. a.</strong> hit · <strong>2. c.</strong> organised · <strong>3. d.</strong> were distributed · <strong>4. a.</strong> had · <strong>5. b.</strong> contacted · <strong>6. c.</strong> help (<em>helped + sb + bare infinitive</em> yerine <em>helped</em> şıkkı 6a’dır! Düzeltme: Past anlatım sürdüğü için <strong>6. a. helped</strong>) · <strong>7. d.</strong> was introduced · <strong>8. b.</strong> felt',
          aciklama: '6. boşlukta geçmiş zaman hikâyesi devam ettiği için <strong>6. a. helped</strong> (<em>helped the foundation organise</em>) doğrudur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-49-50', sayfalar: [49, 50], guncelleme: G,
    konu: 'Theme 5 Reading: Yardım İçin Fırında Pişirme (Resimli Hikâye)',
    giris: "Sayfa 49'da Kaya, Ava, Melis Teyze ve Belediye Başkanı Ünlü'nün barınaktaki ailelere yardım ettiği 4 sahneli hikâyeyi okuyup 50. sayfadaki tüm soruları yanıtlıyoruz.",
    etkinlikler: [
      {
        tur: '5 Reading · Ex. 1-2', baslik: 'Sahne başlıkları ve isim doldurma (s. 50)', sayfa: 50,
        sorular: [
          { no: '1', soru: '4 sahneyi uygun başlıklarla eşleştiriniz.',
            cevap: '<strong>Sahne 1:</strong> Trouble at the Shelter · <strong>Sahne 2:</strong> Baking for a Cause · <strong>Sahne 3:</strong> A Visit to the Mayor · <strong>Sahne 4:</strong> Mission Done' },
          { no: '2 (1-7)', soru: '1-7. boşlukları Kaya, Ava, Aunt Melis veya Mayor Ünlü ile doldurunuz.',
            cevap: '<strong>1.</strong> Kaya · <strong>2.</strong> Ava · <strong>3.</strong> Kaya · <strong>4.</strong> Aunt Melis · <strong>5.</strong> Ava · <strong>6.</strong> Kaya and Ava · <strong>7.</strong> Mayor Ünlü' },
        ],
      },
      {
        tur: '5 Reading · Ex. 3-4', baslik: 'Yanlış cümleleri düzeltme ve yorum soruları (s. 50)', sayfa: 50,
        sorular: [
          { no: '3 (1-5)', soru: '1-5. cümlelerdeki hataları hikâyeye göre düzeltiniz.',
            cevap: `<ul>
<li><strong>1.</strong> The families in the shelter were struggling / had fallen on hard times since the crisis.</li>
<li><strong>2.</strong> Kaya and Ava wanted to bake food to help the families in need (not to make money for their school).</li>
<li><strong>3.</strong> Aunt Melis happily agreed to let them bake at her bakery and encouraged them.</li>
<li><strong>4.</strong> Kaya and Ava visited the mayor to ask for help with food distribution.</li>
<li><strong>5.</strong> Mayor Ünlü supported them and had her driver pick up the food boxes.</li>
</ul>` },
          { no: '4 (1-5)', soru: '1-5. soruları yanıtlayınız.',
            cevap: `<ul>
<li><strong>1.</strong> Because seeing others happy and relieved gives people a great sense of joy. Yes, I agree.</li>
<li><strong>2.</strong> They share their work online to raise awareness and reach more people.</li>
<li><strong>3.</strong> Yes, our class shared a book donation poster on our school’s social media page. (örnek)</li>
<li><strong>4.</strong> I would open free community kitchens, improve parks and set up free Wi-Fi in every neighbourhood. (örnek)</li>
<li><strong>5.</strong> Yes, when I helped an elderly neighbour carry groceries, I felt very proud and happy. (örnek)</li>
</ul>`, ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-51', sayfalar: [51], guncelleme: G,
    konu: 'Theme 5 Writing: Sally ve Mert’in Sosyal Sorumluluk Projeleri',
    giris: "Sayfa 51'de Sally ve Mert'in aşevi için düzenlediği bağış kampanyası ile köy okullarına kitap kampanyasını anlatan metnin 10 sorusunu yanıtlıyoruz.",
    etkinlikler: [{
      tur: '5 Writing · Ex. 1', baslik: 'Sally and Mert’s Social Projects (1-10)', sayfa: 51,
      sorular: [
        { no: '1-5', soru: '1-5. soruları metne göre yanıtlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> Mr Yıldız gave the project assignment to the students.</li>
<li><strong>2.</strong> Sally worked with her close friend, Mert.</li>
<li><strong>3.</strong> They learned that the local soup kitchen needed food like flour, rice, and beans.</li>
<li><strong>4.</strong> Families sent homemade food, and local shopkeepers donated toys and balls.</li>
<li><strong>5.</strong> The fundraiser was held in the schoolyard.</li>
</ul>` },
        { no: '6-10', soru: '6-10. soruları metne göre yanıtlayınız.',
          cevap: `<ul>
<li><strong>6.</strong> They promoted it online to reach more people.</li>
<li><strong>7.</strong> In the second term, they started a book donation campaign for village schools.</li>
<li><strong>8.</strong> They created a short video and shared it on social media.</li>
<li><strong>9.</strong> They sent the books to three village schools.</li>
<li><strong>10.</strong> The children greeted them with handmade presents.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-52', sayfalar: [52], guncelleme: G,
    konu: 'Theme 5 Writing & Reflection: Hikâye Ögeleri, Yazma ve Değerlendirme',
    giris: "Sayfa 52'de Sally ve Mert hikâyesinin ögelerini eşleştiriyor (2), kendi yardım hikâyemizi planlayıp yazıyor (3) ve 5. tema Reflection bölümünü çözüyoruz.",
    etkinlikler: [
      {
        tur: '5 Writing · Ex. 2-3', baslik: 'Hikâye ögeleri ve örnek yardım hikâyesi', sayfa: 52,
        sorular: [
          { no: '2', soru: 'Hikâye ögelerini (Setting - Result) 1-6. maddelerle eşleştiriniz.',
            cevap: '<strong>Setting → 3</strong> · <strong>Main challenges → 6</strong> · <strong>Main characters → 2</strong> · <strong>Solution 1 → 5</strong> · <strong>Solution 2 → 4</strong> · <strong>Ending / Result → 1</strong>' },
          { no: '3', soru: 'Birine yardım ettiğiniz veya teknoloji kullandığınız kısa bir hikâye yazınız.',
            cevap: '<strong>Örnek Hikâye:</strong> Last winter, it snowed heavily in our village and elderly neighbours struggled to buy groceries. My friends and I created a quick neighbourhood chat group on our phones to collect shopping lists. Then, with our parents’ help, we distributed warm bread and medicine to every house. Our neighbours smiled warmly and thanked us. We felt proud that teamwork and technology made our community stronger.', ornekCevap: true },
        ],
      },
      {
        tur: 'Reflection · Ex. 1', baslik: '5. Tema öz değerlendirme cevapları', sayfa: 52,
        sorular: [
          { no: '1-3', soru: '1-3. değerlendirme maddelerini tamamlayınız.',
            cevap: `<ul>
<li><strong>1a.</strong> understands others’ needs and offers help. · <strong>1b.</strong> distribute (<em>had the drone distribute</em> — active causative!) — Not: Kitapta şıklardan a) <em>distributed</em> seçilirse <em>had blankets distributed</em> yapısıyla karıştırılmamalıdır; sorudaki “had the drone _____ blankets” yapısında drone eylemi yaptığı için yalın fiil <em>distribute</em> gerekir, anlam tanımı ise <strong>b)</strong> şıkkıdır.</li>
<li><strong>2a.</strong> was installed · <strong>2b.</strong> have not been able to (haven’t been able to)</li>
<li><strong>3. Örnek:</strong> I would feel excited, compassionate and proud to help people in need.</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-53', sayfalar: [53], guncelleme: G,
    konu: 'Theme 6 Overview: Life in the World & Culture',
    giris: "Sayfa 53'te 6. tema olan “Life in the World & Culture” kapsamında dünyada sağlıklı ve sağlıksız beslenme, uluslararası spor/film/müzik etkinlikleri ve gelecek zaman yapıları tanıtılıyor.",
    konuOzeti: [
      'Healthy food and unhealthy food in the world (ecological food): Sağlıklı ve sağlıksız besinler, ekolojik gıda',
      'International sports, films and musical events: Uluslararası spor, sinema ve müzik etkinlikleri',
      'Grammar focus: Future Passive (will be V3), Future Continuous (will be V-ing), will get used to',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Tema 6 çalışma hedefleri', sayfa: 53,
      sorular: [
        { no: '1', soru: 'Gelecekte devam eden eylem ile gelecekteki edilgen eylem arasındaki fark nedir?',
          cevap: '<strong>will be + V-ing</strong> o anda sürmekte olacak işi (<em>will be watching</em>); <strong>will be + V3</strong> ise yapılacak işin sonucunu (<em>will be broadcast</em>) vurgular.' },
      ],
    }],
  },
  {
    slug: 'sayfa-54', sayfalar: [54], guncelleme: G,
    konu: 'Theme 6 Vocabulary: Görsel Eşleştirme ve Kavram Gruplama',
    giris: "Sayfa 54'te beslenme, tarım ve etkinlik kelimelerini 8 fotoğrafla eşleştiriyor (1) ve ifadeleri iki ana tema kutusuna ayırıyoruz (2).",
    etkinlikler: [{
      tur: '6 Vocabulary · Ex. 1-2', baslik: 'Fotoğraf eşleştirme ve kelime gruplama', sayfa: 54,
      sorular: [
        { no: '1 (1-8)', soru: 'a-g kelimelerini 1-8 numaralı resimlerle eşleştiriniz (1 resim fazla).',
          cevap: `<ul>
<li><strong>1.</strong> b- agriculture (biçerdöver / tarım)</li>
<li><strong>2.</strong> f- fireworks (havai fişekler)</li>
<li><strong>3.</strong> a- junk food (hamburger, patates, şekerleme)</li>
<li><strong>4.</strong> g- crops (başak/ekinler)</li>
<li><strong>5.</strong> e- a sports tournament (futbol maçı)</li>
<li><strong>6.</strong> c- greenhouse (sera)</li>
<li><strong>7.</strong> d- a world champion (kupa kaldıran şampiyon)</li>
<li><strong>8.</strong> <em>(Meyve sepeti resmi fazladır)</em></li>
</ul>` },
        { no: '2', soru: 'Kutudaki ifadeleri doğru başlıklara yazınız.',
          cevap: `<ul>
<li><strong>Healthy and Unhealthy Food:</strong> trans-fats, pesticide-free, compost, balanced diet, additives</li>
<li><strong>Cultural Events and Sports:</strong> globalisation, archery, screenings, a world champion, multicultural society</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-55', sayfalar: [55], guncelleme: G,
    konu: 'Theme 6 Vocabulary: Jimnastikçi Maya, Sağlıklı Beslenme ve Cümle Tamamlama',
    giris: "Sayfa 55'te Olimpiyatlara hazırlanan Maya'nın hikâyesini dolduruyor (3), Lara'nın beslenme yazısından doğru şıkları seçiyor (4) ve tarım-kültür cümlelerini tamamlıyoruz (5).",
    etkinlikler: [{
      tur: '6 Vocabulary · Ex. 3-5', baslik: 'Boşluk doldurma ve çoktan seçmeli', sayfa: 55,
      sorular: [
        { no: '3 (1-7)', soru: '1-7. boşlukları kutudaki kelimelerle tamamlayınız (bir kelime fazla).',
          cevap: '<strong>(1)</strong> participate · <strong>(2)</strong> world champion · <strong>(3)</strong> tournament · <strong>(4)</strong> broadcast · <strong>(5)</strong> fireworks · <strong>(6)</strong> participants · <strong>(7)</strong> sponsors',
          aciklama: '<em>unity</em> kelimesi fazladır.' },
        { no: '4 (1-8)', soru: 'Lara’nın yazısındaki 1-8. boşluklar için doğru şıkkı işaretleyiniz.',
          cevap: '<strong>1. d)</strong> a balanced · <strong>2. a)</strong> nutrients · <strong>3. a)</strong> fresh herbs · <strong>4. d)</strong> junk food · <strong>5. b)</strong> nutrition · <strong>6. a)</strong> processed meat · <strong>7. b)</strong> additives · <strong>8. b)</strong> organic (veya <em>d) sustainable</em>)' },
        { no: '5 (1-5)', soru: '1-5. cümleleri kendi kelimelerinizle tamamlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> ...they can harm crops, soil health and people’s well-being.</li>
<li><strong>2.</strong> ...poor nutrition, low energy and weight gain.</li>
<li><strong>3.</strong> ...it enriches the soil naturally and reduces food waste.</li>
<li><strong>4.</strong> ...new instruments, rhythms and cultural traditions.</li>
<li><strong>5.</strong> ...cultural diversity and build friendships across countries.</li>
</ul>`, ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-56', sayfalar: [56], guncelleme: G,
    konu: 'Theme 6 Grammar: Future Passive (will be + V3)',
    giris: "Sayfa 56'da uluslararası spor etkinliklerini anlatan metinde gelecek zaman etken/edilgen seçimini yapıyor (1) ve 5 etken cümleyi edilgen çatıya dönüştürüyoruz (2).",
    etkinlikler: [{
      tur: '6 Grammar · Ex. 1-2', baslik: 'Future Passive alıştırmaları', sayfa: 56,
      sorular: [
        { no: '1 (1-8)', soru: '1-8. boşluklar için doğru seçeneği işaretleyiniz.',
          cevap: '<strong>1. c)</strong> will be organised · <strong>2. b)</strong> will be held · <strong>3. a)</strong> will be broadcast · <strong>4. c)</strong> will be used · <strong>5. a)</strong> will sponsor · <strong>6. b)</strong> will be built · <strong>7. a)</strong> will be equipped · <strong>8. d)</strong> are considered' },
        { no: '2 (2-5)', soru: '2-5. cümleleri edilgen çatıya (Future Passive) çeviriniz.',
          cevap: `<ul>
<li><strong>2.</strong> The cultural festival <strong>will be celebrated</strong> in various countries.</li>
<li><strong>3.</strong> A balanced diet plan <strong>will be prepared</strong> for each athlete by nutritionists.</li>
<li><strong>4.</strong> The dangers of junk food <strong>will be explained by experts</strong>.</li>
<li><strong>5.</strong> A live concert <strong>will be held by the organisers</strong> next summer.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-57', sayfalar: [57], guncelleme: G,
    konu: 'Theme 6 Grammar: Future Progressive (will be V-ing) ve Get Used To',
    giris: "Sayfa 57'de gelecekte sürmekte olacak eylemleri (will be + V-ing) tamamlıyor (3-5) ve yeni durumlara alışmayı “will get used to” kalıbıyla ifade ediyoruz (6).",
    etkinlikler: [{
      tur: '6 Grammar · Ex. 3-6', baslik: 'Future Continuous ve will get used to', sayfa: 57,
      sorular: [
        { no: '3 (1-5)', soru: '1-5. cümleleri Future Progressive (will be + V-ing) ile tamamlayınız.',
          cevap: '<strong>1.</strong> will be watching · <strong>2.</strong> will be talking · <strong>3.</strong> will be introducing · <strong>4.</strong> will be practising · <strong>5.</strong> will be broadcasting' },
        { no: '4', soru: 'Selin’in yapılacaklar listesine göre Future Progressive cümleleri yazınız.',
          cevap: `<ul>
<li><strong>1.</strong> Selin will be researching fibre-rich foods by the end of the month.</li>
<li><strong>2.</strong> She will be visiting a farmer’s market.</li>
<li><strong>3.</strong> She will be reducing junk food consumption.</li>
</ul>` },
        { no: '5 (1-3)', soru: 'Gelecekte belirli zamanlarda ne yapıyor olacağınızı yazınız.',
          cevap: '<strong>1.</strong> At this time tomorrow, I will be studying English at home.<br><strong>2.</strong> On Sunday, I will be eating out with my family.<br><strong>3.</strong> Next year, I will be attending the 8th grade.', ornekCevap: true },
        { no: '6 (2-3)', soru: 'Durumları “will get used to” kullanarak yeniden yazınız.',
          cevap: '<strong>2.</strong> I will get used to waking up early every morning for my university classes.<br><strong>3.</strong> I will get used to eating healthy snacks without sweets on my new diet.' },
      ],
    }],
  },
  {
    slug: 'sayfa-58-59', sayfalar: [58, 59], guncelleme: G,
    konu: 'Theme 6 Reading: Linda and Toby (Stop-Motion Animasyon)',
    giris: "Sayfa 58'de “Linda and Toby” stop-motion animasyon filminin yapım sürecini anlatan metni okuyup 59. sayfadaki başlık, Doğru/Yanlış ve anlama sorularını çözüyoruz.",
    etkinlikler: [
      {
        tur: '6 Reading · Ex. 1-3', baslik: 'Tahmin, başlık seçimi ve Doğru/Yanlış', sayfa: 58,
        sorular: [
          { no: '1 (s. 58)', soru: 'Resimlere göre metin ne hakkındadır? (a / b / c)',
            cevap: '<strong>b. An animated film and its production</strong>' },
          { no: '2 (s. 59)', soru: 'Metin için en uygun başlık hangisidir?',
            cevap: '<strong>a. A Stop-Motion Journey</strong>' },
          { no: '3 (s. 59)', soru: '1-5. ifadelerin True (T) veya False (F) olduğunu yazınız.',
            cevap: '<strong>1. T</strong> · <strong>2. T</strong> · <strong>3. F</strong> (dünya çapında gösterimlerle izleyicilerle paylaşılacak) · <strong>4. T</strong> · <strong>5. F</strong> (kurgusal bir hikâyedir)' },
        ],
      },
      {
        tur: '6 Reading · Ex. 4-5', baslik: 'Okuma parçası soruları (s. 59)', sayfa: 59,
        sorular: [
          { no: '4 (1-6)', soru: '1-6. soruları metne göre yanıtlayınız.',
            cevap: `<ul>
<li><strong>1.</strong> Linda is a young designer and Toby is her intelligent cat; they are companions having exciting adventures.</li>
<li><strong>2.</strong> Traditional stop-motion animation techniques will be used.</li>
<li><strong>3.</strong> A talented musician working closely with the team is composing the soundtrack.</li>
<li><strong>4.</strong> They will be recording funny and meaningful new lines.</li>
<li><strong>5.</strong> Because it promotes curiosity, creativity, humour and authentic charm.</li>
<li><strong>6.</strong> It is famous for its stop-motion style and attention to detail.</li>
</ul>` },
          { no: '5 (1-3)', soru: 'Film izleme tercihleriniz hakkındaki soruları yanıtlayınız.',
            cevap: '<strong>Örnek:</strong> I prefer watching movies in the cinema because of the big screen and clear sound. I enjoy animated and sci-fi films most. A great story and memorable music make a movie unforgettable for me.', ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-60', sayfalar: [60], guncelleme: G,
    konu: 'Theme 6 Writing: Uluslararası Etkinlikler Anketi',
    giris: "Sayfa 60'ta öğrencilerin uluslararası spor, müzik, festival ve kültür değişim etkinliklerine katılımını gösteren anket metni ve tablosunu inceliyoruz (soruları 61. sayfada devam eder).",
    konuOzeti: [
      'Katılımcı sayısı: 20 kişi',
      'En popüler etkinlik: Uluslararası spor turnuvalarını izlemek (15 kişi sık sık)',
      'En az popüler etkinlik: Kültür festivallerine katılmak (10 kişi nadiren, 5 kişi hiç)',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Anket verilerini yorumlama', sayfa: 60,
      sorular: [
        { no: '1', soru: 'Anket tablosuna göre kültürel değişim programlarına kaç kişi ara sıra (occasionally) veya sık sık (frequently) katılmaktadır?',
          cevap: 'Toplam <strong>11 kişi</strong> (4 frequently + 7 occasionally); 11/20 oranıyla kültürel değişim programlarına ilgi giderek artmaktadır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-61', sayfalar: [61], guncelleme: G,
    konu: 'Theme 6 Writing & Reflection: Rapor Yazma ve Tema Değerlendirmesi',
    giris: "Sayfa 61'de uluslararası etkinlikler hakkındaki soruları yanıtlayıp (1) anket sonuçlarını özetleyen bir rapor yazıyor (2) ve 6. tema Reflection sorularını tamamlıyoruz.",
    etkinlikler: [
      {
        tur: '6 Writing · Ex. 1-2', baslik: 'Tartışma soruları ve özet rapor örneği', sayfa: 61,
        sorular: [
          { no: '1 (1-4)', soru: '1-4. uluslararası etkinlik sorularını yanıtlayınız.',
            cevap: `<ul>
<li><strong>1.</strong> My favourite international event is the Olympics because athletes from every country compete respectfully.</li>
<li><strong>2.</strong> They bring people from different cultures together and promote unity and mutual respect.</li>
<li><strong>3.</strong> Yes, because festivals let people try new foods, music and dances directly.</li>
<li><strong>4.</strong> Cultural exchange programmes help the most because students experience another country’s daily life firsthand.</li>
</ul>`, ornekCevap: true },
          { no: '2', soru: '60. sayfadaki anket sonuçlarını 4 adımda özetleyen kısa bir rapor yazınız.',
            cevap: '<strong>Örnek Rapor:</strong> This report summarises a school survey of 20 students on international events. According to the results, watching international sports tournaments is by far the most popular activity (15 frequently), while attending multicultural festivals is the least popular (10 rarely, 5 never). Interestingly, participation in cultural exchange programmes is growing steadily. Overall, international events help young people learn about new traditions and embrace cultural diversity.', ornekCevap: true },
        ],
      },
      {
        tur: 'Reflection · Ex. 1', baslik: '6. Tema öz değerlendirme cevapları', sayfa: 61,
        sorular: [
          { no: '1-5', soru: '1-5. değerlendirme maddelerini tamamlayınız.',
            cevap: `<ul>
<li><strong>1a.</strong> A balanced diet · <strong>1b.</strong> world champion</li>
<li><strong>2.</strong> will be broadcast</li>
<li><strong>3.</strong> will be flying</li>
<li><strong>4.</strong> I will get used to waking up early for my new training at 7 a.m.</li>
<li><strong>5. Örnek:</strong> a) grilled chicken and salad · b) an international youth music festival · c) World Archery Championship</li>
</ul>` },
        ],
      },
    ],
  },
];
