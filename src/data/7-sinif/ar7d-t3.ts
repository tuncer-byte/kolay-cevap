import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';
const q = (no: string, soru: string, cevap: string, aciklama?: string, ornekCevap?: boolean): Soru =>
  ({ no, soru, cevap, aciklama, ornekCevap });
const p = (n: number, konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug: `sayfa-${n}`, sayfalar: [n], konu, guncelleme: G,
  giris: `${n}. sayfadaki hava durumu ve zaman ifadeleri etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Alıştırmalar', baslik: konu, sayfa: n, sorular }],
});

export const arapca7Tema3: CevapSayfasi[] = [
  p(66, 'Yağmurlu hava kelimeleri', [
    q('1', 'Hava durumu kelimelerini görsellerle eşleştiriniz.',
      'مُمْطِرٌ، مُمْطِرٌ وَعَاصِفٌ، غَائِمٌ، غَيْمَةٌ، مِظَلَّةٌ.',
      'Kelimeler yağmurlu, fırtınalı, bulutlu hava, bulut ve şemsiyedir.'),
  ]),
  p(67, 'Yağmurlu hava cümleleri', [
    q('2', 'Dinleme sorularına göre havayı ve şemsiye kullanma durumunu cevaplayınız.',
      '١. الجَوُّ مُمْطِرٌ. ٢. الجَوُّ عَاصِفٌ. ٣. نَعَمْ، سَآخُذُ مِظَلَّتِي مَعِي.',
      'Görsel ve sesli örnekte yağmurlu/fırtınalı hava anlatılır.'),
  ]),
  p(68, 'Haftanın günleri', [
    q('3', 'Haftanın günlerini doğru sıraya koyunuz.',
      'الأَحَدُ، الاِثْنَيْنُ، الثُّلَاثَاءُ، الأَرْبِعَاءُ، الخَمِيسُ، الجُمُعَةُ، السَّبْتُ.',
      'Arapçada hafta günleri bu sırayla verilir.'),
  ]),
  p(69, 'Günlerden önce ve sonra', [
    q('4', 'Gün adlarını önce/sonra ifadeleriyle tamamlayınız.',
      'يَأْتِي يَوْمُ الأَحَدِ بَعْدَ يَوْمِ السَّبْتِ. يَأْتِي يَوْمُ الثُّلَاثَاءِ قَبْلَ يَوْمِ الأَرْبِعَاءِ. يَأْتِي يَوْمُ الثُّلَاثَاءِ بَعْدَ يَوْمِ الاِثْنَيْنِ. يَأْتِي يَوْمُ الخَمِيسِ قَبْلَ يَوْمِ الجُمُعَةِ. يَأْتِي يَوْمُ الخَمِيسِ بَعْدَ يَوْمِ الأَرْبِعَاءِ. يَأْتِي يَوْمُ السَّبْتِ قَبْلَ يَوْمِ الأَحَدِ. يَأْتِي يَوْمُ السَّبْتِ بَعْدَ يَوْمِ الجُمُعَةِ.',
      'قَبْلَ “önce”, بَعْدَ “sonra” anlamındadır.'),
    q('5', 'Cümleleri uygun kelimelerle tamamlayınız.',
      '١. وَضَعَ اللهُ المِيزَانَ. ٢. لَا تُفْرِطْ فِي أُمُورِكَ. ٣. المُسْلِمُ صَبُورٌ فِي العِبَادَاتِ.',
      'Cümleler ölçü, dengeli davranma ve ibadette sabır temasındadır.'),
  ]),
  p(70, 'Günleri sıraya koyma', [
    q('6', 'Günleri önce/sonra sırasına göre tabloya yerleştiriniz.',
      'قَبْلَ يَوْمِ الأَرْبِعَاءِ: الثُّلَاثَاءُ. بَعْدَ يَوْمِ الأَرْبِعَاءِ: الخَمِيسُ. قَبْلَ يَوْمِ الخَمِيسِ: الأَرْبِعَاءُ. بَعْدَ يَوْمِ الخَمِيسِ: الجُمُعَةُ. قَبْلَ يَوْمِ الجُمُعَةِ: الخَمِيسُ. بَعْدَ يَوْمِ الجُمُعَةِ: السَّبْتُ.',
      'Günler haftalık sıralarına göre yazılır.'),
  ]),
  p(71, 'Günlerle cümle kurma', [
    q('7', 'Verilen gün sırasına göre cümleleri tamamlayınız.',
      '١. يَأْتِي يَوْمُ الاِثْنَيْنِ بَعْدَ يَوْمِ الأَحَدِ. ٢. يَأْتِي يَوْمُ الأَرْبِعَاءِ بَعْدَ يَوْمِ الثُّلَاثَاءِ. ٣. يَأْتِي يَوْمُ الخَمِيسِ بَعْدَ يَوْمِ الأَرْبِعَاءِ. ٤. يَأْتِي يَوْمُ الجُمُعَةِ بَعْدَ يَوْمِ الخَمِيسِ. ٥. يَأْتِي يَوْمُ السَّبْتِ بَعْدَ يَوْمِ الجُمُعَةِ. ٦. يَأْتِي يَوْمُ الأَحَدِ بَعْدَ يَوْمِ السَّبْتِ.',
      'Cümlelerde ardışık günler kullanılır.'),
  ]),
  p(72, 'Haftanın günleriyle ilgili sorular', [
    q('8', 'Günler hakkında verilen soruları cevaplayınız.',
      '١. يَأْتِي يَوْمُ الاِثْنَيْنِ بَعْدَ يَوْمِ الأَحَدِ. ٢. اليَوْمُ هُوَ يَوْمُ الأَرْبِعَاءِ. ٣. لَا، اليَوْمُ لَيْسَ يَوْمَ الجُمُعَةِ. ٤. يَأْتِي يَوْمُ الاِثْنَيْنِ قَبْلَ يَوْمِ الثُّلَاثَاءِ. ٥. أَيَّامُ الأُسْبُوعِ: الأَحَدُ، الاِثْنَيْنُ، الثُّلَاثَاءُ، الأَرْبِعَاءُ، الخَمِيسُ، الجُمُعَةُ، السَّبْتُ.',
      'Günün kendisi kişiye göre değişebileceğinden çarşamba örneklenmiştir.', true),
  ]),
  p(73, 'Hava tahmini tablosu', [
    q('9', 'Ankara için haftalık hava tablosuna göre soruları cevaplayınız.',
      'المِثَالُ: سَيَكُونُ الجَوُّ مُمْطِرًا يَوْمَ الجُمُعَةِ. ١. سَيَكُونُ الجَوُّ عَاصِفًا يَوْمَ الاِثْنَيْنِ. ٢. سَيَكُونُ الجَوُّ غَائِمًا يَوْمَ الثُّلَاثَاءِ. ٣. سَيَكُونُ الجَوُّ غَائِمًا يَوْمَ الأَرْبِعَاءِ. ٤. سَيَكُونُ الجَوُّ غَائِمًا يَوْمَ الخَمِيسِ.',
      'Hava durumu yanıtları haftanın günlerinin üzerindeki simgelere göre okunur.'),
  ]),
  p(74, 'Yağmurlu hava diyaloğu', [
    q('10', 'Diyalogda hava ve planlarla ilgili bilgileri yazınız.',
      'كَانَ الجَوُّ غَائِمًا فِي الصَّبَاحِ، وَسَيَكُونُ مُمْطِرًا اليَوْمَ. مِعْطَفُ مُحَمَّدٍ الأَزْرَقُ فِي خِزَانَةِ المَلَابِسِ. يَذْهَبُ مُحَمَّدٌ مَعَ أَحْمَدَ إِلَى الصَّالَةِ الرِّيَاضِيَّةِ.',
      'Diyalogda şemsiye ve spor salonuna gitme planı konuşulur.'),
    q('11', 'Diyaloğa göre soruları cevaplayınız.',
      '١. المِعْطَفُ الأَزْرَقُ فِي خِزَانَةِ المَلَابِسِ. ٢. يَذْهَبُ مُحَمَّدٌ مَعَ أَحْمَدَ إِلَى الصَّالَةِ الرِّيَاضِيَّةِ.',
      'Mavi mont dolaptadır; Muhammad, Ahmad ile spor salonuna gitmeyi kabul eder.'),
  ]),
  p(75, 'Hava durumu cümleleri', [
    q('12', 'Cümleleri uygun hava durumu ifadeleriyle eşleştiriniz.',
      'الجَوُّ مُمْطِرٌ اليَوْمَ، لَكِنَّ الهَوَاءَ مُعْتَدِلٌ. الجَوُّ حَارٌّ اليَوْمَ لِأَنَّ الشَّمْسَ سَاطِعَةٌ. الجَوُّ غَائِمٌ اليَوْمَ، لِذَلِكَ لَا أَنْسَى المِظَلَّةَ.',
      'Cümlelerdeki hava betimleri ve neden-sonuç ilişkisi verilmiştir.'),
    q('13', 'İki hava görseli hakkında arkadaşınızla konuşunuz.',
      'اليَوْمَ الجَوُّ مُمْطِرٌ وَبَارِدٌ. أَرْتَدِي مِعْطَفًا وَآخُذُ مِظَلَّةً. — أَمَّا اليَوْمُ الآخَرُ فَالجَوُّ مُشْمِسٌ وَحَارٌّ.',
      'Görselleri betimlemek için örnek cevap.', undefined, true),
  ]),
  p(76, 'Hava durumu bulmacası', [
    q('1', 'Harf bulmacasında gizlenen hava durumu kelimelerini bulunuz.',
      'مُمْطِرٌ، مَشْمِسٌ، غَائِمٌ، عَاصِفٌ، بَارِدٌ، حَارٌّ، ثَلْجٌ، مِظَلَّةٌ، شَمْسٌ.',
      'Bulmacadaki kelimeler bu temada öğrenilen hava durumlarıdır.'),
  ]),
  p(77, 'Şehirlerin hava durumu', [
    q('2', 'Haritadaki simgelere göre şehirlerde havayı belirtiniz.',
      'بُورْصَةُ: الجَوُّ غَائِمٌ. سِوَاسُ: الجَوُّ مُمْطِرٌ. قَارْصُ: الجَوُّ مُمْطِرٌ. أَرْدَهَانُ: الجَوُّ غَائِمٌ. قُونْيَا: الجَوُّ عَاصِفٌ. أُورْفَا: الجَوُّ مُمْطِرٌ. حَكَّارِي: الجَوُّ عَاصِفٌ.',
      'Her şehrin yanındaki hava simgesi okunarak cevaplanır.'),
  ]),
  p(78, 'Karlı hava kelimeleri', [
    q('1', 'Dinleme kelimelerini karlı hava görselleriyle eşleştiriniz.',
      'ضَبَابٌ، جَوٌّ بَارِدٌ، جَوٌّ مُثْلِجٌ، دَرَجَةُ الحَرَارَةِ، فَصْلُ الشِّتَاءِ، اِنْخِفَاضُ دَرَجَةِ الحَرَارَةِ، التَّزَلُّجُ، الثَّلْجُ.',
      'Kelimeler sis, soğuk hava, kar yağışı, sıcaklık derecesi ve kış etkinlikleridir.'),
  ]),
  p(79, 'Karlı hava cümleleri', [
    q('2', 'Cümleleri ilgili görsel ve hava durumuyla eşleştiriniz.',
      'الجَوُّ مُثْلِجٌ اليَوْمَ. دَرَجَةُ الحَرَارَةِ مُنْخَفِضَةٌ. الجَوُّ ضَبَابِيٌّ اليَوْمَ. يَتَسَاقَطُ الثَّلْجُ. يَلْعَبُ الأَطْفَالُ بِالثَّلْجِ. يَتَزَلَّجُ الأَطْفَالُ عَلَى الثَّلْجِ.',
      'Cümleler kar yağışı, sis, sıcaklığın düşük olması ve çocuk etkinliklerini anlatır.'),
  ]),
  p(80, 'Karlı hava kelime grupları', [
    q('3', 'Kelimeleri uygun gruplarla birleştiriniz.',
      'أَشْعُرُ بِالبَرْدِ — وِشَاحٌ — ضَبَابٌ — رَجُلُ الثَّلْجِ — الثَّلْجُ — دَرَجَةُ الحَرَارَةِ — مُنْخَفِضَةٌ — التَّزَلُّجُ.',
      'Kelimeler giyim, hava ve kış etkinliği anlam alanlarına ayrılır.'),
  ]),
  p(81, 'Sıcaklık ve hava durumu', [
    q('4', 'Görsellere göre sıcaklık ve hava durumunu cevaplayınız.',
      'المِثَالُ: دَرَجَةُ الحَرَارَةِ سَبْعَ عَشْرَةَ دَرَجَةً تَحْتَ الصِّفْرِ. ١. الجَوُّ بَارِدٌ وَمُثْلِجٌ. ٢. الجَوُّ مُثْلِجٌ وَلَيْسَ مُمْطِرًا. ٣. الجَوُّ فِي مَدِينَتِي مُعْتَدِلٌ اليَوْمَ. ٤. نَعَمْ، يَشْعُرُ حَسَنٌ بِالبَرْدِ.',
      'İlk sıcaklık örnekte -17° olarak verilmiştir; kişisel şehir havası için örnek yanıt kullanılmıştır.', true),
  ]),
  p(82, 'Sıcaklık seçmeli soruları', [
    q('5', 'Hava görsellerine göre doğru sıcaklık seçeneğini işaretleyiniz.',
      '١. تِسْعُ دَرَجَاتٍ مِئَوِيَّةٍ. ٢. اِثْنَتَا عَشْرَةَ دَرَجَةً مِئَوِيَّةً تَحْتَ الصِّفْرِ. ٣. أَرْبَعُ دَرَجَاتٍ مِئَوِيَّةٍ.',
      'Sayılar derece simgelerindeki gösterime göre seçilir.'),
  ]),
  p(83, 'Kar yağışı diyaloğu', [
    q('6', 'Diyalogda sabahki ve şimdiki hava durumunu özetleyiniz.',
      'كَانَ الجَوُّ ضَبَابِيًّا فِي الصَّبَاحِ، ثُمَّ تَسَاقَطَ الثَّلْجُ. الأَطْفَالُ يَلْعَبُونَ بِالثَّلْجِ وَيَصْنَعُونَ رَجُلَ الثَّلْجِ.',
      'Diyalogda sabah sisli hava ve sonrasında kar yağışı anlatılır.'),
  ]),
  p(84, 'Diyalog anlama', [
    q('7', 'Diyaloğa göre soruları cevaplayınız.',
      '١. كَانَ الجَوُّ ضَبَابِيًّا فِي الصَّبَاحِ. ٢. نَعَمْ، يَتَسَاقَطُ الثَّلْجُ وَلَا يَهْطِلُ المَطَرُ. ٣. يَلْعَبُ الأَطْفَالُ فِي الحَدِيقَةِ. ٤. دَرَجَةُ الحَرَارَةِ تَحْتَ الصِّفْرِ. ٥. سَيَصْنَعُ أَحْمَدُ وَعَلِيٌّ رَجُلَ الثَّلْجِ.',
      'Yanıtlar önceki diyalogdaki olay sırasını izler.'),
    q('8', 'Görseldeki sıcaklığı ve etkinliği sınıf arkadaşınızla konuşunuz.',
      'الجَوُّ بَارِدٌ جِدًّا، وَدَرَجَةُ الحَرَارَةِ تَحْتَ الصِّفْرِ. الأَطْفَالُ يَصْنَعُونَ رَجُلَ الثَّلْجِ.',
      'Örnek kısa konuşma.', undefined, true),
  ]),
  p(85, 'Hava ve etkinlik görselleri', [
    q('1', 'Görsellere göre havayı ve kişilerin yaptıklarını yazınız.',
      '١. الجَوُّ ضَبَابِيٌّ. ٢. الجَوُّ بَارِدٌ فِي القَرْيَةِ. ٣. الأَطْفَالُ يَلْعَبُونَ بِالثَّلْجِ. ٤. الأَطْفَالُ يَصْنَعُونَ رَجُلَ الثَّلْجِ. ٥. نَلْبَسُ الوِشَاحَ فِي فَصْلِ الشِّتَاءِ.',
      'Sisli yol, karlı köy, karla oynayan çocuklar ve atkılı çocuk resimlerine göre cevaplanır.'),
  ]),
  p(86, 'Kış kelimeleri bulmacası', [
    q('2', 'Harf bulmacasında saklanan kış ve hava kelimelerini bulunuz.',
      'ثَلْجٌ، بَرْدٌ، ضَبَابٌ، مِعْطَفٌ، شِتَاءٌ، رَجُلُ الثَّلْجِ، حَارٌّ، صِفْرٌ.',
      'Kelime listesi sayfadaki kış görselleri ve tema söz varlığından oluşur.'),
  ]),
  p(87, 'Güneşli ve sıcak hava', [
    q('1', 'Dinleme kelimelerini sıcak hava görselleriyle eşleştiriniz.',
      'حَارٌّ، شَمْسٌ، دَرَجَةُ الحَرَارَةِ مُرْتَفِعَةٌ، فَصْلُ الصَّيْفِ، العُطْلَةُ الصَّيْفِيَّةُ، السِّبَاحَةُ.',
      'Kelimeler sıcaklık, güneş ve yaz etkinlikleridir.'),
  ]),
  p(88, 'Sıcak hava ve yaz', [
    q('2', 'Grafik ve görsellere göre soruları cevaplayınız.',
      '١. أَشْعُرُ بِالسُّرُورِ فِي الصَّيْفِ لِأَنَّنِي فِي العُطْلَةِ. ٢. دَرَجَةُ الحَرَارَةِ مُرْتَفِعَةٌ اليَوْمَ. ٣. نَعَمْ، الجَوُّ مُشْمِسٌ. ٤. الجَوُّ حَارٌّ جِدًّا اليَوْمَ. ٥. يَشْعُرُ أَحْمَدُ بِالسُّرُورِ لِأَنَّهُ يَسْبَحُ فِي البَحْرِ. ٦. نَحْنُ فِي فَصْلِ الصَّيْفِ.',
      'Sorular görseldeki yaz tatili, sıcaklık, güneş, deniz ve mevsime göre cevaplanır.'),
  ]),
  p(89, 'Yaz mevsimi kelimeleri', [
    q('3', 'Kelime ve cümleleri uygun görsellerle eşleştiriniz.',
      'العُطْلَةُ الصَّيْفِيَّةُ — أَسْبَحُ فِي البَحْرِ. فَصْلُ الشِّتَاءِ — الجَوُّ حَارٌّ جِدًّا. نَحْنُ فِي فَصْلِ الخَرِيفِ.',
      'Kavramlar yaz tatili, kış, denizde yüzme, sıcak hava ve sonbahardır.'),
  ]),
  p(90, 'Duygular ve nedenleri', [
    q('4', 'Kişilerin neden böyle hissettiğini cevaplayınız.',
      '١. يَشْعُرُ أَحْمَدُ بِالقَلَقِ لِأَنَّهُ يَتَأَخَّرُ عَنْ مَوْعِدِهِ. ٢. يَشْعُرُ مُحَمَّدٌ بِالاِطْمِئْنَانِ لِأَنَّهُ يُؤَدِّي صَلَاتَهُ. ٣. يَشْعُرُ كَمَالٌ بِالسُّرُورِ لِأَنَّهُ يَقْضِي العُطْلَةَ الصَّيْفِيَّةَ. ٤. يَشْعُرُ عُمَرُ بِالتَّعَبِ لِأَنَّهُ يَعْمَلُ كَثِيرًا هَذِهِ الأَيَّامَ. ٥. يَشْعُرُ عَلِيٌّ بِالحَرَارَةِ لِأَنَّ دَرَجَةَ الحَرَارَةِ مُرْتَفِعَةٌ جِدًّا.',
      'Cevaplar cümlelerdeki duygu ve neden ilişkisini açıklar.'),
  ]),
  p(91, 'Yaz mevsimi diyaloğu', [
    q('5', 'Hava durumu diyaloğundaki bilgileri özetleyiniz.',
      'الجَوُّ مُشْمِسٌ وَالسَّمَاءُ صَافِيَةٌ، وَدَرَجَةُ الحَرَارَةِ مُرْتَفِعَةٌ. يَأْتِي فَصْلُ الصَّيْفِ، وَسَتَرْتَفِعُ دَرَجَةُ الحَرَارَةِ بَعْدَ يَوْمِ الجُمُعَةِ.',
      'Diyalogda açık gökyüzü, güneşli hava ve sıcaklığın artması anlatılır.'),
    q('6', 'Diyaloğa göre soruları cevaplayınız.',
      '١. الجَوُّ مُشْمِسٌ وَالسَّمَاءُ صَافِيَةٌ، وَدَرَجَةُ الحَرَارَةِ مُرْتَفِعَةٌ. ٢. سَتَذْهَبُ مَلِكَةُ إِلَى أَنْطَالْيَا بَعْدَ ثَلَاثَةِ أَيَّامٍ. ٣. نَعَمْ، أَنْطَالْيَا مَدِينَةٌ جَمِيلَةٌ جِدًّا. ٤. سَتَرْتَفِعُ دَرَجَةُ الحَرَارَةِ بَعْدَ يَوْمِ الجُمُعَةِ فِي كُلِّ أَنْحَاءِ تُرْكِيَا.',
      'Hava ve Antalya tatili hakkındaki ayrıntılar konuşmadan alınmıştır.'),
  ]),
  p(92, 'Kelimelerden cümle oluşturma', [
    q('7', 'Kelimeleri anlamlı cümleler hâlinde sıralayınız.',
      '١. دَرَجَةُ الحَرَارَةِ مُرْتَفِعَةٌ اليَوْمَ. ٢. سَأَذْهَبُ إِلَى أَنْطَالْيَا فِي العُطْلَةِ الصَّيْفِيَّةِ. ٣. سَأَذْهَبُ إِلَى إِزْمِيرَ بَعْدَ ثَلَاثَةِ أَيَّامٍ. ٤. أَنَا آسِفٌ، لَنْ أَسْتَطِيعَ الذَّهَابَ إِلَى العُطْلَةِ. ٥. الجَوُّ مُشْمِسٌ فِي أَنْقَرَةَ اليَوْمَ.',
      'Arapça cümle dizilişinde konu ve sıfat uyumu gözetilir.'),
  ]),
  p(93, 'Görsel-cümle eşleştirmesi', [
    q('1', 'Cümleleri uygun hava ve etkinlik görselleriyle eşleştiriniz.',
      '١. الجَوُّ مُشْمِسٌ فِي أَنْقَرَةَ اليَوْمَ. ٢. يَشْعُرُ أَحْمَدُ بِالحَرَارَةِ. ٣. مُحَمَّدٌ يَسْبَحُ فِي البَحْرِ. ٤. نَحْنُ فِي فَصْلِ الصَّيْفِ. ٥. السَّمَاءُ صَافِيَةٌ اليَوْمَ.',
      'Cümleler sayfadaki sıcak hava, deniz ve gökyüzü resimlerine karşılık gelir.'),
  ]),
  p(94, 'Hava durumu kelimeleri bulmacası', [
    q('2', 'Harf bulmacasında hava ve mevsim kelimelerini bulunuz.',
      'صَيْفٌ، شَمْسٌ، حَارٌّ، مُمْطِرٌ، بَارِدٌ، ثَلْجٌ، غَائِمٌ، خَرِيفٌ.',
      'Bulmaca kelimeleri hava durumu ve mevsim temasını tekrar eder.'),
  ]),
];
