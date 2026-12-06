import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT7: CevapSayfasi[] = [
  {
    slug: 'sayfa-166-178', sayfalar: Array.from({ length: 13 }, (_, i) => i + 166), guncelleme: G,
    konu: 'Olayların olasılığı ve olasılık spektrumu',
    giris: 'Kesin, imkânsız, az olası ve çok olası olayları sınıflandırıyor; basit durumlarda olasılığı kesirle gösteriyoruz.',
    etkinlikler: [{
      tur: 'Hazır mıyız? ve etkinlikler', baslik: 'Olasılık ve adil oyun', sayfa: 166,
      sorular: [
        {
          no: '1', soru: 'Verilen günlük yaşam olaylarını kesin veya imkânsız olarak sınıflandırınız.',
          cevap: 'Karıncaların insanlarla konuşması <strong>imkânsız</strong>; paralel doğruların kesişmesi <strong>imkânsız</strong>; Güneş’in sabah doğudan doğması <strong>kesin</strong>. Voleybol maçında kazanan takım olması, maçta berabere kalma olmadığı için <strong>kesin</strong> kabul edilir.',
        },
        {
          no: '2', soru: 'Olasılık spektrumunun uçlarını ve orta noktasını açıklayınız.',
          cevap: '<strong>0</strong> imkânsız, <strong>1</strong> kesin olaydır. Eş olasılıklı durumlarda 1/2, 0,5 veya %50 orta noktayı gösterir. Olasılık 0 ile 1 arasındadır.',
        },
        {
          no: '3', soru: 'Bir torbadan rastgele top çekme olayının olasılığını nasıl bulursunuz?',
          cevap: 'İstenen renkteki top sayısını toplam top sayısına bölerim. Örneğin 3 kırmızı ve 2 mavi top varsa kırmızı çekme olasılığı <strong>3/5</strong>, mavi çekme olasılığı <strong>2/5</strong>’tir.',
        },
        {
          no: '4', soru: 'Adil bir oyun tasarlamak için hangi koşul gerekir?',
          cevap: 'Oyuncuların kazanma şansları eşit olmalıdır. Örneğin eş olasılıklı bir madeni para atışında bir oyuncunun yazı, diğerinin tura gelmesine göre puan kazanması adildir.',
          ornekCevap: true,
        },
      ],
    }],
  },
  {
    slug: 'sayfa-179-181', sayfalar: [179, 180, 181], guncelleme: G,
    konu: 'Veriden olasılığa tema değerlendirmesi',
    giris: 'Olasılık ifadelerini değerlendirme, uygun kesri seçme ve rastgele çekilişleri yorumlama sorularını çözüyoruz.',
    etkinlikler: [{
      tur: 'Ölçme ve değerlendirme', baslik: 'Olasılık değerlendirmesi', sayfa: 179,
      sorular: [
        {
          no: '1', soru: 'Dart tahtasına isabet etme olasılığıyla ilgili doğru ifadeyi seçiniz.',
          cevap: 'Doğru seçenek <strong>C</strong>’dir. Tahtadaki herhangi bir bölgeye isabet etme olasılığı 0 ile 1 arasında, uç değerler dâhil, olabilir.',
        },
        {
          no: '2', soru: 'Bir kutudaki belirli renkte yumurta veya topu çekme olasılığını hesaplayınız.',
          cevap: 'O renkteki nesne sayısını kutudaki toplam nesne sayısına bölerim. Sonucu sadeleştirip kesir, ondalık gösterim veya yüzde olarak yazabilirim; sayı görseldeki adetlere göre değişir.',
        },
        {
          no: '3', soru: 'Bir olayın kesin, imkânsız ya da olası olduğunu hangi sayısal değerlerle kontrol edersiniz?',
          cevap: 'Olasılık 0 ise olay imkânsız, 1 ise kesin, 0 ile 1 arasındaysa olasıdır. Kesir ve yüzde gösterimleri de aynı değeri vermelidir.',
        },
      ],
    }],
  },
];
