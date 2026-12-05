import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';
const q = (no: string, soru: string, cevap: string, aciklama?: string, ornekCevap?: boolean): Soru =>
  ({ no, soru, cevap, aciklama, ornekCevap });
const p = (n: number, konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug: `sayfa-${n}`, sayfalar: [n], konu, guncelleme: G,
  giris: `${n}. sayfadaki alışveriş ve Arapça kelime etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Alıştırmalar', baslik: konu, sayfa: n, sorular }],
});

export const arapca7Tema2: CevapSayfasi[] = [
  p(41, 'Bakkal ve alışveriş listesi', [
    q('1', 'Dinleme kelimelerini ürün görselleriyle eşleştiriniz.',
      'عُلْبَةُ شَايٍ، عُلْبَتَانِ مِنَ التُّونَةِ، حَلِيبٌ، خُبْزٌ، جُبْنٌ، بَيْضَةٌ، بِسْكُوِيتٌ.',
      'Kelimeler alışveriş sepetindeki ürünlerdir: çay, ton balığı, süt, ekmek, peynir, yumurta ve bisküvi.'),
  ]),
  p(42, 'Alışveriş listesini anlama', [
    q('2', 'Alışveriş listesindeki ürün ve miktarları cevaplayınız.',
      '١. فِي القَائِمَةِ عُلْبَةُ شَايٍ، وَعُلْبَتَانِ مِنَ الحَلِيبِ، وَخُبْزٌ، وَجُبْنٌ، وَبَيْضٌ، وَبِسْكُوِيتٌ. ٢. تُوجَدُ عُلْبَةُ شَايٍ وَعُلْبَتَانِ مِنَ الحَلِيبِ. ٣. أَحْتَاجُ إِلَى اثْنَتَيْ عَشْرَةَ بَيْضَةً. ٤. أُرِيدُ عُلْبَةً مِنَ البِسْكُوِيتِ. ٥. سِعْرُ الجُبْنِ غَيْرُ مَذْكُورٍ فِي نَصِّ الكِتَابِ. ٦. المَجْمُوعُ تِسْعَ عَشْرَةَ لِيرَةً تُرْكِيَّةً.',
      'AUDIO’ya bağlı fiyat bilgisi kaynak PDF’de yazılı olmadığından sabit fiyat verilemiyor; toplam tutar metinde 19 TL.'),
  ]),
  p(43, 'Bakkal diyaloğu', [
    q('3', 'Diyalogda alışveriş yapan kişinin istediği ürünleri belirtiniz.',
      'تَشْتَرِي وَرْدَةُ عُلْبَةَ شَايٍ، وَعُلْبَتَيْنِ مِنَ الحَلِيبِ، وَاثْنَتَيْ عَشْرَةَ بَيْضَةً، وَخُبْزًا وَجُبْنًا وَبِسْكُوِيتًا.',
      'Ürünler alışveriş listesinden sorulup diyalog içinde kontrol edilir.'),
  ]),
  p(44, 'Bakkal diyaloğunu anlama', [
    q('4', 'Diyaloğa göre soruları cevaplayınız.',
      '١. وَرْدَةُ فِي البَقَّالَةِ. ٢. أُمُّ وَرْدَةَ بِحَاجَةٍ إِلَى بَعْضِ الأَشْيَاءِ. ٣. تُرِيدُ وَرْدَةُ أَنْ تَشْتَرِيَ عُلْبَةَ بِسْكُوِيتٍ لِنَفْسِهَا. ٤. المَجْمُوعُ تِسْعَ عَشْرَةَ لِيرَةً تُرْكِيَّةً.',
      'Diyalogda yer, annenin isteği, Warda’nın kendisi için alacağı ürün ve toplam tutar sorulur.'),
    q('5', 'Diyalog cümlelerinin sonuna soru işareti ya da nokta koyunuz.',
      'المِثَالُ: أَلَا تُرِيدِينَ شَيْئًا لِنَفْسِكِ؟ ١. أَنَا أُرِيدُ عُلْبَةً مِنَ البِسْكُوِيتِ. ٢. هَلْ تُرِيدِينَ شَيْئًا آخَرَ؟ ٣. لَا، شُكْرًا. كَمِ المَجْمُوعُ؟',
      'İstek cümlesi nokta; soru cümleleri soru işaretiyle biter.'),
  ]),
  p(45, 'Ürün var mı? Alışveriş cümleleri', [
    q('6', 'Görsellere göre evet/hayır cevapları veriniz.',
      'المِثَالُ: نَعَمْ، عِنْدَهُ خُبْزٌ. وَالمِثَالُ الآخَرُ: لَا، لَيْسَ عِنْدَهُ بِسْكُوِيتٌ. ١. نَعَمْ، عِنْدَهُ بَيْضٌ. ٢. لَا، لَيْسَ عِنْدَهُ قَهْوَةٌ.',
      'Örneklerde ekmek için evet, bisküvi için hayır; sorularda yumurta için evet, kahve için hayır denir.'),
    q('7', 'Parantezdeki ifadeleri kullanarak anlamlı alışveriş cümleleri kurunuz.',
      'المِثَالُ: أَنَا بِحَاجَةٍ إِلَى عُلْبَةٍ مِنَ الشَّايِ. ١. أَنَا بِحَاجَةٍ إِلَى كِيلُوغْرَامٍ مِنَ الجُبْنِ. ٢. أَشْتَرِي الجُبْنَ بِخَمْسَ عَشْرَةَ لِيرَةً. ٣. مَعِي قَائِمَةُ اللَّوَازِمِ. ٤. أَنَا بِحَاجَةٍ إِلَى عُلْبَةٍ مِنَ الحَلِيبِ.',
      'Cümleler parantezlerde verilen peynir miktarı, 15 TL, alışveriş listesi ve süt kutusunu kullanır.'),
  ]),
  p(46, 'Sayılar 1-20', [
    q('8', 'Arapça sayıların rakam karşılıklarını yazınız.',
      'وَاحِدٌ ١، اِثْنَانِ ٢، ثَلَاثَةٌ ٣، أَرْبَعَةٌ ٤، خَمْسَةٌ ٥، سِتَّةٌ ٦، سَبْعَةٌ ٧، ثَمَانِيَةٌ ٨، تِسْعَةٌ ٩، عَشَرَةٌ ١٠، أَحَدَ عَشَرَ ١١، اِثْنَا عَشَرَ ١٢، ثَلَاثَةَ عَشَرَ ١٣، أَرْبَعَةَ عَشَرَ ١٤، خَمْسَةَ عَشَرَ ١٥، سِتَّةَ عَشَرَ ١٦، سَبْعَةَ عَشَرَ ١٧، ثَمَانِيَةَ عَشَرَ ١٨، تِسْعَةَ عَشَرَ ١٩، عِشْرُونَ ٢٠.',
      'Sayı adları 1’den 20’ye sıralanmıştır.'),
  ]),
  p(47, 'Sayıları yazıyla yazma', [
    q('9', 'Parantezdeki sayıları Arapça yazıyla belirtiniz.',
      'المِثَالُ: أَحَدَ عَشَرَ. ١. تِسْعَةَ عَشَرَ. ٢. اِثْنَا عَشَرَ. ٣. أَرْبَعَةَ عَشَرَ. ٤. سِتَّةَ عَشَرَ. ٥. سَبْعَةَ عَشَرَ. ٦. ثَلَاثَةَ عَشَرَ.',
      'Rakam ile kelime biçimleri eşleştirilir.'),
  ]),
  p(48, 'Tekil, ikil ve çoğul', [
    q('10', 'Sayı ve isimleri tekil-ikil-çoğul biçimleriyle eşleştiriniz.',
      '١: مُدَرِّسٌ وَاحِدٌ، طَالِبٌ وَاحِدٌ، مُدَرِّسَةٌ وَاحِدَةٌ، مَدْرَسَةٌ وَاحِدَةٌ. ٢: مُدَرِّسَانِ اثْنَانِ، طَالِبَانِ اثْنَانِ، مُدَرِّسَتَانِ اثْنَتَانِ، مَدْرَسَتَانِ اثْنَتَانِ. ٣: ثَلَاثَةُ مُدَرِّسِينَ. ٥: خَمْسُ مُدَرِّسَاتٍ. ٦: سِتَّةُ طُلَّابٍ. ٧: سَبْعُ مَدَارِسَ. ١١: أَحَدَ عَشَرَ مُدَرِّسًا، إِحْدَى عَشْرَةَ مُدَرِّسَةً. ١٢: اِثْنَا عَشَرَ طَالِبًا، اِثْنَتَا عَشْرَةَ مُدَرِّسَةً. ١٤: أَرْبَعَ عَشْرَةَ مُدَرِّسَةً. ١٦: سِتَّ عَشْرَةَ مُدَرِّسَةً. ١٧: سَبْعَةَ عَشَرَ طَالِبًا. ١٨: ثَمَانِيَ عَشْرَةَ مُدَرِّسَةً.',
      'İsimlerin ikil yapısı ـانِ ile, çoğulları ise uygun çoğul biçimleriyle kurulur.'),
  ]),
  p(49, 'Bakkal alışverişi alıştırmaları', [
    q('1', 'Müşteri ile ürünleri eşleştirip kelime havuzuyla cümleleri tamamlayınız.',
      'اَلْمُشْتَرِي الجَدِيدُ: عُلْبَةُ شَايٍ، عُلْبَتَا حَلِيبٍ، خُبْزٌ وَاحِدٌ، جُبْنٌ، بَيْضٌ، زَيْتُونٌ، قَهْوَةٌ، بِسْكُوِيتٌ.',
      'Görsel eşleştirme dışında havuzdaki ürünlerin tamamı alışveriş sözcükleridir.'),
    q('2', 'Kısa bir alışveriş diyaloğu yazınız.', 'أُرِيدُ خُبْزًا وَجُبْنًا وَعُلْبَةَ شَايٍ، مِنْ فَضْلِكَ. — تَفَضَّلْ. — كَمِ الثَّمَنُ؟ — عَشَرَةُ لِيرَاتٍ.', 'Örnek cevap: ürünleri ve fiyatı kendi seçiminize göre değiştirebilirsiniz.', true),
  ]),
  p(50, 'Kırtasiye kelimeleri', [
    q('1', 'Dinleme kelimelerini kırtasiye görselleriyle eşleştiriniz.',
      'مِبْرَاةٌ، مِسْطَرَةٌ، مِمْحَاةٌ، مِقْلَمَةٌ، أَقْلَامُ تَلْوِينٍ، أَقْلَامُ تَلْوِينٍ جَافَّةٌ، مِقْلَمَةٌ شَمْعِيَّةٌ، كَرْتُونٌ، مِقَصٌّ، لَاصِقٌ.',
      'Kelimeler kalemtıraş, cetvel, silgi, kalem kutusu, boya kalemleri, kuru boya, mum boya, karton, makas ve yapıştırıcıdır.'),
  ]),
  p(51, 'Kırtasiye ihtiyaçları', [
    q('2', 'Cümlelerde istenen kırtasiye malzemelerini belirtiniz.',
      '١. أَحْتَاجُ إِلَى كَرْتُونٍ وَمِبْرَاةٍ. ٢. أُفَضِّلُ أَقْلَامَ التَّلْوِينِ الجَافَّةَ. ٣. أُرِيدُ مِقَصًّا وَمِسْطَرَةً. ٤. أُرِيدُ هَذِهِ المِمْحَاةَ وَالمِبْرَاةَ.',
      'Malzeme adları cümlelerin gerektirdiği hâlde kullanılır.'),
  ]),
  p(52, 'Kırtasiye diyaloğu', [
    q('3', 'Diyalogdaki alışverişi ve istenen eşyaları özetleyiniz.',
      'يَطْلُبُ عَلِيٌّ كَرْتُونًا وَمِبْرَاةً وَمِمْحَاةً وَأَقْلَامَ تَلْوِينٍ. وَيَسْأَلُ أُمَّهُ عَنْ قَلَمِ التَّلْوِينِ الجَافِّ وَالمِقَصِّ وَالمِسْطَرَةِ.',
      'Diyalog, Ali ile annesinin kırtasiye alışverişini anlatır.'),
  ]),
  p(53, 'Kırtasiye diyaloğunu anlama', [
    q('4', 'Diyaloğa göre soruları cevaplayınız.',
      '١. الحِوَارُ بَيْنَ عَلِيٍّ وَأُمِّهِ. ٢. عَلِيٌّ فِي مَتْجَرِ القِرْطَاسِيَّةِ. ٣. يُرِيدُ عَلِيٌّ كَرْتُونًا وَمِبْرَاةً وَمِمْحَاةً وَأَقْلَامَ تَلْوِينٍ. ٤. تُفَضِّلُ أُمُّهُ أَقْلَامَ التَّلْوِينِ الشَّمْعِيَّةَ. ٥. يَشْتَرِي عَلِيٌّ مَا يَحْتَاجُ إِلَيْهِ.',
      'Soru yanıtları konuşmadaki istek ve tercihleri izler.'),
  ]),
  p(54, 'Kırtasiye eşyaları', [
    q('6', 'Dinleme kelimelerini resimlerin altına yazınız.',
      'مِقْلَمَةٌ، مِمْحَاةٌ، مِسْطَرَةٌ، مِقَصٌّ، مِبْرَاةٌ، أَقْلَامُ تَلْوِينٍ، كَرْتُونٌ، لَاصِقٌ.',
      'Görseller, ünitenin temel kırtasiye kelimelerini gösterir.'),
  ]),
  p(55, 'Tercih ve fiyat sorma', [
    q('7', 'Diyalog parçalarını uygun sorularla eşleştiriniz.',
      'أُفَضِّلُ قَلَمَ التَّلْوِينِ الشَّمْعِيَّ. أُرِيدُ مِسْطَرَةً وَمِمْحَاةً. بِخَمْسَ عَشْرَةَ لِيرَةً تُرْكِيَّةً. أُفَضِّلُ المِقَصَّ. أُغْلِقُ الهَاتِفَ الآنَ.',
      'Tercih, satın alma, fiyat ve şu an yapılan eylem kalıpları örneklenmiştir.'),
  ]),
  p(56, 'Kırtasiye alıştırmaları', [
    q('1', 'Verilen kelimeleri doğru sıraya koyarak cümleler kurunuz.',
      '١. أُفَضِّلُ المِسْطَرَةَ عَلَى المِقَلَّةِ. ٢. أُرِيدُ مِبْرَاةً وَمِمْحَاةً. ٣. أُفَضِّلُ أَقْلَامَ التَّلْوِينِ الشَّمْعِيَّةَ.',
      'Kelimeler tercih ve isteme kalıplarıyla düzenlenir.'),
  ]),
  p(57, 'Kırtasiye görselleri', [
    q('2', 'Görsellerdeki eşyaların adlarını yazınız.',
      'أَقْلَامُ التَّلْوِينِ الشَّمْعِيَّةُ، مِقْلَمَةٌ، مِسْطَرَةٌ، مِمْحَاةٌ، مِبْرَاةٌ، مِقَصٌّ، كَرْتُونٌ، لَاصِقٌ.',
      'Görsellerden tanınan kırtasiye araçları listelenmiştir.'),
  ]),
  p(58, 'Pazar ürünleri', [
    q('1', 'Dinleme kelimelerini pazar ürünleriyle eşleştiriniz.',
      'طَمَاطِمُ، بَصَلٌ، ثُومٌ، بَاذِنْجَانٌ، خِيَارٌ، مَشْمَشٌ، زَوْنٌ، زَيْتُونٌ، بَذْرُ دَوَّارِ الشَّمْسِ، لَوْزٌ، فِسْتُقٌ.',
      'Kitaptaki kelime havuzu sebze, meyve ve kuruyemiş adlarını içerir.'),
  ]),
  p(59, 'Pazar alışverişi', [
    q('2', 'Cümlelere göre hangi sebze ve meyveler isteniyor?', 'أَنَا بِحَاجَةٍ إِلَى الطَّمَاطِمِ وَالبَاذِنْجَانِ. أُرِيدُ بَصَلًا وَثُومًا. أُرِيدُ مِئَةَ غِرَامٍ مِنَ المَشْمَشِ وَالبُرْتُقَالِ.', 'Cümleler alışveriş isteği, fiyat ve miktar kalıplarını kullanır.'),
  ]),
  p(60, 'Pazarda müşteri-satıcı diyaloğu', [
    q('3', 'Kelime kutusunu kullanarak müşteri ve satıcı diyaloğu oluşturunuz.',
      'أُرِيدُ كِيلُوغْرَامًا مِنَ الطَّمَاطِمِ، مِنْ فَضْلِكَ. — تَفَضَّلْ. — كَمِ السِّعْرُ؟ — بِعَشَرَةِ لِيرَاتٍ. — شُكْرًا.',
      'Bu açık uçlu konuşma için örnek alışveriş cevabıdır.', undefined, true),
  ]),
  p(61, 'Pazar diyaloğunu anlama', [
    q('4', 'Önceki pazar konuşmasına göre sorular yazıp cevaplayınız.',
      '١. نَعَمْ، عِنْدِي طَمَاطِمُ. ٢. عِنْدِي بَصَلٌ وَثُومٌ. ٣. أُرِيدُ كِيلُوغْرَامًا مِنَ المَشْمَشِ. ٤. ثَمَنُهُ عَشَرَةُ لِيرَاتٍ.',
      'Cevaplarda satıcının malı olup olmadığı, istenen miktar ve fiyat belirtilir.'),
    q('5', 'Parantezdeki ürün adlarıyla örnek pazar soruları oluşturunuz.',
      '١. كَمْ سِعْرُ كِيلُوغْرَامٍ مِنَ البُرْتُقَالِ؟ ٢. كَمْ كِيلُوغْرَامًا تُرِيدُ مِنَ المَشْمَشِ؟ ٣. هَلْ عِنْدَكَ كِيلُوغْرَامٌ مِنَ التُّفَّاحِ؟ ٤. كَمْ سِعْرُ كِيلُوغْرَامٍ مِنَ البَصَلِ؟',
      'Her soruda verilen meyve/sebze adı uygun alışveriş kalıbında kullanılır.'),
  ]),
  p(62, 'Sebze-meyve isimleri', [
    q('6', 'Kelime ve görselleri eşleştirip adlarını yazınız.',
      'بَذْرُ دَوَّارِ الشَّمْسِ، لَوْزٌ، مَشْمَشٌ، طَمَاطِمُ، بَصَلٌ، ثُومٌ، خِيَارٌ، زَيْتُونٌ.',
      'Ürün adları pazar kelime dağarcığındandır.'),
  ]),
  p(63, 'Ağırlık ve fiyat', [
    q('7', 'Resimlerdeki ürün ve miktarlara göre soruları cevaplayınız.',
      '١. يُرِيدُ عَلِيٌّ ثَلَاثَةَ كِيلُوغْرَامَاتٍ مِنَ المَشْمَشِ. ٢. سِعْرُ البَقْدُونِ اثْنَتَا عَشْرَةَ لِيرَةً، وَسِعْرُ الخَسِّ سَبْعُ لِيرَاتٍ. ٣. لَا، لَيْسَ عِنْدَ البَائِعِ مَوْزٌ. ٤. عَلَى المِيزَانِ أَرْبَعَةُ كِيلُوغْرَامَاتٍ مِنَ التُّفَّاحِ.',
      'Miktar, ürün fiyatları ve terazideki değer görsellerden okunur.'),
    q('8', 'Ayetin verdiği ölçü ve tartı mesajını arkadaşlarınızla konuşunuz.',
      'يَنْبَغِي أَنْ نَسْتَخْدِمَ المِيزَانَ بِأَمَانَةٍ، وَأَلَّا نَغُشَّ فِي البَيْعِ وَالشِّرَاءِ.',
      'Örnek cevap: alışverişte ölçü ve tartıda dürüst olmak gerekir.', true),
  ]),
  p(64, 'Alışverişte ölçü ve dürüstlük', [
    q('1', 'Cümleleri uygun kelimelerle tamamlayınız.',
      '١. هَلْ تَزِنُ لِي؟ ٢. اللهُ لَا يُحِبُّ الكَاذِبِينَ. ٣. هَلْ هَذَا المِيزَانُ صَحِيحٌ؟ ٤. أُرِيدُ كِيلُوغْرَامًا مِنَ الطَّمَاطِمِ.',
      'İfadeler tartma ve doğru ölçme bağlamında kullanılır.'),
    q('2', 'Satıcı-müşteri diyaloğundaki boşlukları cevaplayınız.',
      '١. أُرِيدُ سِتَّةَ كِيلُوغْرَامَاتٍ مِنَ المَشْمَشِ بِخَمْسَ عَشْرَةَ لِيرَةً. ٢. نَعَمْ، يُمْكِنُكَ أَنْ تُعْطِيَنِي كِيلُوغْرَامًا مِنَ المَوْزِ. ٣. نَعَمْ، سَنَشْتَرِي بُذُورَ دَوَّارِ الشَّمْسِ. ٤. لَا، لَا أَحْتَاجُ إِلَى الطَّمَاطِمِ. ٥. البَصَلُ وَالتُّفَّاحُ فِي السُّوقِ.',
      'Diyalogda alışveriş miktarı, satın alma ve istememe kalıpları kullanılır.'),
  ]),
];
