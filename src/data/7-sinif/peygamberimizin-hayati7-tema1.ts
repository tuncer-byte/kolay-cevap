import type { CevapSayfasi } from '../types';

const G = '2026-12-05';

const kayit = (
  n: number,
  konu: string,
  tur: string,
  sorular: CevapSayfasi['etkinlikler'][number]['sorular'],
): CevapSayfasi => ({
  slug: `sayfa-${n}`,
  sayfalar: [n],
  konu,
  giris: `${konu} konusundaki etkinlikler için kısa cevaplar ve gerektiğinde örnek yanıtlar.`,
  guncelleme: G,
  etkinlikler: [{ tur, baslik: konu, sayfa: n, sorular }],
});

export const peygamberimizinHayati7Tema1: CevapSayfasi[] = [
  kayit(15, 'Hicret’ten Önce Peygamberimiz', 'Üniteye Başlarken', [
    { no: '1', soru: 'Tebliğ mücadelesi ve günlük güçlüklerle baş etme hakkında düşüncenizi paylaşınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Hz. Muhammed’in (sav) kararlılığı, doğru bildiğim işi engeller karşısında da sürdürmem gerektiğini gösterir. Zorlandığımda sakin kalır, çözüm arar ve gerektiğinde çevremden destek isterim.' },
  ]),
  kayit(16, 'İslam’a Davet', 'Konuya Başlarken', [
    { no: '1', soru: 'Vahiy öncesi dönemde Hz. Muhammed’in (sav) öne çıkan özelliklerini yazınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Güvenilir, dürüst, adaletli, merhametli ve yardımseverdi; toplumdaki haksızlıklardan uzak dururdu.' },
  ]),
  kayit(17, 'İslam’a Davet', 'Yazalım', [
    { no: '1', soru: 'İlk vahiyden sonra yaşananlar ve tebliğin başlaması hakkında kısa açıklama yapınız.', cevap: 'İlk vahiy Hira’da geldi. Hz. Hatice onu teskin edip destekledi; daha sonra yakın çevresini İslam’a çağırdı. Bir süre vahyin gelmediği döneme fetretülvahiy denir.' },
  ]),
  kayit(19, 'Gizli ve Açık Davet', 'Paylaşalım', [
    { no: '1', soru: 'Davetin önce gizli, ardından açık yürütülmesinin nedenini açıklayınız.', cevap: 'İlk dönemde yeni Müslümanları baskı ve zarardan korumak için tebliğ sınırlı çevrede yapıldı. Allah’ın emriyle davet daha sonra açıktan ve daha geniş kitlelere ulaştırıldı.' },
  ]),
  kayit(20, 'Gizli ve Açık Davet', 'Etkinlik - 1', [
    { no: '1', soru: 'İslam’a davetin nasıl başladığını ve gizli davetin özelliklerini özetleyiniz.', cevap: 'İlk vahiyden sonra Hz. Muhammed (sav) önce eşi Hz. Hatice’yi, ardından yakınlarını ve güvendiği kişileri İslam’a çağırdı. İlk üç yıl tebliğ sınırlı çevrede ve gizli yürütüldü.' },
    { no: '2', soru: 'Açık davete geçişin sebeplerini ve özelliklerini yazınız.', cevap: 'Allah’ın (cc) daveti açıkça duyurma emri üzerine Hz. Peygamber yakın çevresinden başlayarak insanları alenen İslam’a çağırdı. Böylece tebliğ daha geniş bir topluluğa ulaştı.' },
  ]),
  kayit(21, 'Gizli ve Açık Davet', 'Sıra Sizde', [
    { no: '1', soru: 'Gizli ve açık davet dönemlerinin benzerliklerini ve farklılıklarını karşılaştırınız.', cevap: '<strong>Benzerlik:</strong> Her iki dönemde de amaç insanları Allah’ın birliğine ve İslam’a çağırmaktı. <strong>Fark:</strong> Gizli dönemde davet güvenilen kişilerle sınırlı ve tedbirliydi; açık dönemde herkese duyuruldu.' },
  ]),
  kayit(23, 'İslam’a Davette Kararlılık', 'Kontrol Noktası', [
    { no: '1', soru: 'Çıkış kartında İslam’a davet ve Peygamberimizin kararlılığıyla ilgili bilgi alanlarını doldurunuz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> İlk Müslümanlar: Hz. Hatice, Hz. Ebu Bekir, Hz. Ali ve Zeyd bin Harise. Gizli davet: ilk üç yıl. Açık davet: Allah’ın emriyle başladı. Kararlılık örneği: baskılara rağmen tebliği sürdürmesi.' },
  ]),
  kayit(24, 'Taif Yolculuğu', 'Konuya Başlarken', [
    { no: '1', soru: 'Taif yolculuğu hakkında bildiklerinizi paylaşınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Hz. Muhammed (sav), Mekke’deki baskılar sürerken Taif halkını İslam’a davet etti. Olumsuz karşılanmasına rağmen beddua etmedi ve tebliğ görevini sürdürdü.' },
  ]),
  kayit(25, 'Taif Yolculuğu', 'Sıra Sizde', [
    { no: '1', soru: 'Taif’te yaşadıklarının ardından Peygamberimizin tutumundan çıkarım yapınız.', cevap: 'İnsanların kötü davranışlarına rağmen merhametli kaldı; onların hidayeti için dua etti ve tebliğden vazgeçmedi.' },
    { no: '2', soru: 'Taiflilere karşı tutumunu değerlendiriniz; haksızlığa uğrasaydınız nasıl davranacağınızı örnekleyiniz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Affedici ve umutlu davranması güçlü bir merhamet örneğidir. Ben de haksızlık karşısında öfkemi kontrol eder, hakkımı uygun yollarla arar ve kimseye zarar vermemeye çalışırım.' },
  ]),
  kayit(27, 'Taif Yolculuğu', 'Yazalım', [
    { no: '1', soru: 'Taif yolculuğuyla ilgili ifadeleri doğru veya yanlış olarak değerlendiriniz.', cevap: '<ol><li>Doğru — İslam’ı anlatmak için Taif’e gitti.</li><li>Yanlış — Taifliler daveti kabul etmedi; onu incittiler.</li><li>Doğru — Yaşananlar inanç ve sabrın önemini gösterdi.</li></ol>' },
  ]),
  kayit(28, 'İsra ve Miraç', 'Konuya Başlarken', [
    { no: '1', soru: 'İsra ve miraç olayları hakkında bildiklerinizi paylaşınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> İsra, Hz. Muhammed’in (sav) Mescid-i Haram’dan Mescid-i Aksa’ya götürülmesidir. Miraç ise oradan göklere yükseltilmesidir.' },
  ]),
  kayit(29, 'İsra ve Miraç', 'Sıra Sizde', [
    { no: '1', soru: 'Mucize kavramını açıklayınız.', cevap: 'Mucize, Allah’ın peygamberlerini doğrulamak için onların eliyle gerçekleşen, insanların benzerini ortaya koyamadığı olağanüstü olaydır.' },
    { no: '2', soru: 'İsra ve miraçla ilgili boşlukları tamamlayınız.', cevap: 'İsra: Mescid-i Haram’dan Mescid-i Aksa’ya gece yolculuğu. Miraç: Hz. Peygamber’in göklere yükseltilmesi. Bu olaylar Hüzün Yılı ve Taif’teki sıkıntıların ardından gerçekleşmiştir.' },
  ]),
  kayit(30, 'İsra ve Miraç', 'Etkinlik - 2', [
    { no: '1', soru: 'İsra ve miraç olaylarının mucize sayılma nedenlerini ve Müslümanlara mesajlarını açıklayınız.', cevap: 'Bu olaylar Allah’ın kudretini aşan, olağanüstü bir yolculuk ve yükseliş olduğundan mucizedir. Müminlere Allah’a güvenmeyi, ibadete bağlılığı ve peygamberlerin ortak mesajına inanmayı hatırlatır.' },
  ]),
  kayit(31, 'İsra ve Miraç', 'Kontrol Noktası', [
    { no: '1', soru: 'İsra ve miracın mucize kabul edilme nedenlerini ve iki mesajını yazınız.', cevap: 'İnsan imkânlarını aşan bu olaylar Allah’ın dilemesiyle gerçekleşmiştir. Mesajları: Allah’ın kudretine güvenmek ve namaz başta olmak üzere ibadetleri önemsemek.' },
    { no: '2', soru: 'İsra ve miraç olaylarını dört kısa cümleyle anlatınız.', cevap: 'İsra, Mekke’den Kudüs’e yapılan gece yolculuğudur. Miraç, Hz. Peygamber’in göklere yükseltilmesidir. Olay Allah’ın izniyle gerçekleşmiştir. Müslümanlar bu mucizeden iman ve ibadet bilinci çıkarır.' },
  ]),
  kayit(32, 'İsra ve Miraç', 'Performans Görevi', [
    { no: '1', soru: 'Araştırma sonuçlarına dayanarak kısa bir konuşma metni hazırlayınız.', ornekCevap: true, cevap: '<strong>Örnek konuşma:</strong> İsra ve Miraç, Allah’ın Hz. Muhammed’e (sav) ikram ettiği mucizelerdendir. İsra’da Mescid-i Haram’dan Mescid-i Aksa’ya götürülmüş, ardından miraç gerçekleşmiştir. Bu olaylar, güçlükler karşısında Allah’a güvenmeyi ve namaza önem vermeyi hatırlatır.' },
  ]),
  kayit(33, 'Yeni Yurt Arayışı', 'Konuya Başlarken', [
    { no: '1', soru: 'Güvenli ve özgür bir yerde yaşamanın hissettirdiklerini yazınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Kendimi huzurlu, güvende ve düşüncelerimi özgürce ifade edebilir hissederim. Böyle bir ortamda inancımı ve sorumluluklarımı rahatça yaşayabilirim.' },
  ]),
  kayit(35, 'Hicret’in Sebepleri', 'Etkinlik - 3', [
    { no: '1', soru: 'Hicret’i gerekli kılan sebepleri bireysel ve toplumsal olarak sınıflandırınız.', cevap: '<ul><li><strong>Bireysel:</strong> Müslümanların can güvenliğinin ve ibadet özgürlüğünün tehlikeye girmesi.</li><li><strong>Toplumsal:</strong> Boykot, baskı ve tebliğin engellenmesi; Medine’de güvenli bir Müslüman toplumunun kurulma imkânı.</li></ul>' },
    { no: '2', soru: 'Mekke’den ayrılırken Müslümanların maruz kaldığı muameleyi göz önünde bulundurarak hicreti yorumlayınız.', cevap: 'Hicret, baskıdan kaçışın yanında inancı özgürce yaşama ve İslam toplumunu güven içinde kurma amacı taşıyan zorunlu bir fedakârlıktı.' },
  ]),
  kayit(36, 'Yeni Yurt Arayışı', 'Araştırarak Öğrenelim', [
    { no: '1', soru: 'Gurbet ve memleket sevgisi hakkında şiir örnekleri ile hicret edenlerin duygularını ilişkilendiriniz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> “Memleket İsterim” (Cahit Sıtkı Tarancı), “Memleketim” (M. Akif Ersoy) ve “Gurbet” temalı bir halk şiiri araştırılabilir. Ayrılık, özlem ve umut duyguları hicret edenlerin yaşadıklarıyla benzerlik taşır. Ben de yurdumdan ayrılmak zorunda kalsam özlem duyar, yeni yerde güvenli bir hayat kurmaya çalışırdım.' },
  ]),
  kayit(37, 'Akabe Biatleri', 'Yazalım', [
    { no: '1', soru: 'Müşriklerin baskı ve engellemelerini, Akabe Biatlerinin İslam’ın yayılmasına etkisini açıklayınız.', cevap: 'Müşrikler Müslümanlara eziyet etti, ibadet ve ticaretlerini engelledi, boykot uyguladı. Akabe Biatleri Medinelilerin Hz. Peygamber’e bağlılık ve destek sözü vermesini sağladı; hicrete ve İslam’ın Medine’de güçlenmesine zemin hazırladı.' },
  ]),
  kayit(38, 'Hicret Yolculuğu', 'Konuya Başlarken', [
    { no: '1', soru: 'Hicret kavramını ve sonuçlarını arkadaşlarınızla paylaşınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Hicret, Müslümanların inançlarını özgürce yaşayabilmek için Mekke’den Medine’ye göç etmesidir. Medine’de Müslüman toplumu güçlendi ve İslam daha geniş çevrelere yayıldı.' },
  ]),
  kayit(39, 'Hicret Yolculuğu', 'Yazalım', [
    { no: '1', soru: 'Hicret sırasında görev bilincinin ne ifade ettiğini açıklayınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Görev bilinci, sorumluluğu zamanında ve güvenilir biçimde yerine getirmektir. Hicret yolculuğunda herkesin üstlendiği işi dikkatle yapması, planın güvenli tamamlanmasına katkı sağlamıştır.' },
  ]),
  kayit(41, 'Hicret Yolculuğu', 'Sıra Sizde', [
    { no: '1', soru: 'Ensar-muhacir kardeşliğinin günümüzdeki örneklerini ve toplumsal katkısını açıklayınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Yeni gelenlere barınma, eğitim ve iş konusunda destek olmak; ihtiyaç sahipleriyle imkânları paylaşmak bu kardeşliğin güncel örnekleridir. Dayanışma güveni ve toplumsal huzuru artırır.' },
  ]),
  kayit(44, 'Hicret Yolculuğu', 'Araştırarak Öğrenelim', [
    { no: '1', soru: 'Hicretin sonuçlarını ve İslam toplumuna etkisini araştırıp sununuz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Hicretle Müslümanlar Medine’de güvenli biçimde ibadet etti, Mescid-i Nebi’yi ve yeni bir toplumsal düzeni kurdu. Muhacir-ensar kardeşliği dayanışmayı güçlendirdi; hicret İslam’ın yayılmasını hızlandırdı.' },
  ]),
  kayit(45, 'Hicret Yolculuğu', 'Kontrol Noktası', [
    { no: '1', soru: 'Hicretle ilgili 5N1K sorularını cevaplayınız.', cevap: '<ol><li><strong>Nedir?</strong> İnancı özgürce yaşamak için Mekke’den Medine’ye göçtür.</li><li><strong>İlk mescit nerede?</strong> Kuba’da.</li><li><strong>Ne zaman?</strong> 622 yılında.</li><li><strong>Niçin?</strong> Baskıdan kurtulup dinî hayatı özgürce sürdürmek için.</li><li><strong>Nasıl?</strong> Gizlilik ve planlama içinde; Hz. Peygamber ile Hz. Ebu Bekir Sevr’de bir süre kaldı, ardından Medine’ye ulaştı.</li></ol>' },
  ]),
  kayit(46, 'Hicret’ten Önce Peygamberimiz: Ölçme ve Değerlendirme', 'Dallanmış Ağaç', [
    { no: '1', soru: 'Yedi önermenin doğruluk durumunu belirleyiniz.', cevap: 'Sırasıyla: <strong>Doğru, Yanlış, Doğru, Doğru, Doğru, Yanlış, Doğru.</strong> Müşrikler baskı yaptı; gizli davet üç yıl sürdü; hicret arkadaşı Hz. Ebu Bekir’dir; ilk vahiy 610’da, hicret 622’de gerçekleşti; Taifliler olumlu karşılamadı; ilk mescit Kuba’da yapıldı.' },
  ]),
  kayit(47, 'Hicret’ten Önce Peygamberimiz: Ölçme ve Değerlendirme', 'Boşluk Doldurma ve Eşleştirme', [
    { no: '2–7', soru: 'Hicret, ilk Müslümanlar, Veda konuşması, mescit ve Miraç hakkındaki boşlukları tamamlayınız.', cevap: '<ol><li>Sevr</li><li>Hz. Hatice</li><li>Veda Hutbesi</li><li>Kuba</li><li>Musab bin Umeyr</li><li>Miraç</li></ol>' },
    { no: '8–11', soru: 'Açıklamaları uygun kavramlarla eşleştiriniz.', cevap: '<strong>8-E, 9-C, 10-B, 11-Ç.</strong> Muhacir, fetretülvahiy, ensar ve isra.' },
  ]),
  kayit(48, 'Hicret’ten Önce Peygamberimiz: Ölçme ve Değerlendirme', 'Kavram Bilgisi', [
    { no: '12–17', soru: 'Davet, ilk Müslümanlar, gizli davet, Hüzün Yılı, Taif yolculuğu ve ilk vahyin yeri sorularını cevaplayınız.', cevap: '<ol><li>Alak suresinin ilk ayetleri.</li><li>Hz. Hatice, Hz. Ebu Bekir, Hz. Ali ve Zeyd bin Harise.</li><li>Üç yıl.</li><li>Hz. Hatice ve amcası Ebu Talib vefat etti.</li><li>Zeyd bin Harise.</li><li>Hira Mağarası.</li></ol>' },
  ]),
  kayit(49, 'Hicret’ten Önce Peygamberimiz: Ölçme ve Değerlendirme', 'Kısa Cevap ve Test', [
    { no: '18–20', soru: 'Muhammedülemin unvanını, İsra-Miraç’ın önemini ve davet dönemlerini açıklayınız.', cevap: '<ol><li>Güvenilirliği, insanları davetine kulak vermeye yöneltmiş ve tebliğine güven kazandırmıştır.</li><li>Allah’ın kudretini, peygamberlerin ortak mesajını ve namazın önemini hatırlatır; Hz. Peygamber’e manevi destek olmuştur.</li><li>Gizli davet ilk üç yıl yakın çevrede yürütüldü; ardından ilahi emirle açık davet başladı.</li></ol>' },
    { no: '21–22', soru: 'İki çoktan seçmeli soruyu cevaplayınız.', cevap: '<strong>21-C, 22-B.</strong>' },
  ]),
  kayit(50, 'Hicret’ten Önce Peygamberimiz: Ölçme ve Değerlendirme', 'Çoktan Seçmeli', [
    { no: '23–25', soru: 'İsra-Miraç, hicret sebepleri ve Akabe Biatleri hakkındaki soruları cevaplayınız.', cevap: '<strong>23-C, 24-B, 25-D (III ve IV).</strong> Musab bin Umeyr’in Medine’ye gönderilmesi birinci biatten sonra gerçekleşti; Medine’ye davet ise ikinci biatte yapıldı.' },
  ]),
];
