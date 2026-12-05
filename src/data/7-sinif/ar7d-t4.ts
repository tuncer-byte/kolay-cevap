import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';
const q = (no: string, soru: string, cevap: string, aciklama?: string, ornekCevap?: boolean): Soru =>
  ({ no, soru, cevap, aciklama, ornekCevap });
const p = (n: number, konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug: `sayfa-${n}`, sayfalar: [n], konu, guncelleme: G,
  giris: `${n}. sayfadaki Türkiye, tarihî yerler ve örnek şahsiyetler konularının cevapları.`,
  etkinlikler: [{ tur: 'Alıştırmalar', baslik: konu, sayfa: n, sorular }],
});

export const arapca7Tema4: CevapSayfasi[] = [
  p(96, 'Tarihî yerler söz varlığı', [
    q('1', 'Tarihî yer adlarını görsellerle eşleştiriniz.',
      'مُتْحَفُ غُورِيمَ المَفْتُوحُ، مَسْرَحُ أَسْبَنْدُوسَ، أَسْوَارُ دِيَارْبَكْرَ، جَبَلُ نَمْرُودَ، مُتْحَفُ مَوْلَانَا، مَسْجِدُ السُّلْطَانِ أَحْمَدَ، أَفْسُسُ، بُحَيْرَةُ الأَسْمَاكِ، مَسْجِدُ آيَا صُوفْيَا.',
      'Kelime listesi Türkiye’nin tarihî mekânlarını ve eserlerini adlandırır.'),
  ]),
  p(97, 'Tarihî yerler ve şehirler', [
    q('2', 'Cümleleri tarihî yerlerin bulunduğu şehirlerle eşleştiriniz.',
      '١. مُتْحَفُ غُورِيمَ المَفْتُوحُ فِي كَابَادُوكِيَا. ٢. مَسْرَحُ أَسْبَنْدُوسَ فِي أَنْطَالْيَا. ٣. أَسْوَارُ دِيَارْبَكْرَ فِي دِيَارْبَكْرَ. ٤. جَبَلُ نَمْرُودَ فِي أَدِيَامَانَ. ٥. مُتْحَفُ مَوْلَانَا فِي قُونْيَا. ٦. مَسْجِدُ السُّلْطَانِ أَحْمَدَ فِي إِسْطَنْبُولَ. ٧. أَفْسُسُ فِي إِزْمِيرَ. ٨. بُحَيْرَةُ الأَسْمَاكِ فِي أُورْفَا.',
      'Yer-şehir eşleştirmeleri sayfadaki dinleme metnine göre verilmiştir.'),
  ]),
  p(98, 'Tarihî yer adlarını tamamlama', [
    q('3', 'Kelime havuzundan uygun şehir, eser ve bölge adlarını yazınız.',
      '١. مَسْجِدُ السُّلْطَانِ أَحْمَدَ فِي إِسْطَنْبُولَ. ٢. جَبَلُ نَمْرُودَ فِي أَدِيَامَانَ. ٣. مُتْحَفُ غُورِيمَ المَفْتُوحُ فِي كَابَادُوكِيَا. ٤. أَسْوَارُ دِيَارْبَكْرَ فِي دِيَارْبَكْرَ. ٥. مَسْجِدُ آيَا صُوفْيَا الكَبِيرُ فِي إِسْطَنْبُولَ.',
      'Yerler sorudaki isim havuzundan seçilir.'),
  ]),
  p(99, 'Tarihî yerlerle ilgili sorular', [
    q('4', 'Örneklerdeki gibi tarihî yer sorularını cevaplayınız.',
      '١. نَعَمْ، مَسْرَحُ أَسْبَنْدُوسَ فِي أَنْطَالْيَا. ٢. لَا، مَسْجِدُ آيَا صُوفْيَا الكَبِيرُ لَيْسَ فِي أُورْفَا، بَلْ فِي إِسْطَنْبُولَ. ٣. نَعَمْ، مَضِيقُ البُسْفُورِ فِي إِسْطَنْبُولَ. ٤. نَعَمْ، أَفْسُسُ فِي إِزْمِيرَ. ٥. لَا، جَبَلُ نَمْرُودَ لَيْسَ فِي دِيَارْبَكْرَ، بَلْ فِي أَدِيَامَانَ. ٦. نَعَمْ، بُحَيْرَةُ الأَسْمَاكِ فِي أُورْفَا.',
      'Yer adları Türkiye haritasındaki konumlarıyla cevaplanır.'),
  ]),
  p(100, 'Tarihî yapı ve şehir adları', [
    q('5', 'Tarihî eser ve yer adlarını okuyup sıralayınız.',
      'بُرْجُ العَذْرَاءِ، قَصْرُ الغَارِقِ، السُّوقُ المُسَقَّفُ، مَسْجِدُ آيَا صُوفْيَا الكَبِيرُ، قَصْرُ تَوْبْكَابِي، مَضِيقُ البُسْفُورِ، مَسْجِدُ السُّلْطَانِ أَحْمَدَ.',
      'Bunlar görsel etkinliğinde sunulan yer adlarıdır.'),
  ]),
  p(101, 'Şehirler ve tarihî eserler', [
    q('6', 'Numaralanmış tarihî eserleri şehir veya bölgesiyle eşleştiriniz.',
      'إِسْطَنْبُولُ: قَصْرُ تَوْبْكَابِي وَمَضِيقُ البُسْفُورِ. أَدِيَامَانُ: جَبَلُ نَمْرُودَ. إِزْمِيرُ: أَفْسُسُ. دِيَارْبَكْرُ: أَسْوَارُ دِيَارْبَكْرَ. كَابَادُوكِيَا: مُتْحَفُ غُورِيمَ المَفْتُوحُ.',
      'Haritadaki numaralar görsel bağlantısı gerektirir; eser-şehir eşleşmeleri sabittir.'),
  ]),
  p(102, 'İstanbul gezisi diyaloğu', [
    q('7', 'Diyalogda İstanbul gezisi için verilen planı özetleyiniz.',
      'سَيَبْقَى أَحْمَدُ وَكَرِيمٌ فِي إِسْطَنْبُولَ يَوْمًا وَاحِدًا، وَسَيَزُورَانِ مَعَالِمَ المَدِينَةِ، مِثْلَ قَصْرِ تَوْبْكَابِي وَمَضِيقِ البُسْفُورِ.',
      'Diyalogdaki gezi yeri ve tarihî eserler temel alınır.'),
  ]),
  p(103, 'Tarihî yerler hakkında cümleler', [
    q('9', 'Kelime havuzundaki yerlerle cümleleri tamamlayınız.',
      '١. أَنَا مِنْ أُورْفَا، وَفِيهَا بُحَيْرَةُ الأَسْمَاكِ. ٢. مَسْرَحُ أَسْبَنْدُوسَ فِي أَنْطَالْيَا. ٣. أَسْوَارُ دِيَارْبَكْرَ تَارِيخِيَّةٌ. ٤. مَضِيقُ البُسْفُورِ فِي إِسْطَنْبُولَ.',
      'Cümlelerdeki ipuçları şehir ve tarihî yeri belirler.'),
  ]),
  p(104, 'Şehir tanıtım posteri', [
    q('10', 'Yaşadığınız şehir için kısa bir tanıtım posteri hazırlayınız.',
      'بُرْصَةُ مَدِينَةٌ جَمِيلَةٌ فِي غَرْبِ تُرْكِيَا. فِيهَا مَسْجِدٌ تَارِيخِيٌّ وَأَسْوَاقٌ قَدِيمَةٌ وَجَبَلٌ جَمِيلٌ. أُحِبُّ مَدِينَتِي وَأَدْعُوكُمْ لِزِيَارَتِهَا.',
      'Örnek poster metni; şehir adını ve özelliklerini kendi çevrenize göre değiştiriniz.', true),
  ]),
  p(105, 'Türkiye haritası', [
    q('1', 'Haritadaki numaralara göre şehir ve tarihî eserleri yazınız.',
      'قَصْرُ تَوْبْكَابِي، بُرْجُ العَذْرَاءِ، جِسْرُ البُسْفُورِ، مَسْجِدُ السُّلْطَانِ أَحْمَدَ، مَسْجِدُ آيَا صُوفْيَا، بُرْجُ غَلَطَةَ.',
      'İstanbul haritasındaki eserler Topkapı Sarayı, Kız Kulesi, Boğaz Köprüsü, Sultan Ahmet, Ayasofya ve Galata Kulesi’dir.'),
  ]),
  p(106, 'Tarihî yerler bulmacası', [
    q('2', 'Bulmacadaki tarihî yer adlarını bulunuz.',
      'مَسْجِدُ السُّلْطَانِ أَحْمَدَ، أَسْوَارُ دِيَارْبَكْرَ، أَفْسُسُ، مَسْرَحُ أَسْبَنْدُوسَ، قَصْرُ تَوْبْكَابِي.',
      'Harf bulmacasında bulunan kelimeler tarihî eser adlarıdır.'),
  ]),
  p(107, 'Vatanımı seviyorum', [
    q('1', 'Dinleme ifadelerini harita yönleriyle eşleştiriniz.',
      'شَمَالُ تُرْكِيَا، غَرْبُ تُرْكِيَا، شَرْقُ تُرْكِيَا، جَنُوبُ تُرْكِيَا. أُحِبُّ وَطَنِي وَأُحَافِظُ عَلَى بِيئَتِي.',
      'Dört temel yön ve vatanı/çevreyi koruma ifadeleri kullanılır.'),
  ]),
  p(108, 'Şehirlerin konumları', [
    q('2', 'Haritaya göre Bartın ve diğer şehirlerin konumlarını belirtiniz.',
      '١. تَقَعُ بَارْتِين فِي شَمَالِ تُرْكِيَا. ٢. تَقَعُ بِلِجِك فِي غَرْبِ تُرْكِيَا. ٣. تَقَعُ أَغْرِي فِي شَرْقِ تُرْكِيَا. ٤. تَقَعُ مَرْسِين فِي جَنُوبِ تُرْكِيَا. ٥. تَقَعُ إِسْطَنْبُولُ فِي شَمَالِ تُرْكِيَا بِجَانِبِ بَحْرِ مَرْمَرَةَ.',
      'Yönler şehirlerin haritadaki konumlarına göre verilmiştir.'),
  ]),
  p(109, 'Şehirlerin yönlerini sorma', [
    q('3', 'Şehirleri Türkiye haritasına göre yönlerle tanımlayınız.',
      '١. تَقَعُ وَانْ فِي شَرْقِ تُرْكِيَا. ٢. تَقَعُ أَدَنَةُ فِي جَنُوبِ تُرْكِيَا. ٣. تَقَعُ جَانَاقْ قَلْعَةُ فِي غَرْبِ تُرْكِيَا. ٤. تَقَعُ أَنْطَالْيَا فِي جَنُوبِ تُرْكِيَا. ٥. تَقَعُ صَامْسُونُ فِي شَمَالِ تُرْكِيَا. ٦. تَقَعُ قَارْصُ فِي شَرْقِ تُرْكِيَا. ٧. تَقَعُ أَيْدِينُ فِي غَرْبِ تُرْكِيَا.',
      'Yönler şehir konumlarına göre kullanılır.'),
  ]),
  p(110, 'Vatan sevgisi cümleleri', [
    q('4', 'Cümleleri kelime sırasına göre oluşturunuz.',
      'أُحِبُّ وَطَنِي مِنْ شَمَالِهِ إِلَى جَنُوبِهِ وَمِنْ شَرْقِهِ إِلَى غَرْبِهِ. أُحِبُّ نَبِيَّنَا ﷺ وَأَتَّخِذُهُ قُدْوَةً لِنَفْسِي. أُحِبُّ وَطَنِي لِأَنَّهُ أَمَانَةٌ مِنْ أَجْدَادِنَا. أُحِبُّ شُهَدَاءَنَا.',
      'Cümle sıralaması anlamlı vatan sevgisi ifadeleri oluşturur.'),
  ]),
  p(111, 'Vatan ve çevre kelimeleri', [
    q('5', 'Kelime havuzundan cümleleri tamamlayınız.',
      'أُحِبُّ أَصْدِقَائِي. أُحِبُّ الحَيَوَانَاتِ. أُحِبُّ أُمِّي. أُحِبُّ مَدْرَسَتِي. أُحِبُّ بَيْتِي. أُحِبُّ عِلْمِي. أُحِبُّ الغَابَةَ. أُحِبُّ تُرْكِيَا.',
      'Tamamlama kelimeleri arkadaşlar, hayvanlar, anne, okul, ev, bilim, orman ve Türkiye’dir.'),
  ]),
  p(112, 'Çanakkale Zaferi diyaloğu', [
    q('6', 'Diyalogdaki tarihî anma ve ziyaret bilgisini yazınız.',
      'تَحْتَفِلُ شَيْمَاءُ وَعَائِلَتُهَا بِذِكْرَى النَّصْرِ فِي جَانَاقْ قَلْعَةَ فِي الثَّامِنَ عَشَرَ مِنْ آذَارَ. تَطْلُبُ مِنْ أَبِيهَا أَنْ يُسَاعِدَهَا فِي إِعْدَادِ العَرْضِ.',
      'Diyalog, 18 Mart Çanakkale Zaferi anmasını ve okul ödevini konu alır.'),
  ]),
  p(113, 'Çanakkale’yi anma etkinliği', [
    q('8', 'Görselleri inceleyip Çanakkale Savaşı’nın anılması hakkında konuşunuz.',
      'نَحْتَفِلُ بِذِكْرَى النَّصْرِ فِي جَانَاقْ قَلْعَةَ. نَزُورُ النُّصُبَ التِّذْكَارِيَّةَ وَنَتَذَكَّرُ تَضْحِيَاتِ الشُّهَدَاءِ.',
      'Sınıf içi konuşma için örnek cevap.', undefined, true),
  ]),
  p(114, 'Vatan şiiri', [
    q('9', 'Şiirin ana düşüncesini kendi cümlelerinizle açıklayınız.',
      'يَتَحَدَّثُ الشِّعْرُ عَنْ حُبِّ الوَطَنِ وَتَضْحِيَاتِ الشُّهَدَاءِ وَقِيمَةِ الحُرِّيَّةِ.',
      'Şiirin konusu kısaca vatan sevgisi, şehitlik ve özgürlüktür.'),
  ]),
  p(115, 'Sınıfta sunum hazırlama', [
    q('10', 'Vatan konulu kısa bir sunum hazırlayınız.',
      'أُحِبُّ وَطَنِي تُرْكِيَا. فِيهَا مُدُنٌ جَمِيلَةٌ وَآثَارٌ تَارِيخِيَّةٌ. أَحْتَرِمُ تَارِيخَهَا وَأُحَافِظُ عَلَى بِيئَتِهَا. أَتَمَنَّى لِوَطَنِي دَوَامَ الأَمْنِ وَالسَّلَامِ.',
      'Örnek sunumdur; kişisel anlatım olarak kullanılabilir.', true),
  ]),
  p(116, 'Haritada şehir bulma', [
    q('1', 'Haritaya göre şehirleri yönleriyle belirtiniz.',
      '١. تَقَعُ أُورْدُو فِي شَمَالِ تُرْكِيَا. ٢. تَقَعُ غَازِي عَنْتَابَ فِي جَنُوبِ تُرْكِيَا. ٣. تَقَعُ مَانِيسَا فِي غَرْبِ تُرْكِيَا. ٤. تَقَعُ إِغْدِيرُ فِي شَرْقِ تُرْكِيَا. ٥. تَقَعُ إِزْمِيرُ فِي غَرْبِ تُرْكِيَا. ٦. تَقَعُ سِينُوب فِي شَمَالِ تُرْكِيَا. ٧. تَقَعُ وَانْ فِي شَرْقِ تُرْكِيَا.',
      'Yanıtlar Türkiye haritasındaki şehir konumlarına göre verilmiştir.'),
  ]),
  p(117, 'Örnek şahsiyetler', [
    q('1', 'Dinleme listesindeki örnek şahsiyetleri yazınız.',
      'السُّلْطَانُ مُحَمَّدٌ الفَاتِحُ، صَلَاحُ الدِّينِ الأَيُّوبِيُّ، مُصْطَفَى كَمَال أَتَاتُورْك، السُّلْطَانُ عَبْدُ الحَمِيدِ الثَّانِي.',
      'Bunlar sayfadaki dinleme ve isim listesindeki tarihî kişilerdir.'),
  ]),
  p(118, 'Örnek kişilerin hayatları', [
    q('2', 'Kısa biyografi parçalarındaki doğum yeri ve yaşam bilgilerini eşleştiriniz.',
      'وُلِدَ السُّلْطَانُ مُحَمَّدٌ الفَاتِحُ فِي أَدِرْنَةَ، وَفَتَحَ إِسْطَنْبُولَ. وُلِدَ صَلَاحُ الدِّينِ الأَيُّوبِيُّ فِي العِرَاقِ، وَأَسَّسَ الدَّوْلَةَ الأَيُّوبِيَّةَ.',
      'Metin parçalarında verilen doğum yeri ve tarihî rol bilgileri özetlenmiştir.'),
  ]),
  p(119, 'Örnek şahsiyetler hakkında cümleler', [
    q('3', 'Cümleleri okuyup örnek aldığınız kişiyi açıklayınız.',
      'أَتَّخِذُ صَلَاحَ الدِّينِ الأَيُّوبِيَّ قُدْوَةً لِنَفْسِي لِأَنَّهُ كَانَ شُجَاعًا وَعَادِلًا. وَأَتَّخِذُ مُصْطَفَى كَمَال أَتَاتُورْك قُدْوَةً لِحُبِّهِ لِلْوَطَنِ.',
      'Kişisel tercih sorusu için örnek cevap.', true),
  ]),
  p(120, 'Selahaddin Eyyubi metni', [
    q('5', 'Dinleme metnine göre Selahaddin Eyyubi’nin hayatını kısaca özetleyiniz.',
      'وُلِدَ صَلَاحُ الدِّينِ الأَيُّوبِيُّ فِي العِرَاقِ. تَوَلَّى قِيَادَةَ جَيْشٍ، وَحَرَّرَ القُدْسَ، وَاشْتُهِرَ بِالشَّجَاعَةِ وَالعَدْلِ.',
      'Metin, onun doğumunu, Kudüs’ün fethini ve örnek kişiliğini vurgular.'),
  ]),
  p(121, 'Selahaddin Eyyubi’yi anlama', [
    q('6', 'Metne göre Selahaddin Eyyubi hakkındaki soruları cevaplayınız.',
      '١. هُوَ قَائِدٌ وَسُلْطَانٌ. ٢. وُلِدَ فِي العِرَاقِ. ٣. حَرَّرَ القُدْسَ. ٤. كَانَ شُجَاعًا وَعَادِلًا.',
      'Cevaplar okuma metninin ana bilgilerini verir.'),
  ]),
  p(122, 'Şahsiyet ve olay eşleştirme', [
    q('8', 'Resimleri kişilerin yaşam olaylarıyla eşleştiriniz.',
      '١. صَلَاحُ الدِّينِ الأَيُّوبِيُّ: وُلِدَ فِي قَلْعَةِ تِكْرِيتَ وَتُوُفِّيَ فِي دِمَشْقَ. ٢. مُحَمَّدٌ الفَاتِحُ: بَشَّرَ النَّبِيُّ ﷺ بِفَتْحِ القُسْطَنْطِينِيَّةِ. ٣. عَبْدُ الحَمِيدِ الثَّانِي: أَنْشَأَ المُسْتَشْفَيَاتِ وَالسِّكَكَ الحَدِيدِيَّةَ. ٤. مُصْطَفَى كَمَال أَتَاتُورْك: وُلِدَ فِي سَالُونِيكَ وَتُوُفِّيَ فِي إِسْطَنْبُولَ. ٥. مُحَمَّدٌ الفَاتِحُ: وُلِدَ فِي أَدِرْنَةَ وَتُوُفِّيَ فِي إِسْطَنْبُولَ. ٦. أَتَاتُورْك: مُؤَسِّسُ الجُمْهُورِيَّةِ التُّرْكِيَّةِ. ٧. عَبْدُ الحَمِيدِ الثَّانِي: وُلِدَ وَتُوُفِّيَ فِي إِسْطَنْبُولَ. ٨. صَلَاحُ الدِّينِ الأَيُّوبِيُّ: مُؤَسِّسُ الدَّوْلَةِ الأَيُّوبِيَّةِ.',
      'Kişi-olay eşleştirmeleri biyografilerde verilen bilgilerdir.'),
  ]),
  p(123, 'Örnek şahsiyetlerle ilgili konuşma', [
    q('9', 'Diyalogdaki kişilerin kendilerine örnek aldığı şahsiyetleri belirtiniz.',
      'تَتَّخِذُ عَائِشَةُ مُصْطَفَى كَمَال أَتَاتُورْك قُدْوَةً لِنَفْسِهَا. وَيَتَّخِذُ صَدِيقُهَا صَلَاحَ الدِّينِ الأَيُّوبِيَّ قُدْوَةً لِنَفْسِهِ.',
      'Diyalog örnek şahsiyetlerin kimler olduğunu tartışır.'),
  ]),
  p(124, 'Diyaloğu anlama', [
    q('10', 'Diyaloğa göre soruları cevaplayınız.',
      '١. تَتَّخِذُ عَائِشَةُ مُصْطَفَى كَمَال أَتَاتُورْك قُدْوَةً لِنَفْسِهَا. ٢. يَتَّخِذُ صَدِيقُهَا صَلَاحَ الدِّينِ الأَيُّوبِيَّ قُدْوَةً لِنَفْسِهِ. ٣. يَخْتَارُ كُلُّ وَاحِدٍ شَخْصِيَّةً يُعْجَبُ بِهَا.',
      'Son yanıt kişisel seçim için genel bir örnektir.'),
  ]),
  p(125, 'Örnek şahsiyetler ve katkıları', [
    q('1', 'Kişileri uygun tarihî başarı ve katkılarla eşleştiriniz.',
      '١. السُّلْطَانُ مُحَمَّدٌ الفَاتِحُ فَتَحَ إِسْطَنْبُولَ. ٢. السُّلْطَانُ عَبْدُ الحَمِيدِ الثَّانِي أَنْشَأَ خَطَّ السِّكَّةِ الحَدِيدِيَّةِ. ٣. صَلَاحُ الدِّينِ الأَيُّوبِيُّ حَرَّرَ القُدْسَ. ٤. مُصْطَفَى كَمَال أَتَاتُورْك أَسَّسَ الجُمْهُورِيَّةَ التُّرْكِيَّةَ.',
      'Kısa eşleştirmeler kişilerin bilinen tarihî katkılarıdır.'),
  ]),
  p(126, 'Cümleleri sıraya koyma', [
    q('3', 'Kelimeleri anlamlı biyografi cümleleri olacak şekilde sıralayınız.',
      'وُلِدَ السُّلْطَانُ عَبْدُ الحَمِيدِ الثَّانِي فِي إِسْطَنْبُولَ. وُلِدَ صَلَاحُ الدِّينِ الأَيُّوبِيُّ فِي العِرَاقِ. وُلِدَ السُّلْطَانُ مُحَمَّدٌ الفَاتِحُ فِي أَدِرْنَةَ.',
      'Kelime sıralaması kişi + doğum yeri cümleleri oluşturur.'),
  ]),
];
