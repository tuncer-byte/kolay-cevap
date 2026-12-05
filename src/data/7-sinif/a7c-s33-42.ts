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

export const almanca7Calisma33_42: CevapSayfasi[] = [
  kayit(33, 'Lektion 3: Freizeit am Wochenende',
    'Bu temada aile ve arkadaşlarla yapılan boş zaman etkinliklerini, davetleri ve hafta sonu planlarını anlatıyoruz.',
    [
      { no: 'Bilgi Kutusu', soru: 'Boş zaman etkinlikleri ve hafta sonu planları Almanca nasıl anlatılır?',
        cevap: '<em>Was machst du am Wochenende?</em> · <em>Hast du einen Plan?</em> · <em>Ich spiele Brettspiele.</em> · <em>Wir treffen uns am Samstag.</em> · <em>Das macht Spaß!</em>' },
    ]),
  kayit(35, 'Lektion 3: Freizeit mit der Familie',
    'Aileyle yapılan etkinlikleri resimlere göre seçiyoruz.',
    [
      { no: '1', soru: 'Resimlerdeki aile etkinliklerini uygun ifadelerle eşleştiriniz.',
        cevap: '<strong>1.</strong> b) die Großeltern besuchen · <strong>2.</strong> a) Picknick machen · <strong>3.</strong> b) zusammen kochen · <strong>4.</strong> b) spazieren gehen · <strong>5.</strong> a) im Garten arbeiten.' },
    ]),
  kayit(36, 'Lektion 3: Sätze und Freizeitverben',
    'Sözcükleri cümle hâline getiriyor ve etkinlik adlarındaki eksik harfleri tamamlıyoruz.',
    [
      { no: '2', soru: 'Verilen sözcüklerle cümleler kurunuz.',
        cevap: 'Sie mag keine Brettspiele. · Sie ist 12 Jahre alt. · Sie kommt aus Ankara.' },
      { no: '3', soru: 'Resimlere göre eksik etkinlik adlarını tamamlayınız.',
        cevap: '<strong>1.</strong> einkaufen · <strong>2.</strong> Picknick machen · <strong>3.</strong> grillen · <strong>4.</strong> spazieren gehen · <strong>5.</strong> Rad fahren.' },
    ]),
  kayit(37, 'Lektion 3: Elif und Alp',
    'Elif’in anlattıklarından kardeşi Alp ve birlikte yaptıkları etkinlikler hakkındaki soruları cevaplıyoruz.',
    [
      { no: '4', soru: 'Metne göre soruları cevaplayınız.',
        cevap: 'Elifs Bruder heißt <strong>Alp</strong>. · Zuerst machen Elif und Alp <strong>ihre Hausaufgaben</strong>. · Alp isst gern <strong>Eis</strong>. · Nein, sie spielen <strong>Tischtennis</strong>, nicht Tennis. · Ja, sie lesen vor dem Schlafengehen Bücher.' },
    ]),
  kayit(38, 'Lektion 3: Freizeitaktivitäten im Labyrinth',
    'Labirentteki yolları izleyerek dört kişinin sevdiği etkinlikleri eşleştiriyoruz.',
    [
      { no: '5', soru: 'Labirent çıkışlarına göre kişilerin sevdiği etkinlikleri yazınız.',
        cevap: 'Çıkışlardaki resimler sırasıyla <strong>ein Buch lesen</strong>, <strong>kochen</strong>, <strong>eine Tasche kaufen</strong> ve <strong>Fußball spielen</strong> etkinliklerini gösterir. Her karakterin “Ich mag …” cümlesi, labirentten ulaştığı resimle tamamlanır.' },
    ]),
  kayit(39, 'Lektion 3: Freizeit mit Freunden',
    'Arkadaşlarla yapılan etkinlikleri fotoğraflardan tanıyıp Almanca adlandırıyoruz.',
    [
      { no: '1', soru: 'Fotoğraflardaki beş boş zaman etkinliğini yazınız.',
        cevap: 'Üst soldan başlayarak: <strong>mit Freunden sprechen / sich treffen</strong> · <strong>Rad fahren</strong> · <strong>Fußball spielen</strong> · <strong>ins Theater gehen</strong> · <strong>im Café sitzen</strong>.' },
    ]),
  kayit(40, 'Lektion 3: Alp und seine Hobbys',
    'Alp’in hobileri ve arkadaşlarıyla ilgili metni okuyup çoktan seçmeli soruları yanıtlıyoruz.',
    [
      { no: '2', soru: 'Metne göre doğru seçenekleri belirleyiniz.',
        cevap: 'Alp besucht <strong>die 7. Klasse</strong>. · Sein Hobby ist <strong>Geige spielen</strong>. · Er geht <strong>mit seinen Freunden</strong> spazieren. · Sie gehen manchmal <strong>ins Kino</strong>. · Sie treffen sich meistens <strong>im Park</strong>.' },
    ]),
  kayit(41, 'Lektion 3: Freizeitaktivitäten im Kreuzworträtsel',
    'Resimli bulmacada hafta sonu etkinliklerini bulup yazıyoruz.',
    [
      { no: '3', soru: 'Resimlerin anlattığı boş zaman etkinliklerini bulmacaya yerleştiriniz.',
        cevap: 'Bulmacadaki etkinlikler: <strong>fernsehen</strong> · <strong>telefonieren</strong> · <strong>chatten</strong> · <strong>schwimmen</strong> · <strong>Freunde treffen</strong> · <strong>grillen</strong>.' },
    ]),
  kayit(42, 'Lektion 3: Mein Wochenende',
    'Cumartesi ve pazar için etkinlikleri ve saatleri içeren örnek bir hafta sonu planı hazırlıyoruz.',
    [
      { no: '4', soru: 'Etkinlik havuzundan yararlanarak hafta sonu planınızı tamamlayınız.',
        cevap: 'Örnek: <strong>Samstag</strong> 08.00–10.00 die Großeltern besuchen · 11.00–13.00 mit Freunden treffen · 14.00–16.00 am Strand Rad fahren. <strong>Sonntag</strong> 09.00–11.00 schwimmen · 12.00–14.00 Picknick machen · 16.00–17.00 spazieren gehen.',
        ornekCevap: true },
    ]),
];
