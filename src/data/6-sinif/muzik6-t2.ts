import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

const kayit = (
  ilk: number,
  son: number,
  konu: string,
  tur: string,
  sorular: CevapSayfasi['etkinlikler'][number]['sorular'],
): CevapSayfasi => ({
  slug: `sayfa-${ilk}-${son}`,
  sayfalar: Array.from({ length: son - ilk + 1 }, (_, i) => ilk + i),
  konu,
  giris: `${konu} etkinlikleri için özgün cevap ve örnek uygulamalar.`,
  guncelleme: G,
  etkinlikler: [{ tur, baslik: konu, sayfa: ilk, sorular }],
});

export const muzik6Tema2: CevapSayfasi[] = [
  kayit(52, 52, 'Müzik türleri hakkında ön bilgiler', 'Düşünelim, Paylaşalım', [
    { no: '1', soru: 'Daha önce dinlediğiniz veya söylediğiniz müzik türlerini örnekleyiniz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Türk halk müziğinden bir türkü, Türk sanat müziğinden bir şarkı, tasavvuf müziğinden bir ilahi ve askerî müzikten mehter dinledim.' },
    { no: '2', soru: 'Müzik türlerinin kendine özgü yönlerini dinleyerek araştırınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Türk halk müziğinde yöresel ezgi ve çalgılar; Türk sanat müziğinde makam ve usul; tasavvuf müziğinde ilahi ve dinî içerik; askerî müzikte güçlü ritim ve tören işlevi öne çıkar.' },
  ]),
  kayit(53, 60, 'Türk müziği türleri ve kültürel miras', 'Müzik Kültürü', [
    { no: '1', soru: 'Türk halk, sanat, tasavvuf ve askerî müzik türlerini ayırt ediniz.', cevap: '<ul><li><strong>Türk halk müziği:</strong> Yöresel ezgiler ve çalgılar; türkü, uzun hava ve halk oyunları.</li><li><strong>Türk sanat müziği:</strong> Makam ve usul temelli, klasik şehir müziği geleneği.</li><li><strong>Tasavvuf müziği:</strong> Dinî-tasavvufi düşünceyi ilahi ve benzeri eserlerle dile getirir.</li><li><strong>Askerî müzik:</strong> Mehter ve bando örnekleriyle tören, düzen ve moral işlevi taşır.</li></ul>' },
    { no: '2', soru: 'Dinlediğiniz müzik türlerinin uyandırdığı duyguları ve kültürel önemini paylaşınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Mehter müziğinin güçlü vuruşları coşku ve kararlılık; tasavvuf müziğinin sakin ezgileri huzur ve düşünme duygusu uyandırdı. Farklı türler tarihî ve yöresel müzik mirasımızı yaşatır.' },
    { no: '3', soru: 'İlginizi çeken kültürel miras sanatçısı veya eserini tanıtınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Neşet Ertaş, bozlak geleneğinin tanınmış temsilcilerindendir. Bağlama eşliğindeki içten söyleyişi, Orta Anadolu halk müziğinin kuşaklara aktarılmasına katkı sağlamıştır.' },
  ]),
  kayit(61, 66, 'Ankara Türküsü ve Sordum Sarı Çiçeğe', 'Birlikte Söyleyelim', [
    { no: '1', soru: 'Türkü ve ilahiyi sınıfla birlikte seslendiriniz.', ornekCevap: true, cevap: '<strong>Örnek uygulama:</strong> Eserleri önce dinleyin; ezgiyi, ritmi, nefes yerlerini ve doğru duruşu gözeterek birlikte söyleyin. İlahinin söz ve anlamına saygılı bir yorum katın. Öz değerlendirme yanıtı öğrencinin kendi performansına bağlıdır.' },
  ]),
  kayit(67, 71, 'Türk müziği çalgıları ve toplulukları', 'Bulalım, Yazalım', [
    { no: '1', soru: 'Görsellerdeki çalgıları adlandırıp ait oldukları müzik topluluğunu yazınız.', cevap: '<ol><li>Bağlama — Türk halk müziği (örnekte verilmiştir).</li><li>Trompet — askerî bando.</li><li>Ud — Türk sanat müziği.</li><li>Davul — Türk halk müziği.</li><li>Klarnet — Türk halk müziği.</li><li>Kanun — Türk sanat müziği.</li><li>Ney — tasavvuf müziği.</li><li>Tanbur — Türk sanat müziği.</li><li>Kudüm — tasavvuf müziği.</li></ol>' },
    { no: '2', soru: 'Hangi Türk müziği çalgısını çalmak istediğinizi açıklayınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Ney çalmak isterdim; nefes kontrolü gerektiren tınısı tasavvuf müziğinde önemli bir yere sahiptir.' },
    { no: '3', soru: 'Dinlediğiniz çalgı topluluklarının ortak ve farklı yönlerini karşılaştırınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Topluluklar birlikte çalma ve ritme uyma bakımından ortaktır. Kullanılan çalgılar, ses renkleri, repertuvar ve müziğin işlevi bakımından farklılaşırlar.' },
  ]),
  kayit(72, 78, 'Belirli gün ve haftalar için eserler', 'Birlikte Söyleyelim', [
    { no: '1', soru: 'Annem Beni Yetiştirdi, Kutlayalım Çocuklar ve 19 Mayıs eserlerini seslendiriniz.', ornekCevap: true, cevap: '<strong>Örnek uygulama:</strong> Eserleri anlamlarına uygun, anlaşılır ve ezgilerine dikkat ederek söyleyin. Nefes ve ritim birliğini koruyun; sınıfla uyumlu başlayıp bitirin. Performans değerlendirmesini kendi çalışmanıza göre yapın.' },
  ]),
  kayit(79, 81, 'Atatürk’ün Türk müziğine ilişkin görüşleri', 'Değerlendirme Zamanı', [
    { no: '1', soru: 'Atatürk’ün Türk müziğiyle ilgili bir görüşünü kendi sözlerinizle aktarınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Atatürk, Türk müziğinin ulusal duyguları ve düşünceleri yansıtmasını, çağdaş müzik kurallarıyla geliştirilmesini ve evrensel müzikte yer edinmesini istemiştir.' },
    { no: '2', soru: 'Atatürk’ün Türk müziğine verdiği önemi açıklayınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Müziği kültürel gelişmenin önemli bir göstergesi saymış; Türk müziğinin eğitim, araştırma ve üretim yoluyla ilerletilmesini, millî niteliğini korurken evrensel düzeye ulaşmasını önemsemiştir.' },
    { no: '3', soru: 'Ulusal ezgi ve söyleyişlerin genel müzik kurallarıyla işlenmesi düşüncesini açıklayınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Türk müziğinin kendine özgü duygu ve anlatımını koruyarak düzenlenmesi, geliştirilmesi ve daha geniş kitlelere ulaştırılması gerektiğini anlatır.' },
  ]),
  kayit(82, 88, 'Ortak repertuvar, halk oyunları ve beden perküsyonu', 'Birlikte Söyleyelim', [
    { no: '1', soru: 'İnce Giyerim İnce, Dağlar Dağlar ve Tuna Nehri eserlerini seslendirip eşlik ediniz.', ornekCevap: true, cevap: '<strong>Örnek uygulama:</strong> Eserleri dinleyerek ezgi ve ritmi öğrenin; nefes, duruş ve toplu söyleyişe dikkat edin. İnce Giyerim İnce’ye uygun halk oyunu adımları ya da basit beden perküsyonu ekleyin. Eşlik müziğin temposunu bozmamalıdır.' },
    { no: '2', soru: 'Öz değerlendirme ve grup değerlendirme formlarını tamamlayınız.', ornekCevap: true, cevap: 'Kendi ritim, ezgi, hareket ve iş birliği becerilerinizi gözden geçirerek formu dürüstçe doldurun; bütün öğrenciler için tek bir doğru seçenek yoktur.' },
  ]),
  kayit(89, 92, 'Halk oyunları ve beden perküsyonu', 'Ritim ve Hareket', [
    { no: '1', soru: 'İnce Giyerim İnce türküsüne halk oyunu veya beden perküsyonu ile eşlik ediniz.', ornekCevap: true, cevap: '<strong>Örnek uygulama:</strong> Müziğin temposunu koruyarak Tekirdağ yöresine uygun basit adımlar veya alkış ve diz vuruşlarıyla eşlik edin. Hareketleri sınıfla uyumlu biçimde başlatıp bitirin.' },
    { no: '2', soru: 'Hareket ve ritim çalışması öz değerlendirmesini doldurunuz.', ornekCevap: true, cevap: 'Ritme uyumunuzu, doğru hareketleri ve iş birliğinizi gözden geçirip kendinize uygun seçeneği işaretleyin.' },
  ]),
  kayit(93, 93, '2. tema öz değerlendirmesi', 'Tema Değerlendirme', [
    { no: '1-8', soru: 'Türk müziği türleri, çalgılar, eser söyleme ve Atatürk’ün müzik görüşleri konularındaki öz değerlendirmeyi yapınız.', ornekCevap: true, cevap: 'Her madde için kendi öğrenme ve uygulamanızı düşünerek “Evet”, “Kısmen” veya “Hayır” seçeneklerinden birini işaretleyin. Bu öz değerlendirme bölümünün sabit bir cevap anahtarı bulunmaz.' },
  ]),
];
