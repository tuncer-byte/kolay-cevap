import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';
const q = (no: string, soru: string, cevap: string, aciklama?: string, ornekCevap?: boolean): Soru =>
  ({ no, soru, cevap, aciklama, ornekCevap });
const p = (n: number, konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug: `sayfa-${n}`, sayfalar: [n], konu, guncelleme: G,
  giris: `${n}. sayfadaki iletişim araçları ve teknoloji etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Alıştırmalar', baslik: konu, sayfa: n, sorular }],
});

export const arapca7Tema6: CevapSayfasi[] = [
  p(156, 'Cep telefonu kelimeleri', [
    q('1', 'Telefon ve mesajlaşma kelimelerini görsellerle eşleştiriniz.',
      'سِجِلُّ المُكَالَمَاتِ، جِهَاتُ الاِتِّصَالِ، الشَّاحِنُ، سَمَّاعَةٌ، رِسَالَةٌ قَصِيرَةٌ، الهَاتِفُ الجَوَّالُ.',
      'Kelimeler arama kaydı, kişiler, şarj aleti, kulaklık, kısa mesaj ve cep telefonudur.'),
  ]),
  p(157, 'Telefon kullanımı', [
    q('2', 'Dinleme cümlelerini uygun telefon eylemleriyle eşleştiriniz.',
      '١. هَاتِفِي عَلَى الطَّاوِلَةِ. ٢. جِهَازُ الشَّحْنِ بِجَانِبِ الحَاسُوبِ. ٣. أُرِيدُ أَنْ أُرْسِلَ رِسَالَةً قَصِيرَةً إِلَى أَصْدِقَائِي. ٤. عَلَيْكَ أَنْ تَجْتَهِدَ فِي دُرُوسِكَ. ٥. لَا تَنْشَغِلْ بِالهَاتِفِ الجَوَّالِ كَثِيرًا. ٦. جِهَازُ الشَّحْنِ وَالسَّمَّاعَةُ عَلَى الطَّاوِلَةِ.',
      'Altı cümle telefonun yeri, mesajlaşma ve kullanım alışkanlıklarıyla ilgilidir.'),
  ]),
  p(158, 'Telefon diyaloğu', [
    q('3', 'Diyalogda telefonun nerede olduğunu ve ne gerektiğini belirtiniz.',
      'رَأَى مُصْطَفَى هَاتِفَهُ عَلَى الطَّاوِلَةِ بِجَانِبِ السَّمَّاعَةِ. لَا يَمْلِكُ الشَّاحِنَ، وَيُرِيدُ أَنْ يَشْحَنَ الهَاتِفَ.',
      'Diyalog telefon ve şarj aleti arayışını konu alır.'),
  ]),
  p(159, 'Telefon diyaloğunu anlama', [
    q('4', 'Diyaloğa göre soruları cevaplayınız.',
      '١. هَاتِفُ مُصْطَفَى عَلَى الطَّاوِلَةِ بِجَانِبِ السَّمَّاعَةِ. ٢. نَعَمْ، يُوجَدُ شَاحِنٌ بِجَانِبِ الحَاسُوبِ. ٣. يُرِيدُ مُصْطَفَى أَنْ يُرْسِلَ رِسَالَةً قَصِيرَةً إِلَى صَدِيقِهِ. ٤. سَيَكُونُ اِمْتِحَانُ مُصْطَفَى غَدًا.',
      'Yanıtlar diyalogdaki telefonun yeri ve şarj ihtiyacına dayanır.'),
    q('5', 'لأن، لكن ve لذلك sözcükleriyle boşlukları tamamlayınız.',
      '١. لَا تَنْشَغِلْ بِالهَاتِفِ الجَوَّالِ كَثِيرًا لِأَنَّهُ يُضَيِّعُ الوَقْتَ. ٢. أُحِبُّ الحَاسُوبَ كَثِيرًا لِأَنَّهُ مُفِيدٌ وَمُمْتِعٌ. ٣. جِهَازُ الشَّحْنِ بِجَانِبِ التِّلْفَازِ، لَكِنَّ السَّمَّاعَةَ عَلَى الطَّاوِلَةِ. ٤. اِسْتِخْدَامُ الهَاتِفِ الجَوَّالِ كَثِيرًا مُضِرٌّ بِالصِّحَّةِ، لِذَلِكَ لَا تَنْشَغِلْ بِهِ كَثِيرًا.',
      'Bağlaçlar sırasıyla sebep, karşıtlık ve sonuç bildirir.'),
    q('6', 'Dinleme cümlelerini dinleyip defterinize yazınız.',
      'Kaynak PDF’de dinleme metni bulunmadığından cümlelerin sabit dökümü doğrulanamıyor.',
      'Bu etkinliğin yanıtı için kitabın ses kaydı gerekir.'),
  ]),
  p(160, 'Telefon hakkında evet-hayır', [
    q('7', 'Görsellere göre telefon numarası, arama kaydı ve şarj aletine evet/hayır yanıtı veriniz.',
      '١. نَعَمْ، عِنْدِي رَقْمُ هَاتِفٍ. ٢. نَعَمْ، سَجَّلْتُ رَقْمِي. ٣. نَعَمْ، عِنْدِي شَاحِنٌ. ٤. نَعَمْ، أَتَّصِلُ بِأُمِّي.',
      'Görsellerdeki örneğe göre verilen yanıtlar uyarlanabilir.', true),
  ]),
  p(161, 'Telefon görgü kuralları', [
    q('8', 'Cümleleri okuyup anlamlarını yazınız.',
      '١. اِحْتَرِمْ حُقُوقَ الآخَرِينَ. ٢. لَا تَتَكَلَّمْ بِصَوْتٍ عَالٍ فِي وَسَائِلِ النَّقْلِ. ٣. لَا تَلْعَبْ بِالهَاتِفِ الجَوَّالِ كَثِيرًا. ٤. أُرْسِلُ رِسَالَةً قَصِيرَةً بِالهَاتِفِ الجَوَّالِ. ٥. هَذَا الهَاتِفُ سَرِيعٌ وَذَاكَ بَطِيءٌ.',
      'Cümleler sorumlu ve saygılı telefon kullanımını anlatır.'),
  ]),
  p(162, 'Fiillerle cümle tamamlama', [
    q('1', 'Parantezdeki fiilleri uygun çekimle cümlelere yerleştiriniz.',
      '١. أُرِيدُ أَنْ أُرْسِلَ رِسَالَةً قَصِيرَةً. ٢. أَقْرَأُ الكِتَابَ. ٣. أَسْتَمِعُ إِلَى الدَّرْسِ.',
      'Fiiller özneye ve cümle bağlamına göre çekimlenir.'),
    q('2', 'Cümleleri görsellerle eşleştiriniz.',
      'هَاتِفِي عَلَى الطَّاوِلَةِ. جِهَازُ الشَّحْنِ وَالسَّمَّاعَةُ عَلَى الطَّاوِلَةِ. أُرِيدُ أَنْ أُرْسِلَ رِسَالَةً قَصِيرَةً. أَشْحَنُ هَاتِفِي.',
      'İfadeler telefon, şarj aleti, kulaklık, mesaj ve şarj etme görsellerine karşılık gelir.'),
  ]),
  p(163, 'Mesaj ve arama kaydı', [
    q('3', 'Kelime havuzundan görseldeki telefon ekranlarını tamamlayınız.',
      'سِجِلُّ المُكَالَمَاتِ، جِهَاتُ الاِتِّصَالِ، المُفَضَّلَةُ.',
      'Üç başlık arama kaydı, kişiler ve favorilerdir.'),
  ]),
  p(164, 'Bilgisayar kelimeleri', [
    q('1', 'Dinleme kelimelerini bilgisayar parçaları ve internet görselleriyle eşleştiriniz.',
      'حَاسُوبٌ، شَبَكَةُ الإِنْتَرْنِتِ، سَلَّةُ المُهْمَلَاتِ، فَأْرَةٌ، لَوْحَةُ المَفَاتِيحِ، شَاشَةُ الحَاسُوبِ، البَرِيدُ الإِلِكْتُرُونِيُّ، ذَاكِرَةُ فْلَاشٍ، صُنْدُوقُ الحَاسُوبِ، دَرْدَشَةٌ.',
      'Kelimeler bilgisayar, internet, fare, klavye, ekran, e-posta, bellek, çöp kutusu ve sohbet işlevlerini adlandırır.'),
  ]),
  p(165, 'Bilgisayar kullanımı', [
    q('2', 'Dinleme cümlelerini bilgisayar eşyalarıyla tamamlayınız.',
      '١. ذَاكِرَةُ فْلَاشٍ فِي صُنْدُوقِ الحَاسُوبِ. ٢. الفَأْرَةُ بِجَانِبِ لَوْحَةِ المَفَاتِيحِ. ٣. أُرِيدُ أَنْ أُرْسِلَ بَرِيدًا إِلِكْتُرُونِيًّا. ٤. لَا أَسْتَطِيعُ الدَّرْدَشَةَ عَبْرَ الإِنْتَرْنِتِ.',
      'Cümleler bilgisayar parçaları ve internet kullanımıyla ilgilidir.'),
  ]),
  p(166, 'İnternet bağlantısı diyaloğu', [
    q('3', 'Diyalogda internet kesilince yapılanları özetleyiniz.',
      'يُرِيدُ أَمِينٌ أَنْ يُرْسِلَ بَرِيدًا إِلِكْتُرُونِيًّا، وَلَكِنَّ شَبَكَةَ الإِنْتَرْنِتِ مُنْقَطِعَةٌ. يَسْأَلُ أُخْتَهُ بُشْرَى عَنْ عُنْوَانِهَا الإِلِكْتُرُونِيِّ.',
      'Diyalog, e-posta gönderme sırasında yaşanan bağlantı sorununu anlatır.'),
  ]),
  p(167, 'Diyaloğu anlama', [
    q('4', 'Diyaloğa göre soruları cevaplayınız.',
      '١. يُرِيدُ أَمِينٌ عُنْوَانَ بُشْرَى الإِلِكْتُرُونِيَّ. ٢. أَرْسَلَتْ بُشْرَى العُنْوَانَ إِلَيْهِ بِرِسَالَةٍ قَصِيرَةٍ عَلَى الهَاتِفِ. ٣. نَعَمْ، وَصَلَتِ الرِّسَالَةُ إِلَى أَمِينٍ. ٤. لَا يَسْتَطِيعُ أَمِينٌ الدَّرْدَشَةَ لِأَنَّ شَبَكَةَ الإِنْتَرْنِتِ مُنْقَطِعَةٌ.',
      'Soru yanıtları konuşmadaki amaç, alıcı ve bağlantı durumunu içerir.'),
    q('5', 'Görsellere göre evet veya hayır ile cevap veriniz.',
      'لَا، لَيْسَتْ حَزِينَةً. نَعَمْ، هُوَ مَسْرُورٌ. نَعَمْ، ذَاكِرَةُ الفْلَاشِ فِي مَكَانِهَا الصَّحِيحِ.',
      'Yüz ifadeleri ve bellek görseline göre yanıtlanır.'),
  ]),
  p(168, 'Bilgisayar ve internet alıştırmaları', [
    q('1', 'Cümleleri bilgisayar görselleriyle eşleştiriniz.',
      'أَعْطِنِي ذَاكِرَةَ فْلَاشٍ مِنْ فَضْلِكَ. أَكْتُبُ اسْمَ المَلَفِّ. ذَاكِرَةُ فْلَاشٍ فِي صُنْدُوقِ الحَاسُوبِ. شَبَكَةُ الإِنْتَرْنِتِ مُنْقَطِعَةٌ.',
      'Görseller bilgisayar parçalarını ve internet bağlantısını gösterir.'),
    q('2', 'Kelime havuzuyla boşlukları tamamlayınız.',
      'مُجَلَّدُ البَرِيدِ الإِلِكْتُرُونِيِّ، سَلَّةُ المُهْمَلَاتِ، ذَاكِرَةُ فْلَاشٍ، شَبَكَةُ الإِنْتَرْنِتِ، مُجَلَّدٌ، فَأْرَةٌ.',
      'Boşluklar görseldeki bilgisayar parçalarıdır.'),
  ]),
  p(169, 'Mektup ve iletişim kelimeleri', [
    q('1', 'Dinleme kelimelerini mektup yazma görselleriyle eşleştiriniz.',
      'ظَرْفٌ، وَرَقَةٌ، طَابِعٌ، كِتَابَةُ الرِّسَالَةِ، التَّوَاصُلُ، رِسَالَةٌ.',
      'Kelimeler zarf, kâğıt, yazıcı, mektup yazma ve iletişimdir.'),
    q('2', 'Cümleleri okuyup defterinize yazınız.',
      '١. كُنَّا نَتَوَاصَلُ مَعَ أَقَارِبِنَا بِالرَّسَائِلِ فِي المَاضِي. ٢. كُنَّا نَشْتَرِي ظُرُوفًا جَمِيلَةً وَطَوَابِعَ مُلَوَّنَةً. ٣. البَرِيدُ الإِلِكْتُرُونِيُّ إِحْدَى وَسَائِلِ التَّوَاصُلِ عَبْرَ الإِنْتَرْنِتِ. ٤. كَانَ جَدِّي يَكْتُبُ الرَّسَائِلَ إِلَى أَقَارِبِهِ.',
      'Cümleler geçmişteki mektuplaşmayı ve e-postayı karşılaştırır.'),
  ]),
  p(170, 'E-posta diyaloğu', [
    q('3', 'Diyalogdaki e-posta konuşmasını kısaca özetleyiniz.',
      'تَكْتُبُ عَائِشَةُ بَرِيدًا إِلِكْتُرُونِيًّا. يَسْأَلُهَا جَدُّهَا عَنْ مَعْنَى البَرِيدِ الإِلِكْتُرُونِيِّ، فَتَقُولُ إِنَّهُ وَسِيلَةٌ لِلتَّوَاصُلِ عَلَى الإِنْتَرْنِتِ.',
      'Diyalog e-postayı internet üzerinden iletişim aracı olarak tanımlar.'),
  ]),
  p(171, 'E-posta diyaloğunu anlama', [
    q('4', 'Diyaloğa göre soruları cevaplayınız.',
      '١. يَسْأَلُ الجَدُّ عَائِشَةَ عَمَّا تَفْعَلُ. ٢. البَرِيدُ الإِلِكْتُرُونِيُّ وَسِيلَةٌ لِلتَّوَاصُلِ عَلَى الإِنْتَرْنِتِ. ٣. تَكْتُبُ عَائِشَةُ بَرِيدًا إِلِكْتُرُونِيًّا. ٤. تُرْسِلُهُ إِلَى صَدِيقَتِهَا.',
      'Yanıtlar dede ile torunun konuşmasındaki e-posta bilgilerini özetler.'),
    q('5', 'Saatleri dinleyip saat ifadeleriyle eşleştiriniz.',
      'السَّاعَةُ الوَاحِدَةُ، السَّاعَةُ الثَّانِيَةُ، السَّاعَةُ الثَّالِثَةُ، السَّاعَةُ الرَّابِعَةُ، السَّاعَةُ الخَامِسَةُ، السَّاعَةُ السَّادِسَةُ، السَّاعَةُ السَّابِعَةُ، السَّاعَةُ الثَّامِنَةُ، السَّاعَةُ التَّاسِعَةُ، السَّاعَةُ العَاشِرَةُ، السَّاعَةُ الحَادِيَةَ عَشْرَةَ، السَّاعَةُ الثَّانِيَةَ عَشْرَةَ.',
      'Saat adları sırayla birden on ikiye kadardır.'),
  ]),
  p(172, 'İletişim kelimeleriyle boşluk doldurma', [
    q('6', 'Kelime kutusundan cümlelere uygun sözcükleri yerleştiriniz.',
      '١. أُرِيدُ أَنْ أَكْتُبَ رِسَالَةً قَصِيرَةً. ٢. أَفْتَحُ الحَاسُوبَ سَاعَةً وَاحِدَةً لِكِتَابَةِ الوَاجِبِ. ٣. أَسْتَخْدِمُ البَرِيدَ الإِلِكْتُرُونِيَّ لِلتَّوَاصُلِ مَعَ أَقَارِبِي. ٤. أَتَصَفَّحُ الإِنْتَرْنِتَ فِي الحَاسُوبِ. ٥. هَذَا الهَاتِفُ سَرِيعٌ لَكِنَّ هَذَا الحَاسُوبَ بَطِيءٌ.',
      'Boşluklar mektup, bilgisayar, e-posta ve internet kelimeleriyle tamamlanır.'),
    q('7', 'Tablodaki ifadeleri kullanarak “kulaktan kulağa” oyununu oynayınız.',
      'كُنَّا نَتَوَاصَلُ بِالرَّسَائِلِ.',
      'Örnek cümle; etkinlik sözlü grup oyunudur.', true),
  ]),
  p(173, 'Mektup araçları', [
    q('8', 'Dinleme ifadelerini mektup görselleriyle eşleştiriniz.',
      'ظَرْفٌ، وَرَقَةٌ، طَابِعٌ، رِسَالَةٌ، قِرَاءَةُ الرِّسَالَةِ، كِتَابَةُ الرِّسَالَةِ.',
      'Damga görselinin yanındaki “طابع” örnektir; kalan görsel ifadeleri dinleme kaydıyla kesinleştirilemediğinden bunlar örnek eşleştirmelerdir.', true),
  ]),
  p(174, 'Zıt sıfatlar ve mektup yazma', [
    q('1', 'Zıt anlamlı sıfatları eşleştiriniz.',
      'كَثِيرٌ ↔ قَلِيلٌ. طَوِيلٌ ↔ قَصِيرٌ. سَرِيعٌ ↔ بَطِيءٌ. حَزِينٌ ↔ مَسْرُورٌ. غَنِيٌّ ↔ فَقِيرٌ.',
      'Sıfatlar anlamca zıt çiftler hâlinde eşleştirilir.'),
    q('2', 'Dedenize kısa bir mektup yazınız.',
      'جَدِّي العَزِيزُ، أُحِبُّكَ كَثِيرًا. أَتَمَنَّى أَنْ تَكُونَ بِخَيْرٍ. أَزُورُكَ فِي العُطْلَةِ القَادِمَةِ. سَلِّمْ لِي عَلَى أُسْرَتِنَا. حَفِيدُكَ، أَحْمَدُ.',
      'Örnek mektup; hitap, kısa mesaj ve imza bölümlerinden oluşur.', true),
  ]),
  p(175, 'Saat sorma', [
    q('3', 'Saat görsellerine göre zamanı Arapça söyleyiniz.',
      '١. السَّاعَةُ الحَادِيَةَ عَشْرَةَ الآنَ. ٢. السَّاعَةُ التَّاسِعَةُ الآنَ. ٣. السَّاعَةُ السَّابِعَةُ الآنَ. ٤. السَّاعَةُ العَاشِرَةُ الآنَ. ٥. السَّاعَةُ الخَامِسَةُ الآنَ.',
      'Örnek görsel sekizi gösterir; kalan beş saat sağdan sola ve yukarıdan aşağıya okunmuştur.'),
  ]),
];
