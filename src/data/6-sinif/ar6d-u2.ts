import type { CevapSayfasi } from '../types';

const G = '2026-12-06';
const sayfalar = (ilk: number, son: number) => Array.from({ length: son - ilk + 1 }, (_, i) => ilk + i);

export const unite2: CevapSayfasi[] = [
  {
    slug: 'sayfa-56-70', sayfalar: sayfalar(56, 70), guncelleme: G,
    konu: 'الوحدة الثانية: هيا إلى المدرسة — Haydi Okula',
    giris: 'Okul bölümleri, okul eşyaları, sınıf ve kat bildiren ifadeler için cevaplar.',
    etkinlikler: [{
      tur: 'المفردات والتدريبات', baslik: 'Okul ve sınıf eşyaları', sayfa: 56,
      sorular: [
        { no: '1-5', soru: 'Okul bölümlerini ve eşyalarını Arapça adlandırıp görsellerle eşleştiriniz.', cevap: 'Okul kelimeleri: <strong>مَدْرَسَةٌ</strong> okul, <strong>مَكْتَبَةٌ</strong> kütüphane, <strong>مُخْتَبَرٌ</strong> laboratuvar, <strong>غُرْفَةُ المُدِيرِ</strong> müdür odası, <strong>غُرْفَةُ المُعَلِّمِينَ</strong> öğretmenler odası, <strong>مَسْجِدٌ</strong> mescit, <strong>صَفٌّ</strong> sınıf, <strong>مَقْعَدٌ</strong> sıra, <strong>سَبُّورَةٌ ذَكِيَّةٌ</strong> akıllı tahta, <strong>خَرِيطَةٌ</strong> harita, <strong>حَاسُوبٌ</strong> bilgisayar.' },
        { no: '6-8', soru: 'Sınıf ve okul hakkında örnek cümleler yazınız.', cevap: 'أنا طالبة في الصف السادس. (Altıncı sınıf öğrencisiyim.) يوجد في مدرستي مكتبة ومختبر ومقصف. (Okulumda kütüphane, laboratuvar ve kantin var.) في صفي سبورة ذكية وخريطة. (Sınıfımda akıllı tahta ve harita var.)' , ornekCevap: true },
        { no: '9-12', soru: 'Okuldaki yer ve eşyaların konumunu belirtiniz.', cevap: 'Konum sözcükleri: <strong>أَمَامَ</strong> önünde, <strong>خَلْفَ</strong> arkasında, <strong>فَوْقَ</strong> üstünde, <strong>تَحْتَ</strong> altında, <strong>يَمِينًا</strong> sağında, <strong>يَسَارًا</strong> solunda. Kitaptaki örnek kalıplar: <strong>السَّبُّورَةُ الذَّكِيَّةُ أَمَامَ الطَّالِبِ.</strong> (Akıllı tahta öğrencinin önünde.) <strong>الخَرِيطَةُ خَلْفَ الصَّفِّ.</strong> (Harita sınıfın arkasında.) Kat ve sınıf bilgisi etkinlikteki görsele/kayda göre seçilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-71-88', sayfalar: sayfalar(71, 88), guncelleme: G,
    konu: 'الوحدة الثانية: الأقسام والأعداد الترتيبية — Bölümler ve sıra sayıları',
    giris: 'Okul bölümlerini, sıra sayılarını ve okulda yapılan etkinlikleri anlatan örnek cümleler.',
    etkinlikler: [{
      tur: 'الحوار والكتابة', baslik: 'Okulda yer-yön ve sıra sayıları', sayfa: 71,
      sorular: [
        { no: '1-5', soru: 'Okulun katlarını, bölümlerini ve araçlarını görsellere göre tamamlayınız.', cevap: 'Sıra sayıları: <strong>الأَوَّلُ</strong> birinci, <strong>الثَّانِي</strong> ikinci, <strong>الثَّالِثُ</strong> üçüncü, <strong>الرَّابِعُ</strong> dördüncü, <strong>الخَامِسُ</strong> beşinci, <strong>السَّادِسُ</strong> altıncı. Kat ve oda eşleştirmeleri sayfadaki görsele ve ses kaydına göre yapılır; ilgili kayıtta duyulan seçeneği işaretleyiniz.' },
        { no: '6-10', soru: 'Okulun olanaklarını ve sınıfınızı Arapça tanıtınız.', cevap: 'Örnek: <strong>مَدْرَسَتِي كَبِيرَةٌ. فِيهَا مَكْتَبَةٌ وَمُخْتَبَرٌ وَمَقْصَفٌ. صَفِّي فِي الطَّابِقِ الثَّالِثِ. فِي صَفِّي حَاسُوبٌ وَسَبُّورَةٌ ذَكِيَّةٌ.</strong> (Okulum büyük. Kütüphane, laboratuvar ve kantin var. Sınıfım üçüncü katta. Sınıfımda bilgisayar ve akıllı tahta var.)', ornekCevap: true },
        { no: '11-14', soru: 'Okul eşyalarıyla ilgili var/yok ve işaret bildiren cümleleri tamamlayınız.', cevap: '<strong>هُنَاكَ</strong> “orada/var” anlamında kullanılır. Örnek: <strong>هُنَاكَ مَكْتَبَةٌ فِي مَدْرَسَتِي.</strong> (Okulumda bir kütüphane var.) <strong>لَا يُوجَدُ</strong> “yoktur” anlamındadır. Eşya konumunu söylemek için <strong>الحَاسُوبُ عَلَى المَكْتَبِ</strong> (Bilgisayar masanın üstünde) kalıbı kullanılabilir.' },
      ],
    }],
  },
  {
    slug: 'sayfa-89-101', sayfalar: sayfalar(89, 101), guncelleme: G,
    konu: 'الوحدة الثانية: مراجعة — Ünite tekrarı',
    giris: 'Okul ünitesi değerlendirme ve öz değerlendirme cevapları.',
    etkinlikler: [{
      tur: 'مراجعة', baslik: 'Okul eşyaları ve okul bölümleri', sayfa: 89,
      sorular: [
        { no: '1-4', soru: 'Okul bölümlerini ve sınıf eşyalarını Arapça yazınız.', cevap: 'Örnek kelimeler: <strong>مَكْتَبَةٌ، مُخْتَبَرٌ، مَقْصَفٌ، مَسْجِدٌ، صَفٌّ، مَقْعَدٌ، خَرِيطَةٌ، حَاسُوبٌ، سَبُّورَةٌ ذَكِيَّةٌ.</strong>' },
        { no: '5-8', soru: 'Okulunuzu tanıtan kısa bir paragraf yazınız.', cevap: 'Örnek: <strong>أَنَا طَالِبٌ فِي الصَّفِّ السَّادِسِ. مَدْرَسَتِي جَمِيلَةٌ. فِيهَا مَكْتَبَةٌ وَمُخْتَبَرٌ وَمَسْجِدٌ. صَفِّي نَظِيفٌ وَفِيهِ حَاسُوبٌ وَخَرِيطَةٌ.</strong> Bu açık uçlu çalışmada öğrenci ve okul özellikleri kişisel duruma göre değiştirilir.', ornekCevap: true },
      ],
    }],
  },
];
