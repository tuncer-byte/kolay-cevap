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

export const muzik6Tema1: CevapSayfasi[] = [
  kayit(12, 12, 'Müzik Dili teması başlangıç soruları', 'Düşünelim, Bulalım', [
    { no: '1', soru: 'İstiklâl Marşı söylenirken nefes alınacak yerleri ve uzatılacak heceleri nasıl belirlersiniz?', cevap: 'Nefes yerleri ilk söz dizisinde virgülle, ikinci söz dizisinde yıldız işaretiyle gösterilmiştir. Kırmızı yazılmış heceler uzatılır; nefes, anlamı ve ezgiyi bölmeyecek işaretli aralarda alınır.' },
    { no: '2', soru: 'Marşın söylenişiyle ilgili ön bilginizi paylaşınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> Marşı doğru duruşla, anlaşılır ve saygılı biçimde; ezgisine, ritmine ve nefes yerlerine dikkat ederek söylemek gerekir.' },
  ]),
  kayit(13, 15, 'İstiklâl Marşı', 'Birlikte Söyleyelim', [
    { no: '1', soru: 'Marşı söylerken nefes, uzatma ve doğru duruşla ilgili uygulamayı tamamlayınız.', ornekCevap: true, cevap: '<strong>Örnek uygulama:</strong> Dik durup omuzları serbest bırakın; nefesi cümle aralarında, anlamı ve ezgiyi bölmeyecek yerlerde alın. İşaretlenmiş heceleri belirtilen süre kadar uzatın. Marşı ezgisine ve ölçüsüne uygun, anlaşılır ve birlikte söyleyin.' },
    { no: '2', soru: 'Öz değerlendirme formunu nasıl işaretlemelisiniz?', ornekCevap: true, cevap: 'Her beceri için kendi uygulamanızı düşünerek “Evet”, “Kısmen” veya “Hayır” seçeneklerinden size uygun olanı işaretleyin; bu bölümün tek bir ortak cevap anahtarı yoktur.' },
  ]),
  kayit(16, 20, 'Birlikte söyleme: Gezsen Anadolu’yu ve Çağrı', 'Şarkı Söyleme', [
    { no: '1', soru: 'Eserleri birlikte seslendirme etkinliğini tamamlayınız.', ornekCevap: true, cevap: '<strong>Örnek uygulama:</strong> Öğretmen veya ses kaydını dinleyerek ezgiyi öğrenin; doğru şarkı söyleme duruşunu koruyun, nefes yerlerine ve ritme uyun. Grupça başlama ve bitişleri eş zamanlı yapın. Bu bir performans etkinliğidir; ezgi ve sözler burada yeniden verilmemiştir.' },
    { no: '2', soru: 'Daha önce söylediğiniz şarkı, türkü veya marşlardan örnek veriniz.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> “Küçük Kurbağa” şarkısını ve İstiklâl Marşı’nı söyledim.' },
  ]),
  kayit(21, 28, 'Belirli gün ve haftalar için eserler', 'Birlikte Söyleyelim', [
    { no: '1', soru: 'Hoş Gelişler Ola, İzindeyiz ve Anlat Bana Öğretmenim eserlerini seslendiriniz.', ornekCevap: true, cevap: '<strong>Örnek uygulama:</strong> Eserlerin sözlerini öğretmen veya kayıttan öğrenin; doğru duruş, nefes, ritim ve ezgiye dikkat ederek sınıfla uyum içinde söyleyin. Marş ve şarkıların anlamına uygun, saygılı bir yorum kullanın.' },
    { no: '2', soru: '“İyi insan nasıl olur?” sorusunu kendi düşüncenizle yanıtlayınız.', ornekCevap: true, cevap: '<strong>Örnek cevap:</strong> İyi insan dürüst ve adildir; başkalarına saygı gösterir, sorumluluklarını yerine getirir ve ihtiyaç duyanlara yardım eder.' },
  ]),
  kayit(29, 38, 'Ortak repertuvar eserleri', 'Birlikte Söyleyelim', [
    { no: '1', soru: 'Karadeniz Türküsü, Uzun İnce Bir Yoldayım, Anla Artık Anla Beni ve Kapat Gözlerini eserlerini çalışınız.', ornekCevap: true, cevap: '<strong>Örnek uygulama:</strong> Her eseri önce dinleyip ezgi ve ritmini tanıyın; nefes yerlerini belirleyin ve sınıfla aynı tempoda söyleyin. Bu çalışma performansa dayalıdır; kişisel öz değerlendirme tek bir doğru cevap içermez.' },
  ]),
  kayit(39, 42, 'Halk oyunları ve beden perküsyonu', 'Ritim ve Hareket', [
    { no: '1', soru: 'Dinlediğiniz esere hareket veya beden perküsyonu ile eşlik ediniz.', ornekCevap: true, cevap: '<strong>Örnek uygulama:</strong> Temel vuruşu sabit tutarak alkış, diz vurma ve ayak vuruşlarını ölçülü biçimde kullanın. Hareketleri müziğin temposuna uydurun; grupça aynı anda başlayıp bitirin. Halk oyunu adımları yöreye ve seçilen örneğe göre değişebilir.' },
    { no: '2', soru: 'Öz değerlendirme formundaki becerilerinizi değerlendiriniz.', ornekCevap: true, cevap: 'Kendi katılımınızı, ritme uyumunuzu ve grup çalışmanızı gözden geçirerek size uygun seçeneği işaretleyin.' },
  ]),
  kayit(43, 46, 'Nota adları ve süreleri', 'Müzik Dili', [
    { no: '13', soru: 'Dizeklerde gösterilen notaların adlarını yazınız.', cevap: 'Soldan sağa, yukarıdan aşağıya: <strong>fa, sol, re, re, sol, si</strong>. Sol anahtarında çizgiler aşağıdan yukarıya mi-sol-si-re-fa; aralıklar fa-la-do-mi olarak okunur.' },
    { no: '14', soru: 'Dört dizeği istenen nota ve sus değerleriyle tamamlayınız.', ornekCevap: true, cevap: '<strong>Örnek çözümler:</strong> 4/4 ölçüsünde sekizliklerle sekiz eşit nota; dörtlüklerle dört nota; ikiliklerle iki nota; birlikle bir nota yazılabilir. Suslarla da aynı toplam süre korunmalıdır. Her ölçü toplam dört vuruş olmalıdır; farklı doğru ritim örnekleri mümkündür.' },
  ]),
  kayit(47, 47, 'Nota ölçüleri ve gürlük terimleri', 'Değerlendirme Zamanı', [
    { no: '1-5', soru: '4/4 ölçüsü, notaların süreleri ve gürlük terimleri hakkındaki soruları cevaplayınız.', cevap: '<ol><li><strong>D</strong> — Bir ölçüde dört vuruş vardır.</li><li><strong>D</strong> — Dört dörtlük vuruş oluşturan dizek.</li><li>İkilik nota/sus iki vuruş, birlik nota/sus dört vuruş değerindedir.</li><li><strong>C</strong> — Kuvvetli, orta kuvvetli, hafif.</li><li><strong>A</strong> — f, mf, p.</li></ol>' },
    { no: '15', soru: 'Forte, piano ve mezzoforte terimlerini sembol ve anlamlarıyla eşleştiriniz.', cevap: '<strong>Forte — f — kuvvetli; Piano — p — hafif; Mezzoforte — mf — orta kuvvetli.</strong>' },
  ]),
  kayit(48, 48, '1. tema öz değerlendirmesi', 'Tema Değerlendirme', [
    { no: '1-9', soru: 'Tema sonundaki müzik becerileri öz değerlendirme formunu doldurunuz.', ornekCevap: true, cevap: 'Bu form öğrencinin kendi becerilerini değerlendirmesi içindir. Her ifade için uygulamanızı gözden geçirip “Evet”, “Kısmen” veya “Hayır” seçeneklerinden birini işaretleyin.' },
  ]),
];
