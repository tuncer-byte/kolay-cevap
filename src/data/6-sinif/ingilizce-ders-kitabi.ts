import type { CevapSayfasi, Kitap, Soru, Tema } from '../types';

const G = '2026-12-06';

const aralik = (ilk: number, son: number) =>
  Array.from({ length: son - ilk + 1 }, (_, i) => ilk + i);

function cevapSayfasi(
  slug: string,
  sayfalar: number[],
  konu: string,
  giris: string,
  sorular: Soru[],
): CevapSayfasi {
  return {
    slug,
    sayfalar,
    konu,
    giris,
    guncelleme: G,
    etkinlikler: [{
      tur: 'Cevap Anahtarı',
      baslik: konu,
      sayfa: sayfalar[0],
      sorular,
    }],
  };
}

const tekrar1 = cevapSayfasi(
  'sayfa-16-20',
  aralik(16, 20),
  'Revision 1',
  'Okul yaşamı, aile, günlük rutinler, okul kuralları ve çalışma alışkanlıkları tekrar cevapları.',
  [
    {
      no: '1-4',
      soru: 'Okul günü metnini ve aile pikniği diyaloğunu cevaplayınız.',
      cevap: 'Metindeki kulüpler yaratıcı yazma, fen ve müzik kulüpleridir. Kate’in kız kardeşi uzun ve dalgalı kahverengi saçlıdır; ev renkli balonlarla süslenmektedir ve annesi pasta yapmaktadır. Pikniğe Selin’in babası ve erkek kardeşi katılır; annesi sandviç ve atıştırmalık hazırlar. İçecekleri Joy getirir. Selin tişört, kot pantolon ve spor ayakkabı giyer; şemsiye ve yağmurluk yağmur ihtimaline karşı alınır.',
      aciklama: 'Metindeki aile rolleri ve sıfatlar, ilgili soruların yanıtlarını verir.',
    },
    {
      no: '5, 7-9',
      soru: 'Kate’in metnini ve piknik diyaloğunu tamamlayıp doğru-yanlışları işaretleyiniz.',
      cevap: '<p>Kate: <strong>is, has got, decorating, making, sees</strong>.</p><p>Piknik boşlukları: <strong>dad, brother, mum, sneakers, sunglasses, raincoats</strong>.</p><p>Doğru-yanlış: <strong>T, F, F, T, F, T, T, T</strong>.</p>',
    },
    {
      no: '11',
      soru: 'Kerem’in blog yazısındaki cümleleri dinleme metnine göre sıralayınız.',
      cevap: 'Sıra: <strong>d, c, b, e, f, g</strong>. Fazladan cümle: <strong>a</strong>.',
    },
    {
      no: '13-14',
      soru: 'Violet ve Lucas’ın okul diyaloğunu tamamlayıp soruları cevaplayınız.',
      cevap: '<p>Seçenekler: <strong>me, There are, love, must, starts, our</strong>.</p><p>Violet yeni öğrencidir. En sevdiği ders Science’tır; yeni teknolojik gelişmeleri takip ettiği için Technology Club’a katılmak ister. Lucas şarkı söylemeyi ve klasik müzik dinlemeyi sever. İlan panosunda müzik kulübünün her cuma toplandığı yazar. Matematik dersi 1.30’da başlar.</p>',
    },
  ],
);

const tekrar2 = cevapSayfasi(
  'sayfa-22-26',
  aralik(22, 26),
  'Revision 2',
  'Şehirdeki etkinlikler, yiyecekler, hayvanlar, karşılaştırmalar ve tatil planları tekrar cevapları.',
  [
    {
      no: '2-4',
      soru: 'Tatil metinlerini ve festivalle ilgili soruları cevaplayınız.',
      cevap: '<p>İlk metin bir festival tatilini, ikinci metin ormandaki küçük evi, üçüncü metin festivaldeki yiyecek ve etkinlikleri anlatır. Festival kırsal alandadır; evde mutfak, iki yatak odası, banyo ve küçük oturma odası olmak üzere beş oda vardır. Hava geçen haftadan daha sıcak ve güzel olacaktır. Yiyecek stantlarında ev yapımı, sağlıklı ve taze yiyecekler bulunur; yerel bir grup izlenecektir.</p>',
    },
    {
      no: '5-6',
      soru: 'Restoran menüsünü ve yiyecek ölçülerini cevaplayınız.',
      cevap: '<p>Oğul: Menü 2 (tuna sandwich, ice cream, lemonade). Anne: Menü 1 (beef, chocolate cake, mineral water).</p><p>a glass of: <strong>lemonade, water, juice</strong>; a slice of: <strong>cake, cheese</strong>; a bowl of: <strong>soup, salad</strong>. Pizza ve pasta genellikle <em>a slice of pizza</em> ve <em>a bowl/plate of pasta</em> biçiminde kullanılır.</p>',
    },
    {
      no: '8-9',
      soru: 'Millî parktaki hayvanlarla ilgili karşılaştırmaları tamamlayınız.',
      cevap: '<p>Boşluklar: <strong>bigger, taller, the biggest, the strongest, faster, the fastest, the most colourful, the most amazing</strong>.</p><p>Seçenekler: <strong>1-b, 2-b, 3-c, 4-c, 5-b, 6-c, 7-c, 8-c</strong>.</p>',
    },
    {
      no: '11',
      soru: 'Atlas’ın tatil yazısındaki cümleleri dinleme metnine göre yerleştiriniz.',
      cevap: 'Sıra: <strong>g, c, a, e, f, b</strong>. Fazladan cümle: <strong>d</strong>.',
    },
    {
      no: '14-15',
      soru: 'Selim ve Elif’in tatil diyaloğunu tamamlayınız ve soruları cevaplayınız.',
      cevap: '<p>Seçenekler: <strong>me, That, are going to, must, starts, our</strong>.</p><p>Elif ailesiyle Antalya kıyısına gidecek ve kardeşiyle kumdan kaleler yapacak. Selim ailesiyle büyükanne ve büyükbabasını Nevşehir’de ziyaret edecek; vadileri ve peri bacalarını gezecekler. Balon turu için güneş doğarken görmek üzere çok erken kalkmaları gerekir. Sonraki dersleri Geography’dir.</p>',
    },
  ],
);

const tema1 = cevapSayfasi(
  'sayfa-27-40',
  aralik(27, 40),
  'School Life',
  'Okul sorumlulukları, okul rutinleri ve ulusal kutlamalar temasının cevapları.',
  [
    {
      no: '1-6',
      soru: 'Dijital hikâyedeki sorumlulukları, etkinlikleri ve olay sırasını yazınız.',
      cevap: '<p>Mehmet bayrağı taşır. Defne şiir okur, Atatürk’ün konuşmalarını araştırır ve sınıfı süsler. Sude koro fikrini önerir ve hazırlıkların liderliğini üstlenir. Mrs Günay programı yönlendirir; öğrenciler koroda şarkı söyler. Etkinlik sırası: <strong>masayı toplarlar → Mehmet kutlama planını sorar → Sude koro önerir → Mrs Günay sınıfta görevleri açıklar → Mehmet bayrağı taşımak ister</strong>.</p><p>Tanımlar: <strong>to fail–6, to pass–3, a school ceremony–1, to follow–9, to try–8, helpful–7, a celebration–5, an assembly–2</strong>.</p>',
    },
    {
      no: '7-9',
      soru: 'Sports Day dinleme etkinliklerini ve cümle sıralamalarını cevaplayınız.',
      cevap: '<p>Track 1.3: <strong>1-b, 2-a, 3-c</strong>. Track 1.4: <strong>assembly, celebration, fail, follow, helpful, try</strong>.</p><p>Track 1.5: <strong>work, organises, gives, guides, follow, try, take care, prepare, decorate, starts, raises, sing, gives, sings, makes</strong>.</p><p>Cümleler: (a) My father always helps me with my homework. (b) I usually see you in the mornings. (c) Our teacher often greets us with a smile. (d) She sometimes reads a book before bed. (e) We never leave them at home.</p>',
    },
    {
      no: '10-14',
      soru: 'Okul rutinleri metinlerini ve tekrar hikâyesini cevaplayınız.',
      cevap: '<p>Metin başlıkları: Kyle–Our School Day; Elif–Science Class Fun; Fatih–Library Day. Doğru-yanlış: <strong>T, F, F, T, T, F</strong>. Kyle ve arkadaşları sınıfa sessizce sıra hâlinde yürür; derslerden sonra kütüphanede çalışırlar. Elif pencere kenarındaki masada oturur; Hale deneylerde ona yardım eder, Elif de gerektiğinde Hale’e destek olur. Fatih kütüphaneyi cuma öğleden sonraları ziyaret eder ve eğlenceli bulduğu için hikâye kitabı ödünç alır.</p><p>Farklı okullar metninin konusu okulların rutinleridir. Track 1.6 eşleştirmesi: Fine Arts High School–Miray, Mathematics and Nature School–Serdar, Baku Turkish Lower Secondary School–Utku. Doğru-yanlış: <strong>F, T, F, T, F, T</strong>.</p><p>Tekrar hikâyesinde üç öğrenci vardır: Susan, Atlas ve Defne. Festival için heyecanlıdırlar; Defne takım oyuncusu ve başarılı olduğu için onu gruplarında isterler. Atlas’ın kız kardeşi okul gezilerine genellikle katılır. Susan, Atlas’a kız kardeşinin çantasını hazırlamasına yardım edeceği için teşekkür eder.</p>',
    },
    {
      no: '15',
      soru: 'Dil bilgisi ve konuşma etkinliklerini cevaplayınız.',
      cevap: '<p>Zamirler: <strong>her, him, them, us, me</strong>. Salih metni: <strong>is, wake up, usually, me, lives, often walk, supports me, read, us</strong>.</p><p>Sıklık zarfları özne ile ana fiilden önce, “be” fiilinden sonra gelir. Örnek: <em>I usually walk to school. She is always helpful.</em> Okul kuralları için emir cümlesi kullanılır: <em>Walk quietly. Don’t run in the corridor.</em></p>',
    },
  ],
);

const tema2 = cevapSayfasi(
  'sayfa-41-54',
  aralik(41, 54),
  'Classroom Life',
  'Günlük ve ders çalışma rutinleri, öğrenme yöntemleri ve sayılar temasının cevapları.',
  [
    {
      no: '1-6',
      soru: 'Dijital hikâyedeki günlük rutinleri, öğrenme yöntemlerini ve olay sırasını cevaplayınız.',
      cevap: '<p>Ayşe 7.30’da uyanır ve sınıfta ikili çalışır. Larry okuldan sonra dinlenir, normalde tek başına çalışır. Ahmet ailesiyle kahvaltı eder ve bazen oyunlarla İngilizce çalışır. Violet dişlerini okuldan önce fırçalar ve okulda arkadaşlarıyla ders tekrar eder. Öğrenciler sınıftadır ve öğrenme yöntemlerini konuşurlar.</p><p>Hikâyedeki olay sırası: <strong>e, c, a, d, b</strong> (Ahmet yöntemini anlatır; Larry tam puan aldığını söyler; Mr Alkan görev verir; Ayşe ikili çalışmayı sevdiğini anlatır; Violet yeni konunun sıra ve kardinal sayılar olduğunu söyler). Ahmet’in yöntemi bir akranla kelimeleri sesli okumak ve sırayla birbirine soru sormaktır; bu etkili bir yöntemdir.</p>',
    },
    {
      no: '7-10',
      soru: 'Dinleme, kelime tanımları ve sayı etkinliklerini tamamlayınız.',
      cevap: '<p>Track 2.2: Lina genellikle akşam çalışır; Okan başkalarına yardım etmeyi sever. Öğretmen yönergeleri: <strong>a, b, c, e, f, h, i</strong>. Kelime boşlukları: <strong>revises, How often, practises, normally, before, pairs</strong>.</p><p>Tanımlar: <strong>silently–5, aloud–3, peer–1, effective–2, together–6</strong>. Kardinal sayılar: 150 one hundred and fifty; 250 two hundred and fifty; 350 three hundred and fifty; 400 four hundred; 450 four hundred and fifty; 500 five hundred. Sıra sayıları: 1st first; 50th fiftieth; 32nd thirty-second; 12th twelfth; 47th forty-seventh; 18th eighteenth; 30th thirtieth; 23rd twenty-third; 15th fifteenth.</p>',
    },
    {
      no: '11-15',
      soru: 'Yiğit’in rutinlerini, soru eklerini ve zamirleri cevaplayınız.',
      cevap: '<p>Track 2.4: Genellikle kahvaltıdan sonra dişlerini fırçalar, ailesiyle kahvaltı eder, ikili çalışır ve sessizce okur. Bugün kahvaltıdan önce fırçalıyor, hızlı kahvaltı ediyor, grupla çalışıyor ve sesli okuyor.</p><p>Olumlu/olumsuz cümleler için soru ekleri: <em>isn’t he, doesn’t he</em> örüntüsündedir. Sıralamalar: <strong>I sometimes rest. I often do some research on the Net. I usually use a learning method. I normally revise the new words.</strong> İyelik sözcükleri: <strong>Our, Her, His, Their</strong> (fazladan: Your).</p>',
    },
    {
      no: '16-20',
      soru: 'Arda’nın grup çalışması metnini ve öğrenme yerleri yazısını cevaplayınız.',
      cevap: '<p>Arda ve arkadaşları sınıfta, fen dersindeki geri dönüşüm projesi üzerinde çalışıyor. Proje malzemeleriyle ilgili görevlerini paylaşıyorlar; Yasemin malzemeleri sayıyor, Serkan görsel arıyor, Bahar sunumu hazırlıyor, Arda önemli noktaları işaretliyor. Cevaplar: <strong>group, tasks, marking, creative</strong>. Öğretmenin sloganı: <em>Two heads are better than one.</em></p><p>Öğrenme yerleri eşleştirmesi: 1–c (amazing place), 2–d (workshops and activities), 3–e (three museums), 4–f (meeting writers), 5–a (learning about plants). Fazladan: b. Günlük metin: strange day; friends have habits; Ecem feels happy.</p>',
    },
  ],
);

const tema3 = cevapSayfasi(
  'sayfa-55-68',
  aralik(55, 68),
  'Personal Life',
  'Kişisel özellikler, dış görünüş, kıyafetler, iyelik ve karşılaştırmalar temasının cevapları.',
  [
    {
      no: '1-5',
      soru: 'Dijital hikâye ve beden, kıyafet, aksesuar kelimeleri etkinliklerini cevaplayınız.',
      cevap: '<p>Hikâyedeki kişiler Aysel ve İnci’dir. Aysel düzenli, ciddi ve odaklıdır; İnci sosyal ve yardımseverdir, ancak bazen sorumluluklarında tembel ve büyük gruplarda dikkati dağınık olabilir. Olaylar: <strong>alışveriş merkezinde aksesuarları görürler → İnci cüzdanını bulamaz → Aysel’in annesi ona para verir → kütüphanede proje çalışmaya karar verirler</strong>.</p><p>Kelime sınıfları: Body parts: <strong>back, heart, leg, stomach, ankle, neck, knee, skin</strong>. Clothes: <strong>kit, swimsuit, tights, pocket, trainers</strong>. Accessories: <strong>chain, purse, bracelet, necklace, wallet</strong>. Tanımlar: <strong>patient–6, brilliant–7, organised–2, serious–4, focused–1, independent–5</strong>.</p>',
    },
    {
      no: '6-10',
      soru: 'Karşılaştırma, iyelik ve soru kelimeleri alıştırmalarını tamamlayınız.',
      cevap: '<p>Track 3.5 boşlukları: <strong>bad, better, the best, good, worse, the worst</strong>. Track 3.6: <strong>1-b, 2-a, 3-c, 4-b, 5-c</strong>.</p><p>Seçenekler: <strong>Whose, Who’s, Whose</strong>. Cümleler: (a) My father has got a black coat. (b) Whose hat is on the floor? (c) They have got pretty trainers. (d) A lion is stronger than a rabbit. (e) She is the tallest girl in the class. (f) Mr Kaya has got a black jacket. (g) Whose books are these? (h) I’m younger than my father. (i) Mark is the fattest boy in the class.</p>',
    },
    {
      no: '11-14',
      soru: 'Lily’nin aile metnini, Mine’in e-postasını ve sporcular hakkındaki metni cevaplayınız.',
      cevap: '<p>Lily’nin metni için en uygun başlık <strong>Home Sweet Home!</strong> Babası iyi resim çizer; erkek kardeşi bazen yaramaz ama ailenin en komik kişisidir. Büyükannesinin kurabiyelerinin dünyanın en iyisi olduğunu düşünür. Kız kardeşiyle mutlu şekilde birlikte çalışırlar.</p><p>Mine e-postasında yeni okulunu ve arkadaşlarını anlatır. Melis’in saçları kıvırcık kahverengi, gözleri mavidir; akıllı ve çalışkandır, rahat kıyafetleri (kot pantolon ve spor ayakkabı) tercih eder. Daha hızlı matematik problemi çözer.</p><p>Spor metni doğru-yanlış: <strong>T, F, F, T, T, F</strong>. Aisha koşarken takı takmaz ve takılarını küçük cebinde taşır. Carlos takım arkadaşlarına yardım eder. Aylin bağımsız, düzenli ve maceracıdır.</p>',
    },
    {
      no: '15',
      soru: 'Tekrar hikâyesindeki soruları cevaplayınız.',
      cevap: 'Susan, Nancy ve Atlas kütüphanede matematik sınavına çalışır. Atlas Susan’a sakin olmasını, panik yapmamasını ve soğukkanlı kalmasını söyler. Sınavdan sonra üçü de yüksek not alır ve tam puan aldıkları için sevinir.',
    },
  ],
);

const tema4 = cevapSayfasi(
  'sayfa-69-82',
  aralik(69, 82),
  'Family Life',
  'Aile bireylerinin işleri, çalışma yerleri, evler, gelecek planları ve zaman bildiren ifadeler.',
  [
    {
      no: '1-6',
      soru: 'Meslekleri, çalışma yerlerini, oda eşyalarını ve metin eşleştirmelerini cevaplayınız.',
      cevap: '<p>Dijital hikâyedeki aileler: Çağlar’ın babası şirkette mühendis, annesi otelde müdürdür. Arya’nın annesi aşçı, babası dişçidir. Tina’nın annesi yazardır, babası haber ajansında muhabirdir. Tom’un annesi devlet dairesinde memur, babası üniversitede profesördür.</p><p>Track 4.3: Sally–<strong>blanket, mirror, youth room set</strong>; Tom–<strong>light, rubbish bin</strong> (ayrıca mobilya ve kitaplık); Mum–<strong>cooker, shelf, pillows</strong> (ayrıca evye ve buzdolabı). Fazladan sözcük: <strong>chopping board</strong>.</p><p>Meslek-cümle eşleştirmesi: a–designs systems for a company; b–reports the news for a news agency; c–writes books for children; d–teaches students at a university; e–checks documents at a government office; f–prepares meals in a restaurant; g–checks patients’ teeth in a clinic; h–runs a boutique hotel.</p>',
    },
    {
      no: '7-11',
      soru: 'Planlar, zaman çizelgesi, bağlaçlar ve dönüşlü zamirler etkinliklerini cevaplayınız.',
      cevap: '<p>Çağlar tasarım ve sanat atölyesine gelecek hafta katılır; Arya gelecek pazar film setini ziyaret eder; Tina gelecek cumartesi babasıyla haber ajansına gider; Tom gelecek hafta sonu amcasına yardım eder.</p><p>Albert cumartesi 10.20’de Ankara’ya uçar, kuzenleriyle Anıtkabir’i ziyaret eder ve restorana gider; otelde kalır. Pazar 21.30’da İstanbul’a döner, yeni dairesine gider ve mobilyalarını tasarlar.</p><p>Cümle eşleştirmesi: <strong>a–2, b–4, c–5, d–1, e–6</strong>. Fazladan: 3. Dönüşlü zamirler: <strong>himself, herself, ourselves, myself, themselves</strong>.</p>',
    },
    {
      no: '12-15',
      soru: 'Ceren’in blogu ve tema sonu hikâyesini cevaplayınız.',
      cevap: '<p>Ceren farklı aile evleri hakkındaki haberleri okuyor. Hayalindeki odada youth room set, büyük ışık, ayna, halı, battaniye ve voleybol resimli perdeler var.</p><p>Nehir’in odası üst kattadır; annesiyle birlikte tasarlamaktadır. Babası yeni işinde çok yoğun olduğundan yardım edemez. Annesi tasarımcıdır; Nehir’in hayalindeki meslek de tasarımcılıktır. Susan’ın hayali pilot olmaktır.</p><p>Gelecek anlamı veren planlarda <em>be going to</em> veya şimdiki zaman; tarifeli olaylarda geniş zaman kullanılır. Örnek: <em>The plane takes off at 9.15 tomorrow.</em></p>',
    },
  ],
);

const tema5 = cevapSayfasi(
  'sayfa-83-96',
  aralik(83, 96),
  'Life in the Neighbourhood & City',
  'Mahalle ve şehir etkinlikleri, ulaşım, geçmiş zaman ve yer bildiren edatlar.',
  [
    {
      no: '1-6',
      soru: 'Festival diyaloğunu, dinleme boşluklarını ve ulaşım metinlerini cevaplayınız.',
      cevap: '<p>Dijital hikâyede Ryan’ın babası ve grubu festivallerde jazz, pop, rock ve rap çalar; yerel yöneticiler ulusal günleri kutlamak ve yerel okullara para toplamak için etkinlik düzenler. Kayhan bisikleti, Ryan otobüsü kullanır; Rosa genellikle yürür. Ulaşım kalabalıktır; yollarda işaret ve yönlendirmeler, alt ve üst geçitler vardır.</p><p>Track 5.3: <strong>wedding, pleased, crowded, musician, perform, organises, bus</strong>. Doğru-yanlış: <strong>T, F, T, F, T</strong>. Track 5.4: <strong>at, at, behind, in front of, between, in, across, to</strong>.</p><p>Metin boşlukları: <strong>crowded, bus or train, on foot, means of transport, pleased</strong>.</p>',
    },
    {
      no: '7-12',
      soru: 'Geçmiş zaman, soru ekleri ve ulaşım haberleri etkinliklerini cevaplayınız.',
      cevap: '<p>Uygun yapılar: <em>plan to celebrate</em>, <em>enjoy having</em>, <em>Yesterday was her birthday</em>, <em>My sister and I were responsible</em>, <em>It was a big surprise</em>, <em>She was very excited</em>, <em>We were happy</em>. Soru ekleri: <em>wasn’t it?</em>, <em>weren’t they?</em>, <em>weren’t they?</em>, <em>wasn’t there?</em>.</p><p>25 Şubat Konya haberi kar ve sanat festivalini; İstanbul haberi yoğun yağmur, geciken ve kalabalık toplu taşımayı anlatır. 15 Mart tarihli yerel haberde spor festivalinden sonra pop ve rock çalan yerel müzisyenler anlatılır; dinleyiciler etkinlikten memnundur.</p><p>Tarihler: <strong>1856</strong> İzmir-Aydın demiryolu; <strong>2009</strong> Ankara-Eskişehir ilk YHT; <strong>1924</strong> Vecihi Hürkuş’un ilk Türk uçağı; <strong>1885</strong> Motorwagen adlı ilk otomobil; <strong>1961</strong> Devrim otomobilleri.</p>',
    },
    {
      no: '13-15',
      soru: 'Festival hikâyesini ve anlama sorularını cevaplayınız.',
      cevap: 'Susan ve annesi saat 1’de arkadaşlarıyla kafede buluşmak üzere istasyona götürülür. Mine geçen yıl konsere giderken trafik sıkışıklığında kalmıştır. Susan, babasının arabasındaki gaz sistemi arızası nedeniyle geç kalır. Geçen yılki festivalde toplu taşıma çok kalabalıktır; arkadaşlar bu yılki festivali çok beğenir.',
    },
  ],
);

const tema6 = cevapSayfasi(
  'sayfa-97-110',
  aralik(97, 110),
  'Life in the World & Culture',
  'Ülkeler, milletler, diller, yiyecek kültürleri, geçmişte yaşananlar ve soru ekleri.',
  [
    {
      no: '1-6',
      soru: 'Ülke-millet-dil çizelgelerini ve yemek diyaloğunu tamamlayınız.',
      cevap: '<p>Ülkeler ve milletler: Türkiye–Turkish; England–English; Germany–German; Spain–Spanish; France–French; Denmark–Danish; The Netherlands–Dutch; Austria–Austrian.</p><p>Track 6.3 boşlukları: <strong>nationalities, countries, historic, India, English, spicy, experienced, Dutch, appetisers</strong>. İtalya: gelenekler, mutfak, tarihî yerler. Hindistan: Hindi ve İngilizce, baharatlı yemekler. Hollanda: geleneksel yemekler, peynir ve sokak yiyecekleri.</p><p>Şef Civan metni doğru-yanlış: <strong>T, F, T, T, F</strong>. Özgür’ün raporu: <strong>travelled, experienced, visited, heated, dried, didn’t try, prepared, tasted</strong>.</p>',
    },
    {
      no: '7-12',
      soru: 'Evliya Çelebi, Mary’nin gezi yazısı ve ülke başkentleri etkinliklerini cevaplayınız.',
      cevap: '<p>Evliya Çelebi birçok yabancı dili akıcı konuşabiliyordu; bu sayede pek çok ülkeye seyahat etti. Seyahatname’de gezdiği yerlerin milletlerini, geleneklerini, dillerini ve mutfaklarını anlattı; deneyimlerini tarihî bir miras olarak paylaştı. Doğru-yanlış: <strong>T, F, F, T, T</strong>. Türkiye’de İstanbul’a giden Mary, tarihî yerleri gezdi ve Türk restoranlarında ev yapımı ana yemekler ile tatlıları tattı.</p><p>Başkentler: Türkiye–Ankara; İsveç–Stockholm; Belçika–Brussels; İspanya–Madrid; İngiltere–London. Artan seçenek: Rome.</p><p>Tekrar hikâyesi: Kaan İspanya’ya taşındı; Kaan ve Carlos futbolu sevdikleri için “aynı dili” konuşur. Mary Türk mutfağını lezzetli ve kaliteli bulur. Atlas geçen hafta sonu Kuzey Kıbrıs Türk Cumhuriyeti’ne gitti.</p>',
    },
  ],
);

const tema7 = cevapSayfasi(
  'sayfa-111-124',
  aralik(111, 124),
  'Life in Nature & Global Problems',
  'Doğada yaşam, çevre kirliliği ve geçmiş zaman, zorunluluk bildiren yapılar.',
  [
    {
      no: '1-6',
      soru: 'Kamp hikâyesini, geçmiş zaman etkinliklerini ve doğa metnini cevaplayınız.',
      cevap: '<p>Kamp hikâyesinde öğrenciler doğa yürüyüşü yapar, ormanda çöp görür, temizlik kampanyası ve ağaç dikme etkinliği düzenler. Geçmiş zaman fiilleri: <strong>taught, wrote, built, drove, drew, took</strong>. Onay soruları: <em>Mrs Kale taught us, didn’t she? Ayşen wrote a note, didn’t she? Murat and Ali built a small place, didn’t they? My father drove to work, didn’t he? The students drew a picture, didn’t they? My sister took the rubbish out, didn’t she?</em></p><p>Kelime bulmacasındaki fiillerle cümleler: <strong>ate, went, came, drank</strong>.</p><p>Harun 19 Mayıs etkinliği için heyecanlıdır. Temel sorun kirlilik, özellikle ormanlardaki çöpler ve araç/fabrika dumanından kaynaklanan hava kirliliğidir. Çözüm olarak atıkları azaltmak, geri dönüşüm, çevreden çöp toplama, ağaç dikme ve güneş/rüzgâr gibi temiz enerji önerilir.</p>',
    },
    {
      no: '7-12',
      soru: 'Zorunluluk bildiren cümleleri, geri dönüşüm e-postasını ve kirlilik metnini cevaplayınız.',
      cevap: '<p>Resimlere göre: <strong>must, mustn’t, mustn’t, must, mustn’t</strong>. Geri dönüşüm e-postası: (1) <strong>recycling</strong>, (2) <strong>plastic</strong>, (3) <strong>rubbish</strong>, (4) <strong>energy</strong>, (5) <strong>paper</strong>.</p><p>Modern kirlilik çeşitleri metni farklı kirlilik türlerini anlatır. Doğru-yanlış: <strong>F, T, F, T, F, F</strong>. Işık kirliliği gereğinden fazla yapay ışıktır; uykuyu olumsuz etkiler. Gürültü insanları strese sokup hayvanları rahatsız eder. Elektromanyetik kirlilik gözle görülmez; cihazlar dikkatli kullanılmalıdır.</p>',
    },
    {
      no: '13-15',
      soru: 'Çevre projesi hikâyesini ve proje sorularını cevaplayınız.',
      cevap: 'Öğrencilerin projesi çevre sorunlarına çözüm bulmak ve fotoğraflarla poster hazırlamaktır. Susan’ın babası ve Yağmur’un annesi öğrencilere yardım eder. Önce mahallede çöp toplarlar, sonra temizlenen alana ağaç dikerler. Hikâyenin ana fikri, birlikte çalışarak çevreyi korumada fark yaratılabileceğidir.',
    },
  ],
);

const tema8 = cevapSayfasi(
  'sayfa-125-138',
  aralik(125, 138),
  'Life in the Universe & Future',
  'Gezegenler, uzay, aşırı hava olayları, gelecek planları ve tahminler.',
  [
    {
      no: '1-6',
      soru: 'Dijital hikâyedeki karakterleri, gezegenleri ve evren kelimelerini cevaplayınız.',
      cevap: '<p>Uzay yeni yapay zekâ sistemleriyle ilgili yazı okur ve aşırı hava olaylarının görsellerini bulur. Yıldız teknolojinin çevreye zarar vermemesi gerektiğini söyler ve gezegenleri Güneş’e yakınlık sırasına dizer: <strong>Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune</strong>. Mrs Ay gezegenleri sorar; Uzay Dünya’nın yörüngesini, Güneş ise Dünya’nın çevresindeki gök cismini cevaplar: <strong>the Moon</strong>. Dünya, Güneş çevresindeki turunu 365 günde tamamlar.</p><p>Track 8.3 boşlukları: <strong>exist, extremely, predict, close, run out, distance</strong>. Tanımlar: <strong>a–7, b–6, c–1, d–4, e–3, f–2</strong> (fazladan: 5). Cümleler: <strong>close, exist, run out, predict, extremely, distance</strong>.</p>',
    },
    {
      no: '7-12',
      soru: 'Gelecek zaman, soru ekleri ve gelecek yaşam metinlerini cevaplayınız.',
      cevap: '<p>Will / be going to: <strong>will, are going to, will, am going to, is going to</strong>. Track 8.4 aynı yanıtları doğrular. Soru ekleri: <strong>aren’t we, will they, won’t you, isn’t he, won’t she</strong>.</p><p>Turan’ın yazısı için doğru seçenek teknoloji ve bilgidir. Doğru-yanlış: <strong>F, F, T, F, T</strong>. Sezen’in cümleleri: <strong>will be, are going to, will be, won’t we, will be</strong>.</p><p>Uzay istasyonu metni doğru-yanlış: <strong>T, F, F, F, T, F</strong>. Gelecekte uzaya seyahat kolaylaşabilir; ISS sıradan insanların evi değildir. Farklı ülkelerden astronotlar birlikte çalışır; uzay kargo gemileri yiyecek ve su taşır ve bu sistem gelecekte başka gezegenlerde de kullanılabilir.</p>',
    },
    {
      no: '13-15',
      soru: 'Gelecek teknolojileri hakkındaki hikâyeyi ve sıralama etkinliğini cevaplayınız.',
      cevap: '<p>Hikâyenin ana fikri <strong>teknoloji ile gezegenimizin geleceği arasındaki ilişki</strong>dir. Eko-şehirler güneş enerjisi kullanır. Konuşmaya sonradan Yağmur katılır. Okullarda yeni teknolojilerle ilgili dersler olacaktır; teknoloji gezegeni korumak için doğru kullanılmalıdır.</p><p>Hikâye olay sırası: Uzay ve Yıldız gelecek teknolojilerini konuşur; Mrs Ay gezegenlerin adlarını sorar; Uzay Dünya’nın Güneş çevresindeki yörüngesini yanıtlar; daha sonra öğrenciler aşırı hava olayları konusundaki görselleri konuşur.</p>',
      ornekCevap: true,
    },
  ],
);

const sayfalar = [tekrar1, tekrar2, tema1, tema2, tema3, tema4, tema5, tema6, tema7, tema8];

export const ingilizce6Ders: Kitap = {
  slug: 'ders-kitabi',
  ad: 'Ders Kitabı',
  tur: 'ders',
  yayinevi: 'MEB Yayınları',
  egitimYili: '2026-2027',
  resmiSayfa: 'https://tymm.meb.gov.tr/kitap/298/ingilizce-dersi-6sinif-ders-kitabi',
  kapak: '/kapak/6-sinif-ingilizce-ders-kitabi.webp',
  temalar: [
    { no: 1, ad: 'School Life', sayfalar: [tekrar1, tekrar2, tema1] },
    { no: 2, ad: 'Classroom Life', sayfalar: [tema2] },
    { no: 3, ad: 'Personal Life', sayfalar: [tema3] },
    { no: 4, ad: 'Family Life', sayfalar: [tema4] },
    { no: 5, ad: 'Life in the Neighbourhood & City', sayfalar: [tema5] },
    { no: 6, ad: 'Life in the World & Culture', sayfalar: [tema6] },
    { no: 7, ad: 'Life in Nature & Global Problems', sayfalar: [tema7] },
    { no: 8, ad: 'Life in the Universe & Future', sayfalar: [tema8] },
  ] satisfies Tema[],
};
