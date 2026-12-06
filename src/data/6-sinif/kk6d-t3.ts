import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const kuran6Tema3: CevapSayfasi[] = [
  {
    slug: 'sayfa-86-99', sayfalar: Array.from({ length: 14 }, (_, i) => i + 86), guncelleme: G,
    konu: 'Tenvin ve sakin nun: idgam kuralları',
    giris: 'İdgam mealgunne ve idgam bilagunne kurallarını tanıma ve örneklerde uygulama.',
    etkinlikler: [{
      tur: '3. Tema · Etkinlikler',
      baslik: 'İdgam mealgunne ve bilagunne',
      sayfa: 88,
      sorular: [
        { no: '1', soru: 'İdgamın oluşma koşulunu açıklayınız.', cevap: 'Sakin nun veya tenvinden sonra belirli harflerden biri geldiğinde nun sesi sonraki harfe katılarak okunur. Kuralın uygulanıp uygulanmayacağı iki kelimenin birleşimine ve gelen harfe göre belirlenir.' },
        { no: '2', soru: 'İdgam mealgunne harflerini ve okuyuşunu belirtiniz.', cevap: 'ي، ن، م، و harfleri geldiğinde idgam mealgunne yapılır; ses genizden gelen gunneyle birleştirilerek okunur.' },
        { no: '3', soru: 'İdgam bilagunne harflerini ve okuyuşunu belirtiniz.', cevap: 'ل veya ر harfi geldiğinde idgam bilagunne yapılır; sakin nun veya tenvin sonraki harfe katılır, gunne yapılmaz.' },
        { no: '4', soru: 'Verilen ayetlerde sakin nun ve tenvin örneklerini sınıflandırınız.', cevap: 'Her örnekte sakin nun veya tenvinden sonraki harfi bulun: ي، ن، م، و ise mealgunne; ل، ر ise bilagunne. İşaretlenmiş kelimelerdeki uygulamayı Mushaf üzerinden öğretmenle kontrol edin.' },
        { no: '5', soru: 'İki idgam türü arasındaki farkı özetleyiniz.', cevap: 'İkisinde de nun sesi sonraki harfe katılır; mealgunne geniz sesiyle, bilagunne ise gunnesiz okunur.' },
      ],
    }],
  },
  {
    slug: 'sayfa-100-116', sayfalar: Array.from({ length: 17 }, (_, i) => i + 100), guncelleme: G,
    konu: 'Bakara suresi, Ankebut ve Felak sureleri',
    giris: 'Bakara 135–163. ayetlerde tilavet; Ankebut ve Felak surelerinin temel mesajları.',
    etkinlikler: [{
      tur: '3. Tema · Etkinlikler',
      baslik: 'Tilavet ve surelerin ana mesajları',
      sayfa: 100,
      sorular: [
        { no: '1', soru: 'Bakara suresinin 135–163. ayetlerini çalışılan tecvit kurallarıyla okuyunuz.', cevap: 'Ayetleri Mushaf’tan izleyerek doğru mahreçle okuyun; peltek harf, med ve sakin nun-tenvin kurallarını uygulayın. Öğretmen dinlemesiyle kontrol edilir.' },
        { no: '2', soru: 'Ankebut suresinin örümcek evi benzetmesinden çıkarılan mesajı açıklayınız.', cevap: 'Allah’tan başka varlıklara dayanıp onları mutlak güç sahibi görmek, sağlam olmayan bir dayanağa güvenmeye benzetilir. Gerçek güven ve kulluk Allah’a yönelmelidir.' },
        { no: '3', soru: 'Felak suresinin ana mesajını belirtiniz.', cevap: 'Yaratılmışların, gecenin, büyünün ve hasetçinin kötülüğünden Allah’a sığınmak öğütlenir.' },
        { no: '4', soru: 'Ankebut veya Felak suresinden öğrendiğiniz mesajı yaşama aktarınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Zorluklarda Allah’a dua eder, insanlara zarar vermekten kaçınır ve yalnızca geçici imkânlara güvenmek yerine doğru davranışlar için çaba gösteririm.' },
        { no: '5', soru: 'Ankebut ve Felak surelerini doğru okuyup ezberden söyleyiniz.', cevap: 'Sureleri Mushaf’taki hareke ve tecvit işaretlerine göre çalışıp öğretmene dinletiniz. Sesli okuyuş ve ezber uygulamalı değerlendirilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-117-122', sayfalar: [117, 118, 119, 120, 121, 122], guncelleme: G,
    konu: '3. tema ölçme ve değerlendirme',
    giris: 'İdgam çeşitleri, tilavet ve Ankebut ile Felak surelerinin mesajları için tekrar.',
    etkinlikler: [{
      tur: '3. Tema · Ölçme ve Değerlendirme',
      baslik: 'İdgam ve sureler',
      sayfa: 117,
      sorular: [
        { no: '1', soru: 'İdgam mealgunne ile bilagunneyi harf ve okuyuş bakımından karşılaştırınız.', cevap: 'Mealgunne harfleri ي، ن، م، و olup gunneyle okunur; bilagunne harfleri ل، ر olup gunnesiz okunur.' },
        { no: '2', soru: 'Ayet örneklerinde idgam türünü belirleyiniz.', cevap: 'Sakin nun veya tenvinden sonraki harf ي، ن، م، و ise mealgunne; ل veya ر ise bilagunne olarak sınıflandırılır. Uygulamayı işaretli Mushaf örneği üzerinden kontrol ediniz.' },
        { no: '3', soru: 'Bakara suresinin çalışılan ayetlerini doğru tilavet ediniz.', cevap: 'Mahreç ve tecvit kurallarını uygulayarak yüzünden okuyunuz; bu sesli uygulama öğretmen tarafından dinlenerek değerlendirilir.' },
        { no: '4', soru: 'Ankebut ve Felak surelerinin verdiği mesajları özetleyiniz.', cevap: 'Ankebut suresindeki benzetme sahte dayanakların zayıflığını, Felak suresi ise kötülüklerden Allah’a sığınmayı anlatır.' },
        { no: '5', soru: 'Ünite sonunda öğrendiklerinizi kişisel olarak değerlendiriniz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> İki idgam türünün harflerini ve gunne farkını öğrendim. Ayetleri okurken nun sesi ve harflerin mahrecine daha çok dikkat ediyorum.' },
      ],
    }],
  },
];
