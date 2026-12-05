import type { Kitap } from '../types';
import { sayfalar25_40 } from './m7k1-s25-40';
import { sayfalar41_61 } from './m7k1-s41-61';
import { sayfalar62_81 } from './m7k1-s62-81';
import { sayfalar82_98 } from './m7k1-s82-98';
import { sayfalar99_116 } from './m7k1-s99-116';
import { sayfalar118_127 } from './m7k1-s118-127';
import { sayfalar128_135 } from './m7k1-s128-135';
import { sayfalar136_147 } from './m7k1-s136-147';
import { sayfalar148_158 } from './m7k1-s148-158';
import { sayfalar160_172 } from './m7k1-s160-172';
import { sayfalar173_189 } from './m7k1-s173-189';
import { sayfalar190_200 } from './m7k1-s190-200';
import { sayfalar202_217 } from './m7k1-s202-217';

/**
 * 7. Sınıf Matematik Ders Kitabı 1. Kitap (MEB Yayınları, 2026-2027).
 * Her kayıt kitabın bir sayfasıdır (URL: /7-sinif/matematik/ders-kitabi-1/sayfa-N/).
 * Sorular kendi cümlelerimizle özetlenmiştir; cevap ve açıklamalar özgündür.
 * Kaynak PDF yalnızca yerelde kullanılır (kaynak-pdf/, depoya girmez).
 */
export const matematik7Kitap1: Kitap = {
  "slug": "ders-kitabi-1",
  "ad": "Ders Kitabı 1. Kitap",
  "no": 1,
  "tur": "ders",
  "yayinevi": "MEB Yayınları",
  "egitimYili": "2026-2027",
  "resmiSayfa": "https://tymm.meb.gov.tr/kitap/280/matematik-7sinif-ders-kitabi-1kitap",
  "kapak": "/kapak/7-sinif-matematik-ders-kitabi-1.webp",
  "temalar": [
    {
      "no": 1,
      "ad": "Sayılar ve Nicelikler (1)",
      "sayfalar": [
        {
          "slug": "sayfa-14",
          "sayfalar": [
            14
          ],
          "konu": "Neler Biliyoruz? (Seyahat maliyeti)",
          "giris": "Temaya giriş sayfasında Emre ve ailesinin İstanbul-Ankara yolculuğu için otomobil ile hızlı treni karşılaştırıyoruz. Yakıt miktarı, yol maliyeti, kesirle kalan yol ve indirimli bilet fiyatlarını adım adım hesapladık.",
          "guncelleme": "2026-12-04",
          "etkinlikler": [
            {
              "tur": "Neler Biliyoruz?",
              "baslik": "Seyahat Ederken Tasarruf Et",
              "sayfa": 14,
              "sorular": [
                {
                  "no": "1a",
                  "soru": "Otomobil 100 km'de 6 litre yakıt harcıyor. 450 km'lik yolda kaç litre yakıt harcanır?",
                  "cevap": "<strong>27 litre</strong>",
                  "aciklama": "Sayı doğrusunda her 100 km bir adım ve her adım 6 litre. 400 km için 4 adım: 4 × 6 = 24 L. Kalan 50 km, 100 km'nin yarısı olduğundan 6 ÷ 2 = 3 L. Toplam 24 + 3 = 27 L."
                },
                {
                  "no": "1b",
                  "soru": "Benzinin litresi 58,50 TL ve otoyol ücreti 250 TL ise ailenin otomobille gidiş maliyeti ne kadardır?",
                  "cevap": "<strong>1.829,50 TL</strong>",
                  "aciklama": "Yakıt: 27 × 58,50 = 1.579,50 TL. Buna otoyol ücreti eklenir: 1.579,50 + 250 = 1.829,50 TL. Otomobilde maliyet yolcu sayısına göre değişmez."
                },
                {
                  "no": "1c",
                  "soru": "Aile yolun önce 2/5'ini, sonra 1/5'ini gidip mola veriyor. Moladan sonra kaç km yol kalır?",
                  "cevap": "<strong>180 km</strong>",
                  "aciklama": "Gidilen kısım 2/5 + 1/5 = 3/5. Kalan kısım 1 − 3/5 = 2/5. Yolun 1/5'i 450 ÷ 5 = 90 km olduğundan 2/5'i 2 × 90 = 180 km eder."
                },
                {
                  "no": "2",
                  "soru": "11 yaşındaki Emre, öğretmen annesi ve TCDD personeli babasıyla trenle giderse gidiş maliyeti ne olur? (Bilet 780 TL; 7-12 yaş %50, öğretmen %15, personel %20 indirimli.)",
                  "cevap": "<strong>1.677 TL</strong>",
                  "aciklama": "Emre: 780'in %50'si 390 TL indirim, bilet 390 TL. Anne: 780'in %15'i 117 TL, bilet 780 − 117 = 663 TL. Baba: 780'in %20'si 156 TL, bilet 780 − 156 = 624 TL. Toplam 390 + 663 + 624 = 1.677 TL."
                },
                {
                  "no": "3",
                  "soru": "İki ulaşım aracının gidiş maliyetlerini karşılaştırınız. Hangisi daha ekonomiktir?",
                  "cevap": "<strong>Hızlı tren daha ekonomiktir</strong>; otomobilden 152,50 TL daha ucuzdur.",
                  "aciklama": "Otomobil 1.829,50 TL, tren 1.677 TL. Fark: 1.829,50 − 1.677 = 152,50 TL."
                }
              ]
            }
          ]
        },
        {
          "slug": "sayfa-15",
          "sayfalar": [
            15
          ],
          "konu": "Başlayalım: Her sıfır aynı mı?",
          "giris": "Sayfa 15'te dört öğrencinin günlük hayattan verdiği sıfır örneklerini inceliyoruz. Sıfırın bazen \"hiç yok\", bazen de altı ve üstü olan bir başlangıç çizgisi anlamına geldiğini cevaplarla açıkladık.",
          "guncelleme": "2026-12-04",
          "etkinlikler": [
            {
              "tur": "Başlayalım",
              "baslik": "Her sıfır aynı başlangıcı mı gösterir?",
              "sayfa": 15,
              "sorular": [
                {
                  "no": "a",
                  "soru": "İrem'in 0 MB interneti, Kerem'in 0 °C hava sıcaklığı, Öykü'nün tarih şeridindeki 0 yılı ve Kaan'ın 0 kg gösteren tartısında \"0\" neyi ifade ediyor?",
                  "cevap": "<ul><li><strong>İrem (0 MB):</strong> Hiç internet kalmadığını, yani yokluğu anlatır.</li><li><strong>Kerem (0 °C):</strong> Suyun donma noktası olarak seçilmiş bir referans sıcaklıktır; sıcaklığın \"olmadığı\" anlamına gelmez.</li><li><strong>Öykü (0 yılı):</strong> Tarih şeridinde başlangıç olarak kabul edilen yıldır (Milat); öncesi ve sonrası vardır.</li><li><strong>Kaan (0 kg):</strong> Tartının üstünde hiçbir ağırlık olmadığını, yani yokluğu anlatır.</li></ul>"
                },
                {
                  "no": "b",
                  "soru": "Hangi öğrencilerin örneklerinde sıfır aynı anlamda kullanılmıştır? Neden farklı anlamlar taşır?",
                  "cevap": "<strong>İrem ile Kaan</strong> sıfırı \"hiç yok\" anlamında, <strong>Kerem ile Öykü</strong> ise \"başlangıç kabul edilen çizgi\" anlamında kullanmıştır.",
                  "aciklama": "İnternet miktarı ve kütle 0'ın altına inemez; 0 bunlarda gerçekten yokluktur. Sıcaklık ve zaman ise 0'ın altına/öncesine de gidebilir (−5 °C, MÖ 300 gibi). Bu yüzden oradaki 0, insanların anlaşarak seçtiği bir başlangıç noktasıdır.",
                  "ornekCevap": true
                },
                {
                  "no": "c",
                  "soru": "Hangi örneklerde 0, doğal başlangıç noktası kabul edilebilir?",
                  "cevap": "<strong>İrem'in (0 MB) ve Kaan'ın (0 kg)</strong> örnekleri.",
                  "aciklama": "Sıfırın yokluk anlamına geldiği durumlarda 0 doğal başlangıç noktasıdır; bu niceliklerin negatif değeri olmaz."
                }
              ]
            }
          ]
        },
        {
          "slug": "sayfa-16",
          "sayfalar": [
            16
          ],
          "konu": "Başlayalım: Doğal başlangıç noktası ve toplayarak sıfıra ulaşma",
          "giris": "Sayfa 16'da hacim, sıcaklık, zaman gibi kavramları doğal başlangıç noktası olup olmamasına göre ayırıyor ve 0-4 kartlarıyla toplayarak sıfıra ulaşılıp ulaşılamayacağını tartışıyoruz. Buradaki fikir negatif sayılara giden yolu açıyor.",
          "guncelleme": "2026-12-04",
          "etkinlikler": [
            {
              "tur": "Başlayalım",
              "baslik": "Sıfırın farklı anlamları",
              "sayfa": 16,
              "sorular": [
                {
                  "no": "-",
                  "soru": "Hacim, sıcaklık, uzunluk, zaman, kütle ve alan kavramlarını doğal başlangıç noktası olanlar ve olmayanlar olarak ayırınız.",
                  "cevap": "<ul><li><strong>Doğal başlangıç noktası olanlar:</strong> hacim, uzunluk, kütle, alan</li><li><strong>Doğal başlangıç noktası olmayanlar:</strong> sıcaklık, zaman</li></ul>",
                  "aciklama": "Uzunluk, alan, hacim ve kütle \"hiç yok\" durumundan (0) başlar ve negatif olamaz. Sıcaklıkta 0 °C'un altı, zamanda da başlangıç kabul edilen andan öncesi vardır. Doğal başlangıç noktası, ölçümleri herkesin aynı yerden başlatmasını sağladığı için günlük hayatta önemlidir."
                }
              ]
            },
            {
              "tur": "Başlayalım",
              "baslik": "Toplayarak sıfıra ulaşmak her zaman mümkün mü?",
              "sayfa": 16,
              "sorular": [
                {
                  "no": "a",
                  "soru": "0, 1, 2, 3, 4 kartlarıyla yapılabilecek toplama işlemlerine örnek veriniz. Sıfıra ulaşmak mümkün müdür?",
                  "cevap": "Örnekler: 1 + 2 = 3, 2 + 4 = 6, 1 + 3 + 4 = 8, 0 + 2 = 2. Toplam, yalnızca 0 kartı tek başına alınırsa 0 olur; <strong>en az bir pozitif kart seçildiğinde sıfıra ulaşmak mümkün değildir.</strong>",
                  "aciklama": "Doğal sayılarla toplama yaptıkça sonuç ya aynı kalır (0 eklenirse) ya da büyür. Toplam hiçbir zaman küçülmediği için sıfırdan büyük bir sayıdan yola çıkıp toplamayla 0'a geri dönülemez.",
                  "ornekCevap": true
                },
                {
                  "no": "b",
                  "soru": "2 + ? = 0 eşitliğinde \"?\" yerine bir doğal sayı yazılabilir mi?",
                  "cevap": "<strong>Hayır, yazılamaz.</strong> Bu eşitliği sağlayan sayı −2'dir ve −2 bir doğal sayı değildir.",
                  "aciklama": "En küçük doğal sayı 0'dır ve 2 + 0 = 2 olur. 0'a ulaşmak için 2'nin \"tersine\" ihtiyaç vardır. İşte bu ihtiyaç, negatif tam sayıları ortaya çıkarır."
                }
              ]
            }
          ]
        },
        {
          "slug": "sayfa-17",
          "sayfalar": [
            17
          ],
          "konu": "Tam Sayılar: Deringöz su altı aracı",
          "giris": "Tam sayılar konusunun ilk sayfasında deniz seviyesini 0 kabul edip deniz altındaki ve üstündeki konumları sayılarla gösteriyoruz. +10 ve −8 gibi işaretli sayıların ne anlama geldiğini sayı doğrusu çizimiyle açıkladık.",
          "guncelleme": "2026-12-04",
          "etkinlikler": [
            {
              "tur": "Öğrenelim",
              "baslik": "Doğal sayıların yetmediği durumlar",
              "sayfa": 17,
              "sorular": [
                {
                  "no": "-",
                  "soru": "Gerçek yaşamda doğal sayılar dışında başka sayılara ihtiyaç duyduğumuz durumlara örnek veriniz.",
                  "cevap": "Kışın 0 °C'un altındaki hava sıcaklıkları, binada zemin katın altındaki otopark katları, deniz seviyesinin altındaki derinlikler, banka hesabındaki borç ve bir şirketin zarar etmesi.",
                  "ornekCevap": true
                }
              ]
            },
            {
              "tur": "Öğrenelim",
              "baslik": "Deringöz otonom su altı aracı",
              "sayfa": 17,
              "sorular": [
                {
                  "no": "a",
                  "soru": "Deniz seviyesini ve deniz seviyesinin 10 m üstündeki araştırma ekibinin konumunu hangi sayılarla ifade edersiniz?",
                  "cevap": "Deniz seviyesi: <strong>0</strong> · Deniz seviyesinin 10 m üstü: <strong>+10</strong>",
                  "aciklama": "Deniz seviyesi başlangıç noktası (0) kabul edilir. Yukarı yön pozitif yöndür."
                },
                {
                  "no": "b",
                  "soru": "Deringöz'ün ve ekibin konumlarını dikey sayı doğrusunda gösteriniz.",
                  "cevap": "Ekip 0'ın 10 birim yukarısında (+10), Deringöz 0'ın 8 birim aşağısında (−8) işaretlenir.",
                  "aciklama": "Dikey sayı doğrusunda yukarısı pozitif, aşağısı negatif yöndür. Aşağıdaki çizimde yatay olarak gösterilmiştir: sağ taraf \"yukarı\"ya karşılık gelir.",
                  "cizim": {
                    "min": -10,
                    "max": 11,
                    "isaretler": [
                      {
                        "deger": -8,
                        "etiket": "Deringöz"
                      },
                      {
                        "deger": 0,
                        "etiket": "Deniz seviyesi"
                      },
                      {
                        "deger": 10,
                        "etiket": "Ekip"
                      }
                    ]
                  }
                },
                {
                  "no": "c",
                  "soru": "Deniz seviyesinin 8 m altındaki Deringöz'ün konumunu nasıl ifade edersiniz?",
                  "cevap": "<strong>−8</strong> (eksi 8) ile ifade ederiz.",
                  "aciklama": "Deniz seviyesinden 8 birim uzakta ama ekibin tersi yönde (aşağıda) olduğu için sayının önüne \"−\" işareti koyarız."
                },
                {
                  "no": "ç",
                  "soru": "\"10 metre üstü\" ve \"8 metre altı\" ifadelerindeki iki yönü sayılarla gösterirken hangi sembolleri kullanabilirsiniz?",
                  "cevap": "Üst yön için <strong>\"+\"</strong>, alt yön için <strong>\"−\"</strong> işaretini kullanırız: +10 ve −8."
                }
              ]
            }
          ]
        },
        {
          "slug": "sayfa-18",
          "sayfalar": [
            18
          ],
          "konu": "Düşün-Tartış-Açıkla 1: Harçlık kartı bakiyesi",
          "giris": "Sayfa 18'de Mert'in harçlık kartındaki haftalık bakiyeleri hesaplıyoruz. Paranın bittiği, arttığı ve borca düştüğü durumlar 0, pozitif ve negatif sayılarla nasıl gösterilir, örnekle anlattık.",
          "guncelleme": "2026-12-04",
          "etkinlikler": [
            {
              "tur": "Düşün-Tartış-Açıkla 1",
              "baslik": "Mert'in harçlık kartı bakiyesi",
              "sayfa": 18,
              "sorular": [
                {
                  "no": "a",
                  "soru": "300 TL yüklenen kartla 4 gün, günü 75 TL'den yemek yiyen Mert'in hafta sonu bakiyesi nedir?",
                  "cevap": "<strong>0 TL</strong>",
                  "aciklama": "4 × 75 = 300 TL harcama. 300 − 300 = 0. Kartta ne para kalmıştır ne de borç vardır."
                },
                {
                  "no": "b",
                  "soru": "İkinci hafta 90 TL'lik kalem seti ve 150 TL'lik hediye alan Mert'in hafta sonu bakiyesi nedir?",
                  "cevap": "<strong>+60 TL</strong>",
                  "aciklama": "Harcama 90 + 150 = 240 TL. 300 − 240 = 60 TL kartta kalır. Kalan para pozitif sayıyla gösterilir."
                },
                {
                  "no": "c",
                  "soru": "Üçüncü hafta 200 TL'lik roman ve 200 TL'lik futbol topu alan Mert'in hafta sonu bakiyesi nedir?",
                  "cevap": "<strong>−100 TL</strong> (100 TL borç)",
                  "aciklama": "Harcama 200 + 200 = 400 TL. Kartta 300 TL vardı, 100 TL fazla harcandı. Bu borç negatif sayıyla gösterilir."
                },
                {
                  "no": "ç",
                  "soru": "Hafta sonu bakiyelerini gösteren sayılar ne anlama gelir?",
                  "cevap": "<strong>Pozitif</strong> bakiye kartta harcanmamış para olduğunu, <strong>0</strong> ne para ne borç kaldığını, <strong>negatif</strong> bakiye ise borç olduğunu gösterir.",
                  "aciklama": "Örneğin −100 TL bakiyeden sonra, yeni haftada yüklenen 300 TL'den önce 100 TL borç düşülür ve hafta 200 TL ile başlar.",
                  "ornekCevap": true
                }
              ]
            }
          ],
          "konuOzeti": [
            "Doğal başlangıcı olmayan nicelikleri göstermek için sayının önüne \"−\" işareti konur ve \"eksi\" diye okunur: −8 \"eksi sekiz\" okunur.",
            "Başlangıç noktasının üstü/sağı \"+\", altı/solu \"−\" ile gösterilir."
          ]
        },
        {
          "slug": "sayfa-19",
          "sayfalar": [
            19
          ],
          "konu": "Düşün-Tartış-Açıkla 2: İllerin sıcaklıkları",
          "giris": "Sayfa 19'da yedi ilin hava sıcaklığını doğal sayı olan ve olmayan diye ayırıyor, hepsini aynı sayı doğrusuna yerleştiriyoruz. Tam sayıların doğal sayıları kapsadığını bu örnekle gösterdik.",
          "guncelleme": "2026-12-04",
          "etkinlikler": [
            {
              "tur": "Düşün-Tartış-Açıkla 2",
              "baslik": "İllerin hava sıcaklıkları",
              "sayfa": 19,
              "sorular": [
                {
                  "no": "a",
                  "soru": "İstanbul +7, Ankara 0, Samsun +4, Afyon −1, Hakkâri −4, Kars −9 ve Antalya +12 °C. Hangileri doğal sayıdır? Hakkâri, Ankara ve Samsun'u sayı doğrusunda gösteriniz.",
                  "cevap": "<strong>Doğal sayı olanlar:</strong> 0, +4, +7, +12 · <strong>Doğal sayı olmayanlar:</strong> −1, −4, −9",
                  "aciklama": "Doğal sayılar 0, 1, 2, 3, … biçimindedir; negatif sayılar doğal sayı değildir. Hakkâri −4 (0'ın 4 birim solu), Ankara 0, Samsun +4 (0'ın 4 birim sağı).",
                  "cizim": {
                    "min": -5,
                    "max": 5,
                    "isaretler": [
                      {
                        "deger": -4,
                        "etiket": "Hakkâri"
                      },
                      {
                        "deger": 0,
                        "etiket": "Ankara"
                      },
                      {
                        "deger": 4,
                        "etiket": "Samsun"
                      }
                    ]
                  }
                },
                {
                  "no": "b",
                  "soru": "0 °C'un altını ve üstünü gösteren bir sayı doğrusu çizip tüm illerin sıcaklıklarını yerleştiriniz.",
                  "cevap": "Soldan sağa sıralama: Kars (−9), Hakkâri (−4), Afyon (−1), Ankara (0), Samsun (+4), İstanbul (+7), Antalya (+12).",
                  "cizim": {
                    "min": -10,
                    "max": 13,
                    "isaretler": [
                      {
                        "deger": -9,
                        "etiket": "Kars"
                      },
                      {
                        "deger": -4,
                        "etiket": "Hakkâri"
                      },
                      {
                        "deger": -1,
                        "etiket": "Afyon"
                      },
                      {
                        "deger": 0,
                        "etiket": "Ankara"
                      },
                      {
                        "deger": 4,
                        "etiket": "Samsun"
                      },
                      {
                        "deger": 7,
                        "etiket": "İstanbul"
                      },
                      {
                        "deger": 12,
                        "etiket": "Antalya"
                      }
                    ]
                  }
                },
                {
                  "no": "c",
                  "soru": "Bu sayıların hepsi doğal sayılarla ifade edilebilir mi? Doğal sayılarla aralarında nasıl bir ilişki vardır?",
                  "cevap": "<strong>Hayır.</strong> −1, −4 ve −9 doğal sayı değildir. Sayı doğrusuna yerleştirdiğimiz sayılar doğal sayıları da içine alan daha geniş bir küme oluşturur: <strong>tam sayılar doğal sayıları kapsar.</strong>"
                }
              ]
            }
          ]
        },
        {
          "slug": "sayfa-20",
          "sayfalar": [
            20
          ],
          "konu": "Bilgi kutusu: Pozitif, negatif tam sayılar ve sıfır",
          "giris": "Sayfa 20'de soru yok; tam sayıların tanımını veren bir bilgi kutusu var. Aşağıda bu bilgileri kendi cümlelerimizle özetledik ve konuyu pekiştirmen için kısa alıştırmalar ekledik.",
          "guncelleme": "2026-12-04",
          "etkinlikler": [
            {
              "tur": "Kendini Dene",
              "baslik": "Bilgi kutusunu pekiştir",
              "sayfa": 20,
              "sorular": [
                {
                  "no": "1",
                  "soru": "−7, 0, +3, 12, −1 sayılarını pozitif tam sayı, negatif tam sayı ve işaretsiz olarak gruplandırınız.",
                  "cevap": "<ul><li><strong>Pozitif:</strong> +3, 12</li><li><strong>Negatif:</strong> −7, −1</li><li><strong>İşaretsiz:</strong> 0</li></ul>",
                  "aciklama": "12 sayısının önünde \"+\" yazmasa da pozitiftir (12 = +12). Sıfır ne pozitif ne negatiftir."
                },
                {
                  "no": "2",
                  "soru": "\"Her doğal sayı bir tam sayıdır\" ve \"Her tam sayı bir doğal sayıdır\" ifadelerinden hangisi doğrudur?",
                  "cevap": "<strong>Birincisi doğrudur.</strong> İkincisi yanlıştır.",
                  "aciklama": "Doğal sayılar (0, 1, 2, …) tam sayıların içindedir. Ancak −1, −2 gibi negatif tam sayılar doğal sayı değildir."
                },
                {
                  "no": "3",
                  "soru": "Bir şirketin 2.500 TL zararı ve bir dalgıcın deniz seviyesinin 15 m üstündeki iskelede durması hangi tam sayılarla gösterilir?",
                  "cevap": "Zarar: <strong>−2.500</strong> TL · İskele: <strong>+15</strong> m"
                }
              ]
            }
          ],
          "konuOzeti": [
            "Sayı doğrusunda 0'ın sağındakiler pozitif tam sayılar (+1, +2, …), solundakiler negatif tam sayılardır (−1, −2, …).",
            "Sıfır ne pozitif ne negatiftir; işareti yoktur ve başlangıç noktasıdır.",
            "Tam sayılar = negatif tam sayılar + sıfır + pozitif tam sayılar. Doğal sayılar sıfır ve pozitif tam sayılardan oluştuğu için tam sayılar doğal sayıları kapsar.",
            "Pozitif sayıların önüne \"+\" yazılmayabilir: +4 = 4.",
            "Gelir, kâr, alacak, deniz seviyesinin üstü pozitif; gider, zarar, borç, deniz seviyesinin altı negatif sayılarla gösterilir."
          ]
        },
        {
          "slug": "sayfa-21",
          "sayfalar": [
            21
          ],
          "konu": "Tam sayılar gerçek hayatta",
          "giris": "Sayfa 21'de tam sayıların soğuk zincir, dalış derinliği, saat dilimleri ve zirai don uyarısı gibi alanlardaki önemi anlatılıyor. Sayfanın sonundaki araştırma sorusuna örnek cevaplar hazırladık.",
          "guncelleme": "2026-12-04",
          "etkinlikler": [
            {
              "tur": "Araştırma",
              "baslik": "Tam sayıların gerçek yaşamdaki önemi",
              "sayfa": 21,
              "sorular": [
                {
                  "no": "-",
                  "soru": "Tam sayıların gerçek yaşamda önemli rol oynadığı başka örnekler araştırınız.",
                  "cevap": "<ul><li>Asansördeki kat butonları (−2, −1, 0, 1, 2…)</li><li>Banka hesap dökümünde para girişi (+) ve çıkışı (−)</li><li>Futbolda gol averajı (−3, +5 gibi)</li><li>Haritalarda rakım: Ölü Deniz kıyısı yaklaşık −430 m</li><li>Derin dondurucuların −18 °C ayarı</li></ul>",
                  "ornekCevap": true
                }
              ]
            }
          ]
        },
        {
          "slug": "sayfa-22",
          "sayfalar": [
            22
          ],
          "konu": "Uygulayalım 1 ve 2: Günlük durumlar ve apartman katları",
          "giris": "Sayfa 22'de günlük hayattaki durumları tam sayılarla ifade ediyor, ardından zemin katın 0 kabul edildiği bir apartmanda kişilerin katlarını ve katlar arasındaki farkları buluyoruz.",
          "guncelleme": "2026-12-04",
          "etkinlikler": [
            {
              "tur": "Uygulayalım 1",
              "baslik": "Gerçek yaşam durumları ve tam sayılar",
              "sayfa": 22,
              "sorular": [
                {
                  "no": "a",
                  "soru": "Uçakların uçuş yüksekliği (yaklaşık 10 km), Antarktika'da ölçülen en düşük sıcaklık (sıfırın altında 89 °C), Türkiye'nin 2024 ihracatı (yaklaşık 262 milyar dolar) ve Gayrettepe metro istasyonunun derinliği (72 m) hangi tam sayılarla ifade edilir?",
                  "cevap": "<ul><li>Uçak yüksekliği: <strong>+10</strong> km</li><li>En düşük sıcaklık: <strong>−89</strong> °C</li><li>İhracat: <strong>+262</strong> milyar dolar</li><li>Gayrettepe istasyonu: <strong>−72</strong> m</li></ul>",
                  "aciklama": "Deniz seviyesinin/yerin üstü ve gelir (ihracat ülkeye para girişi) pozitif; sıfırın altı ve yerin altı negatif gösterilir."
                },
                {
                  "no": "b",
                  "soru": "−5, +400, −33 ve 0 tam sayılarına uygun günlük hayattan örnekler yazınız.",
                  "cevap": "<ul><li><strong>−5:</strong> Zemin katın 5 kat altındaki otopark ya da −5 °C hava sıcaklığı</li><li><strong>+400:</strong> Bir dükkânın günü 400 TL kârla kapatması</li><li><strong>−33:</strong> Bir dalgıcın deniz seviyesinin 33 m altına inmesi</li><li><strong>0:</strong> Deniz seviyesi ya da apartmanın zemin katı</li></ul>",
                  "ornekCevap": true
                }
              ]
            },
            {
              "tur": "Uygulayalım 2",
              "baslik": "Apartman katları",
              "sayfa": 22,
              "sorular": [
                {
                  "no": "a",
                  "soru": "Zemin kat 0 iken otopark, sığınak ve Demir, Asya, Elif'in katları hangi tam sayılardır?",
                  "cevap": "<ul><li>Otopark: <strong>−2</strong></li><li>Sığınak: <strong>−1</strong></li><li>Elif: <strong>+1</strong></li><li>Asya: <strong>+2</strong></li><li>Demir: <strong>+4</strong></li><li>Boş daire: <strong>+5</strong></li></ul>",
                  "aciklama": "Otopark zeminin 2 kat altında: −2. Sığınak otoparkın 1 kat üstünde: −1. Asya sığınağın 3 kat üstünde: +2. Demir Asya'nın 2 kat üstünde: +4. Elif Demir'in 3 kat altında: +1. Boş daire Elif'in 4 kat üstünde: +5.",
                  "cizim": {
                    "min": -3,
                    "max": 6,
                    "isaretler": [
                      {
                        "deger": -2,
                        "etiket": "Otopark"
                      },
                      {
                        "deger": -1,
                        "etiket": "Sığınak"
                      },
                      {
                        "deger": 0,
                        "etiket": "Zemin"
                      },
                      {
                        "deger": 1,
                        "etiket": "Elif"
                      },
                      {
                        "deger": 2,
                        "etiket": "Asya"
                      },
                      {
                        "deger": 4,
                        "etiket": "Demir"
                      },
                      {
                        "deger": 5,
                        "etiket": "Boş daire"
                      }
                    ]
                  }
                },
                {
                  "no": "b",
                  "soru": "Otoparktan boş daireye gitmek için kaç kat çıkılmalıdır?",
                  "cevap": "<strong>7 kat</strong>",
                  "aciklama": "−2'den 0'a 2 kat, 0'dan +5'e 5 kat: 2 + 5 = 7."
                },
                {
                  "no": "c",
                  "soru": "Demir'in katından sığınağa gitmek için kaç kat inilmelidir?",
                  "cevap": "<strong>5 kat</strong>",
                  "aciklama": "+4'ten 0'a 4 kat, 0'dan −1'e 1 kat: 4 + 1 = 5."
                },
                {
                  "no": "ç",
                  "soru": "Asya ile Elif'in katları arasında kaç kat vardır?",
                  "cevap": "<strong>1 kat</strong>",
                  "aciklama": "Asya +2, Elif +1. İkisi de sıfırın aynı tarafında olduğundan 2 − 1 = 1."
                }
              ]
            }
          ]
        },
        {
          "slug": "sayfa-23",
          "sayfalar": [
            23
          ],
          "konu": "Düşün-Tartış-Açıkla 3 ve Uygulayalım 3: Sayı doğrusunda uzaklık",
          "giris": "Sayfa 23'te sıçrayan çekirge örneğiyle iki tam sayı arasındaki uzaklığı buluyor, eşit aralıklı sayı doğrularında bilinmeyen noktaların değerlerini hesaplıyoruz.",
          "guncelleme": "2026-12-04",
          "etkinlikler": [
            {
              "tur": "Düşün-Tartış-Açıkla 3",
              "baslik": "Sıçrayan çekirge",
              "sayfa": 23,
              "sorular": [
                {
                  "no": "a",
                  "soru": "−5'ten başlayıp +7'ye ulaşan çekirgenin başlangıç ve bitiş noktaları arasında kaç birim vardır?",
                  "cevap": "<strong>12 birim</strong>",
                  "aciklama": "−5'ten 0'a 5 birim, 0'dan +7'ye 7 birim vardır. Sıfırın farklı taraflarındaki sayılar arasındaki uzaklık, bu iki uzaklığın toplamıdır: 5 + 7 = 12."
                },
                {
                  "no": "b",
                  "soru": "Çekirge eşit uzunlukta 6 sıçrayış yaptığına göre her sıçrayışta kaç birim ilerler?",
                  "cevap": "<strong>2 birim</strong>",
                  "aciklama": "12 ÷ 6 = 2."
                },
                {
                  "no": "c",
                  "soru": "A, B, C, Ç ve D noktalarına karşılık gelen tam sayılar nelerdir?",
                  "cevap": "A = <strong>−3</strong>, B = <strong>−1</strong>, C = <strong>+1</strong>, Ç = <strong>+3</strong>, D = <strong>+5</strong>",
                  "aciklama": "−5'ten başlayıp her seferinde 2 ekleriz: −3, −1, 1, 3, 5 ve son sıçrayışla 7.",
                  "cizim": {
                    "min": -6,
                    "max": 8,
                    "isaretler": [
                      {
                        "deger": -5,
                        "etiket": "Başlangıç"
                      },
                      {
                        "deger": -3,
                        "etiket": "A"
                      },
                      {
                        "deger": -1,
                        "etiket": "B"
                      },
                      {
                        "deger": 1,
                        "etiket": "C"
                      },
                      {
                        "deger": 3,
                        "etiket": "Ç"
                      },
                      {
                        "deger": 5,
                        "etiket": "D"
                      },
                      {
                        "deger": 7,
                        "etiket": "Bitiş"
                      }
                    ]
                  }
                },
                {
                  "no": "ç",
                  "soru": "−13 ile +8 arasının eşit parçalara bölündüğü iki sayı doğrusunda kırmızı noktalar hangi tam sayılardır? Benzerlik ve farklılıklar nelerdir?",
                  "cevap": "<ul><li><strong>Birinci doğru</strong> (arada 6 kırmızı nokta, 7 eşit aralık, her aralık 3 birim): −10, −7, −4, −1, +2, +5</li><li><strong>İkinci doğru</strong> (arada 2 kırmızı nokta, 3 eşit aralık, her aralık 7 birim): −6, +1</li></ul>",
                  "aciklama": "−13 ile +8 arası 13 + 8 = 21 birimdir. Birincide 21 ÷ 7 = 3, ikincide 21 ÷ 3 = 7. <strong>Benzerlik:</strong> İkisinin de uçları ve toplam uzunluğu aynıdır. <strong>Fark:</strong> Bölme sayısı farklı olduğu için aralıkların uzunluğu ve noktaların değerleri farklıdır."
                }
              ]
            },
            {
              "tur": "Uygulayalım 3",
              "baslik": "Tam sayılar arasındaki uzaklık",
              "sayfa": 23,
              "sorular": [
                {
                  "no": "a",
                  "soru": "−2'ye 3 birim uzaklıktaki tam sayılar hangileridir?",
                  "cevap": "<strong>−5 ve +1</strong>",
                  "aciklama": "−2'den 3 birim sola gidersek −5'e, 3 birim sağa gidersek +1'e ulaşırız. Bir noktaya belli uzaklıkta, iki yönde iki sayı vardır."
                },
                {
                  "no": "b",
                  "soru": "Aralarında 5 birim uzaklık olan (1) iki negatif tam sayı, (2) biri negatif biri pozitif iki tam sayı yazınız.",
                  "cevap": "(1) Örnek: <strong>−1 ve −6</strong> · (2) Örnek: <strong>−2 ve +3</strong>",
                  "aciklama": "Birden fazla doğru cevap vardır. Kontrol: −1 ile −6 arası 6 − 1 = 5; −2 ile +3 arası 2 + 3 = 5. Başka örnekler: −3 ve −8; −4 ve +1.",
                  "ornekCevap": true
                },
                {
                  "no": "c",
                  "soru": "Eşit aralıklı sayı doğrusunda sırasıyla A, −7, B, −1, C, D noktaları var. Harflerin değerleri nedir?",
                  "cevap": "A = <strong>−10</strong>, B = <strong>−4</strong>, C = <strong>+2</strong>, D = <strong>+5</strong>",
                  "aciklama": "−7 ile −1 arası 6 birimdir ve arada 2 aralık vardır; her aralık 3 birim. −7'den 3 geri A = −10, −7'den 3 ileri B = −4, −1'den 3 ileri C = 2, sonra D = 5.",
                  "cizim": {
                    "min": -11,
                    "max": 6,
                    "isaretler": [
                      {
                        "deger": -10,
                        "etiket": "A"
                      },
                      {
                        "deger": -7
                      },
                      {
                        "deger": -4,
                        "etiket": "B"
                      },
                      {
                        "deger": -1
                      },
                      {
                        "deger": 2,
                        "etiket": "C"
                      },
                      {
                        "deger": 5,
                        "etiket": "D"
                      }
                    ]
                  }
                }
              ]
            }
          ]
        },
        {
          "slug": "sayfa-24",
          "sayfalar": [
            24
          ],
          "konu": "Uygulayalım 4: Matematik tarihi zaman şeridi",
          "giris": "Sayfa 24'te matematik tarihinden önemli isimlerin yer aldığı bir zaman şeridinde Milat'ı 0 kabul ediyor, yüzyıllar arasındaki farkı tam sayılarla hesaplıyoruz.",
          "guncelleme": "2026-12-04",
          "etkinlikler": [
            {
              "tur": "Uygulayalım 4",
              "baslik": "Matematik tarihi zaman şeridi",
              "sayfa": 24,
              "sorular": [
                {
                  "no": "a",
                  "soru": "Rhind Papirüsü'nün yazıldığı yüzyıl (MÖ 1650, yani MÖ 17. yüzyıl) ile Pisagor'un yaşadığı yüzyıl (MÖ 6. yüzyıl) arasında kaç yüzyıl vardır?",
                  "cevap": "<strong>11 yüzyıl</strong>",
                  "aciklama": "Zaman şeridinde Milat 0 kabul edilir; MÖ yüzyıllar negatif tarafa düşer. MÖ 17 → −17, MÖ 6 → −6. İkisi de aynı tarafta olduğundan uzaklık 17 − 6 = 11 yüzyıldır."
                },
                {
                  "no": "b",
                  "soru": "Pisagor'un yaşadığı yüzyıl (MÖ 6) ile John von Neumann'ın yaşadığı yüzyıl (MS 20) arasında kaç yüzyıl vardır?",
                  "cevap": "<strong>26 yüzyıl</strong>",
                  "aciklama": "MÖ 6 → −6, MS 20 → +20. Milat'ın farklı taraflarında olduklarından uzaklıklar toplanır: 6 + 20 = 26 yüzyıl.",
                  "cizim": {
                    "min": -18,
                    "max": 21,
                    "adim": 1,
                    "isaretler": [
                      {
                        "deger": -17,
                        "etiket": "Rhind"
                      },
                      {
                        "deger": -6,
                        "etiket": "Pisagor"
                      },
                      {
                        "deger": 0,
                        "etiket": "Milat"
                      },
                      {
                        "deger": 20,
                        "etiket": "Neumann"
                      }
                    ]
                  }
                }
              ]
            }
          ]
        },
        ...sayfalar25_40,
        ...sayfalar41_61,
        ...sayfalar62_81,
        ...sayfalar82_98,
        ...sayfalar99_116
      ]
    },
    {
      "no": 2,
      "ad": "Geometrik Nicelikler (1)",
      "sayfalar": [
        ...sayfalar118_127,
        ...sayfalar128_135,
        ...sayfalar136_147,
        ...sayfalar148_158
      ]
    },
    {
      "no": 3,
      "ad": "İstatistiksel Araştırma Süreci",
      "sayfalar": [
        ...sayfalar160_172,
        ...sayfalar173_189,
        ...sayfalar190_200
      ]
    },
    {
      "no": 4,
      "ad": "Dönüşüm",
      "sayfalar": [
        ...sayfalar202_217
      ]
    }
  ]
};
