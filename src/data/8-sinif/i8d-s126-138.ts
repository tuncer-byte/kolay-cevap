import type { CevapSayfasi } from '../types';

const G = '2026-12-05';

const veriler = [
  {
    sayfa: 124,
    konu: 'Life in Nature & Global Problems: Tema girişi',
    ozet: 'Dijital hikâyenin ana konusunu belirleme.',
    cevap: 'a) nature and global issues.',
  },
  {
    sayfa: 125,
    konu: 'Life in Nature & Global Problems: Tema görselleri',
    ozet: 'Teknoloji ve çevre sorunlarını tema görsellerinden yorumlama.',
    cevap: '<strong>Örnek:</strong> Görsellerde yapay zekâ, robotlar, dijital ağlar ve akıllı şehirlerin yanı sıra hava kirliliği, kuraklık, atık ve ormansızlaşma gibi sorunlar görülür. Temiz ve sürdürülebilir çevre ile kirlenmiş sanayi ortamı karşılaştırılır.',
    ornek: true,
  },
  {
    sayfa: 126,
    konu: 'Life in Nature & Global Problems: Teknoloji ve çevre',
    ozet: 'Dijital hikâyedeki kelimeleri belirleme, görsellerle eşleştirme ve konuları sınıflandırma.',
    cevap: '<strong>1.</strong> pollution, consumption, device, technology, treatment, application (robot işaretlenmez). <strong>2.</strong> 1-g, 2-d, 3-b, 4-e, 5-f, 6-a (c fazla). <strong>3.</strong> a ve b. Görseller; yapay zekâ, robotlar, dijital ağlar, akıllı şehirler ve hava kirliliği, kuraklık, atık, ormansızlaşma gibi çevre sorunlarını gösterir. <strong>4.</strong> Örnek: <em>Some inventions may include an application that helps disabled people live more easily.</em> <strong>5.</strong> Teknolojik araçlar ve çevre sorunları görülür; sürdürülebilir ve kirlenmiş çevreler karşılaştırılır.',
    ornek: true,
  },
  {
    sayfa: 127,
    konu: 'Life in Nature & Global Problems: Teknolojik gelişmeler',
    ozet: 'Dijital hikâyedeki cümleleri sıralama ve teknoloji hakkında konuşma.',
    cevap: '<strong>1.</strong> c, e, a, b, d. <strong>2.</strong> Dinleme metnindeki cümlelerde q, r, s, t ve u harfleri vurgulanıp telaffuz edilir. <strong>3.</strong> Kişisel yanıttır. <strong>4. Örnek:</strong> <em>A smart robot can reduce pollution. Technology requires careful use. We should protect natural resources.</em>',
    ornek: true,
  },
  {
    sayfa: 128,
    konu: 'Life in Nature & Global Problems: Teknolojinin rolü',
    ozet: 'Sağlık ve doğada teknolojinin rolünü anlatan dinleme metnini tamamlama.',
    cevap: '<strong>1.</strong> 1-innovation, 2-analysis, 3-data, 4-a treatment, 5-a device, 6-a benefit, 7-challenges, 8-pollution, 9-environment, 10-an impact, 11-an application (a patient fazla). <strong>2.</strong> 1-waste, 2-an application, 3-a challenge, 4-development, 5-this robot. <strong>3.</strong> Görsel ifadeleri: treatment, application, device, robot, technology, pollution, waste. <strong>4.</strong> 1-analyses, 2-waste, 3-privacy, 4-patient (resource fazla).',
  },
  {
    sayfa: 129,
    konu: 'Life in Nature & Global Problems: Tüketim ve çevre',
    ozet: 'Tüketim alışkanlıklarının etkilerini anlatan cümleleri eşleştirme.',
    cevap: '<strong>1.</strong> 1-F, 2-D, 3-C, 4-B, 5-A (E fazla). <strong>2. Örnek:</strong> <em>Consumerism makes people buy more than they need. Excessive consumption wastes natural resources. People should choose durable products.</em>',
    ornek: true,
  },
  {
    sayfa: 130,
    konu: 'Life in Nature & Global Problems: Geçmişteki olasılıklar ve pişmanlıklar',
    ozet: 'Dijital hikâyede geçmişle ilgili çıkarım ve pişmanlık bildiren cümleleri bulma.',
    cevap: '<strong>1.</strong> Hikâyede bulunanlar: “Some scientists said it must have taken years to develop the software and design of the robots.”, “We should have prepared a project for TEKNOFEST.”, “They couldn’t ignore the importance of such a medical device.”, “It must have been a challenge to make the robot work correctly in all weather conditions.” Diğer seçenekler işaretlenmez. <strong>2.</strong> Etkinlikteki cümleleri anlam ve zaman bakımından yorumlama kişisel yanıttır.',
    ornek: true,
  },
  {
    sayfa: 131,
    konu: 'Life in Nature & Global Problems: Teknolojinin olumlu ve olumsuz etkileri',
    ozet: 'Teknoloji ve tüketim konulu okuma metninin ana fikrini, ayrıntılarını ve kelimelerini bulma.',
    cevap: '<strong>1.</strong> b) The Positive and Negative Effects of Technology. <strong>2.</strong> Olumlu: hızlı iletişim ve bilgiye erişim; tıbbi cihazlar ve tarım sistemleriyle sağlık ve kaynak tasarrufu. Olumsuz: elektronik atık ve izinsiz kişisel veri toplama. <strong>3.</strong> Teknoloji iletişimi hızlandırır, bilgiye erişimi ve sağlık hizmetlerini geliştirir. Akıllı tarım su tasarrufu sağlar. Aşırı elektronik tüketimi e-atık oluşturur. Kişisel verileri bazı şirketler toplamış olabilir. Etki, teknolojinin nasıl kullanıldığına bağlıdır. <strong>4.</strong> innovation, improve, accurately, should have been more careful.',
  },
  {
    sayfa: 132,
    konu: 'Life in Nature & Global Problems: Tüketim hakkında e-posta',
    ozet: 'Teknolojinin veya tüketim alışkanlıklarının etkisini geçmiş kiplerle açıklama.',
    cevap: '<strong>1.</strong> Metin, aşırı tüketimin israfa ve kirliliğe yol açtığını; daha dayanıklı ürünlerin ve çevreyi koruyan tercihlerin gerekli olduğunu anlatır. <strong>2. Örnek e-posta:</strong><br><em>Subject: Technology and Our Planet</em><br>Technology helps us solve global problems, but we must use it responsibly. Companies should have protected users’ privacy when they collected data. People could have recycled old devices instead of throwing them away. Governments must have introduced stronger rules to reduce e-waste. We can make technology more beneficial by choosing durable products and recycling them properly.</em> Akran değerlendirmesi kişisel yanıttır.',
    ornek: true,
  },
  {
    sayfa: 133,
    konu: 'Life in Nature & Global Problems: Azalt-yeniden kullan-geri dönüştür',
    ozet: 'Farklı ülkelerdeki yeniden kullanım ve geri dönüşüm projelerini anlama.',
    cevap: '<strong>1.</strong> b) To explain how reuse and recycling help protect the environment. <strong>2.</strong> F (İsveç’te yalnızca geri dönüştürülmüş veya onarılmış ürünler satılır), T, T, F (Türkiye’deki Sıfır Atık Marketleri yeniden doldurulabilir kap kullanımını teşvik eder). Grup tartışması kişisel yanıttır.',
    ornek: true,
  },
  {
    sayfa: 134,
    konu: 'Life in Nature & Global Problems: Teknoloji, tüketim ve çevre hikâyesi',
    ozet: 'Teknoloji ve tüketim üzerine resimli hikâyeyi anlama.',
    cevap: '<strong>1.</strong> İnsanlar kirlilik ve tüketim kaynaklı atıklar ile teknolojinin çevreye etkisini konuşur. <strong>2.</strong> Hikâye teknoloji, tüketim ve çevre sorunları üzerinedir. <strong>3.</strong> Canlandırma etkinliği grup çalışmasıdır.',
  },
  {
    sayfa: 135,
    konu: 'Life in Nature & Global Problems: Hikâye soruları ve gelecek günlüğü',
    ozet: 'Hikâyedeki küresel sorunları cevaplama ve gelecekteki teknolojiler üzerine günlük yazma.',
    cevap: '<strong>1.</strong> Tüketimin yol açtığı kirlilik ve teknolojinin çevreye etkisi. <strong>2.</strong> Akıllı geri dönüşüm robotları gibi çevreye yardımcı çözümler üretilebilir. <strong>3.</strong> Zoe’nin grubu hızlı modanın zararlı etkilerine odaklanır. <strong>4.</strong> Ek sorular kişisel yanıttır. <strong>Günlük örneği:</strong> <em>In 2050, I visited a smart, green city. Robots helped people recycle waste, but citizens used technology responsibly. I hope people will choose durable products and protect nature.</em>',
    ornek: true,
  },
  {
    sayfa: 136,
    konu: 'Life in Nature & Global Problems: Tema öz değerlendirmesi',
    ozet: 'Teknoloji ve tüketimin etkileriyle ilgili öğrenme hedeflerini değerlendirme.',
    cevap: 'Öğrenciler teknoloji ve tüketimin küresel sorunlara ve doğaya etkisiyle ilgili kendi gelişimlerini uygun kutucuklarda değerlendirir.',
  },
  {
    sayfa: 137,
    konu: 'Life in Nature & Global Problems: Doğanın sesi',
    ozet: 'Doğa anlatıcılı metnini kelimelerle tamamlama ve doğru-yanlış sorularını cevaplama.',
    cevap: '<strong>1.</strong> 1-technology, 2-consumed, 3-pollution, 4-purchase, 5-durable, 6-devices, 7-environmentally (advanced fazla). <strong>2.</strong> F (daha az tüketmeliydiler), T, F (çok şey satın aldılar; dayanıklı ürünleri seçmediler), T, T. <strong>3.</strong> Kişisel yanıttır.',
  },
  {
    sayfa: 138,
    konu: 'Life in Nature & Global Problems: Tüketim alışkanlıkları',
    ozet: 'Hızlı modanın etkileriyle ilgili diyalog ve doğru-yanlış soruları.',
    cevap: '<strong>1.</strong> Kişisel yanıttır. <strong>2.</strong> a-beneficial, b-pollute, c-consumerism, d-waste, e-environmentally, f-impact. <strong>3.</strong> T, F (hızlı moda çok su ve enerji kullanır), F (ihtiyaçtan fazlasını almaya teşvik eder), T, F (Emma eski kıyafetlerini bağışlar veya geri dönüştürür). <strong>4.</strong> Metne göre üç soru-cevap yazma etkinliği kişisel yanıttır. <strong>Consolidation:</strong> Boşluklar: 1-beneficial, 2-privacy, 3-waste, 4-environmentally, 5-consumption (medical fazla). Çoktan seçmeli cevaplar: A, B, C, C, D, B, D. Görüşme soruları kişisel yanıttır.',
    ornek: true,
  },
].map((v): CevapSayfasi => ({
  slug: `sayfa-${v.sayfa}`,
  sayfalar: [v.sayfa],
  guncelleme: G,
  konu: v.konu,
  giris: `8. sınıf İngilizce (ÇYDEM) ders kitabının ${v.sayfa}. sayfasındaki etkinliklerin cevapları.`,
  etkinlikler: [{
    tur: 'Theme 7',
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

export const ingilizce8DersTema7 = veriler;
