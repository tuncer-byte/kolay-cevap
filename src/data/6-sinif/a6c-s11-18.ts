import type { CevapSayfasi, Soru } from '../types';

const G = '2026-12-05';
const kayit = (slug: string, sayfalar: number[], konu: string, sorular: Soru[]): CevapSayfasi => ({
  slug,
  sayfalar,
  guncelleme: G,
  konu,
  giris: `Lektion 1 · ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{ tur: 'Arbeitsbuch', baslik: konu, sayfa: sayfalar[0], sorular }],
});

export const almanca6CalismaLektion1: CevapSayfasi[] = [
  kayit('sayfa-11-13', [11, 12, 13], 'Meine Hobbys: Freizeitaktivitäten', [
    { no: '1-2', soru: 'Hobileri resimlerle eşleştirip harf zincirindeki kelimeleri bulunuz.', cevap: '<p>Görsel sırası: 1) Gitarre spielen 2) Klavier spielen 3) Schach spielen 4) Fahrrad fahren 5) am Computer spielen.</p><p>Harf zinciri: <strong>singen, gehen, malen, fotografieren, spielen, tanzen</strong>.</p>' },
    { no: '3-5', soru: 'Bulmacaları, karışık harfleri ve farklı kelimeyi bulunuz.', cevap: '<p>Bulmaca kelimeleri: Theater, Kino, Schach, Gitarre, Fahrrad, Computer, Mangala, Klavier. Karışık harfler: a) Gitarre b) Kino c) Schach d) Theater e) Computer f) Mangala.</p><p>Farklı olanlar: a) Schule b) malen c) Pizza d) Deutschland.</p>' },
    { no: '6-7', soru: 'Bulmacayı tamamlayıp eksik harfleri yazınız.', cevap: 'Bulmaca: fahren, gehen, lesen, malen, singen, spielen, tanzen, schwimmen. Eksik harfler: a) malen b) fotografieren c) Fußball d) spielen e) singen f) Mangala g) tanzen h) schwimmen i) Schach j) gehen k) lesen l) Klavier.' },
  ]),
  kayit('sayfa-14-16', [14, 15, 16], 'Meine Hobbys: Verben und Fähigkeiten', [
    { no: '1-2', soru: 'Çocukların yaptığı etkinlikleri fiillerle tamamlayıp çekimleyiniz.', cevap: '<p>1) Paul fotografiert. 2) Lara tanzt. 3) Lisa schwimmt. 4) Nora liest ein Buch. 5) Lena fährt Fahrrad. Fiil biçimleri: 1) fotografiere 2) malst 3) lese 4) schwimme 5) schwimmt 6) fotografiert 7) malt 8) singt 9) spiele 10) schwimmt.</p>' },
    { no: '3-8', soru: 'Doğru fiil biçimlerini, cümleleri ve “kann/kann nicht” cevaplarını tamamlayınız.', cevap: '<p>3) a) lese b) spielt c) malst d) geht. 4) a) Maria singt b) Eric malt c) Efe tanzt d) Nur spielt Fußball e) Ezgi fährt Fahrrad f) Tolga spielt Gitarre. 6) Ich spiele Gitarre; Ich fahre Fahrrad; Ich gehe ins Theater; Ich spiele Klavier; Ich gehe ins Museum; Ich spiele Schach. 7) Alexa kann schwimmen; das Baby kann nicht schwimmen; Leyla kann Basketball spielen.</p><p>8) Kişisel cevap. Örnek: <em>Ich kann malen. Ich kann nicht Gitarre spielen.</em></p>', ornekCevap: true },
  ]),
  kayit('sayfa-17-18', [17, 18], 'Mein Lieblingshobby: Vorlieben und mögen', [
    { no: '1-3', soru: 'Konuşma balonlarını eşleştirip cümleleri doğru sıraya koyunuz.', cevap: '<p>Görsel eşleştirmeleri: a) Ich singe nicht gern—şarkı söylemekten hoşlanmayan kız; b) Ich spiele gern Fußball—futbol oynayan çocuk; c) Ich spiele nicht gern Fußball—topla mutsuz oturan çocuk; d) Ich tanze gern—dans eden çocuk; e) Ich fahre gern Fahrrad—bisiklet süren kız; f) Ich schwimme nicht gern—yüzme görseli; g) Ich male nicht gern—resim yapan kız; h) Ich gehe gern ins Theater—tiyatro görseli; i) Ich fotografiere gern—fotoğraf çeken kişi.</p><p>2) a) Ich spiele gern am Computer. b) Was sind deine Hobbys? c) Du fotografierst gern. d) Ich male nicht gern. e) Leo spielt Gitarre. 3) 1) gern 2) nicht gern 3) gern 4) gern 5) nicht gern.</p>' },
    { no: '4-5', soru: 'Sevdiğiniz aktiviteleri işaretleyip en sevdiğiniz hobi hakkında yazınız.', cevap: 'Kişisel tercih etkinliği. Örnek: <em>Mein Lieblingshobby ist Fußball spielen. Ich spiele gern Fußball und lese gern Bücher.</em>', ornekCevap: true },
  ]),
];
