import type { CevapSayfasi } from '../types';

const G = '2026-12-05';

const veriler = [
  {
    sayfa: 94,
    konu: 'Life in the Neighbourhood & City: Kent kavramları',
    ozet: 'Kent gelişimi, şehir hizmetleri ve gelecek şehirleriyle ilgili terimleri eşleştirme.',
    cevap: '<strong>1.</strong> commercial district, public transport, renewable energy, green spaces, traffic congestion, public amenities, municipality, carbon footprint, pedestrian zone. <strong>2.</strong> 1-a, 2-d, 3-g, 4-j, 5-b, 6-e, 7-c, 8-f, 9-i (h fazla). <strong>3.</strong> Kent hizmetleri: commercial district, green spaces, municipality, pedestrian zone, public transport, traffic congestion, sustainable development. Gelecek şehirleri: urbanisation, renewable energy, carbon footprint, smart city. <strong>4.</strong> Görsellerde yeşil altyapı, toplu taşıma ve akıllı şehir uygulamaları örneklenir.',
  },
  {
    sayfa: 95,
    konu: 'Life in the Neighbourhood & City: Şehir planlama',
    ozet: 'Dijital hikâyedeki şehir planlama fikirlerini sıralama ve sesleri çalışma.',
    cevap: '<strong>1.</strong> e, c, b, a, d. <strong>2.</strong> Şehirlerde yeşil alanlar, uygun fiyatlı konutlar, güvenli yaya bölgeleri ve akıllı ulaşım sistemleri bulunmalıdır. <strong>3. Örnek:</strong> “Green spaces make cities healthier.”',
    ornek: true,
  },
  {
    sayfa: 96,
    konu: 'Life in the Neighbourhood & City: Şehir hizmetleri kelimeleri',
    ozet: 'Kent planlamasıyla ilgili dinleme metnini tamamlama ve doğru kelimeyi seçme.',
    cevap: '<strong>1.</strong> a-affordable housing, b-public safety, c-residential area, d-public amenities, e-urban farming, f-zoning, g-urban renewal, h-waste management, i-urban mobility; sustainable city fazla. <strong>2.</strong> 1-traffic congestion, 2-renewable energy, 3-urbanise, 4-public amenities, 5-optimise.',
  },
  {
    sayfa: 97,
    konu: 'Life in the Neighbourhood & City: Görsel ve terim eşleştirme',
    ozet: 'Kent yaşamı görsellerini ve şehir planlama terimlerini eşleştirme.',
    cevap: '<strong>1.</strong> İşaretlenecek ifadeler: green spaces, residential areas, public transport, renewable energy, traffic congestion. <strong>2.</strong> 1-green spaces, 2-renewable energy, 3-traffic congestion, 4-public transport. <strong>3.</strong> a-residential areas, b-renewable energy, c-urban farming, d-public transport, e-urban planning, f-smart city, g-carbon footprint.',
  },
  {
    sayfa: 98,
    konu: 'Life in the Neighbourhood & City: Geçmişteki şehir projeleri',
    ozet: 'Dolaylı anlatım ve ettirgen yapı içeren örnekleri tanıma.',
    cevap: '<strong>1.</strong> İşaretlenecek cümleler: a, b, d, e. <strong>2.</strong> Olivia said that a good city needed green spaces and public amenities. Yoko explained that good public transport was essential. Our municipality had the bus station redesigned and the park renewed. <strong>3.</strong> Örnek: The municipality had the roads repaired before the festival.',
    ornek: true,
  },
  {
    sayfa: 99,
    konu: 'Life in the Neighbourhood & City: Dil yapıları',
    ozet: 'Geçmişte tamamlanan şehir projelerini dolaylı anlatım ve ettirgen yapıyla ifade etme.',
    cevap: '<strong>1.</strong> 1-had started, 2-had the recycling bins replaced, 3-had already optimised, 4-had been planning, 5-had improved, 6-had the roads repaired, 7-had finished, 8-had supported. <strong>2. Örnek:</strong> The city council said that they had improved the park. The municipality had the streetlights repaired last month.',
    ornek: true,
  },
  {
    sayfa: 100,
    konu: 'Life in the Neighbourhood & City: Sorumlu şehir planlaması',
    ozet: 'Belediyenin sürdürülebilir şehir projelerini anlatan metni anlama.',
    cevap: '<strong>1.</strong> c) How a municipality planned sustainable city projects with responsibility and compassion. <strong>2.</strong> Paragraflar sırasıyla şehir planlama girişimini, ulaşım ve kamu alanlarını, gönüllüleri ve yenilenebilir enerjiyi, geleceğe dönük değerleri anlatır. <strong>3.</strong> Anahtar kelimeler: infrastructure, affordable housing, green spaces. <strong>4.</strong> Projeler şehri yaşanabilir ve çevre dostu yapmayı, konut ve yeşil alanları geliştirmeyi amaçlar. Sürdürülebilirlik kaynakları korur. Mühendisler, şehir plancıları ve gönüllüler katkı verir. Trafik toplu taşımayı iyileştirerek ve yaya bölgeleri oluşturarak azaltılabilir.',
  },
  {
    sayfa: 101,
    konu: 'Life in the Neighbourhood & City: Geleceğin şehri blogu',
    ozet: 'Şehrin gelecekte nasıl gelişebileceğini anlatan blog yazısı hazırlama.',
    cevap: '<strong>Örnek blog yazısı:</strong><br><em>My City in the Future</em><br>In the future, my city will have more parks and safer walking paths. The municipality should improve public transport so fewer people need to drive. Solar panels could provide clean energy for public buildings. New affordable homes should be built near schools and services. Residents can help by recycling and keeping shared spaces clean. These changes would reduce pollution and make the city healthier and more welcoming for everyone.',
    ornek: true,
  },
  {
    sayfa: 102,
    konu: 'Life in the Neighbourhood & City: TOKİ ve toplumsal yaşam',
    ozet: 'Uygun fiyatlı konut ve şehir hizmetleri metnine göre doğru-yanlış.',
    cevap: '<strong>1.</strong> c) TOKİ: Building Homes, Building Hope. <strong>2.</strong> F (TOKİ uygun fiyatlı konut sağlamayı amaçlar), T, T, F (bazı projeler çevre dostu malzeme ve yeşil alan içerir), F (okul, park ve diğer ortak hizmetler bulunabilir), T. Benzer örneklerle ilgili grup çalışması kişisel yanıttır.',
    ornek: true,
  },
  {
    sayfa: 103,
    konu: 'Life in the Neighbourhood & City: Our City, Our Future',
    ozet: 'Mahalle iyileştirmeleri ve çocukların sürdürülebilir şehir için önerileri.',
    cevap: '<strong>1.</strong> Proje okulun yakınındadır; uygun fiyatlı konutlar ve yaya bölgesi içerecektir. <strong>2.</strong> Park temizlenir ve banklar boyanır. <strong>3.</strong> Yenilenebilir enerji ve şehir tarımıyla karbon ayak izi azaltılabilir. <strong>4.</strong> Zoe ağaç diker, Luke geri dönüşümü teşvik eder, Mia toplu taşıma kullanıp enerji tasarrufu yapar, Aras park için küçük bir bahçe tasarlar.',
  },
  {
    sayfa: 104,
    konu: 'Life in the Neighbourhood & City: Mahalle geliştirme projesi',
    ozet: 'Mahalledeki bir sorunu çözmeye yönelik bilgilendirici poster hazırlama.',
    cevap: '<strong>Örnek poster:</strong><br><em>More Trees, Cleaner Streets!</em><br>Join us at the neighbourhood park on Saturday at 10 a.m. We will plant trees, collect litter and add recycling bins. A greener area can improve air quality and give families a pleasant place to relax. Bring gloves and a reusable water bottle. Everyone is welcome!',
    ornek: true,
  },
  {
    sayfa: 105,
    konu: 'Life in the Neighbourhood & City: Akıllı ve yeşil şehir',
    ozet: 'Şehir yenileme metnini tamamlama ve projeyle ilgili soruları cevaplama.',
    cevap: '<strong>1.</strong> 1-eco-friendly, 2-public transport, 3-green spaces, 4-sustainably, 5-smart city. <strong>2.</strong> Projeyi belediye başlatmıştır. Belediye başkanı iki yıl önce başladığını söylemiştir. Hedefler ulaşımı iyileştirmek, trafik ve kirliliği azaltmak, yeşil alanları artırmaktır. Mahalleler daha temiz ve güvenli olmuştur. Kamu binalarına güneş panelleri kurulmuş, parklar yeşil alanlar ve şehir tarımı bölümleriyle yenilenmiştir. Bu değişiklikler sürdürülebilir yaşamı ve yerel gıda üretimini destekler.',
  },
  {
    sayfa: 106,
    konu: 'Life in the Neighbourhood & City: Bright Future City şarkısı',
    ozet: 'Şehirlerin sürdürülebilir geleceğini anlatan şarkıyı dinleyip boşlukları doldurma.',
    cevap: '<strong>1.</strong> bright, <strong>2.</strong> build, <strong>3.</strong> Smart city, <strong>4.</strong> Renewable, <strong>5.</strong> grow, <strong>6.</strong> lead.',
  },
].map((v): CevapSayfasi => ({
  slug: `sayfa-${v.sayfa}`,
  sayfalar: [v.sayfa],
  guncelleme: G,
  konu: v.konu,
  giris: `8. sınıf İngilizce (ÇYDEM) ders kitabının ${v.sayfa}. sayfasındaki etkinliklerin cevapları.`,
  etkinlikler: [{
    tur: 'Theme 5',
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

export const ingilizce8DersTema5 = veriler;
