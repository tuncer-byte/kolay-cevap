import type { CevapSayfasi } from '../types';

const G = '2026-12-05';

const veriler = [
  {
    sayfa: 140,
    konu: 'Life in the Universe & The Future: Tema girişi',
    ozet: 'Dijital hikâyenin ana konusunu belirleme.',
    cevap: 'b) search for habitable planets and famous space missions.',
  },
  {
    sayfa: 141,
    konu: 'Life in the Universe & The Future: Uzay ve gelecek',
    ozet: 'Uzay ve gelecekle ilgili görselleri yorumlama.',
    cevap: '<strong>1.</strong> Görsellerde gelişmiş teknolojiyle çalışan üç robot bulunur. <strong>2.</strong> Robotlar tekrarlayan veya tehlikeli işlerde insanlara yardımcı olabilir; insanlar karar verme ve denetim sorumluluğunu korumalıdır.',
    ornek: true,
  },
  {
    sayfa: 142,
    konu: 'Life in the Universe & The Future: Uzay görevleri',
    ozet: 'Dijital hikâyedeki uzay kelimelerini seçme, görsellerle eşleştirme ve sınıflandırma.',
    cevap: '<strong>1.</strong> space, habitable planets, telescopes, space station, black holes, orbit, global change, galaxies (sustainability işaretlenmez). <strong>2.</strong> 1-e, 2-i, 3-a, 4-c, 5-g, 6-b, 7-f, 8-d (h fazla). <strong>3.</strong> Yaşanabilir gezegenler ve uzay görevleri: space, habitable planets, telescopes, space station, black holes, orbit, galaxies. Gelecek planları ve umutları: global change, sustainability. <strong>4.</strong> Konuşma kişisel yanıttır. <strong>5.</strong> Astronotlar uzay görevleri ve deneyleri yürütür; iklimi, gezegenleri ve uzay teknolojilerini inceleyebilir.',
    ornek: true,
  },
  {
    sayfa: 143,
    konu: 'Life in the Universe & The Future: Uzay hikâyesi ve telaffuz',
    ozet: 'Dijital hikâyedeki cümleleri sıralama ve v, w, y, z seslerini çalışma.',
    cevap: '<strong>1.</strong> f, c, d, e, a, b. <strong>2.</strong> Dinleme cümlelerinde v, w, y ve z harfleri vurgulanır. <strong>3.</strong> Kişisel yanıttır. <strong>4. Örnek:</strong> <em>I wish I were on a space mission. We can view the Milky Way. Scientists study vast zones in the universe.</em>',
    ornek: true,
  },
  {
    sayfa: 144,
    konu: 'Life in the Universe & The Future: Uzay araştırmaları kelimeleri',
    ozet: 'Uzay araştırmalarını anlatan dinleme metnini tamamlama ve kelime seçme.',
    cevap: '<strong>1.</strong> 1-space travel, 2-space station, 3-habitable planets, 4-galaxies, 5-challenges, 6-opportunities, 7-space (sustainability fazla). <strong>2.</strong> 1-potentially, 2-unknown, 3-forward-thinking, 4-confidently. <strong>3.</strong> Görseldeki kelimeler: habitable planets, space probes, galaxy, global change, telescope. <strong>4.</strong> 1-space travel, 2-Mars, 3-the Milky Way, 4-the Moon (future fazla).',
  },
  {
    sayfa: 145,
    konu: 'Life in the Universe & The Future: Uzay araştırmalarında koşullar',
    ozet: 'Uzay araştırmalarıyla ilgili cümle başlangıçlarını ve sonlarını eşleştirme.',
    cevap: '<strong>1.</strong> 1-C, 2-A, 3-F, 4-B, 5-E (D fazla). <strong>2.</strong> Üç cümle yazma etkinliği kişisel yanıttır.',
    ornek: true,
  },
  {
    sayfa: 146,
    konu: 'Life in the Universe & The Future: Geçmişle ilgili dilekler',
    ozet: 'Geçmişte gerçekleşmeyen koşullar ve şimdiki dilekler için fiil biçimlerini tamamlama.',
    cevap: '<strong>1.</strong> had collected / would have discovered. <strong>2.</strong> were. <strong>3.</strong> had built / would have reached. <strong>4.</strong> hadn’t observed / wouldn’t have understood. <strong>5.</strong> were. <strong>6.</strong> had pursued / might have achieved.',
  },
  {
    sayfa: 147,
    konu: 'Life in the Universe & The Future: Uzay araştırmalarına yönelik dilekler',
    ozet: 'Dijital hikâyedeki dilek ve gerçekleşmemiş koşul cümlelerini belirleme.',
    cevap: '<strong>1.</strong> Hikâyede geçenler: b, c, d, e. <strong>2.</strong> Örnek açıklama: “I wish I were in the shuttle right now.” konuşmacının şu anda mekikte olmadığını ama orada olmayı istediğini anlatır. <strong>3.</strong> Dinleme diyaloğundaki cümleleri biçim ve anlam bakımından tartışma kişisel yanıttır.',
    ornek: true,
  },
  {
    sayfa: 148,
    konu: 'Life in the Universe & The Future: Yıldızlar arasında umut',
    ozet: 'Uzay araştırmalarının insanlığın umut ve gelecek hedefleriyle ilişkisini anlama.',
    cevap: '<strong>1.</strong> b) How space exploration reflects human ambition and hope for a better future. <strong>2.</strong> Paragraflar sırasıyla insan merakını ve yaşanabilir gezegen arayışını; geçmiş görevlerin bugünkü araştırmalara katkısını; genç bilim insanlarının hedeflerini; geleceğe yatırım ve iş birliği mesajını anlatır. <strong>3.</strong> Örnek anahtar kelimeler: interstellar, Moon, Mars. <strong>4.</strong> İnsanlık yeni dünyaları keşfetmek ve evrendeki yerini anlamak ister. Ay ve Mars görevleri güncel araştırmalara bilgi sağlamıştır. Genç bilim insanları çığır açan görevlere katılmak ister. “Yet it is never too late” keşif ve ilerleme için hâlâ zaman olduğunu anlatır. Güven, iş birliği ve Dünya ile evrene saygı önemlidir.',
  },
  {
    sayfa: 149,
    konu: 'Life in the Universe & The Future: Uzay günlüğü',
    ozet: 'Uzak bir gezegene astronot olarak yapılan yolculuğu günlük biçiminde anlatma.',
    cevap: '<strong>Örnek günlük:</strong><br><em>Date: 12 June 2040<br>Today our crew reached a distant planet. I observed its surface with a telescope and collected data with a space probe. The mission was challenging, but my team solved each problem together. I felt excited when we found signs of water. I hope future missions will protect the planet while searching for life. If we continue to cooperate, we may make important discoveries.</em> Akran değerlendirmesi kişisel yanıttır.',
    ornek: true,
  },
  {
    sayfa: 150,
    konu: 'Life in the Universe & The Future: Uzayla ilgili ilginç bilgiler',
    ozet: 'Uzay hakkındaki ilginç bilgiler metninin başlığını ve doğru-yanlış ifadelerini belirleme.',
    cevap: '<strong>1.</strong> d) Amazing Facts About Space and Exploration. <strong>2.</strong> F (Ay barut gibi kokar), T, F (evrende Dünya’daki kum tanelerinden daha çok yıldız vardır). Grup paylaşımı kişisel yanıttır.',
    ornek: true,
  },
  {
    sayfa: 151,
    konu: 'Life in the Universe & The Future: Beyond the Stars',
    ozet: 'Teknofest’teki uzay macerası hikâyesini ve öğrencilerin planlarını anlama.',
    cevap: '<strong>1.</strong> Öğrenciler Ay yörüngesini gösteren holografik gözlemevi ve okullarında okumuş bir astronotla karşılaşır. <strong>2.</strong> Sürdürülebilir roketler ve yenilenebilir enerji projeleri. <strong>3.</strong> Aras, teknolojinin çok geliştiğini ama akıllıca kullanılmasını söyler. <strong>4.</strong> Cesurca yenilik yaparken gezegene ve insanlara karşı duyarlı olmak gerekir. <strong>5.</strong> Gelecek yıl yıldızlararası yolculuk için bir model geliştirecekler. Ek sorular kişisel yanıttır.',
  },
  {
    sayfa: 152,
    konu: 'Life in the Universe & The Future: Uzay broşürü ve öz değerlendirme',
    ozet: 'Yaşanabilir gezegenler ve önemli uzay görevleri hakkında broşür tasarlama.',
    cevap: '<strong>1.</strong> Broşürde uzay araştırmalarının önemi, yaşanabilir gezegen arayışı, exoplanet ve yaşanabilir bölge kavramları ve önemli uzay görevleri açıklanır. Görseller ve kısa bilgilendirici metinler eklenir. <strong>2.</strong> Öğrenciler tema hedeflerine ilişkin gelişimlerini öz değerlendirir.',
    ornek: true,
  },
  {
    sayfa: 153,
    konu: 'Life in the Universe & The Future: Uzay araştırmaları alıştırmaları',
    ozet: 'Evrenin anlatıcı olduğu metni kelimelerle tamamlama ve ifadeleri doğru-yanlış değerlendirme.',
    cevap: '<strong>1.</strong> 1-exploration, 2-discovered, 3-habitable, 4-launch, 5-futuristic (galaxies fazla). <strong>2.</strong> F (Evren insanları binlerce yıldır izler), T, F (gezegenler Güneş Sistemi’nin dışında keşfedilmiştir), T, T, T. <strong>3.</strong> Örnek: <em>You should have protected my forests. You could have reduced pollution. You should choose sustainable technologies to care for Earth.</em>',
    ornek: true,
  },
  {
    sayfa: 154,
    konu: 'Life in the Universe & The Future: Skybound ve tema değerlendirmesi',
    ozet: 'Şarkı boşluklarını doldurma, kelimeleri tanımlarla eşleştirme ve tema sonu görevlerini cevaplama.',
    cevap: '<strong>1.</strong> Şarkının konusu için tahmin kişisel yanıttır. <strong>2.</strong> Şarkı: 1-Crew, 2-probes, 3-stars, 4-Visions, 5-Earth. <strong>3.</strong> 1-d, 2-c, 3-b, 4-a, 5-f (e fazla). <strong>4.</strong> Tema sonu metni: 1-habitable planets, 2-telescopes, 3-space probes, 4-space travel, 5-galaxies (orbit fazla). Çoktan seçmeli cevaplar: A, B, B, D, C, A, B. Yeni uzay görevi tasarlama grup çalışmasıdır.',
    ornek: true,
  },
].map((v): CevapSayfasi => ({
  slug: `sayfa-${v.sayfa}`,
  sayfalar: [v.sayfa],
  guncelleme: G,
  konu: v.konu,
  giris: `8. sınıf İngilizce (ÇYDEM) ders kitabının ${v.sayfa}. sayfasındaki etkinliklerin cevapları.`,
  etkinlikler: [{
    tur: 'Theme 8',
    baslik: v.konu,
    sayfa: v.sayfa,
    sorular: [{
      no: 'Etkinlikler',
      soru: v.ozet,
      cevap: v.cevap,
      ...('ornek' in v && v.ornek ? { ornekCevap: true } : {}),
    }],
  }],
}));

export const ingilizce8DersTema8 = veriler;
