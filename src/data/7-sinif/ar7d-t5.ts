import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';
const q = (no: string, soru: string, cevap: string, aciklama?: string, ornekCevap?: boolean): Soru =>
  ({ no, soru, cevap, aciklama, ornekCevap });
const p = (n: number, konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug: `sayfa-${n}`, sayfalar: [n], konu, guncelleme: G,
  giris: `${n}. sayfadaki ibadetler, vakitler ve dinî bayramlar etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Alıştırmalar', baslik: konu, sayfa: n, sorular }],
});

export const arapca7Tema5: CevapSayfasi[] = [
  p(128, 'Abdestin aşamaları', [
    q('1', 'Abdest alma aşamalarını görsellere göre sıralayınız.',
      'غَسْلُ اليَدَيْنِ، المَضْمَضَةُ، الاِسْتِنْشَاقُ، غَسْلُ الوَجْهِ، غَسْلُ اليَدَيْنِ إِلَى المِرْفَقَيْنِ، مَسْحُ الرَّأْسِ، غَسْلُ القَدَمَيْنِ.',
      'Abdest adımları görsel sırasına göre verilmiştir.'),
  ]),
  p(129, 'Namaz ve hareketleri', [
    q('2', 'Namaz hareketlerini ve vakit adlarını eşleştiriniz.',
      'القِيَامُ، الرُّكُوعُ، السُّجُودُ، الصَّلَاةُ. صَلَاةُ الفَجْرِ، صَلَاةُ الظُّهْرِ، صَلَاةُ العَصْرِ، صَلَاةُ المَغْرِبِ، صَلَاةُ العِشَاءِ، صَلَاةُ الجُمُعَةِ.',
      'Hareketler ve namaz adları iki ayrı kelime grubudur.'),
  ]),
  p(130, 'Namazla ilgili cümleler', [
    q('3', 'Cümleleri okuyup uygun namaz vakti ve kişiyle eşleştiriniz.',
      'تَوَضَّأْتُ لِلصَّلَاةِ. صَلَّيْنَا صَلَاةَ الفَجْرِ فِي المَسْجِدِ. صَلَّى عَلِيٌّ صَلَاةَ الظُّهْرِ مَعَ الجَمَاعَةِ. تَعَلَّمْتُ سُورَةً مِنَ القُرْآنِ الكَرِيمِ.',
      'Cümleler abdest, cemaatle namaz ve Kur’an öğrenme eylemlerini içerir.'),
  ]),
  p(131, 'Farz ve sünnet rekâtları', [
    q('4', 'Tablodaki namazların farz ve sünnet rekâtlarını yazınız.',
      'الفَجْرُ: فَرْضٌ رَكْعَتَانِ وَسُنَّةٌ رَكْعَتَانِ. الظُّهْرُ: فَرْضٌ أَرْبَعُ رَكَعَاتٍ وَسُنَّةٌ سِتُّ رَكَعَاتٍ. العَصْرُ: فَرْضٌ أَرْبَعُ رَكَعَاتٍ وَسُنَّةٌ أَرْبَعُ رَكَعَاتٍ. المَغْرِبُ: فَرْضٌ ثَلَاثُ رَكَعَاتٍ وَسُنَّةٌ رَكْعَتَانِ. العِشَاءُ: فَرْضٌ أَرْبَعُ رَكَعَاتٍ وَسُنَّةٌ سِتُّ رَكَعَاتٍ.',
      'Tablodaki rekât sayılarına göre yazılmıştır.'),
  ]),
  p(132, 'Sıra sayıları', [
    q('5', 'Sıra sayılarını kelimelerle eşleştiriniz.',
      'الأَوَّلُ، الثَّانِي، الثَّالِثُ، الرَّابِعُ، الخَامِسُ، السَّادِسُ، السَّابِعُ.',
      'Birinci’den yedinci’ye sıra sayıları verilmiştir.'),
  ]),
  p(133, 'Saf düzenindeki öğrenciler', [
    q('7', 'Görsellere göre öğrencilerin sıra numaralarını tamamlayınız.',
      'أَحْمَدُ الأَوَّلُ. حَسَنٌ الثَّالِثُ. شَامِلٌ العَاشِرُ. سَعْدِي السَّابِعُ. عُبَيْدٌ الخَامِسُ. عَلِيٌّ الثَّانِي. حُسَيْنٌ الثَّانِي عَشَرَ. كَنْعَانُ التَّاسِعُ. فَاتِحٌ الرَّابِعُ. مُحَمَّدٌ الثَّامِنُ. عَاكِفٌ الحَادِي عَشَرَ. كَرِيمٌ السَّادِسُ.',
      'Ahmed örnekte birinci verilmiştir; kalan sıra numaraları görselde sağdan sola ilerler.'),
  ]),
  p(134, 'Öğrencilerin sıra numaraları', [
    q('8', 'Görseldeki kız öğrencilerin sıra sayılarını yazınız.',
      'أَلِيفُ الأُولَى. عَائِشَةُ الثَّانِيَةُ. فَاطِمَةُ الثَّالِثَةُ. لَيْلَى الرَّابِعَةُ. مَرْيَمُ الخَامِسَةُ. خَدِيجَةُ السَّادِسَةُ. رُقَيَّةُ السَّابِعَةُ. زَيْنَبُ الثَّامِنَةُ. سَلْمَى التَّاسِعَةُ. كَامِلَةُ العَاشِرَةُ. أَبْرُو الحَادِيَةَ عَشْرَةَ. كَرِيمَةُ الثَّانِيَةَ عَشْرَةَ.',
      'İsimlerin görseldeki sırasına göre dişil sıra sayıları kullanılır.'),
  ]),
  p(135, 'Sabah namazı diyaloğu', [
    q('9', 'Diyalogda sabah namazının kılınışına dair verilen öğütleri özetleyiniz.',
      'يَتَوَضَّأُ الحَفِيدُ، وَيُصَلِّي رَكْعَتَيْ سُنَّةٍ، ثُمَّ رَكْعَتَيْ فَرْضٍ مُسْتَقْبِلَ القِبْلَةِ.',
      'Diyalogdaki açıklama sabah namazının sünnet ve farz rekâtlarını anlatır.'),
  ]),
  p(136, 'Diyalog anlama', [
    q('10', 'Önceki konuşmaya göre soruları cevaplayınız.',
      '١. يَتَحَدَّثُ الحَفِيدُ مَعَ جَدِّهِ. ٢. يَتَوَضَّأُ الجَدُّ قَبْلَ الصَّلَاةِ. ٣. يُصَلِّي الحَفِيدُ رَكْعَتَيْ سُنَّةٍ وَرَكْعَتَيْ فَرْضٍ. ٤. يَتَوَجَّهُ المُصَلِّي إِلَى القِبْلَةِ.',
      'Cevaplar diyaloğun temel eylemlerini özetler.'),
  ]),
  p(137, 'Namaz vakitleri', [
    q('1', 'Namaz vakitlerini gün içindeki zamanlarla eşleştiriniz.',
      'صَلَاةُ الفَجْرِ قَبْلَ شُرُوقِ الشَّمْسِ. صَلَاةُ الظُّهْرِ بَعْدَ انْتِصَافِ النَّهَارِ. صَلَاةُ العَصْرِ قَبْلَ غُرُوبِ الشَّمْسِ. صَلَاةُ المَغْرِبِ بَعْدَ غُرُوبِ الشَّمْسِ. صَلَاةُ العِشَاءِ بَعْدَ صَلَاةِ المَغْرِبِ.',
      'Vakitler güneşin doğuşu ve batışına göre tanımlanır.'),
  ]),
  p(138, 'Namaz ve günlük rutin', [
    q('3', 'Kelime listesinden uygun namaz vakitlerini yazınız.',
      '١. يُصَلِّي جَدِّي صَلَاةَ الفَجْرِ قَبْلَ شُرُوقِ الشَّمْسِ. ٢. يُصَلِّي الطُّلَّابُ صَلَاةَ الظُّهْرِ فِي مَسْجِدِ المَدْرَسَةِ. ٣. يُصَلِّي المُسْلِمُ صَلَاةَ العَصْرِ قَبْلَ المَغْرِبِ. ٤. يُصَلِّي المُسْلِمُ صَلَاةَ المَغْرِبِ بَعْدَ غُرُوبِ الشَّمْسِ.',
      'Boşluklara günlük zaman ve eylemle uyuşan namaz adı gelir.'),
  ]),
  p(139, 'Ramazan kelimeleri', [
    q('1', 'Dinleme kelimelerini Ramazan görselleriyle eşleştiriniz.',
      'صَلَاةُ التَّرَاوِيحِ، تِلَاوَةُ القُرْآنِ، زَكَاةُ الفِطْرِ، شَهْرُ رَمَضَانَ، الصِّيَامُ، لَيْلَةُ القَدْرِ، الإِفْطَارُ.',
      'Ramazan ayı, oruç, teravih ve ilgili ibadet sözcükleri verilmiştir.'),
  ]),
  p(140, 'Ramazan cümleleri', [
    q('2', 'Cümleleri dinleyip tekrar ediniz.',
      '١. ذَهَبَ الطَّالِبُ إِلَى العُمْرَةِ فِي اليَوْمِ العَاشِرِ مِنْ رَمَضَانَ. ٢. صَلَّيْتُ صَلَاةَ التَّرَاوِيحِ فِي مَسْجِدِ السُّلْطَانِ أَحْمَدَ. ٣. اِسْتَمَعْتُ إِلَى تِلَاوَةِ القُرْآنِ الكَرِيمِ مِنَ التِّلْفَازِ. ٤. صَامَتْ لَيْلَى فِي اليَوْمِ الأَوَّلِ مِنْ رَمَضَانَ. ٥. زَكَاةُ الفِطْرِ وَاجِبَةٌ عَلَى كُلِّ مُسْلِمٍ وَمُسْلِمَةٍ. ٦. أَذَّنَ المُؤَذِّنُ لِصَلَاةِ المَغْرِبِ. ٧. حَانَ وَقْتُ الإِمْسَاكِ وَبَدَأَ الصِّيَامُ. ٨. كُلَّ عَامٍ وَأَنْتُمْ بِخَيْرٍ، عِيدٌ سَعِيدٌ.',
      'Sayfadaki sekiz cümle dinleme ve tekrar etkinliğidir.'),
  ]),
  p(141, 'لكن ile karşıtlık', [
    q('3', 'لكن bağlacını kullanarak cümleleri tamamlayınız.',
      '١. القَلَمُ الأَوَّلُ جَدِيدٌ، لَكِنَّ القَلَمَ الثَّانِي قَدِيمٌ. ٢. يُشَاهِدُ الأَبُ التِّلْفَازَ، لَكِنَّ الأُمَّ تَقْرَأُ الكِتَابَ. ٣. البَيْتُ جَمِيلٌ، لَكِنَّ حَدِيقَتَهُ صَغِيرَةٌ. ٤. يَسْتَمِعُ صَالِحٌ إِلَى المُدَرِّسِ، لَكِنَّ عَلِيًّا يَتَحَدَّثُ مَعَ صَدِيقِهِ.',
      'لَكِنَّ iki karşıt bilgiyi bağlar.'),
    q('4', 'Ayet-i kerimeyi okuyup defterinize yazınız.',
      'يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ.',
      'Bakara suresinin 183. ayetinden alıntıdır.'),
    q('5', 'Ramazan kelimeleriyle cümlelerdeki boşlukları tamamlayınız.',
      '١. صَلَّى أَحْمَدُ صَلَاةَ التَّرَاوِيحِ فِي المَسْجِدِ النَّبَوِيِّ. ٢. تُعْطَى زَكَاةُ الفِطْرِ فِي شَهْرِ رَمَضَانَ. ٣. يُصَلِّي المُسْلِمُونَ صَلَاةَ التَّرَاوِيحِ فِي رَمَضَانَ. ٤. لَيْلَةُ القَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ. ٥. أَكَلْتُ الجُبْنَ وَالزَّيْتُونَ فِي السُّحُورِ.',
      'Boşluklar teravih, Ramazan, fitre, Kadir gecesi ve sahur kavramlarıyla doldurulur.'),
  ]),
  p(142, 'Teravih namazı okuma parçası', [
    q('6', 'Okuma parçasında teravih namazı için anlatılanları özetleyiniz.',
      'يَذْهَبُ الجَدُّ مَعَ الحَفِيدِ إِلَى المَسْجِدِ فِي بَدَايَةِ رَمَضَانَ لِصَلَاةِ العِشَاءِ وَالتَّرَاوِيحِ. يُصَلِّي الإِمَامُ وَيَقْرَأُ المُصَلُّونَ القُرْآنَ.',
      'Parçanın ana bilgisi Ramazan’da camide teravih namazına katılmaktır.'),
    q('7', 'Cümleleri metne göre doğru ya da yanlış olarak işaretleyiniz.',
      '١. صَحِيحٌ. ٢. خَطَأٌ: وَقْتُ صَلَاةِ التَّرَاوِيحِ بَعْدَ صَلَاةِ العِشَاءِ. ٣. صَحِيحٌ: المَسْجِدُ النَّبَوِيُّ فِي المَدِينَةِ المُنَوَّرَةِ. ٤. صَحِيحٌ: صَوْمُ رَمَضَانَ مُهِمٌّ لِصِحَّةِ الإِنْسَانِ. ٥. خَطَأٌ: تُصَلَّى صَلَاةُ الجُمُعَةِ وَقْتَ الظُّهْرِ، لَا بَعْدَ المَغْرِبِ.',
      'Yanlış cümlelerde teravih ve cuma namazının vakti düzeltilmiştir.'),
  ]),
  p(143, 'لأن ile neden bildirme', [
    q('8', 'لأن bağlacını kullanarak neden cümleleri kurunuz.',
      '١. اِشْتَرَيْتُ المَلَابِسَ الجَدِيدَةَ لِأَنَّ عِيدَ الفِطْرِ قَرِيبٌ. ٢. يُصَلِّي المُسْلِمُونَ لِأَنَّ الصَّلَاةَ عِمَادُ الدِّينِ. ٣. يَصُومُ المُسْلِمُونَ فِي رَمَضَانَ لِأَنَّ الصِّيَامَ فَرْضٌ. ٤. يَبْتَسِمُ المُسْلِمُ لِأَخِيهِ لِأَنَّ المُسْلِمَ أَخُو المُسْلِمِ.',
      'لِأَنَّ “çünkü” anlamıyla gerekçe bildirir.'),
    q('9', 'Dinleme diyaloğunu dinleyip defterinize yazınız.',
      'يُرِيدُ أَلِيفُ أَنْ يَصُومَ، وَيُوَضِّحُ أَبُوهُ أَنَّ عُمْرَهَا صَغِيرٌ وَأَنَّهَا تَسْتَطِيعُ صَوْمَ بَعْضِ الأَيَّامِ. وَيَطْلُبُ حَسَنٌ مِنْ أَبِيهِ أَنْ يَذْهَبُوا مَعًا إِلَى المَسْجِدِ لِصَلَاةِ التَّرَاوِيحِ.',
      'Diyalog özeti verilmiştir; kaynakta yazılı konuşmayı aynen tekrarlamak yerine anlamı aktarılmıştır.'),
  ]),
  p(144, 'Oruç diyaloğu', [
    q('10', 'Diyaloğa göre soruları cevaplayınız.',
      '١. نَعَمْ، سَيَصُومُ حَسَنٌ هَذِهِ السَّنَةَ. ٢. سَيَذْهَبُ حَسَنٌ وَأَلِيفُ مَعَ أَبِيهِمَا إِلَى المَسْجِدِ. ٣. أَصْبَحَ عُمْرُ حَسَنٍ اثْنَتَيْ عَشْرَةَ سَنَةً. ٤. سَتَصُومُ أَلِيفُ بَعْضَ الأَيَّامِ لِأَنَّهَا صَغِيرَةٌ.',
      'Yanıtlar Hasan ve ailesi hakkındaki diyalog bilgilerine dayanır.'),
    q('11', 'Oruç hakkında kısa bir paragraf yazınız.',
      'الصِّيَامُ فَرِيضَةٌ فِي شَهْرِ رَمَضَانَ. نَصُومُ مِنَ الفَجْرِ إِلَى المَغْرِبِ، وَنَقْرَأُ القُرْآنَ وَنُسَاعِدُ المُحْتَاجِينَ.',
      'Örnek cevap; kişisel deneyiminize göre genişletebilirsiniz.', true),
  ]),
  p(145, 'Oruçla ilgili kavramlar', [
    q('1', 'İbadet kavramlarını açıklamalarıyla eşleştiriniz.',
      'الصِّيَامُ هُوَ الاِمْتِنَاعُ عَنِ الطَّعَامِ وَالشَّرَابِ. لَيْلَةُ القَدْرِ إِحْدَى لَيَالِي شَهْرِ رَمَضَانَ. زَكَاةُ الفِطْرِ وَاجِبَةٌ عَلَى المُسْلِمِينَ. شَهْرُ رَمَضَانَ شَهْرٌ نَزَلَ فِيهِ القُرْآنُ الكَرِيمُ.',
      'Tanımlar oruç, Kadir gecesi, fitre ve Ramazan kavramlarını açıklar.'),
    q('2', 'Kelime listesinden teravih metnindeki boşlukları tamamlayınız.',
      'ذَهَبْتُ مَعَ جَدِّي إِلَى المَسْجِدِ فِي بِدَايَةِ شَهْرِ رَمَضَانَ. صَلَّيْنَا صَلَاةَ العِشَاءِ، ثُمَّ صَلَّيْنَا التَّرَاوِيحَ وَقَرَأَ الإِمَامُ القُرْآنَ. وَبَعْدَهَا صَلَّيْنَا الوِتْرَ وَعُدْنَا إِلَى البَيْتِ.',
      'Cümleler Ramazan ayında teravih için camiye gitme sırasını anlatır.'),
  ]),
  p(146, 'Dinî bayram kelimeleri', [
    q('1', 'Dinî bayram etkinliklerini görsellerle eşleştiriniz.',
      'عِيدُ الأَضْحَى، عِيدُ الفِطْرِ، صَلَاةُ العِيدِ، ذَبْحُ الأُضْحِيَّةِ، لِبَاسُ العِيدِ، تَقْبِيلُ الأَيَادِي، زِيَارَةُ الأَقَارِبِ، جَمْعُ الحَلْوَى.',
      'Kelimeler iki bayram ve bayramda yapılan gelenekleri anlatır.'),
  ]),
  p(147, 'Bayramla ilgili cümleler', [
    q('2', 'Cümleleri dinleyip uygun bayram veya davranışla eşleştiriniz.',
      '١. عِيدُ الفِطْرِ وَعِيدُ الأَضْحَى عِيدَانِ مُهِمَّانِ لِكُلِّ مُسْلِمٍ. ٢. يَدْعُو المُسْلِمُونَ اللهَ بَعْدَ الصَّلَاةِ. ٣. يُقَبِّلُ الأَوْلَادُ أَيَادِيَ الكِبَارِ فِي الأَعْيَادِ. ٤. زِيَارَةُ الأَقَارِبِ سُنَّةٌ فِي الإِسْلَامِ. ٥. نَزُورُ الأَقَارِبَ فِي الأَعْيَادِ. ٦. يَلْبَسُ الأَوْلَادُ مَلَابِسَ العِيدِ صَبَاحًا.',
      'Cümleler bayram adlarını ve geleneksel davranışları eşleştirir.'),
  ]),
  p(148, 'Bayram etkinliği eşleştirmesi', [
    q('3', 'Bayram sözcüklerini yapılabilecek etkinliklerle eşleştiriniz.',
      'لِبَاسُ العِيدِ — جَمْعُ الحَلْوَى — زِيَارَةُ الأَقَارِبِ — تَقْبِيلُ الأَيَادِي — صَلَاةُ العِيدِ — صَلَاةُ التَّرَاوِيحِ — عِيدُ الأَضْحَى.',
      'Teravih Ramazan’a, diğer etkinlikler bayram günlerine aittir.'),
  ]),
  p(149, 'لذلك ile sonuç bildirme', [
    q('4', 'لذلك kullanarak sebep-sonuç cümlelerini tamamlayınız.',
      '١. الجَوُّ حَارٌّ، لِذَلِكَ ذَهَبْنَا إِلَى السِّبَاحَةِ. ٢. تَأَخَّرْتُ عَنِ العَمَلِ، لِذَلِكَ رَكِبْتُ سَيَّارَةَ أُجْرَةٍ. ٣. اِجْتَهَدْتُ فِي دُرُوسِي كَثِيرًا، لِذَلِكَ نَجَحْتُ فِي الاِمْتِحَانِ. ٤. ذَكَّرَنِي المُعَلِّمُ، لِذَلِكَ كَتَبْتُ وَاجِبِي المَنْزِلِيَّ.',
      'لِذَلِكَ “bu nedenle” anlamında sonuç bağlacıdır.'),
    q('5', 'Bayram cümlelerini doğru ya da yanlış olarak işaretleyiniz.',
      '١. خَطَأٌ: يَأْتِي عِيدُ الفِطْرِ بَعْدَ شَهْرِ رَمَضَانَ. ٢. صَحِيحٌ: يُوَزِّعُ المُسْلِمُونَ لَحْمَ الأُضْحِيَّةِ فِي عِيدِ الأَضْحَى. ٣. صَحِيحٌ: يَأْتِي عِيدُ الأَضْحَى بَعْدَ عِيدِ الفِطْرِ.',
      'Cümleler kitaptaki bayram bilgilerine göre işaretlenmiştir.'),
  ]),
  p(150, 'Bayram gelenekleri diyaloğu', [
    q('6', 'Diyalogdaki bayram sayısı ve gelenekleri kısaca belirtiniz.',
      'عِنْدَنَا عِيدَانِ دِينِيَّانِ: عِيدُ الفِطْرِ وَعِيدُ الأَضْحَى. كُنَّا نَسْتَيْقِظُ مُبَكِّرًا وَنَلْبَسُ مَلَابِسَ جَدِيدَةً، وَيَذْهَبُ أَبِي وَأَخِي إِلَى صَلَاةِ العِيدِ. كُنَّا نُقَبِّلُ أَيَادِي الكِبَارِ وَنَزُورُ الأَقَارِبَ وَالجِيرَانَ وَنَجْمَعُ الحَلْوَى. فِي عِيدِ الأَضْحَى نَذْبَحُ الأُضْحِيَّةَ وَنُوَزِّعُهَا عَلَى الأَقَارِبِ وَالفُقَرَاءِ وَالأُسْرَةِ.',
      'Diyalog iki dinî bayramı ve aile geleneklerini anlatır.'),
  ]),
  p(151, 'Bayram diyaloğunu anlama', [
    q('7', 'Diyaloğa göre soruları cevaplayınız.',
      '١. الحِوَارُ بَيْنَ الأُمِّ وَابْنَتِهَا وَابْنِهَا. ٢. فِي الإِسْلَامِ عِيدَانِ دِينِيَّانِ. ٣. قَالَتِ البِنْتُ: «مَا أَجْمَلَ هَذِهِ العَادَاتِ!». ٤. صَلَاةُ العِيدِ رَكْعَتَانِ.',
      'Yanıtlar konuşmada verilen gelenekleri özetler.'),
    q('8', 'Tekil ve çoğul kelimeleri eşleştiriniz.',
      'شَهْرٌ — شُهُورٌ. عِيدٌ — أَعْيَادٌ. صَلَاةٌ — صَلَوَاتٌ. يَوْمٌ — أَيَّامٌ. مَسْجِدٌ — مَسَاجِدُ.',
      'Tekil biçimlerin çoğulları verilmiştir.'),
  ]),
  p(152, 'Kısa sure', [
    q('9', 'Suredeki bölümlerin numaralarını doğru sıraya koyunuz.',
      '١. إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ. ٢. فَصَلِّ لِرَبِّكَ وَانْحَرْ. ٣. إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ.',
      'Üç bölümün sırası suredeki numaralandırmaya göredir.'),
    q('10', 'Her kelime grubunda anlamca farklı olanı bulunuz.',
      '١. حَزِينٌ. ٢. مَدْرَسَةٌ. ٣. كِتَابٌ. ٤. عِيدٌ. ٥. جِيرَانٌ.',
      'Diğer kelimeler sırasıyla sevinç, ibadet, Ramazan ve namaz temalarıyla ilgilidir.'),
  ]),
  p(153, 'Bayram diyaloğunu tamamlama', [
    q('1', 'Kelime listesinden uygun adları boşluklara yazınız.',
      'عِنْدَنَا عِيدَانِ دِينِيَّانِ: عِيدُ الفِطْرِ وَعِيدُ الأَضْحَى. كَانَتْ عَادَاتُنَا الدِّينِيَّةُ جَمِيلَةً. كُنَّا نَسْتَيْقِظُ مُبَكِّرًا فِي صَبَاحِ العِيدِ وَنَلْبَسُ المَلَابِسَ الجَدِيدَةَ، وَكَانَ أَبِي وَأَخِي يَذْهَبَانِ إِلَى صَلَاةِ العِيدِ. وَبَعْدَهَا كُنَّا نُقَبِّلُ أَيَادِيَ الكِبَارِ وَنَأْخُذُ نُقُودًا مِنْهُمْ، وَنَزُورُ جِيرَانَنَا وَأَقَارِبَنَا وَنَجْمَعُ الحَلْوَى.',
      'Paragraf, kelime havuzundaki bayram alışkanlıkları ifadeleriyle tamamlanır.'),
  ]),
  p(154, 'Bayram sabahı etkinlikleri', [
    q('2', 'Bayram günü ve bayram sabahı cümlelerini kelime havuzuyla tamamlayınız.',
      '١. يَلْبَسُ الأَوْلَادُ لِبَاسَ العِيدِ صَبَاحَ العِيدِ. ٢. نَزُورُ الأَقَارِبَ فِي عِيدِ الفِطْرِ وَعِيدِ الأَضْحَى. ٣. يُقَبِّلُ الأَوْلَادُ أَيَادِيَ الكِبَارِ فِي الأَعْيَادِ.',
      'Cümleler bayram kıyafeti, akraba ziyareti ve büyüklerin elini öpme gelenekleridir.'),
  ]),
];
