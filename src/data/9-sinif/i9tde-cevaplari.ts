import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (sayfalar: number[], konu: string, cevap: string, ornekCevap = false): CevapSayfasi => ({
  slug: `sayfa-${sayfalar[0]}-${sayfalar[sayfalar.length - 1]}`,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `9. sınıf Türk Dili ve Edebiyatı ders kitabı ${konu} sayfa cevapları ve konu özeti.`,
  konuOzeti: [konu],
  etkinlikler: [{
    tur: 'Ders kitabı çalışmaları',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Etkinlikler',
      soru: `${konu} bölümündeki okuma, dinleme/izleme, yazma ve konuşma çalışmaları`,
      cevap,
      ornekCevap,
    }],
  }],
});

export const turkDiliEdebiyati9Temalari: CevapSayfasi[][] = [
  [
    olustur([15, 16, 17, 18], 'Sözün İnceliği - Şiir', '<strong>“San’at” şiiri.</strong> Şiirsel metinde kelime seçimi, söz sanatları, ahenk unsurları ve mesaj birlikte değerlendirilir. Şiirin kişi/özne bakış açısı, ton ve tema incelenirken b) etkinlikler için metindeki kanıtlar seçilir; açık uçlu yorumlarda örnekler metinden desteklenir.', true),
    olustur([38, 39, 40, 41, 42], 'Sözün İnceliği - Deneme', '<strong>“Picasso’nun Hatları.”</strong> Denemenin konu, ana düşünce, yardımcı düşünceler, anlatıcı ve üslup yönleri; metindeki örnekler ve sanatçıya ilişkin ayrıntılar dikkate alınır. Okuyucuyu düşünmeye yönelten soruların tek bir doğru cevabı olmayabilir.', true),
    olustur([51, 52, 53, 54, 55], 'Sözün İnceliği - Yazma', '<strong>“Duygularımı Betimliyorum.”</strong> Yazma çalışmasında duygu, betimleyici ayrıntılar, anlatımın akışı, paragraf bütünlüğü, noktalama ve imla kontrol edilmelidir.', true),
    olustur([56, 57, 58, 59], 'Sözün İnceliği - Mülakat', '<strong>“Selim İleri ile Mülakat.”</strong> Dinleme/izleme öncesinde sorular belirlenir; kayıttaki cevaplar mülakat konusu, yazarın görüşleri, dilin sanatla ilişkisi ve söyleşi yaklaşımı açısından özetlenir.', true),
    olustur([63, 64, 65, 66], 'Sözün İnceliği - Konuşma', '<strong>“Düşüncelerimi Sunuyorum.”</strong> Konuşma planı giriş, ana fikirler, örnekler ve sonuç bölümlerinden oluşur. Sözlü sunumda vurgu, beden dili ve dinleyiciyle etkileşim belirleyicidir.', true),
    olustur([67, 68, 69, 70, 71], 'Sözün İnceliği - Tema Ölçme ve Değerlendirme', 'Tema değerlendirmesinde şiir ve deneme, ana düşünce, yardımcı düşünce, betimleme, söz sanatları, yazım ve noktalama, dinleme-not alma ile konuşma kuralları birlikte ölçülür. Çoktan seçmeli sorular metindeki bilgiye, açık uçlu sorular metnin kanıtlarına göre değerlendirilir.', true),
  ],
  [
    olustur([75, 76, 77, 78, 79, 80, 81], 'Anlam Arayışı - Hikâye', '<strong>“Bir Kavak ve İnsanlar.”</strong> Hikâyede kişi, mekân, zaman, olay örgüsü, bakış açısı, anlatıcı, çatışma ve tema incelenir. Metindeki karakterlerin tutumları ile kavakla kurulan sembolik ilişki açıklanır.', true),
    olustur([98, 99, 100, 101, 102], 'Anlam Arayışı - Anı', '<strong>“Nihayet Beklediğimiz Büyük Gün.”</strong> Anı türünde yaşanan olayın birinci kişi anlatımı, kişisel duygu ve tarihsel bağlam birlikte ele alınır. Olayın önemine ilişkin yorumlar metindeki ayrıntılarla desteklenir.', true),
    olustur([125, 126, 127, 128, 129, 130], 'Anlam Arayışı - Konuşma', '<strong>“Karakterimin Yolculuğu.”</strong> Konuşmada karakter analizi giriş, özellikler, gelişim/olaylar ve kişilikteki değişim üzerinden düzenlenir. Açıklamalar kişisel yorumla metin kanıtlarını birleştirir.', true),
    olustur([131, 132, 133], 'Anlam Arayışı - Şiir Dinleme/İzleme', '<strong>“Mihriban (Aşk).</strong> Eser dinlenirken nazım biçimi, tema, duygu tonu, motifler ve seslendirmenin yorum üzerindeki etkisi not edilir.', true),
    olustur([139, 140, 141, 142], 'Anlam Arayışı - Yazma', '<strong>“Genç Şairlerden Mısralar.”</strong> Yazma etkinliğinde şiir türünün duygusal yoğunluğu, özgün dil, ölçü/uyak tercihi ve beyitler arası anlam ilişkisi dikkate alınır.', true),
    olustur([143, 144, 145, 146, 147, 148, 149], 'Anlam Arayışı - Tema Ölçme ve Değerlendirme', 'Tema değerlendirmesinde hikâye unsurları, anı, karakter analizi, konuşma ve yazma becerileri, şiir dinleme/izleme, imla ve noktalama birlikte ölçülür.', true),
  ],
  [
    olustur([153, 154, 155, 156, 157, 158, 159], 'Anlamın Yapı Taşları - Hikâye', '<strong>“Eskici.”</strong> Hikâyede mekânın karakter ve olay üzerindeki etkisi, anlatıcı, zaman, çatışma ve tema belirlenir. Sembolik nesneler metnin bağlamı içinde yorumlanır.', true),
    olustur([182, 183, 184, 185], 'Anlamın Yapı Taşları - Gezi Yazısı', '<strong>“Bizim Akdeniz’den.”</strong> Gezi yazısında gözlem, kişisel izlenim, anlatım düzeni, betimleyici dil ve mekânın kültürel değerleri incelenir.', true),
    olustur([193, 194, 195, 196, 197], 'Anlamın Yapı Taşları - Konuşma', '<strong>“Benim Mekânım.”</strong> Konuşma, mekânın fiziksel özellikleri, kişisel anlamı, değişimi ve mekânla ilgili duygular üzerinden yapılandırılır.', true),
    olustur([198, 199, 200, 201, 202], 'Anlamın Yapı Taşları - Dinleme/İzleme', '<strong>“Nevruz.”</strong> Dinleme/izleme etkinliği Nevruz geleneğinin anlamı, tarihî kökenleri, kültürel uygulamaları ve ortak değerler bakımından değerlendirilir.', true),
    olustur([203, 204, 205, 206, 207, 208, 209, 210, 211], 'Anlamın Yapı Taşları - Yazma ve Tema Değerlendirme', '<strong>“Nevruz’un İzinde: Bir Belgeselin Bilgi Görseli.”</strong> Yazıda konu sınırlanır, güvenilir bilgi seçilir, görsel-akış düzenlenir ve kaynaklar belirtilir. Tema ölçme soruları hikâye, gezi yazısı, konuşma, dinleme ve yazma becerilerini ölçer.', true),
  ],
  [
    olustur([215, 216, 217, 218, 219], 'Dilin Zenginliği - Roman', '<strong>“Çalıkuşu.”</strong> Romanın şahıs kadrosu, olay örgüsü, mekân-zaman, anlatıcı, bakış açısı ve dil özellikleri incelenir. Öğrenci, karakterlerin kararlarını metindeki kanıtlarla yorumlar.', true),
    olustur([258, 259, 260, 261, 262, 263], 'Dilin Zenginliği - Eleştiri', '<strong>“Parasız Yatılı.”</strong> Eleştiri metninde konu, niyet, olumlu ve olumsuz yönler, kanıt ve üslup birlikte değerlendirilir. Söyleyeceği görüşün metin içi örneklerle desteklenmesi gerekir.', true),
    olustur([277, 278, 279, 280], 'Dilin Zenginliği - Konuşma', '<strong>“Dilimizin Zenginlikleri.”</strong> Konuşma planında dilin tarihî gelişimi, lehçe/şive farkları, atasözü-deyimler ve günlük kullanım örnekleri açık ve kanıtlı biçimde sunulur.', true),
    olustur([281, 282, 283, 284], 'Dilin Zenginliği - Otobiyografi Dinleme/İzleme', '<strong>“Âşık Veysel.”</strong> Otobiyografik unsurlar, yaşanmışlık, kronoloji, duygular, kültürel bağlam ve anlatıcı sesi birlikte değerlendirilir.', true),
    olustur([292, 293, 294, 295, 296, 297, 298, 299, 300, 301, 302, 303, 304, 305, 306, 307, 308, 309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320], 'Dilin Zenginliği - Yazma ve Tema Değerlendirme', '<strong>“Otobiyografimle Keşfe Çıkıyorum.”</strong> Otobiyografide kronolojik düzen, önemli dönüm noktaları, duygular ve dilin yalınlığı kullanılır. Araştırma, sunum, öz değerlendirme ve akran değerlendirme sayfalarında çalışma ürününün amacı, özgünlüğü, kaynak kullanımı ve dil bilgisi ölçülür.', true),
  ],
];
