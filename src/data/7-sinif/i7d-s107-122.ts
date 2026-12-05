import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf İngilizce (ÇYDEM) Ders Kitabı, Theme 6: Life in the World & Culture (sayfa 107-122).
 * Dijital hikâye (s. 165-166) ve Track 27-32 dinleme metinleri (s. 180-181) esas alınmıştır.
 */
const G = '2026-12-05';

export const sayfalar107_122: CevapSayfasi[] = [
  {
    slug: 'sayfa-107', sayfalar: [107], guncelleme: G,
    konu: 'Theme 6 Overview: Life in the World & Culture',
    giris: "6. temanın giriş sayfası olan 107. sayfada sağlıklı/ekolojik yiyecekler, uluslararası spor, film ve müzik etkinlikleri, gelecekte devam edecek eylemler (will be V-ing), edilgen gelecek zaman (will be V3), yeni durumlara alışma (get used to) ve sosyal dil ifadeleri tanıtılıyor.",
    konuOzeti: [
      'The sports event went viral as one of the best of the year!: Spor etkinliği yılın en iyilerinden biri olarak viral oldu!',
      'The concert was a feast for the senses!: Konser duyular için tam bir şölendi!',
      'You are what you eat!: Ne yersen osun!',
      'An apple a day keeps the doctor away!: Günde bir elma doktoru uzak tutar!',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Sosyal dil ifadelerini pekiştir', sayfa: 107,
      sorular: [
        { no: '1', soru: '“You are what you eat!” ve “An apple a day keeps the doctor away!” ifadeleri neyi vurgular?',
          cevap: 'Sağlıklı ve dengeli beslenmenin genel sağlığımız üzerindeki doğrudan etkisini vurgular.' },
        { no: '2', soru: '“Go viral” ve “a feast for the senses” ne demektir?',
          cevap: '<strong>Go viral:</strong> Kısa sürede çok geniş kitlelere yayılmak.<br><strong>A feast for the senses:</strong> Hem göze hem kulağa hitap eden harika bir deneyim / şölen.' },
      ],
    }],
  },
  {
    slug: 'sayfa-108-109', sayfalar: [108, 109], guncelleme: G,
    konu: 'Theme 6 Digital Story: Kültür Değişim Günü ve Dünya Mutfağı',
    giris: "Sayfa 108 ve 109'da Çiftçi Pazarı, Dünya Mutfağı (Türk, Meksika, Fransız, Hint, İspanyol, Ukrayna, İngiliz, Amerikan, Kore yemekleri), müzik sahnesi, geleneksel kıyafetler ve Olimpiyat okçuluk yayını görselleri eşliğinde Theme 6 dijital hikâyesinin (s. 165-166) konusunu özetliyoruz.",
    etkinlikler: [{
      tur: 'Digital Story · Opening', baslik: 'What is it about?', sayfa: 108,
      sorular: [
        { no: '1', soru: 'Watch the digital story. What is it about?',
          cevap: 'It is about a school cultural fair where students explore <strong>organic and international food</strong> (like Korean Bibimbap), <strong>international sports</strong> (Olympics & Mete Gazoz in archery), <strong>music</strong> (concert) and <strong>traditional dances</strong> (halay) to celebrate globalisation and cultural diversity.' },
      ],
    }],
  },
  {
    slug: 'sayfa-110', sayfalar: [110], guncelleme: G,
    konu: 'Theme 6 Listening & Watching: Görsel/cümle seçimi ve kültürel etkinlik şeması',
    giris: "Sayfa 110'da dijital hikâyedeki görsel ve cümleleri seçiyor (1), kültürel etkinlik şemasını dolduruyor (2) ve 108-109. sayfa görsellerini inceliyoruz (3).",
    etkinlikler: [
      {
        tur: 'Listening & Watching · Ex. 1', baslik: 'Görselleri ve duyulan cümleleri işaretleme', sayfa: 110,
        sorular: [
          { no: '1a', soru: 'Dijital hikâyeyle ilgili resimleri işaretleyiniz.',
            cevap: '<strong>✓ 1. resim</strong> (organik sebzeler) · <strong>✓ 3. resim</strong> (okçuluk hedefi) · <strong>✓ 4. resim</strong> (halay/geleneksel Türk dansı)',
            aciklama: '<em>2. resim</em> (robotik/oyuncak araba yapımı) hikâyede yer almaz.' },
          { no: '1b', soru: 'Dijital hikâyede duyduğunuz cümleleri işaretleyiniz.',
            cevap: '<strong>✓ Remember: You are what you eat!</strong><br><strong>✓ He inspired a whole generation of young athletes.</strong><br><strong>✓ Halay is a traditional Turkish dance that symbolises togetherness.</strong>',
            aciklama: '<em>Eating seasonal fruits and vegetables...</em> cümlesi metinde doğrudan geçmez.' },
        ],
      },
      {
        tur: 'Listening & Watching · Ex. 2-3', baslik: 'Kültürel etkinlikler şeması ve görsel inceleme', sayfa: 110,
        sorular: [
          { no: '2a', soru: 'Kutudaki ifadeleri CULTURAL EVENTS şemasındaki doğru başlıklara yerleştiriniz.',
            cevap: `<ul>
<li><strong>Music & Film:</strong> a concert, a booklet about TV series</li>
<li><strong>Food:</strong> Korean Bibimbap, protein and fats</li>
<li><strong>Sports:</strong> Olympic games highlights, young athletes</li>
<li><strong>Traditions:</strong> a folk dance</li>
</ul>` },
          { no: '2b', soru: 'Her başlık için kendi kelimelerinizle birer örnek yazınız.',
            cevap: '<strong>Music & Film:</strong> Traditional Turkish music / documentary film · <strong>Food:</strong> Lentil soup / Baklava · <strong>Sports:</strong> Volleyball / Archery · <strong>Traditions:</strong> Horon / Tea hospitality.', ornekCevap: true },
          { no: '3a-b', soru: '108-109. sayfalardaki görselleri inceleyip ortak yönleri söyleyiniz.',
            cevap: '<strong>3a:</strong> <em>National costumes:</em> bottom-left rack & photo booth (p. 108); <em>Sports-related activities:</em> Olympic archery on the big screen & Sports & Film stand (p. 109); <em>Healthy and unhealthy dishes:</em> fruits/organic dairy (p. 108) and World Cuisine menu such as lentil soup, bibimbap vs cheeseburger, fish and chips (p. 109).<br><strong>3b:</strong> Both show organic food, world cuisine, Olympic archery and cultural exchange at a fair.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-111', sayfalar: [111], guncelleme: G,
    konu: 'Theme 6 Sequence & Pronunciation: Olay sıralama ve Track 27-29',
    giris: "Sayfa 111'de dijital hikâyedeki olayları sıraya koyuyor (4) ve Track 27-29 telaffuz etkinliklerinde farklı sesi bulup aynı sesleri eşleştiriyoruz.",
    etkinlikler: [
      {
        tur: 'Listening & Watching · Ex. 4', baslik: 'Cümle ekleme ve sıralama', sayfa: 111,
        sorular: [
          { no: '4a', soru: 'Eksik olayı (g) ekleyiniz.',
            cevap: '<strong>g.</strong> They learn about a concert and a TV series exploring multicultural life.', ornekCevap: true },
          { no: '4b', soru: 'Cümleleri dijital hikâyedeki oluş sırasına göre diziniz.',
            cevap: '<strong>1. f</strong> → <strong>2. d</strong> → <strong>3. a</strong> → <strong>4. c</strong> → <strong>5. g (konser/dizi)</strong> → <strong>6. b</strong> → <strong>7. e</strong>' },
        ],
      },
      {
        tur: 'Pronunciation · Ex. 2-4', baslik: 'Farklı olanı bulma ve ses eşleştirme (Track 28-29)', sayfa: 111,
        sorular: [
          { no: '2a', soru: 'Track 28’e göre okunuşu farklı olan (odd one) kelimeyi yuvarlak içine alınız.',
            cevap: '<strong>1. opaque</strong> (ilk harf /əʊ/; diğerleri /ɒ/) · <strong>2. psychic</strong> (p okunmaz; diğerleri /p/) · <strong>3. glass</strong> (l okunur; <em>calm, would, half</em> kelimelerinde l sessizdir) · <strong>4. column</strong> (n okunmaz; diğerlerinde /n/ okunur)' },
          { no: '3a', soru: 'A satırındaki kelimeleri aynı sese sahip B satırı kelimeleriyle eşleştiriniz.',
            cevap: '<strong>1) manage → d) medal</strong> (/m/) · <strong>2) nation → e) know</strong> (/n/) · <strong>3) amazing → c) thing</strong> (/ŋ/) · <strong>4) own → b) obey</strong> (/əʊ/) · <strong>5) programme → a) process</strong> (/p/)' },
          { no: '4', soru: 'Tekerlemeyi okuyunuz.',
            cevap: '<em>“Polite monkeys in long robes sang songs on London’s colourful boats.”</em> (/m/, /n/, /ŋ/, /əʊ/ seslerine dikkat ederek hızlıca okuyunuz.)', ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-112', sayfalar: [112], guncelleme: G,
    konu: 'Theme 6 Vocabulary: Beslenme, tarım ve kültürel çeşitlilik',
    giris: "Sayfa 112'de dijital hikâye özetinden beslenme ve kültür kavramlarını çıkarıyor (1-2) ve metindeki ipuçlarıyla cümleleri tamamlıyoruz (3).",
    etkinlikler: [{
      tur: 'Vocabulary · Ex. 1-3', baslik: 'Ana fikir, kelime listesi ve metin ipuçları', sayfa: 112,
      sorular: [
        { no: '1a-b', soru: 'Boşluğu tamamlayınız ve her başlığa en az bir kelime yazınız.',
          cevap: '<strong>1a: b. see how people and countries connect through food and sports</strong><br><strong>1b:</strong> Food: <em>organic food, Bibimbap, balanced diet</em> | Culture: <em>halay, cultural diversity, exchange</em> | Sports: <em>Olympics, archery, Mete Gazoz</em>' },
        { no: '3 (1-5)', soru: 'Metindeki ipuçlarına göre 1-5. cümleleri tamamlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> ...<strong>vegetables and herbs</strong>.</li>
<li><strong>2.</strong> ...<strong>vegetables, grains and other healthy ingredients</strong>.</li>
<li><strong>3.</strong> ...<strong>protein, fibre and different useful nutrients</strong>.</li>
<li><strong>4.</strong> ...<strong>harmful additives or extra chemicals</strong>.</li>
<li><strong>5.</strong> ...<strong>makes them want to work harder</strong>.</li>
</ul>` },
        { no: '3 (6-9)', soru: '6-9. cümleleri tamamlayınız.',
          cevap: `<ul>
<li><strong>6.</strong> ...<strong>events that show different traditions, languages, and lifestyles together</strong>.</li>
<li><strong>7.</strong> ...<strong>joins hands and moves together</strong>.</li>
<li><strong>8.</strong> ...<strong>carries Turkish identity and culture</strong>.</li>
<li><strong>9.</strong> ...<strong>join the dance, share music and traditions, and learn from one another</strong>.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-113', sayfalar: [113], guncelleme: G,
    konu: 'Theme 6 Vocabulary: Tanım eşleştirme ve The Community Garden (Track 30)',
    giris: "Sayfa 113'te 10 hedef kavramı tanımlarıyla eşleştiriyor (4), The Community Garden metnini tamamlıyor (6) ve soru-cevap diyalogları kuruyoruz (5, 7).",
    etkinlikler: [
      {
        tur: 'Vocabulary · Ex. 4-5', baslik: 'Kelime-tanım eşleştirme', sayfa: 113,
        sorular: [
          { no: '4 (1-5)', soru: '1-5. tanımları uygun kelime/ifadelerle eşleştiriniz.',
            cevap: '<strong>1-j</strong> (fibre-rich food) · <strong>2-g</strong> (cultural exchange) · <strong>3-h</strong> (unity) · <strong>4-e</strong> (representative) · <strong>5-f</strong> (cultural diversity)' },
          { no: '4 (6-10)', soru: '6-10. tanımları eşleştiriniz.',
            cevap: '<strong>6-i</strong> (balanced diet) · <strong>7-b</strong> (crops) · <strong>8-d</strong> (processed meat) · <strong>9-c</strong> (compost) · <strong>10-a</strong> (inspire)' },
          { no: '5', soru: 'Bölgenizdeki geleneksel bir dansı anlatınız.',
            cevap: '<strong>Örnek:</strong> Zeybek is a traditional folk dance from the Aegean region of Türkiye. It represents courage, cultural identity and unity.', ornekCevap: true },
        ],
      },
      {
        tur: 'Vocabulary · Ex. 6-7', baslik: 'The Community Garden (Track 30) ve diyalog', sayfa: 113,
        sorular: [
          { no: '6a (1-5)', soru: '1-5. boşlukları tamamlayınız.',
            cevap: '<strong>(1)</strong> cultural exchange · <strong>(2)</strong> balanced diet · <strong>(3)</strong> fibre-rich foods · <strong>(4)</strong> processed meat · <strong>(5)</strong> crops' },
          { no: '6a (6-10)', soru: '6-10. boşlukları tamamlayınız.',
            cevap: '<strong>(6)</strong> compost · <strong>(7)</strong> unity · <strong>(8)</strong> representative · <strong>(9)</strong> cultural diversity · <strong>(10)</strong> inspire' },
          { no: '7', soru: 'Verilen kalıplarla ikili bir diyalog örneği yazınız.',
            cevap: '<strong>A:</strong> Do you try to follow a balanced diet and eat fibre-rich foods?<br><strong>B:</strong> Yes, I do. I eat fruit and whole grains every day and avoid processed meat.', ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-114', sayfalar: [114], guncelleme: G,
    konu: 'Theme 6 Vocabulary Game: Build-a-Story Challenge',
    giris: "Sayfa 114'teki hikâye kurma oyununda kutudaki tüm hedef kelimeleri kullanarak eğlenceli bir grup hikâyesi oluşturuyoruz.",
    etkinlikler: [{
      tur: 'Vocabulary Game · Exercise 1', baslik: 'Örnek grup hikâyesi', sayfa: 114,
      sorular: [
        { no: '1', soru: 'Verilen 10 hedef kelime/ifadeyle anlamlı bir hikâye yazınız.',
          cevap: 'In our school garden, we grew healthy <strong>crops</strong> using natural <strong>compost</strong>. Our chef wanted us to follow a <strong>balanced diet</strong> with <strong>fibre-rich</strong> foods instead of <strong>processed meat</strong>. During the festival, a <strong>representative</strong> from each class joined our <strong>cultural exchange</strong> stall. Seeing <strong>cultural diversity</strong> and teamwork created strong <strong>unity</strong> and helped <strong>inspire</strong> the whole town.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-115', sayfalar: [115], guncelleme: G,
    konu: 'Theme 6 Grammar: Future Continuous (will be V-ing) ve Future Passive (will be V3)',
    giris: "Sayfa 115'te gelecekte belirli bir anda devam edecek eylemler (will be + V-ing) ile sonucuna odaklanılan edilgen gelecek zaman cümlelerini (will be + V3) inceliyoruz.",
    etkinlikler: [
      {
        tur: 'Grammar · Ex. 1', baslik: 'Kuralları keşfetme', sayfa: 115,
        sorular: [
          { no: '1b', soru: 'Dijital hikâyedeki benzer cümleleri yazınız.',
            cevap: '<strong>will be V3:</strong> <em>the archery club will be promoted...</em> · <em>A concert will be performed...</em><br><strong>will be V-ing:</strong> <em>the characters will be exploring...</em> · <em>More festivals will be happening...</em> · <em>you will be participating...</em>' },
          { no: '1d', soru: '1. ve 2. cümlelerin odak ve süreç farkını açıklayınız.',
            cevap: '<strong>a.</strong> In the TV series sentence (<em>will be broadcast</em>), the focus is on the broadcast/outcome itself rather than who broadcasts it.<br><strong>b.</strong> In the dancing sentence (<em>will be dancing</em>), it is an ongoing process in the future.' },
          { no: '1e', soru: 'Kuralları tamamlayınız.',
            cevap: '<strong>1.</strong> To focus on a future result / event: <strong>Will be + past participle (V3)</strong><br><strong>2.</strong> To focus on an ongoing future action: <strong>Will be + verb-ing</strong>' },
        ],
      },
      {
        tur: 'Grammar · Ex. 2-3', baslik: 'The Future of Food! ve konuşma', sayfa: 115,
        sorular: [
          { no: '2a (2-4)', soru: '2-4. boşlukları uygun gelecek zaman yapısıyla tamamlayınız.',
            cevap: '<strong>(2)</strong> will be replacing / will replace (devam eden süreç vurgusu için <strong>will be replacing</strong>) · <strong>(3)</strong> will be removed · <strong>(4)</strong> will be introduced' },
          { no: '2a (5-7)', soru: '5-7. boşlukları tamamlayınız.',
            cevap: '<strong>(5)</strong> will be preparing · <strong>(6)</strong> will probably still be promoting / will be promoting · <strong>(7)</strong> will be encouraged' },
          { no: '3', soru: 'Gelecekte insanların restoranlarda, okullarda ve evlerde neler yiyeceğini paylaşınız.',
            cevap: '<strong>Örnek:</strong> In the future, students will be eating healthier, locally grown meals at school, and sugary snacks will be replaced by fresh fruit.', ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-116', sayfalar: [116], guncelleme: G,
    konu: 'Theme 6 Grammar: Alışma Süreci ve Alışkanlık (get used to / be used to)',
    giris: "Sayfa 116'da yeni bir duruma alışma sürecini anlatan “get used to + V-ing / noun” yapısını alışılmış durumu anlatan “be used to” ile karşılaştırıyor ve Track 31 metnini çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Grammar · Ex. 4', baslik: 'Kural çıkarımı', sayfa: 116,
        sorular: [
          { no: '4d-e', soru: 'Öğrenciler dansları zaten biliyorlar mı yoksa yeni mi alışıyorlar? Kuralı yazınız.',
            cevap: '<strong>4d:</strong> They are still becoming familiar with them.<br><strong>4e:</strong> We use <strong>will get used to + noun / verb-ing</strong> to express how someone will adapt to new habits or unfamiliar situations in the future.' },
        ],
      },
      {
        tur: 'Grammar · Ex. 5-6', baslik: 'Metin tamamlama (Track 31) ve rol yapma', sayfa: 116,
        sorular: [
          { no: '5a (1-6)', soru: 'Metni “get used to / be used to” kalıbının uygun biçimiyle tamamlayınız.',
            cevap: '<strong>(1)</strong> get used to · <strong>(2)</strong> got used to · <strong>(3)</strong> am used to · <strong>(4)</strong> will get used to · <strong>(5)</strong> am used to · <strong>(6)</strong> get used to' },
          { no: '6a', soru: 'Verilen durumlara “get used to” ile rahatlatıcı yanıtlar veriniz.',
            cevap: `<ul>
<li><strong>Moving to another city:</strong> Don’t worry! You will soon get used to living there and making new friends.</li>
<li><strong>Waking up earlier:</strong> It might feel hard at first, but you’ll get used to waking up early in a week!</li>
<li><strong>Doing sports every morning:</strong> You’ll quickly get used to exercising early and feel much more energetic.</li>
</ul>`, ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-117', sayfalar: [117], guncelleme: G,
    konu: 'Theme 6 Grammar Game: Think About the Future!',
    giris: "Sayfa 117'deki tahmin oyununda yiyecek, spor, film ve müzik kategorilerinde “will be doing” ve “will get used to” kullanarak arkadaşımız için gelecek tahminleri yazıyoruz.",
    etkinlikler: [{
      tur: 'Grammar Game · Ex. 1-3', baslik: 'Kategorilere göre örnek gelecek tahminleri', sayfa: 117,
      sorular: [
        { no: 'Food & Sports', soru: 'Food ve Sports kategorileri için tahminler yazınız.',
          cevap: '<strong>Food:</strong> In 2035, you will be cooking 3D-printed meals, and you will get used to eating vegetable snacks.<br><strong>Sports:</strong> You will be competing in zero-gravity basketball, and players will get used to floating on the court.', ornekCevap: true },
        { no: 'Films & Music', soru: 'Films ve Music kategorileri için tahminler yazınız.',
          cevap: '<strong>Films:</strong> You will be watching interactive holographic movies at home.<br><strong>Music:</strong> People will be listening to concerts with VR headsets, and musicians will get used to performing with AI instruments.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-118', sayfalar: [118], guncelleme: G,
    konu: 'Theme 6 Reading: Olimpiyat Oyunları ve Türk Sporcular',
    giris: "Sayfa 118'de modern Olimpiyat Oyunları'nın tarihçesini, kültürel birleştiriciliğini ve Türkiye'nin Olimpiyat başarılarını anlatan jigsaw metninde boşlukları tamamlayıp başlık seçiyoruz.",
    etkinlikler: [{
      tur: 'Reading · Ex. 1-3', baslik: 'Ana fikir, cümle yerleştirme ve başlık', sayfa: 118,
      sorular: [
        { no: '1', soru: 'İlk paragrafa göre metnin ana konusu nedir?',
          cevap: 'The text is mainly about <strong>the Olympic Games, their history, cultural diversity, and Türkiye’s achievements</strong>.' },
        { no: '2', soru: '1-4 numaralı cümleleri Student A-D paragraflarındaki boşluklara yerleştiriniz.',
          cevap: '<strong>(1) → 2</strong> (The Olympic Village is a great example of globalisation...) · <strong>(2) → 3</strong> (New records will be broken...) · <strong>(3) → 1</strong> (His incredible strength and technique inspired millions.) · <strong>(4) → 4</strong> (The future of the Olympics looks bright...)' },
        { no: '3', soru: 'Tüm metin için uygun bir başlık öneriniz.',
          cevap: '<strong>Örnek:</strong> “The Olympic Games: Unity, Diversity, and Inspiration”', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-119', sayfalar: [119], guncelleme: G,
    konu: 'Theme 6 Writing: Olimpiyat Başvuru E-postası (Letter of Application)',
    giris: "Sayfa 119'da Antalyalı genç sporcu adayı Ayşe'nin Olimpiyat Komitesi'ne yazdığı başvuru e-postasını inceliyor (1-2) ve benzer bir başvuru e-postası yazıyoruz (3).",
    etkinlikler: [
      {
        tur: 'Writing · Ex. 1-2', baslik: 'Ayşe’nin e-postasını analiz etme', sayfa: 119,
        sorular: [
          { no: '1', soru: 'Olimpiyatlardaki hangi sporları biliyorsunuz? Bir sporcu olmak kolay mı?',
            cevap: '<strong>Örnek:</strong> Athletics, swimming, gymnastics, archery and boxing are in the Olympics. Becoming an Olympic athlete is not easy because it requires strict training, healthy nutrition and determination.', ornekCevap: true },
          { no: '2a', soru: 'E-posta ne hakkındadır? (a / b)',
            cevap: '<strong>a) an inspiring young Olympic athlete and her plans.</strong>' },
          { no: '2b', soru: 'Ayşe’nin e-postasında bahsettiği konuları yuvarlak içine alınız.',
            cevap: '<strong>✓ dream</strong> · <strong>✓ family</strong> · <strong>✓ inspiration</strong> · <strong>✓ training programme</strong>',
            aciklama: '<em>exams, friends</em> ve <em>past achievements</em> (kendi geçmiş başarıları) metinde yer almaz.' },
        ],
      },
      {
        tur: 'Writing · Ex. 3', baslik: 'Olimpiyat elemelerine başvuru e-postası örneği', sayfa: 119,
        sorular: [
          { no: '3', soru: 'Kendinizi, planlarınızı ve alışacağınız rutinleri anlatan başvuru e-postasını yazınız.',
            cevap: '<strong>Örnek E-posta:</strong> Dear Olympic Committee, My name is Emre and I am 13 years old from İzmir. My biggest dream is to represent Türkiye in Olympic swimming. I am inspired by our national swimmers’ discipline. To achieve my goal, I will follow a healthy, balanced diet and avoid junk food. I will get used to training every morning at 6 a.m. and following a strict schedule. I am very excited for the qualifiers. Yours sincerely, Emre.', ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-120', sayfalar: [120], guncelleme: G,
    konu: 'Theme 6 CLIL & Culture: Lifli Besinler ve Sağlıklı Beslenme Testi',
    giris: "Sayfa 120'de a-e görsellerindeki lif bakımından zengin yiyecekleri belirliyor (1), kısa metnin konusunu buluyor (2) ve sağlıklı beslenme testini (3-4) inceliyoruz.",
    etkinlikler: [{
      tur: 'CLIL & Culture · Ex. 1-4', baslik: 'Lifli yiyecekler ve beslenme testi', sayfa: 120,
      sorular: [
        { no: '1a-b', soru: 'a-e resimlerinden hangileri lif bakımından zengin (fibre-rich) yiyeceklerdir?',
          cevap: '<strong>✓ a (avocado)</strong> · <strong>✓ b (peaches)</strong> · <strong>✓ c (carrots)</strong> · <strong>✓ d (corn)</strong>',
          aciklama: '<em>e (peynir)</em> süt ürünü olup protein ve yağ içerir; lif içermez.' },
        { no: '2', soru: 'Metin ne hakkındadır?',
          cevap: 'It is about the importance of eating healthy, nutritious food (fruit, vegetables, protein, fibre-rich food and water) and limiting processed meat and trans fats.' },
        { no: '3-4', soru: 'Beslenme alışkanlıkları testini puanlayıp değerlendiriniz.',
          cevap: '<strong>Örnek Değerlendirme:</strong> Her Always (A)=3, Sometimes (S)=2, Never (N)=1 puan verilir. Örneğin toplam 25 puan alan bir öğrenci “21-30: Healthy Eating Champion” kategorisinde yer alır.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-121', sayfalar: [121], guncelleme: G,
    konu: 'Theme 6 Story: Sağlıklı Öğün Seçimi (Track 32)',
    giris: "Sayfa 121'de Emma ve Kaya'nın öğle yemekleri üzerinden sağlıklı beslenmeyi tartıştığı resimli hikâyeyi (Track 32) inceleyip soruları cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Story · Ex. 1-3', baslik: 'Emma ve Kaya’nın hikâyesi', sayfa: 121,
      sorular: [
        { no: '1', soru: 'Resimlere hızlıca bakarak masada neler gördüğünüzü söyleyiniz.',
          cevap: 'On the table, Emma has organic vegetables and grilled chicken with a glass of water; Kaya has sausages and chips (French fries).' },
        { no: '2', soru: 'Karakterler kimlerdir ve ne hakkında konuşmaktadırlar?',
          cevap: '<strong>1.</strong> They are Emma and Kaya.<br><strong>2.</strong> They are talking about their lunch choices (healthy organic vegetables and chicken vs processed meat and junk food).' },
        { no: '3 (1)', soru: 'What does Emma think about Kaya’s food?',
          cevap: 'She thinks sausages and chips are processed food full of trans fats and preservatives, and eating too much junk food makes Kaya sleepy in class.' },
        { no: '3 (2)', soru: 'How does Kaya react to Emma’s advice?',
          cevap: 'At first he defends the taste of sausages and chips, but at the end he agrees to try swapping out the chips for some vegetables (while keeping his sausages for now).' },
        { no: '3 (3)', soru: 'Öğünler hakkında ne düşünüyorsunuz? Hangisini tercih edersiniz?',
          cevap: '<strong>Örnek:</strong> I prefer Emma’s meal because vegetables and grilled chicken give me energy and help me focus better in class.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-122', sayfalar: [122], guncelleme: G,
    konu: 'Theme 6 Reflection & Project: Ülkelerin Mutfağı, Sporu ve Müziği',
    giris: "Sayfa 122'de Türkiye ve ziyaret etmiş gibi hayal ettiğiniz iki ülkenin yemek, spor ve müzik etkinliklerini tanıtan kısa paragraflar (1) ile tema öz değerlendirmesini (2-3) tamamlıyoruz.",
    etkinlikler: [{
      tur: 'Reflection & Project · Ex. 1-3', baslik: 'Ülke tanıtım paragrafları ve öz değerlendirme', sayfa: 122,
      sorular: [
        { no: '1', soru: 'Türkiye ve iki ülke hakkında yemek, spor ve kültürel etkinlik paragrafları yazınız.',
          cevap: `<ul>
<li><strong>Türkiye:</strong> One famous traditional dish is lentil soup (mercimek çorbası). Volleyball and archery are very popular sports. Traditional folk dances like halay are performed at joyful festivals.</li>
<li><strong>South Korea:</strong> Bibimbap is a healthy dish full of rice and fresh vegetables. Taekwondo is a famous Korean sport. K-pop concerts attract fans from all over the world.</li>
<li><strong>Spain:</strong> Paella is a popular rice dish with vegetables or seafood. Football is the most loved sport. People enjoy flamenco music and lively street festivals.</li>
</ul>`, ornekCevap: true },
        { no: '2', soru: '6. temadan en sevdiğiniz görsel, öğrendiğiniz önemli bir bilgi ve 5 kelime nedir?',
          cevap: '<strong>Örnek:</strong> Favourite visuals: World Cuisine fair on pp. 108-109. Important lesson: avoiding processed meat and choosing fibre-rich food. Five words: <em>balanced diet, crops, compost, unity, cultural exchange</em>.', ornekCevap: true },
      ],
    }],
  },
];
