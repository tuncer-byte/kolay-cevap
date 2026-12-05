import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';
const q = (no: string, soru: string, cevap: string, aciklama?: string, ornekCevap?: boolean): Soru =>
  ({ no, soru, cevap, aciklama, ornekCevap });
const p = (n: number, konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug: `sayfa-${n}`, sayfalar: [n], konu, guncelleme: G,
  giris: `${n}. sayfadaki Arapça etkinlikler için cevaplar ve gerektiğinde örnek yanıtlar.`,
  etkinlikler: [{ tur: 'Alıştırmalar', baslik: konu, sayfa: n, sorular }],
});

export const arapca7Tema1: CevapSayfasi[] = [
  p(10, 'Meslek adları', [
    q('1', 'Kayıttaki meslekleri görseller ve kelimelerle eşleştiriniz.',
      'حَلَّاقٌ، مُذِيعَةٌ، سَائِقَةٌ، فَلَّاحٌ، مُمَرِّضَةٌ، طَيَّارٌ، مُضِيفَةٌ، مُصَلِّحٌ، خَيَّاطٌ، جَزَّارٌ، خَبَّازٌ، نَجَّارٌ.',
      'Kelimeler sırasıyla berber, kadın spiker, kadın sürücü, çiftçi, hemşire, pilot, hostes, tamirci, terzi, kasap, fırıncı ve marangozdur.'),
  ]),
  p(11, 'Meslekleri eylemlerle eşleştirme', [
    q('2', 'Dinleme cümlelerindeki kişileri meslekleriyle eşleştiriniz.',
      '١. أَنَا سَائِقَةٌ، أَقُودُ سَيَّارَةَ أُجْرَةٍ. ٢. أَنَا مُذِيعَةٌ، أُقَدِّمُ الأَخْبَارَ. ٣. أَنَا فَلَّاحٌ، أَعْمَلُ فِي المَزْرَعَةِ. ٤. أَنَا جَزَّارٌ، أَبِيعُ اللَّحْمَ. ٥. أَنَا طَيَّارٌ، أَقُودُ الطَّائِرَةَ.',
      'Her meslek, kişinin söylediği iş eylemiyle eşleştirilir.'),
  ]),
  p(12, 'Meslek-resim eşleştirmesi', [
    q('3', 'Meslek adlarını uygun meslek görselleriyle eşleştiriniz.',
      'نَجَّارٌ — خَيَّاطٌ — خَبَّازٌ — جَزَّارٌ — طَيَّارٌ — مُذِيعَةٌ — سَائِقَةٌ — مُضِيفَةٌ — مُمَرِّضَةٌ — مُصَلِّحٌ — فَلَّاحٌ — حَلَّاقٌ.',
      'Görsel eşleştirmede işin ayırt edici aracı/ortamı kullanılır: marangoz ahşapla, terzi dikişle, fırıncı ekmekle çalışır.'),
  ]),
  p(13, 'Aile üyelerinin meslekleri', [
    q('4', 'Cümleleri uygun aile üyesi görselleriyle eşleştiriniz.',
      '١. هَذَا أَخِي، هُوَ مُهَنْدِسٌ. ٢. هَذِهِ أُمِّي، هِيَ مُمَرِّضَةٌ. ٣. هَذَا أَبِي، هُوَ فَلَّاحٌ. ٤. هَذِهِ خَالَتِي، هِيَ مُضِيفَةٌ.',
      'Örnek cümlede kız kardeşin mesleği verilmiştir; kalan eşleştirmeler cümlelerdeki eril/dişil uyumuna göre yapılır.'),
  ]),
  p(14, 'Meslek ve iş yeri/araçları', [
    q('5', 'Kelime havuzundan boşlukları tamamlayınız.',
      '١. أَنَا نَجَّارٌ، أَصْنَعُ الأَثَاثَ. ٢. أَنَا مُصَلِّحٌ، أُصْلِحُ السَّيَّارَةَ. ٣. أَنَا خَيَّاطَةٌ، أَخِيطُ المَلَابِسَ. ٤. أَنَا فَلَّاحٌ، أَعْمَلُ فِي المَزْرَعَةِ.',
      'Cümlelerde sırasıyla mobilya, araba, giysi ve çiftlik anlamı gerekir.'),
  ]),
  p(15, 'Meslekleri görsellerden bulma', [
    q('6', 'Resimlere göre kişilerin mesleklerini Arapça yazınız.',
      '١. هُوَ فَلَّاحٌ. ٢. هِيَ مُذِيعَةٌ. ٣. هُوَ خَبَّازٌ. ٤. هِيَ مُضِيفَةٌ. ٥. هُوَ جَزَّارٌ.',
      'Açıklama: Kitapta numaralanan görseller sırasıyla çiftçi, spiker, fırıncı, hostes ve kasabı gösterir.'),
  ]),
  p(16, 'Aileyi tanıtma', [
    q('7', 'Dinleme metnine göre aile bireylerinin mesleklerini yazınız.',
      'الأَبُ شُرْطِيٌّ، وَالأَخُ الكَبِيرُ مُدَرِّسُ اللُّغَةِ العَرَبِيَّةِ، وَالأَخُ الصَّغِيرُ طَيَّارٌ، وَالأُخْتُ الكَبِيرَةُ خَيَّاطَةٌ، وَالأُخْتُ الصَّغِيرَةُ طَبَّاخَةٌ.',
      'Dinleme metnindeki aile tanıtımının kısa cevabıdır.'),
    q('8', 'Kendinizi ve ailenizi tanıtınız.', 'اِسْمِي زَيْنَبُ. أَنَا طَالِبَةٌ فِي الصَّفِّ السَّابِعِ. أَبِي مُعَلِّمٌ، وَأُمِّي طَبِيبَةٌ. لِي أَخٌ وَأُخْتٌ.', 'İsim ve aile mesleklerini kendi durumunuza göre değiştiriniz.', true),
  ]),
  p(17, 'Meslek tahmin etme diyaloğu', [
    q('9', 'Diyalogdaki cevapları mesleklerle eşleştiriniz.',
      'مَنْ يُصَمِّمُ مَشْرُوعًا؟ — المُهَنْدِسُ المِعْمَارِيُّ. مَنْ يَبِيعُ اللَّحْمَ؟ — الجَزَّارُ. مَنْ يُصْلِحُ السَّيَّارَاتِ؟ — المُصَلِّحُ. مَنْ يُقَدِّمُ الأَخْبَارَ؟ — المُذِيعَةُ.',
      'Öğrencilerin verdiği meslek cevapları diyaloğun sorularına göre düzeltilmiştir.'),
  ]),
  p(18, 'Diyalog anlama', [
    q('10', 'Önceki diyaloğa göre soruları cevaplayınız.',
      '١. اللُّعْبَةُ بَسِيطَةٌ. ٢. المُهَنْدِسُ المِعْمَارِيُّ يُصَمِّمُ المَشْرُوعَ. ٣. المُذِيعَةُ تُقَدِّمُ الأَخْبَارَ. ٤. المُصَلِّحُ يُصْلِحُ السَّيَّارَاتِ. ٥. الجَزَّارُ يَبِيعُ اللَّحْمَ.',
      'Cevaplar, hemen önceki sınıf diyaloğundaki meslek tahminlerinden alınır.'),
  ]),
  p(19, 'Meslek cümleleri', [
    q('1', 'Görsellerdeki işleri uygun meslek cümleleriyle tamamlayınız.',
      'المِثَالُ: وَالِدِي مُهَنْدِسٌ مِعْمَارِيٌّ، يُصَمِّمُ مَشْرُوعًا. ١. وَالِدَتِي مُمَرِّضَةٌ، تَخْدِمُ المَرْضَى. ٢. أَخِي رَجُلُ إِطْفَاءٍ، يُطْفِئُ الحَرِيقَ. ٣. أُخْتِي مُضِيفَةٌ، تَخْدِمُ الرُّكَّابَ. ٤. أَنَا طَبِيبٌ، أَفْحَصُ المَرْضَى.',
      'Meslek adları, görsellerdeki eylemlerden çıkarılır.'),
  ]),
  p(20, 'Meslekler bulmacası', [
    q('2', 'Resimli bulmacada bulunan meslekleri yazınız.',
      'مُذِيعَةٌ، طَيَّارٌ، مُعَلِّمٌ، مُدَرِّسَةٌ، خَيَّاطٌ، جَزَّارٌ، نَجَّارٌ، خَبَّازٌ.',
      'Bulmacadaki harfler meslek adları oluşturur; tekrarlanan harfler yönergedeki gibi bir kez kullanılır.'),
  ]),
  p(21, 'Ders adları', [
    q('1', 'Dinleme kelimelerini ders adlarıyla eşleştiriniz.',
      'مُدَرِّسُ الرِّيَاضِيَّاتِ، مُدَرِّسُ الرِّيَاضَةِ، مُدَرِّسَةُ المُوسِيقَى، مُدَرِّسُ اللُّغَةِ التُّرْكِيَّةِ، مُدَرِّسُ اللُّغَةِ العَرَبِيَّةِ، مُدَرِّسُ الرَّسْمِ، مُدَرِّسُ التَّارِيخِ، مُدَرِّسُ العُلُومِ.',
      'Ders adları: matematik, beden eğitimi, müzik, Türkçe, Arapça, resim, tarih ve fen bilimleri.'),
  ]),
  p(22, 'Ders-resim eşleştirmesi', [
    q('2', 'Ders adlarını ilgili sınıf etkinliği görselleriyle eşleştiriniz.',
      'الرِّيَاضِيَّاتُ، الرِّيَاضَةُ، المُوسِيقَى، اللُّغَةُ التُّرْكِيَّةُ، اللُّغَةُ العَرَبِيَّةُ، الرَّسْمُ، التَّارِيخُ، العُلُومُ.',
      'Resimlerdeki araç/etkinliğe göre bu sekiz ders kullanılır.'),
  ]),
  p(23, 'Derslik ve öğretmen', [
    q('3', 'Kelime havuzundan uygun sınıf/yer adlarını yazınız.',
      '١. مُدَرِّسُ العُلُومِ فِي المُخْتَبَرِ. ٢. مُدَرِّسُ التَّارِيخِ فِي الصَّفِّ. ٣. مُدَرِّسُ اللُّغَةِ العَرَبِيَّةِ فِي مُخْتَبَرِ اللُّغَةِ. ٤. مُدَرِّسُ الرِّيَاضَةِ فِي صَالَةِ الرِّيَاضَةِ.',
      'Fen laboratuvara, tarih sınıfa ve Arapça dil laboratuvarına gider.'),
  ]),
  p(24, 'Sevilen dersleri açıklama', [
    q('4', 'Cümleleri okuyup ders tercihi ile nedenini eşleştiriniz.',
      'أُحِبُّ الرِّيَاضِيَّاتِ لِأَنَّنِي أَتَعَلَّمُ الحِسَابَ. أُحِبُّ المُوسِيقَى لِأَنَّنِي أَتَعَلَّمُ الأَغَانِيَ المُخْتَلِفَةَ. أُحِبُّ العُلُومَ لِأَنَّنِي أُجْرِي تَجَارِبَ عِلْمِيَّةً. أُحِبُّ اللُّغَةَ العَرَبِيَّةَ لِأَنَّنِي أَتَعَلَّمُ المُحَادَثَةَ. أُحِبُّ الرِّيَاضَةَ لِأَنَّنِي أَتَعَلَّمُ أَلْعَابًا مُخْتَلِفَةً. أُحِبُّ الرَّسْمَ لِأَنَّنِي أَتَعَلَّمُ كَيْفَ أَرْسُمُ. أُحِبُّ التَّارِيخَ لِأَنَّنِي أَتَعَلَّمُ تَارِيخَنَا الجَمِيلَ. أُحِبُّ اللُّغَةَ التُّرْكِيَّةَ لِأَنَّنِي أَتَعَلَّمُ قَوَاعِدَهَا.',
      'Her cümlede ders ve bu dersi sevme nedeni birlikte verilmiştir.'),
  ]),
  p(25, 'Okul dersleri hakkında soru-cevap', [
    q('5', 'Resimlere göre hangi dersi okuduklarını yazınız.',
      '١. نَدْرُسُ اللُّغَةَ التُّرْكِيَّةَ. ٢. نَدْرُسُ التَّارِيخَ. ٣. نَدْرُسُ العُلُومَ. ٤. نَدْرُسُ اللُّغَةَ العَرَبِيَّةَ. ٥. نَدْرُسُ الرَّسْمَ.',
      'Sınıf, tarih, laboratuvar, Arapça ve resim görselleri sırasıyla kullanılır.'),
  ]),
  p(26, 'Öğretmenleri tanıtma', [
    q('6', 'Diyalogdaki öğretmenlerin derslerini ve özelliklerini özetleyiniz.',
      'سَلْمَى: مُدَرِّسَةُ العَرَبِيَّةِ نَشِيطَةٌ وَمُسْتَعِدَّةٌ دَائِمًا، وَيَتَعَلَّمُونَ المُحَادَثَةَ. مُرَادٌ: مُدَرِّسُ التُّرْكِيَّةِ ظَرِيفٌ وَيُعَلِّمُ القَوَاعِدَ. لَيْلَى: مُدَرِّسَةُ الرَّسْمِ طَيِّبَةٌ وَتُعَلِّمُ الرَّسْمَ. أَحْمَدُ: مُدَرِّسُ الرِّيَاضِيَّاتِ مُخْلِصٌ، وَيَتَعَلَّمُونَ الحِسَابَ. لَطِيفَةُ: مُدَرِّسُ المُوسِيقَى طَيِّبٌ وَيُعَلِّمُ أَغَانِيَ مُخْتَلِفَةً. أَنِيسٌ: مُدَرِّسُ العُلُومِ طَيِّبٌ وَدَرْسُهُ جَمِيلٌ. مَرَالُ: مُدَرِّسُ التَّارِيخِ مُخْلِصٌ وَيَتَعَلَّمُونَ التَّارِيخَ.',
      'Diyalogdaki öğretmenlerin özellikleri ve öğrenilen içerik kısaca özetlenmiştir.'),
  ]),
  p(27, 'Diyaloğu anlama ve cümle tamamlama', [
    q('7', 'Diyaloğa göre soruları cevaplayınız.',
      '١. يَتَعَلَّمُ الطُّلَّابُ أَغَانِيَ مُخْتَلِفَةً فِي دَرْسِ المُوسِيقَى. ٢. يَتَعَلَّمُ الطُّلَّابُ الحِسَابَ فِي دَرْسِ الرِّيَاضِيَّاتِ. ٣. يَتَعَلَّمُ الطُّلَّابُ التَّارِيخَ فِي دَرْسِ التَّارِيخِ. ٤. يَتَعَلَّمُ الطُّلَّابُ قَوَاعِدَ اللُّغَةِ التُّرْكِيَّةِ فِي دَرْسِهَا.',
      'Yanıtlar diyalogdaki ders ve öğrenme içeriğine dayanır.'),
    q('8', 'Verilen sözleri uygun cümlelerde kullanınız.',
      '١. مَنْ عَلَّمَنِي حَرْفًا صِرْتُ لَهُ عَبْدًا. ٢. اُطْلُبُوا العِلْمَ مِنَ المَهْدِ إِلَى اللَّحْدِ. ٣. المُسْلِمُ يَتَوَكَّلُ عَلَى اللهِ. ٤. الطَّالِبُ يَحْتَرِمُ المُدَرِّسَ. ٥. الطَّالِبُ عَازِمٌ عَلَى النَّجَاحِ.',
      'Öğrenme, öğretmene saygı ve başarı hakkındaki beş cümle tamamlanır.'),
  ]),
  p(28, 'Cümleleri okuyup tamamlama', [
    q('9', 'Cümleleri verilen bağlama uygun biçimde cevaplayınız.',
      '١. أَنَا وَأَخِي سَنَذْهَبُ إِلَى مَعْرِضِ الكُتُبِ فِي مَسْعُودِيَّةَ. ٢. لَا أَعْرِفُ مَاذَا سَأَفْعَلُ فِي العُطْلَةِ. ٣. أُحِبُّ مَادَّةَ الرِّيَاضَةِ أَكْثَرَ مِنَ الرَّسْمِ. ٤. سَأُصْبِحُ مُدَرِّسًا أَوْ ضَابِطًا فِي المُسْتَقْبَلِ. ٥. أَنَا آسِفٌ جِدًّا لِأَنَّنِي تَأَخَّرْتُ عَنِ الدَّرْسِ. ٦. أَنْتَ طَالِبٌ مُجْتَهِدٌ فِي دُرُوسِكَ يَا سَالِمُ. ٧. أَنَا آسِفٌ يَا أُسْتَاذِي، نَسِيتُ كِتَابِي فِي المَنْزِلِ.',
      'Bu alıştırmadaki cümleler bağlam içinde örnek olarak tamamlanmıştır.', undefined, true),
  ]),
  p(29, 'Ders adları bulmacası', [
    q('1', 'Resimli bulmacada saklı ders adlarını bulunuz.',
      'اللُّغَةُ العَرَبِيَّةُ، اللُّغَةُ التُّرْكِيَّةُ، الرِّيَاضِيَّاتُ، الرِّيَاضَةُ، المُوسِيقَى، الرَّسْمُ، العُلُومُ، التَّارِيخُ.',
      'Bulmacada tema boyunca kullanılan ders adları aranır.'),
  ]),
  p(30, 'Dersliklere uygun öğretmenler', [
    q('2', 'Kelime kutusuna göre cümleleri tamamlayınız.',
      '١. مُدَرِّسُ الرَّسْمِ فِي الصَّفِّ. ٢. مُدَرِّسُ اللُّغَةِ التُّرْكِيَّةِ فِي الصَّفِّ. ٣. مُدَرِّسُ العُلُومِ فِي المُخْتَبَرِ. ٤. مُدَرِّسَةُ الرِّيَاضَةِ فِي صَالَةِ الرِّيَاضَةِ. ٥. مُدَرِّسُ التَّارِيخِ فِي الصَّفِّ.',
      'Örnek cümlede resim öğretmeni verilmiştir; kalanlar ders ve yer uyumuna göre yerleştirilir.'),
  ]),
  p(31, 'Meslek hayalleri', [
    q('1', 'Dinleme kelimelerini gelecek meslekleriyle eşleştiriniz.',
      'طَبِيبٌ نَفْسِيٌّ، قَاضٍ، ضَابِطٌ، صَيْدَلَانِيٌّ، مُحَاسِبٌ، مُحَامِيَةٌ، طَبِيبَةُ أَسْنَانٍ، صَحَفِيٌّ، شُرْطِيَّةٌ.',
      'Bunlar ünitede kullanılan gelecek meslekleri ve uzmanlık alanlarıdır.'),
  ]),
  p(32, 'Meslek ve görev eşleştirmesi', [
    q('2', 'Meslek cümlelerini yapılan işle eşleştiriniz.',
      'أَنَا صَحَفِيٌّ، أَنْشُرُ الأَخْبَارَ. أَنَا طَبِيبَةُ أَسْنَانٍ، أُعَالِجُ الأَسْنَانَ. أَنَا طَبِيبَةٌ نَفْسِيَّةٌ، أُسَاعِدُ المَرْضَى نَفْسِيًّا. أَنَا مُحَامِيَةٌ، أُدَافِعُ عَنِ المُتَّهَمِينَ. أَنَا صَيْدَلَانِيَّةٌ، أُجَهِّزُ الأَدْوِيَةَ وَأَبِيعُهَا. أَنَا مُحَاسِبٌ، أُنَظِّمُ الدَّفَاتِرَ الحِسَابِيَّةَ. أَنَا شُرْطِيٌّ، أُحَافِظُ عَلَى المُوَاطِنِينَ. أَنَا ضَابِطٌ، أَحْمِي الوَطَنَ. أَنَا قَاضٍ، أَحْكُمُ حَسَبَ القَوَانِينِ.',
      'Mesleklerle sorumlulukları eşleştiren cümlelerdir.'),
  ]),
  p(33, 'Meslek-resim eşleştirmesi', [
    q('3', 'Meslek kelimelerini ilgili görsellerle eşleştiriniz.',
      'ضَابِطٌ، قَاضٍ، طَبِيبَةُ أَسْنَانٍ، صَيْدَلَانِيَّةٌ، طَبِيبَةٌ نَفْسِيَّةٌ، صَحَفِيٌّ، شُرْطِيَّةٌ، مُحَامٍ، مُحَاسِبٌ.',
      'Meslek adları cinsiyet ve görevine göre eşleştirilir.'),
  ]),
  p(34, 'Gelecekteki meslekler', [
    q('4', 'Cümleleri gelecek meslek görselleriyle eşleştiriniz.',
      'مِثَالٌ: سَأَكُونُ طَبِيبًا فِي المُسْتَقْبَلِ. ١. سَأَكُونُ طَبِيبَ أَسْنَانٍ. ٢. سَأَكُونُ صَحَفِيًّا. ٣. سَأَكُونُ مُحَامِيًا. ٤. سَأَكُونُ قَاضِيًا. ٥. سَأَكُونُ صَيْدَلَانِيًّا. ٦. سَأَكُونُ مُحَاسِبًا.',
      'Görseller örnek doktorun ardından diş hekimi, gazeteci, avukat, hâkim, eczacı ve muhasebeciyi gösterir.'),
  ]),
  p(35, 'Gelecekte ne olacaksın?', [
    q('5', 'Görsellere göre kişilerin gelecekteki mesleklerini söyleyiniz.',
      '١. سَتُصْبِحُ لَيْلَى صَيْدَلَانِيَّةً. ٢. سَيُصْبِحُ أَحْمَدُ مُهَنْدِسًا مِعْمَارِيًّا. ٣. سَيُصْبِحُ سَامِي طَيَّارًا. ٤. سَيُصْبِحُ كَرِيمٌ قَاضِيًا. ٥. سَتُصْبِحُ زَيْنَبُ طَبِيبَةَ أَسْنَانٍ.',
      'Görsel sırası eczacı, mimar, pilot, hâkim ve diş hekimidir.'),
  ]),
  p(36, 'Gelecek meslekleriyle ilgili diyalog', [
    q('6', 'Diyaloğa göre kişilerin hedef mesleklerini yazınız.',
      'كَمَالٌ سَيُصْبِحُ طَبِيبًا نَفْسِيًّا، مَلِكَةُ سَتُصْبِحُ قَاضِيَةً، مَرْيَمُ سَتُصْبِحُ مُحَامِيَةً، نُورٌ سَتُصْبِحُ طَبِيبَةَ أَسْنَانٍ، سَعْدِي سَيُصْبِحُ طَيَّارًا.',
      'Diyalog metnindeki yanıtlar doğrudan aktarılır.'),
    q('7', 'Diyalogdaki cevaplara göre soruları yazınız.',
      '١. سَيُصْبِحُ كَمَالٌ طَبِيبًا نَفْسِيًّا. ٢. سَتُصْبِحُ مَلِكَةُ قَاضِيَةً. ٣. سَتُصْبِحُ مَرْيَمُ مُحَامِيَةً. ٤. سَتُصْبِحُ نُورُ طَبِيبَةَ أَسْنَانٍ. ٥. سَيُصْبِحُ سَعْدِي طَيَّارًا.',
      'Soru-cevap bölümüdür.'),
  ]),
  p(37, 'Meslek seçme nedenleri', [
    q('8', 'Kelime havuzundan meslek seçme nedenlerini tamamlayınız.',
      '١. يُرِيدُ سَامِي أَنْ يَكُونَ شُرْطِيًّا لِأَنَّهُ يُحَافِظُ عَلَى المُوَاطِنِينَ. ٢. تُرِيدُ نُورُ أَنْ تَكُونَ قَاضِيَةً لِأَنَّهَا تَحْكُمُ حَسَبَ القَوَانِينِ. ٣. تُرِيدُ نُورْجَانُ أَنْ تَكُونَ طَبِيبَةً نَفْسِيَّةً لِأَنَّهَا تُسَاعِدُ المَرْضَى.',
      'Yanıtlar kelime havuzundaki görev ifadeleriyle tamamlanır.'),
  ]),
  p(38, 'Meslekler ve nedenler', [
    q('1', 'Görsellere göre kişilerin meslek hedeflerini yazınız.',
      '١. سَتُصْبِحُ عَائِشَةُ مُحَامِيَةً. ٢. سَتُصْبِحُ نُورُ قَاضِيَةً. ٣. سَتُصْبِحُ خَدِيجَةُ طَبِيبَةَ أَسْنَانٍ.',
      'Bu bölümde meslek görsellerine göre gelecek zaman kullanılır.'),
    q('2', 'Meslek seçme nedenlerini verilen eylemlerle tamamlayınız.',
      '١. تُرِيدُ نُورٌ أَنْ تَكُونَ طَيَّارَةً لِأَنَّهَا تُرِيدُ أَنْ تُسَافِرَ إِلَى البِلَادِ المُخْتَلِفَةِ. ٢. تُرِيدُ نُورُ أَنْ تَكُونَ طَبِيبَةً لِأَنَّهَا تُرِيدُ أَنْ تَفْحَصَ المَرْضَى. ٣. يُرِيدُ أَحْمَدُ أَنْ يَكُونَ صَحَفِيًّا لِأَنَّهُ يُرِيدُ أَنْ يَنْشُرَ الأَخْبَارَ.',
      'Fiil ve meslekler kelime havuzuna göre eşleştirilir.'),
  ]),
  p(39, 'Ünite kelimeleri bulmacası', [
    q('3', 'Bulmacada gizlenen meslek adlarını bulunuz.',
      'شُرْطِيٌّ، قَاضٍ، طَبِيبٌ، مُحَامٍ، صَحَفِيٌّ، صَيْدَلَانِيٌّ، مُحَاسِبٌ، طَيَّارٌ.',
      'Bulmaca kelimeleri meslekler ünitesindeki kelime dağarcığından seçilir.'),
  ]),
];
