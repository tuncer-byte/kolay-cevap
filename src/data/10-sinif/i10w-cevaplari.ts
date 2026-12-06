import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (sayfalar: number[], konu: string, cevap: string): CevapSayfasi => ({
  slug: `sayfa-${sayfalar[0]}-${sayfalar[sayfalar.length - 1]}`,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `10. sınıf İngilizce çalışma kitabı ${konu} cevapları.`,
  konuOzeti: [konu],
  etkinlikler: [{
    tur: 'Çalışma kitabı etkinlikleri',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Etkinlikler',
      soru: `${konu} bölümündeki alıştırmalar`,
      cevap,
      ornekCevap: true,
    }],
  }],
});

export const ingilizce10CalismaTemalari: CevapSayfasi[][] = [
  [
    olustur(
      [9, 10, 11, 12, 13, 14],
      'School Life & Education',
      '<strong>Okul türleri metni:</strong> Başlık eşleştirme A-2, B-6, C-3, D-5, E-1; 4 fazladır. Bilgi bulma: 1-C, 2-E, 3-B, 4-D, 5-A. ' +
        '<strong>Doğru/yanlış:</strong> 1-T, 2-F (ilkokul öğrencileri bütün gün farklı öğretmenlerle çalışmaz), 3-T, 4-T, 5-F. ' +
        '<strong>Tanımlar:</strong> 1-pre-school education, 2-extracurricular activities, 3-secondary education, 4-boarding school, 5-educational system. ' +
        '<strong>Kelime bulmaca:</strong> 1-staffroom, 2-dormitory, 3-courtyard, 4-anxiety, 5-chess, 6-badminton, 7-volleyball, 8-art club, 9-coding club, 10-locker room, 11-food technology room, 12-diploma, 13-prayer room, 14-classwork. ' +
        '<strong>Question tags:</strong> 1-doesn’t it? 2-don’t you? 3-aren’t they? 4-is he? 5-can’t we? ' +
        'Ses dosyasıyla çözülen dinleme ve tonlama etkinlikleri ilgili kayıttan kontrol edilmelidir. Açık uçlu okul tanıtımı sorularında okul türü, yer, tesisler, etkinlikler ve duygular belirtilir.',
    ),
  ],
  [
    olustur(
      [15, 16, 17, 18, 19, 20],
      'Classroom Life & Learning',
      '<strong>Learning Styles metni:</strong> En uygun konu 3 (Different ways of learning and studying). Başlık fotoğrafları sırasıyla note-taking, mind mapping ve self-assessment yöntemlerini gösterir. ' +
        '<strong>Doğru/yanlış/not mentioned:</strong> 1-T, 2-F (mind map tek merkezî fikirle başlar), 3-T, 4-T, 5-NM. Kısa cevaplar: kısa cümleler, anahtar kelimeler ve başlıklar notları kolaylaştırır; renkler, semboller ve resimler zihin haritasını ilgi çekici yapar; öz değerlendirme ilerlemeyi, eksikleri ve hedefleri belirlemeye yarar. ' +
        '<strong>Kelime tanımları:</strong> 1-summarise, 2-brainstorming, 3-analyse, 4-visualise, 5-connection. Bilgisayar bulmacası: 1-log out, 2-upload, 3-click, 4-delete, 5-keyboard, 6-computer; 7-switch on, 8-homepage. ' +
        '<strong>Gelecek zaman örnekleri:</strong> 1-is having, 2-will order, 3-is getting, 4-is going to rain, 5-am going to buy, 6-will answer, 7-will take, 8-am seeing. Ses kaydına bağlı alıştırmalar kayıttan yanıtlanmalıdır.',
    ),
  ],
  [
    olustur(
      [21, 22, 23, 24, 25, 26],
      'Personal Life & Well-Being',
      '<strong>Sağlıklı yaşam metni:</strong> En uygun başlık 2 (Healthy Living for a Better Life). Metinde geçmeyen konular 1 (fashion and clothing styles) ve 2 (medical history and treatments). Kısa cevaplar: öz bakım uyarı işaretlerini fark edip ihtiyaçlara yanıt vermek için önemlidir; baş dönmesi ve nefes almada güçlük acil yardım gerektirir; fiziksel etkinlik beden ve zihni destekler; egzersize ek olarak uyku, su ve düzenli öğünler gerekir; bu alışkanlıklar uzun vadede daha sağlıklı ve mutlu yaşamı destekler. ' +
        '<strong>Tanımlar:</strong> 1-self-care, 2-well-being, 3-dizzy, 4-painful, 5-ambitious. Hastalık sözcükleri: 1-allergic reaction, 2-diabetes, 3-acne, 4-malaria, 5-chickenpox, 6-measles, 7-allergy, 8-sore throat. ' +
        '<strong>Öneri eşleştirmesi:</strong> 1-a, 2-b, 3-d, 4-c, 5-e. <strong>Sıfatlar:</strong> 1-boring, 2-amazed, 3-exhausting, 4-stressed, 5-relaxed, 6-exciting. ' +
        '<strong>Karşılaştırmalar:</strong> 1-as fit as, 2-like, 3-alike, 4-the same as, 5-alike. Planlanmış gelecek etkinliklerinde takvim/saat bilgisi varsa Present Simple veya Present Continuous kullanılabilir.',
    ),
  ],
  [
    olustur(
      [27, 28, 29, 30, 31, 32],
      'Family Life & Home',
      '<strong>Geçmiş alışkanlıklar:</strong> 1-was, 2-were, 3-were, 4-there was, 5-there was, 6-there were, 7-was, 8-was. Diyalogda: 1-wasn’t it?, 2-was, 3-used to wake up, 4-could hear, 5-use to do, 6-used to milk, 7-worked, 8-didn’t watch, 9-sit, 10-were. ' +
        '<strong>Cümle düzeltmeleri:</strong> 1-could play, 2-doğru, 3-didn’t use to like, 4-saw, 5-doğru, 6-had fun, 7-doğru, 8-couldn’t swim, 9-ate, 10-used to run. ' +
        '<strong>Sue metni:</strong> Ailesiyle ilgili aile üyeleri, günlük rutinler/ev işleri, ev türleri ve hobilerden söz edilir. Sue anne-babası ve erkek kardeşi Tom’la yaşar; eskiden kırsalda müstakil bir evde yaşamışlardır. Babası şimdi sörf yapar, annesi okçulukla ilgilenir; Sue’nun hobisi ata binmek, Tom’unki korku filmleri ve gerilim filmleridir. ' +
        '<strong>Kelime eşleştirme:</strong> 1-sibling, 2-detached house, 3-household chore, 4-farmhouse, 5-commute. Bulmaca: nuclear family, romantic comedy, trekking, treehouse, houseboat, sitcom, immediate family, archery. Yazma sorularında Simple Past, <em>used to</em> ve <em>could</em> kullanılır.',
    ),
  ],
  [
    olustur(
      [33, 34, 35, 36, 37, 38],
      'Life in the Neighbourhood, City & Social Life',
      '<strong>Ulaşım metninin başlığı:</strong> 4 (How to Travel Wisely in Big Cities). İstanbul’da vapur Boğaz manzarası ve rahat yolculuk sağlar; hava koşulları gecikme/iptal yaratabilir. Amsterdam’da bisiklet ekonomik, çevreci ve zaman kazandırıcıdır; yoğun yollarda güvensiz, uzun yolculuklarda rahatsız edici olabilir. New York’ta metro verimli ve geniş bağlantılıdır; bazı hatlarda gecikme olur ve gece geç/çok erken saatlerde güvensiz hissedilebilir. ' +
        '<strong>Kısa cevaplar:</strong> Ulaşım seçeneği şehrin özelliklerine göre değişir; vapur planı hava durumundan etkilenir; Amsterdam bisiklet yolları sağlar; New York metrosunda gece geç veya sabah çok erken saatlerde bazı kişiler kendini güvensiz hisseder. ' +
        '<strong>Kelime tanımları:</strong> time-consuming, prone, affordable, eco-friendly, time-saving, efficient, uncomfortable. Past Progressive + Simple Past örneği: <em>I was walking home when it started to rain.</em> Ses kaydına bağlı mahalle diyaloğu soruları kayıtla kontrol edilir.',
    ),
  ],
  [
    olustur(
      [39, 40, 41, 42, 43, 44],
      'Life in the World & Culture',
      '<strong>Van kahvaltısı metni:</strong> En uygun başlık 4 (Cultural Breakfast Habits). Geleneksel Türk kahvaltısı peynir, zeytin, yumurta, bal, reçel, ekmek ve çaydan oluşur; Van’a özgü örnekler otlu peynir ve tandır ekmeğidir. Kahvaltı kültürü birlikteliği, misafirperverliği ve aile bağlarını vurgular. ' +
        '<strong>Kısa cevaplar:</strong> Yemek festivalleri kültür, gelenek ve sağlıklı beslenme farkındalığını paylaşır; Türk kahvaltısı çeşitliliği, tazeliği ve mutfak mirasıyla bilinir; yerel ürünler ve gelenekler bölgelere göre değişir; Van kahvaltısı doğal kaynakları ve tarım geleneklerini yansıtır. ' +
        '<strong>Kelime eşleştirme:</strong> 1-receipt, 2-shelf, 3-snack, 4-trolley, 5-cashier, 6-shop, 7-discount. Karışık kelimeler: gluten-free, dairy-free, sugar-free, halal, delicious, home-made, vegetarian, vegan, grilled, fried. ' +
        '<strong>Diyalog:</strong> 1-Do you want to grab a bite? 2-Let’s eat out tonight! 3-I’m not into spicy food! 4-I’ll pick up a salad! 5-Could you lend a hand for this? “It’s a piece of cake!” fazladır.',
    ),
  ],
  [
    olustur(
      [45, 46, 47, 48, 49, 50],
      'Life in Nature & Global Problems',
      '<strong>Yenilenebilir enerji metni:</strong> Ana fikir 3 (daha temiz ve sağlıklı bir gezegen için yenilenebilir enerjiye geçiş). Fotoğraflar bağlama göre güneş, rüzgâr ve jeotermal enerjiyi gösterir. ' +
        '<strong>Doğru/yanlış/not mentioned:</strong> 1-T, 2-T, 3-NM, 4-F (jeotermal enerji hava durumuna ve yalnızca volkanik etkinliğe bağlı değildir), 5-F (metin bilinçli geçiş ve önlem gereğini vurgular). ' +
        '<strong>Diyalog:</strong> 1-greenhouse gases, 2-global warming, 3-climate change, 4-raise awareness, 5-carbon footprint. Bulmaca: 1-groundwater, 2-overpopulation, 3-poverty, 4-limit, 5-landslide, 6-reuse, 7-urbanisation, 8-industrialisation, 9-deforestation. ' +
        '<strong>Örnek karşılaştırma:</strong> <em>Solar energy comes from sunlight and works best in sunny places. Wind energy uses moving air and needs open, windy areas. Both are renewable and help reduce greenhouse gas emissions.</em>',
    ),
  ],
  [
    olustur(
      [51, 52, 53, 54, 55, 56],
      'Life in the Universe & the Future',
      '<strong>Gezegen metni:</strong> En uygun başlık 3 (Strange Planets in Our Solar System). Gezegen eşleştirme: 1-Jupiter, 2-Mercury, 3-Jupiter, 4-Venus, 5-Mercury. Çoktan seçmeli: 1-C, 2-B, 3-A, 4-B. Merkür gündüz çok sıcak olabilir; Venüs Dünya’ya benzer boyut ve yüzey çekimine sahiptir ancak yoğun zehirli atmosferi vardır; Jüpiter’in uydularında okyanus olasılığı araştırılmaktadır. ' +
        '<strong>Kelime tanımları:</strong> collect data, robot, revolve, rare, celestial, weird. Bulmaca: astronaut, rocket, galaxy, atmosphere, telescope, universe, satellite, orbit. ' +
        '<strong>Diyalog:</strong> 1-a (it’s a small world!), 2-e (it felt like being a man on the moon!), 3-d (this is a whole new world!), 4-c (a star is born!). Durum eşleştirme: 1-b, 2-d, 3-a, 4-c. ' +
        '<strong>Örnek uzay görevi paragrafı:</strong> <em>I stayed in a space capsule near Mars. I felt amazed when I landed because the landscape was completely new. I collected data about the surface. If I get another chance, I will travel there again.</em>',
    ),
  ],
];
