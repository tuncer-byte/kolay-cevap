import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';

const kayit = (n: number, konu: string, giris: string, sorular: Soru[]): CevapSayfasi => ({
  slug: `sayfa-${n}`,
  sayfalar: [n],
  guncelleme: G,
  konu,
  giris,
  etkinlikler: [{ tur: 'Arbeitsbuch', baslik: konu, sayfa: n, sorular }],
});

export const almanca7Calisma43_54: CevapSayfasi[] = [
  kayit(43, 'Lektion 4: Mein Körper',
    'Bu temada vücut bölümlerini, hastalıkları ve sağlıklı yaşam önerilerini Almanca anlatıyoruz.',
    [
      { no: 'Bilgi Kutusu', soru: 'Vücut, hastalık ve sağlık önerileriyle ilgili temel ifadeleri hatırlayınız.',
        cevap: '<em>Ich habe Kopfschmerzen.</em> · <em>Was hast du?</em> · <em>Gute Besserung!</em> · <em>Du sollst viel Wasser trinken.</em>' },
    ]),
  kayit(45, 'Lektion 4: Körperteile',
    'Resimlerdeki vücut bölümlerini doğru Almanca adlarıyla eşleştiriyoruz.',
    [
      { no: '1', soru: 'Numaralı vücut bölümlerini Almanca adlarıyla eşleştiriniz.',
        cevap: '<strong>1</strong> das Auge · <strong>2</strong> der Mund · <strong>3</strong> der Zahn · <strong>4</strong> das Bein · <strong>5</strong> der Arm · <strong>6</strong> die Hand · <strong>7</strong> der Fuß · <strong>8</strong> der Bauch · <strong>9</strong> der Rücken · <strong>10</strong> der Hals · <strong>11</strong> das Ohr · <strong>12</strong> die Nase · <strong>13</strong> der Kopf.' },
    ]),
  kayit(46, 'Lektion 4: Körperteile und Singular',
    'Vücut bölümlerinin adlarını resimlere göre tamamlıyor, yazım ve tekil biçimleri çalışıyoruz.',
    [
      { no: '2', soru: 'Resimlerde gösterilen vücut bölümlerini adlandırınız.',
        cevap: 'Resimlerde göz, kulak ve burun; ayrıca kol, el ve ayak gösterilmiştir: <em>das Auge, das Ohr, die Nase, der Arm, die Hand, der Fuß</em>.' },
      { no: '3', soru: 'Eksik harfleri tamamlayınız.',
        cevap: '<strong>der Fuß</strong> · <strong>der Kopf</strong> · <strong>der Zahn</strong> · <strong>der Hals</strong> · <strong>die Hand</strong> · <strong>der Arm</strong> · <strong>der Rücken</strong> · <strong>der Mund</strong> · <strong>der Bauch</strong> · <strong>die Nase</strong> · <strong>das Bein</strong> · <strong>das Auge</strong> · <strong>das Ohr</strong>.' },
      { no: '4', soru: 'Resimlerdeki el ve ayağın tekil adlarını yazınız.',
        cevap: 'die Hände → <strong>die Hand</strong> · die Füße → <strong>der Fuß</strong>.' },
    ]),
  kayit(47, 'Lektion 4: Mein und meine',
    'Vücut bölümlerini sahiplik zamiriyle anlatıyor ve sözcükleri doğru sıraya koyuyoruz.',
    [
      { no: '5', soru: 'Boşlukları “mein” veya “meine” ile tamamlayınız.',
        cevap: 'Das ist <strong>meine</strong> Nase. · Das ist <strong>mein</strong> Mund. · Das ist <strong>mein</strong> Auge. · Das sind <strong>meine</strong> Arme. · Das sind <strong>meine</strong> Ohren. · Das sind <strong>meine</strong> Füße.' },
      { no: '6', soru: 'Sözcükleri doğru cümle sırasına yerleştiriniz.',
        cevap: 'Das sind meine Augen. · Das sind meine Ohren. · Das sind meine Füße. · Das sind meine Arme. · Das sind meine Beine.' },
    ]),
  kayit(48, 'Lektion 4: Körper und Sinne',
    'Vücut bölümlerini tamamlıyor ve hangi eylemlerin hangi organlarla yapıldığını eşleştiriyoruz.',
    [
      { no: '7', soru: 'Eksik harfleri ekleyerek fiilleri tamamlayınız.',
        cevap: '<strong>riechen</strong> · <strong>essen</strong> · <strong>malen</strong> · <strong>sehen</strong>.' },
      { no: '8', soru: 'Resimleri cümlelerle eşleştiriniz.',
        cevap: '<strong>1.</strong> Ich kann riechen. · <strong>2.</strong> Ich kann Bücher lesen und Filme ansehen. · <strong>3.</strong> Ich kann laufen und Fußball spielen. · <strong>4.</strong> Ich kann malen, schreiben und Gitarre spielen. · <strong>5.</strong> Ich kann essen, trinken und sprechen.' },
    ]),
  kayit(49, 'Lektion 4: Krankheiten',
    'Hastalıkları resimlere göre tanıyor, “krank/gesund” cümleleri ve kısa açıklamalar kuruyoruz.',
    [
      { no: '1', soru: 'Verilen sözcüklerle “Ich bin …” cümleleri kurunuz.',
        cevap: '<strong>a)</strong> Ich bin krank. · <strong>b)</strong> Ich bin gesund.' },
      { no: '2-3', soru: 'Kişileri hastalıklarıyla eşleştirip cümle hâlinde yazınız.',
        cevap: 'Ayla hat Zahnschmerzen. · Tim hat Schnupfen. · Herr Lenz hat Grippe. · Berk hat Husten. · Sandra hat Fieber.' },
    ]),
  kayit(50, 'Lektion 4: Haben ve Schmerzen',
    '“Haben” fiilini çekimliyor ve resimlerdeki ağrıları doğru sözcüklerle belirtiyoruz.',
    [
      { no: '4', soru: '“Habe”, “hast” veya “hat” biçimini kullanınız.',
        cevap: 'Florian <strong>hat</strong> Bauchschmerzen. · Ich <strong>habe</strong> Husten. · Du <strong>hast</strong> Fieber. · Meryem <strong>hat</strong> Grippe. · Ich <strong>habe</strong> Schnupfen.' },
      { no: '5', soru: 'Resimlere göre ağrı türlerini tamamlayınız.',
        cevap: 'Deniz hat <strong>Kopfschmerzen</strong>. · Meine Mutter hat <strong>Rückenschmerzen</strong>. · Ich habe <strong>Augenschmerzen</strong>. · Ferdi hat <strong>Halsschmerzen</strong>.' },
    ]),
  kayit(51, 'Lektion 4: Beim Arzt',
    'Hasta ve babası arasındaki konuşma parçalarını anlamlı bir sıraya koyuyoruz.',
    [
      { no: '6', soru: 'Diyalog cümlelerini doğru sıraya diziniz.',
        cevap: '<strong>1.</strong> Hey, Maria! Bist du krank? · <strong>2.</strong> Ja, Papa! Es geht mir nicht gut. · <strong>3.</strong> Was hast du denn? · <strong>4.</strong> Ich habe Kopfschmerzen. · <strong>5.</strong> Oh, du hast auch Fieber. Ich rufe den Arzt an.' },
    ]),
  kayit(52, 'Lektion 4: Wünsche und Fragen bei Krankheit',
    'Hastalık durumlarına uygun geçmiş olsun, sağlık dileği ve soru ifadelerini konuşma balonlarına yerleştiriyoruz.',
    [
      { no: '7', soru: 'Konuşma balonlarını resimlerdeki durumlara göre tamamlayınız.',
        cevap: 'Doktor ziyareti: <strong>Gute Besserung!</strong> · Hapşırma: <strong>Gesundheit!</strong> · Hastaya sorulan soru: <strong>Was hast du?</strong> · Doktora verilen yanıt: <strong>Es geht mir schlecht!</strong>',
        aciklama: 'Resimde yazılı olan “Ich habe Fieber!” ve “Wie geht es Ihnen?” ifadeleri hazır verilmiştir.' },
    ]),
  kayit(53, 'Lektion 4: Gesundheitstipps',
    'Sağlıklı yaşam ve hastalık önerilerini resimlerle eşleştiriyoruz.',
    [
      { no: '1', soru: 'Önerileri resimlerin gösterdiği eylemlerle eşleştiriniz.',
        cevap: 'İlaç alma → <strong>Medikamente einnehmen</strong> · koşma → <strong>Sport machen</strong> · şurup içme → <strong>Hustensaft trinken</strong> · uyuma → <strong>viel schlafen</strong> · bitki çayı içme → <strong>Kräutertee trinken</strong> · su içme → <strong>Wasser trinken</strong> · doktor ziyareti → <strong>zum Arzt gehen</strong>.' },
    ]),
  kayit(54, 'Lektion 4: Soll-Ratschläge',
    '“Sollen” fiilini özneye göre kullanıyor ve doktor önerilerini hastaların durumlarıyla eşleştiriyoruz.',
    [
      { no: '2', soru: 'Boşlukları “soll”, “sollst” veya “sollen” ile tamamlayınız.',
        cevap: 'Martina <strong>soll</strong> Kräutertee trinken. · Ich <strong>soll</strong> zum Arzt gehen. · Die Kinder <strong>sollen</strong> keine Cola trinken. · Du <strong>sollst</strong> Obst und Gemüse essen. · Wir <strong>sollen</strong> viel Wasser trinken.' },
      { no: '3', soru: 'Kişileri uygun doktor önerileriyle eşleştiriniz.',
        cevap: 'Zahnschmerzen → <strong>4</strong> zum Zahnarzt gehen. · Gesund bleiben wollen → <strong>1</strong> Obst und Gemüse essen und viel Wasser trinken. · Müde und krank → <strong>2</strong> schlafen und im Bett bleiben. · Halsschmerzen → <strong>3</strong> Kräutertee trinken.' },
    ]),
];
