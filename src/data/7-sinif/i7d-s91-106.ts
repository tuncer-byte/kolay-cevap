import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf İngilizce (ÇYDEM) Ders Kitabı, Theme 5: Life in the Neighbourhood, City & Social Life (sayfa 91-106).
 * Dijital hikâye (s. 164-165) ve Track 21-26 dinleme metinleri (s. 178-179) esas alınmıştır.
 */
const G = '2026-12-05';

export const sayfalar91_106: CevapSayfasi[] = [
  {
    slug: 'sayfa-91', sayfalar: [91], guncelleme: G,
    konu: 'Theme 5 Overview: Life in the Neighbourhood, City & Social Life',
    giris: "5. temanın giriş sayfası olan 91. sayfada mahalle ve şehir yaşamı, ihtiyaç sahiplerine yardım etme, kırsal ve kentsel alanlarda teknoloji kullanımı ile sosyal dil ifadeleri tanıtılıyor.",
    konuOzeti: [
      'Check this out!: Şuna bir bak!',
      'The family fell on hard times when their father lost his job!: Babaları işini kaybedince aile zor günler geçirdi!',
      'They are poor so they try to make ends meet!: Fakirler, bu yüzden kıt kanaat geçinmeye çalışıyorlar!',
      'The charity is feeding the hungry and caring for them.: Yardım kuruluşu açları doyuruyor ve onlarla ilgileniyor.',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Sosyal dil ifadelerini pekiştir', sayfa: 91,
      sorular: [
        { no: '1', soru: '“Fall on hard times” ve “make ends meet” ifadeleri ne anlama gelir?',
          cevap: '<strong>Fall on hard times:</strong> Zor günler geçirmek, maddi sıkıntıya düşmek.<br><strong>Make ends meet:</strong> Kıt kanaat geçinmek, iki yakayı bir araya getirmek.' },
        { no: '2', soru: '“Feed the hungry” ifadesini bir cümlede kullanınız.',
          cevap: '<strong>Örnek:</strong> Our local charity organises events to feed the hungry every winter.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-92-93', sayfalar: [92, 93], guncelleme: G,
    konu: 'Theme 5 Digital Story: Mahalle, Şehir ve Sosyal Yaşam',
    giris: "Sayfa 92 ve 93'te çevre dostu şehir manzarası ve gönüllülerin yardım faaliyetleri (1-6) eşliğinde Theme 5 dijital hikâyesinin (s. 164-165) ana konusunu belirliyoruz.",
    etkinlikler: [{
      tur: 'Digital Story · Exercise 1', baslik: 'Dijital hikâyenin ana konusu', sayfa: 92,
      sorular: [
        { no: '1', soru: 'What is the topic mainly about? (a / b)',
          cevap: '<strong>b. Life in the neighbourhood, city and social life</strong>',
          aciklama: 'Hikâyede öğrencilerin yazın katıldıkları gönüllü yardım kampanyaları (bağış toplama, yemek/giysi dağıtma, temizlik) ve kırsal/kentsel alanlardaki teknoloji projeleri (güneş paneli, ücretsiz Wi-Fi, acil durum dronu) anlatılmaktadır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-94', sayfalar: [94], guncelleme: G,
    konu: 'Theme 5 Listening & Watching: Görsel seçimi, sınıflandırma ve eşleştirme',
    giris: "Sayfa 94'te dijital hikâyeyle ilgili görselleri işaretliyor (1), eylemleri başlıklara ayırıyor (2), 92-93. sayfa görsellerini inceliyor (3-4) ve öğrencileri gönüllü çalışmalarıyla eşleştiriyoruz (5).",
    etkinlikler: [
      {
        tur: 'Listening & Watching · Ex. 1-4', baslik: 'Görsel işaretleme ve sınıflandırma', sayfa: 94,
        sorular: [
          { no: '1', soru: 'Dijital hikâyeyle ilgili resimleri işaretleyiniz.',
            cevap: '<strong>✓ asking for support</strong> (bağış kutusu) · <strong>✓ medical aid</strong> (tıbbi yardım / tarama) · <strong>✓ a flying device</strong> (drone)',
            aciklama: '<em>a family event</em> (aile kutlaması) dijital hikâyede geçmez.' },
          { no: '2a', soru: 'Eylemleri doğru başlıkların altına yerleştiriniz.',
            cevap: `<ul>
<li><strong>Actions for people in need:</strong> accessing free health services, supplying food and clothes</li>
<li><strong>Actions for technology:</strong> setting up a solar energy system, accessing free internet</li>
</ul>` },
          { no: '2b', soru: 'Dijital hikâyede geçen eksik kalmış diğer eylemleri ekleyiniz.',
            cevap: `<ul>
<li><strong>Actions for people in need:</strong> organising a fundraiser to collect money, distributing garbage bags / cleaning streets, holding a street festival, providing disability screening in ambulances</li>
<li><strong>Actions for technology:</strong> building and using a drone (for photography, watering farmlands and flood/earthquake emergencies)</li>
</ul>`, ornekCevap: true },
          { no: '3', soru: '92 ve 93. sayfalardaki hangi numaralı resimler doğrudan insanlara yardım etmekle ilgilidir?',
            cevap: '<strong>Pictures 2, 3 and 5</strong>',
            aciklama: '2: kıyafet/oyuncak/yiyecek bağışı toplama, 3: görme engelli birine eşlik etme, 5: ihtiyaç sahiplerine sıcak yemek dağıtma. (1 numaralı resim sokak hayvanını besleme, 4 ve 6 numaralı resimler ise doğa/çevre koruma ile ilgilidir.)' },
          { no: '4', soru: 'Hem dijital hikâyede hem de 92-93. sayfalardaki görsellerde ortak olan resimleri işaretleyiniz.',
            cevap: '<strong>✓ Wi-Fi simgesi (1. resim)</strong> · <strong>✓ Çöp toplayan gönüllüler (2. resim)</strong> · <strong>✓ Güneş panelleri (4. resim)</strong>',
            aciklama: 'Satranç oynama (3. resim) ne dijital hikâyede ne de 92-93. sayfa görsellerinde yer alır.' },
        ],
      },
      {
        tur: 'Listening & Watching · Ex. 5', baslik: 'Öğrencileri gönüllü çalışmalarıyla eşleştirme', sayfa: 94,
        sorular: [
          { no: 'Maya', soru: 'Maya hangi gönüllü projeye katıldı?', cevap: '<strong>c)</strong> attended a project to collect money for people in need.' },
          { no: 'Ryan', soru: 'Ryan hangi gönüllü projeye katıldı?', cevap: '<strong>a)</strong> took part in a project for setting up energy devices and internet access.' },
          { no: 'Selin', soru: 'Selin hangi gönüllü projeye katıldı?', cevap: '<strong>d)</strong> worked with a company to develop a flying device for various purposes.' },
          { no: 'Liam', soru: 'Liam hangi gönüllü projeye katıldı?', cevap: '<strong>b)</strong> participated in various community service activities.' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-95', sayfalar: [95], guncelleme: G,
    konu: 'Theme 5 Sequence & Pronunciation: Olay sıralama ve ses eşleştirme',
    giris: "Sayfa 95'te dijital hikâye cümlelerini tamamlayıp sıraya koyuyor (6) ve Track 21-23 ile okunuşu aynı harfleri/sessiz harfleri eşleştiriyoruz.",
    etkinlikler: [
      {
        tur: 'Listening & Watching · Ex. 6', baslik: 'Cümle ekleme ve olay sıralaması', sayfa: 95,
        sorular: [
          { no: '6a', soru: 'Dijital hikâyedeki eksik olayı (f) yazınız.',
            cevap: '<strong>f.</strong> Ryan explains how his team installed solar panels and public Wi-Fi in rural areas.', ornekCevap: true },
          { no: '6b', soru: 'Olayları hikâyedeki oluş sırasına göre diziniz.',
            cevap: '<strong>1. d</strong> → <strong>2. b</strong> → <strong>3. a</strong> → <strong>4. f (Ryan)</strong> → <strong>5. c</strong> → <strong>6. e</strong>',
            aciklama: 'Ms Carter sınıfı selamladıktan sonra gruplar sunuma başlar; sırasıyla Maya, Ryan, Selin ve Liam projelerini anlatır.' },
        ],
      },
      {
        tur: 'Pronunciation · Ex. 2-4', baslik: 'Ses eşleştirme (Track 22-23)', sayfa: 95,
        sorular: [
          { no: '2a', soru: 'A ve B sütunlarındaki aynı sese (veya sessiz harfe) sahip kelimeleri eşleştiriniz.',
            cevap: `<ul>
<li><strong>1) farmland → b) phone</strong> (/f/ sesi)</li>
<li><strong>2) group → c) government</strong> (/g/ sesi)</li>
<li><strong>3) heard → f) help</strong> (/h/ sesi)</li>
<li><strong>4) collect → h) kind</strong> (/k/ sesi)</li>
<li><strong>5) sign → a) design</strong> (okunmayan <em>g</em> harfi)</li>
<li><strong>6) know → d) knife</strong> (okunmayan <em>k</em> harfi)</li>
<li><strong>7) hour → e) honour</strong> (okunmayan <em>h</em> harfi)</li>
</ul>` },
          { no: '3a', soru: 'Kelimeleri başlangıç seslerine göre “join” (/dʒ/) ve “get” (/ɡ/) sütunlarına ayırınız.',
            cevap: `<ul>
<li><strong>join (/dʒ/):</strong> gym, judge, joy, giant</li>
<li><strong>get (/ɡ/):</strong> great, give, game</li>
</ul>` },
          { no: '4', soru: 'Tekerlemeyi hızlıca okuyunuz.',
            cevap: '<em>“Four funky frogs find a grey fly, jumping joyfully, eating the fly.”</em> (/f/, /g/, /dʒ/ seslerini ayırt ederek telaffuz ediniz.)', ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-96', sayfalar: [96], guncelleme: G,
    konu: 'Theme 5 Vocabulary: Toplumsal yardımlaşma ve şehir altyapısı kelimeleri',
    giris: "Sayfa 96'da dijital hikâye özetini okuyup (1-2) kelimeleri konularına göre grupluyor (3) ve ipuçlarıyla anlamlarını eşleştiriyoruz (4).",
    etkinlikler: [
      {
        tur: 'Vocabulary · Ex. 1-4', baslik: 'Kelime gruplama ve ipucu eşleştirme', sayfa: 96,
        sorular: [
          { no: '1', soru: 'Dijital hikâye ne hakkındadır ve ihtiyaç sahiplerine hangi etkinliklerle yardım edilir?',
            cevap: '<strong>1.</strong> It is mainly about students’ voluntary projects to help people in need and use technology in cities and rural areas.<br><strong>2.</strong> Fundraising events, collecting donations, distributing food/clothes, helping during emergencies, and disability support services.' },
          { no: '3', soru: 'Verilen kelimeleri doğru başlıkların altına gruplayınız.',
            cevap: `<ul>
<li><strong>Helping People in Need:</strong> fundraiser, donation, voluntary work, compassionate</li>
<li><strong>Technology in Cities and Rural Areas:</strong> mayor, solar panels, public Wi-Fi, infrastructure</li>
</ul>` },
          { no: '4', soru: 'Cümlelerdeki koyu yazılmış kelimeleri ipuçlarıyla (a-h) eşleştiriniz.',
            cevap: '<strong>1-h</strong> (fundraiser) · <strong>2-e</strong> (mayor) · <strong>3-d</strong> (donations) · <strong>4-c</strong> (voluntary work) · <strong>5-f</strong> (infrastructure) · <strong>6-g</strong> (disability) · <strong>7-b</strong> (compassionate) · <strong>8-a</strong> (concern)' },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-97', sayfalar: [97], guncelleme: G,
    konu: 'Theme 5 Vocabulary: Tanım eşleştirme ve diyalog tamamlama',
    giris: "Sayfa 97'de hikâyeden alınan altı çizili ifadeleri tanımlarıyla eşleştiriyor (6), Track 24 diyaloğunu tamamlıyor (7) ve ikili konuşma örneği hazırlıyoruz (8).",
    etkinlikler: [
      {
        tur: 'Vocabulary · Ex. 6-8', baslik: 'Tanımlar ve Track 24 diyalog tamamlama', sayfa: 97,
        sorular: [
          { no: '6', soru: 'Altı çizili kelimeleri tanımlarıyla (a-d) eşleştiriniz.',
            cevap: '<strong>1-d</strong> (fundraiser) · <strong>2-b</strong> (solar panels) · <strong>3-c</strong> (charity foundation) · <strong>4-a</strong> (compassionate)' },
          { no: '7a', soru: 'Diyaloğu kutudaki kelimelerle tamamlayınız (bir kelime fazladır).',
            cevap: '<strong>1.</strong> infrastructure · <strong>2.</strong> foundation · <strong>3.</strong> donation · <strong>4.</strong> fundraiser · <strong>5.</strong> compassionate · <strong>6.</strong> voluntary work · <strong>7.</strong> inclusive',
            aciklama: '<em>disability</em> kelimesi fazladır (kullanılmaz).' },
          { no: '8', soru: 'Mahallenizdeki gönüllü bir proje veya teknolojik gelişme hakkında ikili konuşma yapınız.',
            cevap: '<strong>Örnek:</strong> Our mayor improved the city’s infrastructure and installed solar panels in parks. Also, we organised a fundraiser to collect donations for people with a disability.', ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-98', sayfalar: [98], guncelleme: G,
    konu: 'Theme 5 Vocabulary Game: Kelime haritası tamamlama',
    giris: "Sayfa 98'deki kelime oyununda hedef kelimelerin her biri için eş/ilgili kelime, tanım ve örnek cümle oluşturuyoruz.",
    etkinlikler: [{
      tur: 'Vocabulary Game · Exercise 1', baslik: 'Hedef kelimeler için örnek tablolar', sayfa: 98,
      sorular: [
        { no: '1-4', soru: 'a fundraiser, a disability, a donation, a concern kelimelerini tamamlayınız.',
          cevap: `<ul>
<li><strong>1. a fundraiser:</strong> Related: charity event, campaign | Def: an event to collect money | Sentence: We organised a fundraiser for the shelter.</li>
<li><strong>2. a disability:</strong> Related: barrier, support | Def: a physical or mental condition | Sentence: New ramps help people with a disability.</li>
<li><strong>3. a donation:</strong> Related: gift, aid, support | Def: money or goods given to help | Sentence: Every donation makes a difference.</li>
<li><strong>4. a concern:</strong> Related: worry, issue | Def: an important problem or worry | Sentence: Poor internet in villages was a concern.</li>
</ul>`, ornekCevap: true },
        { no: '5-8', soru: 'compassionate, inclusive, voluntary work, a foundation kelimelerini tamamlayınız.',
          cevap: `<ul>
<li><strong>5. compassionate:</strong> Related: kind, caring | Def: showing kindness towards others | Sentence: Volunteers are compassionate people.</li>
<li><strong>6. inclusive:</strong> Related: welcoming, equal | Def: open to and fair for everyone | Sentence: Our city aims to build inclusive parks.</li>
<li><strong>7. voluntary work:</strong> Related: community service | Def: unpaid work to help others | Sentence: I love doing voluntary work on weekends.</li>
<li><strong>8. a foundation:</strong> Related: charity, organisation | Def: an organisation founded to help | Sentence: The foundation supplied food to families.</li>
</ul>`, ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-99', sayfalar: [99], guncelleme: G,
    konu: 'Theme 5 Grammar: Etken ve Edilgen Ettirgen Çatı (Active & Passive Causative)',
    giris: "Sayfa 99'da bir işi başkasına yaptırmayı ifade eden active causative (have someone do something) ve passive causative (have something done) yapılarını kurallarıyla inceleyip alıştırmaları çözüyoruz.",
    etkinlikler: [
      {
        tur: 'Grammar · Ex. 1', baslik: 'Ettirme (Causative) kurallarını keşfetme', sayfa: 99,
        sorular: [
          { no: '1b', soru: 'Dijital hikâyedeki benzer cümleleri yazınız.',
            cevap: 'We <strong>had solar panels installed</strong>. / The charity organisation <strong>had doctors check</strong> people for disabilities.' },
          { no: '1d', soru: 'Soruları yanıtlayınız: Odak kimdedir ve iki yapı arasındaki fark nedir?',
            cevap: '<strong>1.</strong> We focus on arranging or causing the action/result rather than doing it ourselves.<br><strong>2.</strong> <em>had a journalist report</em> is active causative (we mention the person who did the action: <code>have + person + V1</code>); <em>had the article published</em> is passive causative (we focus on the object/result: <code>have + object + V3</code>).' },
          { no: '1e', soru: 'Kuralları eşleştiriniz (1-2).',
            cevap: '<strong>1-b</strong> (active causative: another person to do something) · <strong>2-a</strong> (passive causative: for something to be done)' },
        ],
      },
      {
        tur: 'Grammar · Ex. 2-3', baslik: 'Hayvan barınağı metnini tamamlama ve yazma', sayfa: 99,
        sorular: [
          { no: '2 (1-5)', soru: '1-5. boşlukları uygun ettirgen veya edilgen yapıyla tamamlayınız.',
            cevap: '<strong>(1)</strong> had a team of cleaners wash · <strong>(2)</strong> had the staff take · <strong>(3)</strong> all the medical care was provided · <strong>(4)</strong> had some volunteers put up · <strong>(5)</strong> had the welcome desk decorated' },
          { no: '2 (6-9)', soru: '6-9. boşlukları tamamlayınız.',
            cevap: '<strong>(6)</strong> had some signs printed · <strong>(7)</strong> had a photographer take · <strong>(8)</strong> were adopted · <strong>(9)</strong> were thanked' },
          { no: '3a', soru: 'Okulunuzdaki yardım haftasıyla ilgili iki ettirgen cümle yazınız.',
            cevap: '<strong>1.</strong> I had some books and winter coats donated to our school charity box.<br><strong>2.</strong> We had someone design colourful posters for the event.', ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-100', sayfalar: [100], guncelleme: G,
    konu: 'Theme 5 Grammar: Yeterlilik Yapıları (was/were able to & have been able to)',
    giris: "Sayfa 100'de geçmişte belirli bir durumda başarılan eylemler (was/were able to) ile geçmişten günümüze süren yeterlilikleri (have/has been able to) inceleyip Track 25 metnini tamamlıyoruz.",
    etkinlikler: [
      {
        tur: 'Grammar · Ex. 4', baslik: 'Anlam inceleme ve işlev eşleştirme', sayfa: 100,
        sorular: [
          { no: '4b', soru: 'Diyalogdaki benzer yapıları belirtiniz.',
            cevap: '<em>We were able to rescue...</em> · <em>Our team was able to collect...</em> · <em>we have been able to help...</em> · <em>I haven’t been able to rest...</em>' },
          { no: '4c', soru: '1-3. soruları yanıtlayınız.',
            cevap: '<strong>1.</strong> Yes (except Maya who hasn’t been able to rest lately).<br><strong>2.</strong> <code>was / were able to + V1</code><br><strong>3.</strong> <code>have / has been able to + V1</code>' },
          { no: '4d', soru: 'İşlevleri cümlelerle eşleştiriniz (bir cümle fazladır).',
            cevap: '<strong>1-a</strong> (He was able to find a good job) · <strong>2-c</strong> (She could run five miles...) · <strong>3-b</strong> (I have been able to win every match this season)',
            aciklama: '<em>d</em> cümlesi (genel şimdiki zaman yeteneği/imkânı) fazladır.' },
        ],
      },
      {
        tur: 'Grammar · Ex. 5-6', baslik: 'Access to the Internet (Track 25) ve örnek cümleler', sayfa: 100,
        sorular: [
          { no: '5a', soru: 'Metni “be able to” veya “can / could” ile tamamlayınız.',
            cevap: '<strong>(1)</strong> could not access / couldn’t access · <strong>(2)</strong> have been able to improve · <strong>(3)</strong> can adopt · <strong>(4)</strong> have been able to benefit · <strong>(5)</strong> can use · <strong>(6)</strong> are able to access · <strong>(7)</strong> aren’t able to keep up with' },
          { no: '6', soru: 'Geçmişteki ve son dönemdeki yeterliliklerinizle ilgili iki cümle yazınız.',
            cevap: '<strong>1.</strong> Last month, I was able to help my neighbour carry heavy boxes.<br><strong>2.</strong> This term, I have been able to improve my English speaking skills.', ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-101', sayfalar: [101], guncelleme: G,
    konu: 'Theme 5 Grammar Game: Dil Bilgisi Açık Artırması (Grammar Auction)',
    giris: "Sayfa 101'deki Grammar Auction oyununda 15 cümleden hangilerinin dil bilgisi açısından doğru, hangilerinin hatalı olduğunu gerekçeleriyle belirliyoruz.",
    etkinlikler: [{
      tur: 'Grammar Game · Exercise 1', baslik: '15 cümlenin doğruluk analizi', sayfa: 101,
      sorular: [
        { no: 'Doğrular', soru: 'Dil bilgisi açısından DOĞRU olan cümleler hangileridir?',
          cevap: '<strong>1, 5, 6, 9, 10, 12</strong> numaralı cümleler doğrudur.',
          aciklama: '1: Passive past (<em>were delivered</em>); 5, 6, 12: Passive causative (<em>had car repaired / hair cut / windows cleaned</em>); 9, 10: <em>haven’t been able to / Were you able to</em>.' },
        { no: 'Hatalılar', soru: 'Yanlış olan cümleler ve düzeltmeleri nelerdir?',
          cevap: `<ul>
<li><strong>2:</strong> was <em>eat</em> → was <strong>eaten</strong></li>
<li><strong>3:</strong> had been already sent → had <strong>already</strong> been sent</li>
<li><strong>4:</strong> was <em>find</em> → was <strong>found</strong></li>
<li><strong>7:</strong> phone <em>fixing</em> → phone <strong>fixed</strong></li>
<li><strong>8:</strong> house <em>to paint</em> → house <strong>painted</strong></li>
<li><strong>11:</strong> been able finish → been able <strong>to</strong> finish</li>
<li><strong>13:</strong> was <em>be</em> promoted → was <strong>promoted</strong></li>
<li><strong>14:</strong> having paint our garage → having <strong>our garage painted</strong></li>
<li><strong>15:</strong> was <em>be</em> able to → was <strong>able</strong> to</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-102', sayfalar: [102], guncelleme: G,
    konu: 'Theme 5 Reading: Afet Sonrası Toplumsal Dayanışma',
    giris: "Sayfa 102'de ABD'nin Nashville kentindeki sel felaketinin ardından yapılan yardımları anlatan haberi okuyup ana amacı (1a), metinde cevabı bulunan soruları (1b) ve tartışma sorularını (2) cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Reading · Ex. 1-2', baslik: 'Okuduğunu anlama ve soru kontrolü', sayfa: 102,
      sorular: [
        { no: '1a', soru: 'Metnin temel amacı nedir?',
          cevap: '<strong>b) to show help after a disaster</strong>' },
        { no: '1b', soru: 'Metinde cevabı bulunan soruları işaretleyiniz (✓) ve yanıtlayınız.',
          cevap: `<ul>
<li><strong>✓ 1.</strong> The flood happened on March 20, 2025, in Nashville, USA (the news report is dated Tuesday, March 25).</li>
<li><strong>✓ 2.</strong> Two foundations, a local NGO, and local businesses took action.</li>
<li><strong>✗ 3.</strong> <em>Cevap yok</em> (kaç kişinin etkilendiği belirtilmemiştir).</li>
<li><strong>✓ 4.</strong> A cooperation rebuilt schools and created inclusive spaces for people with disabilities.</li>
<li><strong>✓ 5.</strong> Because the foundation was concerned about the lack of emergency services.</li>
<li><strong>✗ 6.</strong> <em>Cevap yok</em> (yalnızca bir gönüllünün gurur duyduğu yazılmıştır, tüm halkın hisleri verilmemiştir).</li>
</ul>` },
        { no: '2', soru: 'Şehrinizde insanların karşılaştığı sorunlar, STK’lar (NGOs) ve yaptığınız bir yardım hakkında konuşunuz.',
          cevap: '<strong>Örnek:</strong> Sometimes heavy rain or high living costs make life difficult for families. Local NGOs like Kızılay and Ahbap distribute food boxes and warm clothes. Last winter, I donated my old coat and some books at school.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-103', sayfalar: [103], guncelleme: G,
    konu: 'Theme 5 Writing: Yardım Hikâyesi Planlama ve Paragraf Yazma',
    giris: "Sayfa 103'te şehirde yardıma ihtiyaç duyan insanlarla ilgili bir hikâye zihin haritası oluşturup (1a-b) bunu kısa bir paragrafa dönüştürüyoruz (2-3).",
    etkinlikler: [{
      tur: 'Writing · Ex. 1-3', baslik: 'Zihin haritası, cümleler ve örnek paragraf', sayfa: 103,
      sorular: [
        { no: '1a-b', soru: 'Zihin haritası ve hikâye cümleleri için kendi örneğinizi oluşturunuz.',
          cevap: `<ul>
<li><strong>Who needed help?</strong> A family whose house was damaged in a storm.</li>
<li><strong>What was the problem?</strong> Lack of warm clothes and temporary shelter.</li>
<li><strong>Who helped?</strong> Neighbours, students and the local municipality.</li>
<li><strong>How did they help?</strong> Collected blankets, had the roof repaired, served hot meals.</li>
<li><strong>What was the result?</strong> The family felt safe and hopeful again.</li>
</ul>`, ornekCevap: true },
        { no: '2', soru: 'İhtiyaç sahiplerine yapılan yardımı anlatan bir paragraf yazınız.',
          cevap: '<strong>Örnek Paragraf:</strong> Last autumn, a heavy storm damaged a family’s home in our neighbourhood. They had no safe place to stay and needed warm clothes. First, our neighbours organised a quick support campaign. Then, we had the damaged roof repaired by local workers, and donations of blankets and food were collected at school. Finally, the family moved back into their warm home and everyone felt proud of our unity.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-104', sayfalar: [104], guncelleme: G,
    konu: 'Theme 5 CLIL & Culture: Tarımda Dronelar (Drones in Agriculture)',
    giris: "Sayfa 104'te tarımda droneların kullanım alanlarını anlatan metni başlıklarla eşleştiriyor (1), ilgisiz kelimeleri buluyor (2) ve okuma sorularını yanıtlıyoruz (3).",
    etkinlikler: [{
      tur: 'CLIL & Culture · Ex. 1-3', baslik: 'Başlık eşleştirme, ilgisiz kelime ve okuma soruları', sayfa: 104,
      sorular: [
        { no: '1', soru: 'Başlıkları paragraflarla (1-4) eşleştiriniz.',
          cevap: '<strong>a) Checking For a Damage → 4</strong> · <strong>b) Mapping and Scanning → 3</strong> · <strong>c) Monitoring Animals → 2</strong> · <strong>d) Aerial Spraying and Seeding → 1</strong>' },
        { no: '2', soru: 'Her paragrafın başlığıyla ilgisiz olan kelimeyi bulunuz.',
          cevap: `<ul>
<li><strong>Aerial Spraying and Seeding:</strong> Tractor (artık traktör gerekmediği söylenir)</li>
<li><strong>Mapping and Scanning:</strong> Storm (fırtına 4. paragrafta geçer)</li>
<li><strong>Checking For a Damage:</strong> Livestock (büyükbaş hayvanlar 2. paragraftadır)</li>
<li><strong>Monitoring Animals:</strong> Pesticides (tarım ilaçları 1. paragraftadır)</li>
</ul>` },
        { no: '3', soru: '1-3. soruları metne göre cevaplayınız.',
          cevap: `<ul>
<li><strong>1.</strong> They use a special technique called <strong>photogrammetry</strong>.</li>
<li><strong>2.</strong> They spray water, herbicides, and pesticides, and spread seeds and fertilisers quickly and autonomously.</li>
<li><strong>3.</strong> Because drones equipped with thermal cameras can inspect damaged areas first, keeping people safe from hazards after a storm or disaster.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-105', sayfalar: [105], guncelleme: G,
    konu: 'Theme 5 Story: Smart City Heroes (Track 26)',
    giris: "Sayfa 105'te belediye başkanı Ms Ünlü ile çocukların şehrini daha temiz ve akıllı hâle getirmesini anlatan resimli hikâyeyi (Track 26) inceleyip soruları cevaplıyoruz.",
    etkinlikler: [{
      tur: 'Story · Ex. 1-2', baslik: 'Akıllı şehir hikâyesi soruları', sayfa: 105,
      sorular: [
        { no: '1', soru: 'Resimlere bakarak bunun akıllı bir şehir olup olmadığını değerlendiriniz.',
          cevap: 'Yes, it is a smart city because it uses monitoring drones, solar panels, free public Wi-Fi, wind turbines and smart cleaning robots.' },
        { no: '2 (1)', soru: 'How do the children help the mayor make the city cleaner?',
          cevap: 'They all pitch in to collect the garbage from the streets.' },
        { no: '2 (2)', soru: 'What does the mayor do to make the city smarter?',
          cevap: 'She launches an initiative, installs monitoring drones and solar panels for sustainable energy, adapts infrastructure for free public Wi-Fi (even in rural areas), and fixes the robot’s signal problem.' },
        { no: '2 (3)', soru: 'Do you think your city is clean and smart?',
          cevap: '<strong>Örnek:</strong> Our city has recycling bins, solar street lights and public Wi-Fi in some parks, so it is becoming cleaner and smarter every day.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-106', sayfalar: [106], guncelleme: G,
    konu: 'Theme 5 Reflection & Project: Teknoloji Makalesi ve Öz Değerlendirme',
    giris: "Sayfa 106'da şehrinizde teknolojinin hayatı nasıl değiştirdiğine dair kısa bir dergi yazısı örneği (1), mahallede yaptığınız iyi davranışlar listesi (2-3) ve tema değerlendirmesi (4-5) yer almaktadır.",
    etkinlikler: [{
      tur: 'Reflection & Project · Ex. 1-5', baslik: 'Dergi yazısı örneği ve değerlendirme', sayfa: 106,
      sorular: [
        { no: '1', soru: 'Teknolojinin şehrinizdeki yaşamı nasıl değiştirdiğine dair kısa bir dergi yazısı yazınız.',
          cevap: '<strong>Örnek Yazı:</strong> Technology is transforming our city rapidly. Our municipality had solar panels installed at bus stops and provided free public Wi-Fi in parks. Smart recycling bins encourage citizens to keep streets clean. Thanks to these innovations, people in both central neighbourhoods and nearby villages are able to access information faster and live in a greener environment.', ornekCevap: true },
        { no: '2-3', soru: 'Mahallenizde henüz yapmadığınız ama bu hafta denemek istediğiniz bir iyiliği yazınız.',
          cevap: '<strong>Örnek:</strong> I will try picking up rubbish in the park and watering the street plants with my friends.', ornekCevap: true },
        { no: '5', soru: '5. temadan aklınızda kalan 5 kelime ve en sevdiğiniz bölüm nedir?',
          cevap: '<strong>Örnek:</strong> My favourite part is the Smart City Heroes story (p. 105). Five words I remember: <em>fundraiser, donation, infrastructure, compassionate, voluntary work</em>.', ornekCevap: true },
      ],
    }],
  },
];
