import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const olustur = (sayfalar: number[], konu: string, cevap: string): CevapSayfasi => ({
  slug: `sayfa-${sayfalar[0]}-${sayfalar[sayfalar.length - 1]}`,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `9. sınıf Biyoloji ders kitabı ${konu} konu özeti ve sayfa çalışmaları.`,
  konuOzeti: [konu],
  etkinlikler: [{
    tur: 'Ders kitabı çalışmaları',
    baslik: konu,
    sayfa: sayfalar[0],
    sorular: [{
      no: 'Etkinlikler',
      soru: `${konu} ile ilgili kontrol noktaları, tablolar ve değerlendirme soruları`,
      cevap,
      ornekCevap: true,
    }],
  }],
});

export const biyoloji9Temalari: CevapSayfasi[][] = [
  [
    olustur([16, 17, 18, 19, 20, 21], 'Biyolojinin Önemi ve Bilimsel Gelişmeler', '<strong>Yaşam Bilimi: Biyoloji.</strong> Biyoloji canlıları yapıları, işlevleri, oluşumları, çevreleri ve birbirleriyle ilişkileri yönünden inceler. Biyolojinin sağlık, çevre, tarım, biyoteknoloji ve endüstri alanlarına katkıları dikkatle özetlenir. Bilimin tarihi gelişiminde gözlem, deney, mikroskop, hücre teorisi ve genetik alanındaki dönüm noktaları önemlidir.'),
    olustur([22, 23, 24, 25, 26, 27, 28, 29], 'Bilimin Doğası ve Bilimsel Araştırma', '<strong>Bilimsel yöntem.</strong> Gözlemden hipotez ve tahmine, deney tasarlamadan analiz ve sonuca ulaşmaya kadar basamaklar mantıksal sırayla uygulanır. Kontrol grubu, bağımsız-bağımlı değişkenler, tekrar ve örneklem büyüklüğü araştırmanın güvenirliğini sağlar. Hipotez bir tahmin değil, sınanabilir açıklamadır.'),
    olustur([30, 31, 32], 'Bilim Etiği', 'Bilim etiğinde insana, canlılara, çevreye ve veri bütünlüğüne saygı esastır. Araştırmalarda gönüllü rızası, gizlilik, zararı azaltma, yanlış veri üretmememe, önyargıdan kaçınma ve kaynak belirtme gerekir. Hayvan deneylerinde gereklilik, azaltma ve iyileştirme ilkeleri uygulanır.'),
    olustur([33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43], 'Canlıların Ortak Özellikleri ve Virüsler', '<strong>Hücresel yapı:</strong> Hücre canlıların temel yapı ve işlev birimidir. <strong>Enerji ve metabolizma:</strong> Beslenme, solunum, protein sentezi ve atık üretimi yaşamın devamı içindir. <strong>Büyüme-üreme:</strong> Büyüme boyut ve/veya hücre sayısındaki artıştır; üreme neslin devamını sağlar. <strong>Homeostazi:</strong> İç ortamın dengede tutulmasıdır. <strong>Adaptasyon:</strong> Nesiller boyunca çevreye uyum sağlayan kalıtsal özelliklerin artmasıdır. Virüsler hücre dışında etkinlik göstermez ve hücresel yapı taşımadıkları için canlılık sınırındadır.'),
    olustur([44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84], 'İnorganik ve Organik Moleküller, Enerji ve Tema Değerlendirme', '<strong>Su:</strong> Sıcaklık ayarlayıcı, çözücü ve taşıyıcıdır. <strong>Mineraller:</strong> Osmotik basınç, sinir- kas işlevi ve yapısal görevlerde rol alır. <strong>Karbonhidratlar:</strong> Hızlı enerji ve depo görevi; <strong>lipitler:</strong> uzun süreli enerji, zar ve izolasyon; <strong>proteinler:</strong> enzim, yapı, taşıma ve savunma; <strong>nükleik asitler:</strong> genetik bilgi ve protein sentezinde bilgi taşıma görevi görür. Enzimler düşen aktivasyon enerjisiyle tepkime hızını artırır ve sıcaklık/pH/derişime duyarlıdır. ATP hücre enerjisinin doğrudan kullanılabilir formudur. Tema değerlendirmesinde bu kavramlar ortak özellikler, molekül fonksiyonları ve örneklerle ilişkilendirilir.'),
  ],
  [
    olustur([98, 99, 100, 101, 102, 103, 104, 105], 'Hücre ve Hücre Çeşitliliği', '<strong>Hücre teorisi:</strong> Tüm canlılar hücrelerden oluşur, hücreler yaşamın temel birimi ve yeni hücreler var olan hücrelerden oluşur. Prokaryot hücrelerde çekirdek zarfı yoktur; ökaryot hücrelerde çekirdek ve zarlı organeller vardır. Bitki hücresinde hücre duvarı, büyük merkezi koful ve kloroplast bulunurken hayvan hücresinde bulunmaz.'),
    olustur([106, 107, 108, 109, 110, 111, 112, 113], 'Hücre Membranı ve Madde Taşınması', 'Hücre zarında sıvı mozaik yapıda fosfolipit çift tabaka ve gömülü proteinler vardır. Difüzyon, osmoz, kolaylaştırılmış difüzyon konsantrasyon farkına bağlı pasif taşımadır. Aktif taşıma ATP kullanır. Endositoz-exositoz büyük parçacıkların zar üzerinden taşınmasını sağlar. Hipotonik, izotonik ve hipertonik ortamlar su hareketini belirler.'),
    olustur([114, 115, 116, 117, 118, 119, 120, 121, 122, 123], 'Hücreden Organizmaya Yapı ve Küçük Moleküller', 'Hücreler dokuları, dokular organları, organlar sistemleri oluşturur. DNA ve RNA nükleik asitlerdir; DNA genetik bilgiyi kalıcı olarak, RNA sentez sürecinde taşıyıcı ve düzenleyici roller üstlenir. Küçük moleküllerin hücre içi taşınması seçici geçirgen zardan ve protein kanallarından yararlanır.'),
    olustur([124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151], 'Sınıflandırma, Üç Üst Âlem ve Biyoçeşitlilik', 'Canlılar ortak özelliklere göre sınıflandırılır. Üç üst âlem yaklaşımında Bacteria, Archaea ve Eukarya; ekaryotlar içinde protista, fungi, plantae ve animalia grupları ele alınır. Bilimsel isimlendirme cins ve tür adlarından oluşur. Biyoçeşitlilik gen, tür ve ekosistem düzeylerinde çeşitlilik demektir. Ekosistem hizmetleri besin, oksijen, su döngüsü, toprak oluşumu ve iklim dengesiyle ilgilidir. Tema değerlendirmesinde hücre, taşınma, sınıflandırma ve biyoçeşitlilik ilişkili sorularla ölçülür.'),
  ],
];
