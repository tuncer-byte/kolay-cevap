import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT1: CevapSayfasi[] = [
  {
    slug: 'sayfa-12-23', sayfalar: Array.from({ length: 12 }, (_, i) => i + 12), guncelleme: G,
    konu: 'Bir Kelime Seyyahı: Merak ve söz varlığı',
    giris: 'Kaşgarlı Mahmut’un çocukluğunu anlatan metindeki olayları, karakter özelliklerini ve kelime çalışmalarını inceliyoruz.',
    etkinlikler: [{
      tur: 'Anlayalım', baslik: 'Metni anlama ve kelimeler', sayfa: 15,
      sorular: [
        { no: '1', soru: 'Mahmut’un tepük oyununun adını bulma sürecini ve karakterini açıklayınız.', cevap: 'Mahmut, topa teptikleri için oyunun “tepük” adını almış olabileceğini düşünür. Meraklı, gözlemci ve araştırmacıdır; aklına takılan soruların cevabını bulmak için çaba gösterir.' },
        { no: '2', soru: '“Tepük” kelimesinin oluşumunu açıklayınız.', cevap: 'Kelime, topa ayakla vurmayı anlatan “tep-” fiiliyle ilişkilidir. Eylemden hareketle oyunun adı türetilmiştir.' },
        { no: '3', soru: 'Metindeki söz varlığına uygun anlamları yazınız.', cevap: 'Gezgin: geziye çıkan kişi; hazine: değerli şeylerin saklandığı yer; tutku: güçlü istek; göz göze gelmek: bakışların karşılaşması; hükümdar: devlet yöneticisi; avlu: yapının ortasındaki açık alan; mükemmel: kusursuz; torun: çocuğun çocuğu; medrese: eğitim kurumu.' },
        { no: '4', soru: 'Mahmut’un ailesi ve çevresi onun gelişimine nasıl katkı sağlar?', cevap: 'Ailesi ona sevgi ve güven verir; dedesi merakını destekler, eğitim almasına ve yeteneklerini geliştirmesine imkân tanır. Mahmut da verilen emeği çalışkanlığıyla karşılar.' },
        { no: '5', soru: 'Metnin ana düşüncesini ve olayın verdiği mesajı belirtiniz.', cevap: 'Merak edip araştırmak yeni bilgilere ulaşmayı sağlar. Öğrenme isteği ve düzenli çalışma insanın kendisini geliştirmesine yardım eder.' },
      ],
    }],
  },
  {
    slug: 'sayfa-24-41', sayfalar: Array.from({ length: 18 }, (_, i) => i + 24), guncelleme: G,
    konu: 'Türkçenin Beyliği: Dilin zenginliği',
    giris: 'Türkçenin tarihî gelişimi ve söz varlığının zenginliğiyle ilgili metin ve etkinlikler için örnek cevaplar.',
    etkinlikler: [{
      tur: 'Anlayalım', baslik: 'Dilin geçmişi ve söz varlığı', sayfa: 24,
      sorular: [
        { no: '1', soru: 'Metnin Türkçenin tarihî gelişimiyle ilgili temel düşüncesini yazınız.', cevap: 'Türkçe, uzun bir tarih boyunca farklı coğrafyalarda gelişmiş; yazılı eserler, sözlükler ve kültürel etkileşimlerle zenginleşmiş köklü bir dildir.' },
        { no: '2', soru: 'Dil ile millet ve kültür arasındaki bağı açıklayınız.', cevap: 'Dil, toplumun geçmişini, ortak değerlerini ve yaşam biçimini kuşaktan kuşağa aktarır. Bir milletin kültürel belleğinin korunmasına katkı sağlar.' },
        { no: '3', soru: 'Türkçenin zenginliğini gösterecek örnekler veriniz.', ornekCevap: true, cevap: 'Aynı kavramı karşılayan eş anlamlı kelimeler, atasözleri, deyimler, ikilemeler ve farklı anlamlarda kullanılan sözcükler Türkçenin anlatım imkânlarını genişletir.' },
        { no: '4', soru: 'Metnin ana düşüncesini bir cümleyle özetleyiniz.', cevap: 'Türkçeyi tanımak, doğru ve özenli kullanmak dilimizin tarihî ve kültürel zenginliğini yaşatır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-42-49', sayfalar: Array.from({ length: 8 }, (_, i) => i + 42), guncelleme: G,
    konu: 'Türküz, Türkçe Konuşuruz: Dil bilinci',
    giris: 'Türkçeyi doğru kullanma, ana dil bilinci ve dilin kimlikle ilişkisi üzerine örnek yanıtlar.',
    etkinlikler: [{
      tur: 'Anlayalım ve anlatalım', baslik: 'Türkçe ve kimlik', sayfa: 42,
      sorular: [
        { no: '1', soru: 'Metnin Türkçe kullanımıyla ilgili iletisini açıklayınız.', cevap: 'Türkçe, ortak kimliğimizi ve kültürümüzü taşıyan temel iletişim aracıdır. Onu doğru, anlaşılır ve özenli kullanmak hepimizin sorumluluğudur.' },
        { no: '2', soru: 'Günlük yaşamda dilimizi korumak için neler yapılabilir?', ornekCevap: true, cevap: 'Yabancı karşılığı gereksiz yere kullanmamak, kelimelerin doğru yazımını öğrenmek, kitap okumak ve konuşurken anlaşılır ifadeler seçmek dil bilincini güçlendirir.' },
        { no: '3', soru: 'Türkçenin anlatım gücünü gösteren kısa bir örnek veriniz.', ornekCevap: true, cevap: '“Birlikten kuvvet doğar.” sözü, dayanışmanın önemini kısa ve etkili biçimde anlatır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-50-58', sayfalar: Array.from({ length: 9 }, (_, i) => i + 50), guncelleme: G,
    konu: 'Kaşık ve Türkçenin ortak söz varlığı',
    giris: 'Dinleme metni ve sözlü anlatım etkinlikleri için bağlama uygun, örnek cevaplar.',
    etkinlikler: [{
      tur: 'Dinleme/izleme', baslik: 'Bir nesnenin kültürdeki yeri', sayfa: 50,
      sorular: [
        { no: '1', soru: 'Dinleme içeriğindeki ana düşünceyi belirtiniz.', cevap: 'Gündelik yaşamda kullanılan basit bir nesne bile geçmiş yaşam, üretim biçimi ve kültürel alışkanlıklar hakkında bilgi verebilir.' },
        { no: '2', soru: 'Dinleme sırasında anlamı bilinmeyen kelimeleri nasıl çözebilirsiniz?', cevap: 'Kelimenin cümledeki kullanımına ve çevresindeki ipuçlarına bakar, tahmini sözlükten veya güvenilir bir kaynaktan kontrol ederim.' },
        { no: '3', soru: 'Kültürel bir nesneyi tanıtmak için kısa bir konuşma örneği yazınız.', ornekCevap: true, cevap: 'Tahta kaşık, mutfakta yemek karıştırmak ve servis yapmak için kullanılır. Ahşaptan üretilmesi, yöresel biçimleri ve kuşaktan kuşağa aktarılması onu kültürel yaşamımızın bir parçası hâline getirir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-59-65', sayfalar: Array.from({ length: 7 }, (_, i) => i + 59), guncelleme: G,
    konu: 'Türk dünyasında dil ve tema değerlendirmesi',
    giris: 'Azerbaycan Türkçesiyle Türkiye Türkçesinin benzerlikleri ve tema sonu ölçme sorularının cevapları.',
    etkinlikler: [{
      tur: 'Haydi, bitirelim', baslik: 'Tema sonu uygulamaları', sayfa: 61,
      sorular: [
        { no: '1', soru: 'Azerbaycanlı arkadaşınıza gönderilecek e-postaya uygun örnek yazınız.', ornekCevap: true, cevap: 'Salam Beşir, mesajın için teşekkür ederim. Türkiye Türkçesinde de bilmece ve ninniler dilimizin zenginliğini gösterir. Örneğin “Dalda durur, elde durmaz; elde durur, dalda durmaz” bilmecesinin cevabı kirazdır. Sevgiler, Ayşenur.' },
        { no: '2', soru: 'Eşyaları amaç dışı kullanımlarına göre verilen tanımlarla eşleştiriniz.', cevap: 'Ayna karşısında mikrofona dönüşen araç <strong>saç fırçası</strong>; iç içe geçirilip top yapılan giysi <strong>çorap</strong>; topuz yapan kırtasiye malzemesi <strong>kalem</strong>; sallanan masayı sabitleyen eşya <strong>katlanmış kâğıt/karton</strong> olabilir.' },
        { no: '3', soru: '“Aklınla bin yaşa” metnindeki çözümü açıklayınız.', cevap: 'Çocuk, arabayı bulmayı kolaylaştırmak için balonu arabanın kapısına bağlar. Böylece uzaktan görünen bir işaret kullanarak otoparkta aracı kolayca bulmayı planlar.' },
        { no: '4', soru: 'Türkçenin geniş coğrafyada konuşulduğunu vurgulayan yorumları seçiniz.', cevap: 'Türkçenin kimlik ve geniş bir coğrafyada konuşulan bir dünya dili olduğunu belirten yorumlar uygundur. Yalnızca börek gibi yemeklerden söz eden yorumlar videonun temel iletisini karşılamaz.' },
        { no: '5', soru: 'Verilen kelimeler arasındaki mantık sorusunu çözünüz.', cevap: 'Altay: <strong>Devetüyü</strong>; Zeynep: <strong>Gökyüzü</strong>; Ece: <strong>Yakamoz</strong>; Tuğrul: <strong>Fesleğen</strong>; Selin: <strong>Ağaçkakan</strong>; Ömer: <strong>Arkadaş</strong>.' },
        { no: '6', soru: 'Yazımı yanlış olan cümleleri düzeltip doğru yazılanların izlediği yolu bulunuz.', cevap: 'Doğru yazımlar: “Elime kalemi aldım mı beni durdurabilene aşk olsun!”, “Evdeki hesap çarşıya uymaz.”, “Uyusun da büyüsün ninni, tıpış tıpış yürüsün ninni.” Yanlışlar: “Bin bilsen de bir bilene danış.”, “Tavsiye ettiğim kitabı okudun mu?”, “Oysa ki bütün yaz şiir dinletisi için hazırlanmıştım.”, “Pamuk’un tüyleri bembeyaz, Zeytin’inki simsiyah.” Diyagramda doğru izlenen yol <strong>D çıkışına</strong> ulaşır.' },
      ],
    }],
  },
];
