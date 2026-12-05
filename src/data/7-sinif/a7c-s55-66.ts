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

export const almanca7Calisma55_66: CevapSayfasi[] = [
  kayit(55, 'Lektion 5: Regeln zu Hause',
    'Bu temada ev işlerini ve günlük düzeni anlatıyor, aile içindeki kuralları ve nazik ifadeleri kullanıyoruz.',
    [
      { no: 'Bilgi Kutusu', soru: 'Ev işleri ve rica cümleleri için örnekler veriniz.',
        cevap: '<em>Kannst du bitte den Tisch decken?</em> · <em>Natürlich!</em> · <em>Räum dein Zimmer auf, bitte.</em> · <em>Darf ich …?</em>' },
    ]),
  kayit(57, 'Lektion 5: Hausarbeiten',
    'Ev işi olan eylemleri resimlerle eşleştirip yalnızca ev işlerini işaretliyoruz.',
    [
      { no: '1', soru: 'Ev işi bildiren sözcükleri seçiniz.',
        cevap: '<strong>spülen</strong> · <strong>abwaschen</strong> · <strong>staubsaugen</strong> · <strong>die Wohnung putzen</strong> · <strong>aufräumen</strong> · <strong>den Tisch decken</strong> · <strong>den Tisch putzen</strong> · <strong>kochen</strong>.' ,
        aciklama: '“Wohnzimmer”, “Mülleimer”, “Tisch” ve “Geschirr” nesne adlarıdır; tek başlarına ev işi anlatmaz.' },
    ]),
  kayit(58, 'Lektion 5: Aufgaben von Ayşegül und Arda',
    'Metinde çocuklara verilen ev işlerini kişilere göre ayırıyoruz.',
    [
      { no: '2', soru: 'Ayşegül ve Arda’nın sorumluluklarını yazınız.',
        cevap: '<strong>Ayşegül:</strong> das Wohnzimmer aufräumen und die Katzen füttern. <strong>Arda:</strong> den Müll rausbringen und den Tisch decken.' },
    ]),
  kayit(59, 'Lektion 5: Hausarbeiten im Dialog',
    'İpek ve Ece’nin evde yapmayı sevdikleri işleri diyalogdan buluyoruz.',
    [
      { no: '3', soru: 'Diyaloğa göre soruları cevaplayınız.',
        cevap: 'Ece mag kochen. · Ece putzt gern ihr Zimmer und hilft gern beim Kochen. · Ece räumt auch gern ihr Zimmer auf und hilft beim Putzen.' },
    ]),
  kayit(60, 'Lektion 5: Verben für Hausarbeiten',
    'Ev işleriyle ilgili sözcüklerden cümleler kuruyor ve harf dizisindeki fiilleri buluyoruz.',
    [
      { no: '4', soru: 'Verilen sözcükleri cümle sırasına koyunuz.',
        cevap: 'Ich räume mein Zimmer auf. · Meine Mutter wäscht die Wäsche. · Mein Vater bringt den Müll raus. · Ich helfe meiner Mutter beim Kochen. · Wir putzen das Zimmer mit dem Lappen.' },
      { no: '5', soru: 'Harf dizisinin içinde gizlenen ev işi fiillerini yazınız.',
        cevap: '<strong>spülen</strong> · <strong>staubsaugen</strong> · <strong>waschen</strong> · <strong>wischen</strong> · <strong>putzen</strong> · <strong>abwaschen</strong>.' },
    ]),
  kayit(61, 'Lektion 5: Mein Tagesablauf',
    'İpek’in günlük etkinliklerini gün içindeki sıralarına göre diziyoruz.',
    [
      { no: '1', soru: 'Cümleleri günlük akışa göre sıralayınız.',
        cevap: '<strong>1.</strong> Ich stehe früh auf. · <strong>2.</strong> Ich putze meine Zähne. · <strong>3.</strong> Ich gehe zur Schule. · <strong>4.</strong> Ich mache meine Hausaufgaben. · <strong>5.</strong> Ich lese am Abend ein Buch.' },
    ]),
  kayit(62, 'Lektion 5: Tagesablauf-Verben',
    'Sabah ve okul sonrası yapılan işleri doğru fiillerle tamamlıyoruz.',
    [
      { no: '2', soru: 'Verilen fiillerden uygun olanları cümlelere yerleştiriniz.',
        cevap: 'Am Morgen <strong>stehe</strong> ich früh auf. · Ich <strong>frühstücke</strong> um acht Uhr. · Nach der Schule <strong>wasche</strong> ich mich. · Ich <strong>mache</strong> die Hausaufgaben. · Ich <strong>schlafe</strong>.',
        aciklama: 'Görseldeki son cümle kısa bırakılmış; verilen fiil havuzundaki “schlafe” ile tamamlanır.' },
    ]),
  kayit(63, 'Lektion 5: Aufgaben der Familie',
    'Pazar günündeki aile işlerini metinden çıkarıp aile üyelerine göre sınıflandırıyoruz.',
    [
      { no: '3', soru: 'Aile üyelerinin yaptığı işleri uygun sütuna yazınız.',
        cevap: '<strong>Vater:</strong> früh aufstehen, Simit kaufen, den Tisch decken, die Wäsche waschen. <strong>Mutter:</strong> die Küche aufräumen, den Tisch wischen. <strong>Melek:</strong> das Wohnzimmer aufräumen, Staub saugen. <strong>Erkan:</strong> das Geschirr abwaschen, den Müll rausbringen.' },
    ]),
  kayit(64, 'Lektion 5: Gutes Benehmen in der Familie',
    'Aile içindeki olumlu davranışları resimlere ve cümlelere göre eşleştiriyoruz.',
    [
      { no: '1', soru: 'Cümleleri uygun aile davranışlarıyla eşleştiriniz.',
        cevap: 'Gemeinsam um 19.00 Uhr zu Abend essen → <strong>1</strong>. · Hausaufgaben machen → <strong>2</strong>. · Bei den Hausarbeiten helfen → <strong>3</strong>. · Leise sprechen → <strong>4</strong>. · Gemeinsam kochen → <strong>3</strong>.' },
    ]),
  kayit(65, 'Lektion 5: Familienregeln',
    'Leo’nun konuşmasından aile kurallarını seçiyoruz.',
    [
      { no: '2', soru: 'Leo’nun ailesindeki kuralları belirleyiniz.',
        cevap: 'Wir sagen <strong>“Danke”</strong>. · Wir spielen <strong>nicht mit dem Essen</strong>. · Wir helfen uns <strong>bei den Hausarbeiten</strong>.' },
    ]),
  kayit(66, 'Lektion 5: Höfliche Ausdrücke',
    'Diyalogdaki boşlukları rica, özür ve teşekkür ifadeleriyle tamamlıyoruz.',
    [
      { no: '3', soru: 'Konuşma balonlarındaki eksik nazik ifadeleri yazınız.',
        cevap: '<strong>4.</strong> Nein, Entschuldigung. · <strong>5.</strong> Kannst du <em>bitte</em> den Müll rausbringen? · <strong>7.</strong> Danke schön, Ece. · <strong>8.</strong> Bitte schön, Mama.' },
    ]),
];
