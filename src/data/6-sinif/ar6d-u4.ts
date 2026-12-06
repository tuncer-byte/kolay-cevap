import type { CevapSayfasi } from '../types';

const G = '2026-12-06';
const sayfalar = (ilk: number, son: number) => Array.from({ length: son - ilk + 1 }, (_, i) => ilk + i);

export const unite4: CevapSayfasi[] = [
  {
    slug: 'sayfa-156-169', sayfalar: sayfalar(156, 169), guncelleme: G,
    konu: 'الوحدة الرابعة: كيف الجو هذا الأسبوع؟ — Bu Hafta Hava Nasıl?',
    giris: 'Hava durumu, mevsimler, giysiler ve hava koşullarına uygun seçimler için cevaplar.',
    etkinlikler: [{
      tur: 'المفردات والتدريبات', baslik: 'Hava durumu ve giysiler', sayfa: 156,
      sorular: [
        { no: '1-5', soru: 'Hava durumu ve giysi kelimelerini uygun görsellerle eşleştiriniz.', cevap: 'Hava: <strong>حَارٌّ</strong> sıcak, <strong>بَارِدٌ</strong> soğuk, <strong>مُمْطِرٌ</strong> yağmurlu, <strong>مُشْمِسٌ</strong> güneşli, <strong>مُعْتَدِلٌ</strong> ılıman, <strong>مُثْلِجٌ</strong> karlı. Giysiler: <strong>مِعْطَفٌ</strong> palto, <strong>وِشَاحٌ</strong> atkı, <strong>حِذَاءٌ</strong> ayakkabı, <strong>جَوْرَبٌ</strong> çorap, <strong>قَمِيصٌ</strong> gömlek, <strong>بَنْطَلُونٌ</strong> pantolon, <strong>مِظَلَّةٌ</strong> şemsiye.' },
        { no: '6-10', soru: 'Hava durumuna uygun giysileri seçip cümleleri tamamlayınız.', cevap: 'Örnek: <strong>الجَوُّ بَارِدٌ، أَلْبَسُ المِعْطَفَ وَالوِشَاحَ. الجَوُّ مُمْطِرٌ، أَسْتَعْمِلُ المِظَلَّةَ. الجَوُّ حَارٌّ، أَلْبَسُ قَمِيصًا خَفِيفًا.</strong> (Hava soğuk, palto ve atkı giyerim. Hava yağmurlu, şemsiye kullanırım. Hava sıcak, hafif bir gömlek giyerim.)' },
        { no: '11-14', soru: 'Haftanın günleri ve hava durumuyla ilgili kısa tahminler yazınız.', cevap: 'Gün adları: <strong>الأَحَد، الإِثْنَيْن، الثُّلَاثَاء، الأَرْبِعَاء، الخَمِيس، الجُمُعَة، السَّبْت</strong>. Örnek: <strong>يَكُونُ الجَوُّ مُمْطِرًا يَوْمَ الإِثْنَيْنِ، وَمُشْمِسًا يَوْمَ الجُمُعَةِ.</strong> (Pazartesi hava yağmurlu, cuma güneşli olacak.)', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-170-182', sayfalar: sayfalar(170, 182), guncelleme: G,
    konu: 'الوحدة الرابعة: الألوان والفصول — Renkler ve mevsimler',
    giris: 'Renkleri, mevsimleri ve farklı şehirlerdeki hava durumunu anlatma etkinlikleri.',
    etkinlikler: [{
      tur: 'الحوار والكتابة', baslik: 'Renkler ve hava durumu', sayfa: 170,
      sorular: [
        { no: '1-5', soru: 'Renkleri giysi adlarıyla ve hava durumu görselleriyle eşleştiriniz.', cevap: 'Renkler: <strong>أَحْمَرُ</strong> kırmızı, <strong>أَزْرَقُ</strong> mavi, <strong>أَصْفَرُ</strong> sarı, <strong>أَبْيَضُ</strong> beyaz, <strong>أَسْوَدُ</strong> siyah, <strong>أَخْضَرُ</strong> yeşil, <strong>بُنِّيٌّ</strong> kahverengi, <strong>وَرْدِيٌّ</strong> pembe, <strong>بَنَفْسَجِيٌّ</strong> mor. Dişil isimle renk sıfatı dişil biçimde gelir: <strong>قَمِيصٌ أَحْمَرُ، حَقِيبَةٌ حَمْرَاءُ.</strong>' },
        { no: '4-5', soru: 'Diyaloğa göre hava durumunu, giysileri ve tercihleri cevaplayınız.', cevap: '<p>1) مَا لَوْنُ المِعْطَفِ؟ <strong>أَحْمَرُ</strong> (kırmızı). 2) Hava Van’da <strong>مُثْلِجٌ وَبَارِدٌ</strong> (karlı ve soğuk). 3) Antalya’da <strong>مُشْمِسٌ وَحَارٌّ</strong> (güneşli ve sıcak). 4) Karlı havayı <strong>خَدِيجَةُ</strong> sever. 5) Siyah rengi <strong>أَلِيفُ</strong> sever.</p>' },
      ],
    }],
  },
  {
    slug: 'sayfa-183-193', sayfalar: sayfalar(183, 193), guncelleme: G,
    konu: 'الوحدة الرابعة: مراجعة — Ünite tekrarı',
    giris: 'Hava durumu, giysiler, renkler ve öz değerlendirme sorularının cevapları.',
    etkinlikler: [{
      tur: 'مراجعة', baslik: 'Hava durumu ve giysiler', sayfa: 183,
      sorular: [
        { no: '1-4', soru: 'Hava koşullarına göre doğru giysileri seçiniz.', cevap: 'Soğukta <strong>مِعْطَفٌ، وِشَاحٌ، جَوْرَبٌ</strong>; yağmurda <strong>مِظَلَّةٌ</strong>; sıcak havada hafif <strong>قَمِيصٌ</strong> ve uygun ayakkabı giyilir.' },
        { no: '5', soru: 'Hava durumu ve giysilerle ilgili cümleleri konuşmaya göre doğru/yanlış sınıflandırınız.', cevap: '1) صحيح 2) Ankara için cevap konuşmada verilmez 3) صحيح 4) صحيح 5) خطأ 6) صحيح 7) خطأ. Diyalogda Antalya güneşli ve sıcak; karlı havayı Hatice/Khadija, siyah rengi Alif seviyor; Alif kırmızı palto giyiyor.' },
        { no: '6-8', soru: 'Hava durumu ve sevilen renklerle ilgili kişisel cevaplar veriniz.', cevap: 'Örnek: <strong>أُحِبُّ الجَوَّ المُعْتَدِلَ. لَوْنِي المُفَضَّلُ الأَزْرَقُ. أَلْبَسُ مِعْطَفًا أَسْوَدَ فِي الشِّتَاءِ.</strong> (Ilıman havayı severim. En sevdiğim renk mavidir. Kışın siyah bir palto giyerim.)', ornekCevap: true },
      ],
    }],
  },
];
