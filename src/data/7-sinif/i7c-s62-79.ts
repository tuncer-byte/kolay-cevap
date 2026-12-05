import type { CevapSayfasi } from '../types';

/**
 * 7. Sınıf İngilizce (ÇYDEM) Çalışma Kitabı, Themes 7-8 (sayfa 62-79).
 * Theme 7: Life in Nature & Global Problems (s. 62-70),
 * Theme 8: Life in the Universe & Future (s. 71-79).
 */
const G = '2026-12-05';

export const calisma62_79: CevapSayfasi[] = [
  {
    slug: 'sayfa-62', sayfalar: [62], guncelleme: G,
    konu: 'Theme 7 Overview: Life in Nature & Global Problems',
    giris: "Sayfa 62'de 7. tema olan “Life in Nature & Global Problems” kapsamında teknolojinin küresel sağlık ve doğa sorunlarına etkileri, ilgi cümlecikleri (relative clauses) ve fiilden isim türetme (-ing) hedefleri tanıtılıyor.",
    konuOzeti: [
      'Influence of technology on global issues (health): Teknolojinin küresel sağlık sorunlarına etkisi',
      'Influence of technology on problems and solutions about nature: Doğayla ilgili sorun ve çözümlerde teknolojinin rolü',
      'Grammar focus: Relative clauses (which/who/whom/whose/where/when) & Gerunds (-ing nouns)',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Tema 7 çalışma hedefleri', sayfa: 62,
      sorular: [
        { no: '1', soru: 'Fiil sonuna “-ing” getirerek ne tür sözcükler elde ederiz?',
          cevap: 'Bir eylemi adlaştıran isimler (gerund) oluştururuz; cümlenin öznesi veya edattan sonra gelen nesnesi olabilir (ör. <em>Monitoring forests is vital</em>).' },
      ],
    }],
  },
  {
    slug: 'sayfa-63', sayfalar: [63], guncelleme: G,
    konu: 'Theme 7 Vocabulary: Doktor Günlüğü ve Farklı Kelimeyi Bulma',
    giris: "Sayfa 63'te “Doctor's Diary” metnindeki 9 boşluk için doğru kelimeyi seçiyor (1) ve 5 gruptaki anlamca farklı (odd one) kelimeyi gerekçesiyle açıklıyoruz (2).",
    etkinlikler: [{
      tur: '7 Vocabulary · Ex. 1-2', baslik: 'Doctor’s Diary ve odd one out', sayfa: 63,
      sorular: [
        { no: '1 (1-5)', soru: '1-5. boşluklar için doğru şıkkı seçiniz.',
          cevap: '<strong>1. b)</strong> a crisis · <strong>2. c)</strong> collapsing · <strong>3. b)</strong> emergency services · <strong>4. d)</strong> a patient · <strong>5. a)</strong> an infection' },
        { no: '1 (6-9)', soru: '6-9. boşluklar için doğru şıkkı seçiniz.',
          cevap: '<strong>6. c)</strong> scan · <strong>7. b)</strong> artificial intelligence · <strong>8. d)</strong> detect · <strong>9. d)</strong> addiction' },
        { no: '2 (1-5)', soru: 'Her satırdaki farklı (odd one) kelimeyi ve nedenini yazınız.',
          cevap: `<ul>
<li><strong>1. graphics</strong> — Diğer üçü (<em>obesity, infection, cancer</em>) hastalık/sağlık sorunudur.</li>
<li><strong>2. recover</strong> — Diğer üçü (<em>scan, monitor, microscope</em>) inceleme/görüntüleme aracı veya işlemidir; <em>recover</em> iyileşmek demektir.</li>
<li><strong>3. deforestation</strong> — Diğer üçü (<em>emergency services, relief, recovery</em>) acil yardım ve iyileşme ile ilgilidir; <em>deforestation</em> çevre sorunudur.</li>
<li><strong>4. germ</strong> — Diğer üçü (<em>privacy, AI, database</em>) dijital teknoloji terimidir; <em>germ</em> mikroptur.</li>
<li><strong>5. overhear</strong> — Diğer üçü (<em>collapse, heal, advance</em>) sağlık/durum değişimini anlatır; <em>overhear</em> tesadüfen duymak demektir.</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-64', sayfalar: [64], guncelleme: G,
    konu: 'Theme 7 Vocabulary: Doğa İçin Teknoloji (Tech for Nature) ve Sınıflandırma',
    giris: "Sayfa 64'te “Tech for Nature” yazısındaki koyu kelimelerden doğru olanı seçiyor (3) ve kutudaki 12 kavramı teknolojik çözümler ile çevre sorunları olarak sınıflıyoruz (4).",
    etkinlikler: [{
      tur: '7 Vocabulary · Ex. 3-4', baslik: 'Doğru kelime seçimi ve sınıflandırma', sayfa: 64,
      sorular: [
        { no: '3', soru: 'Paragraftaki parantezler içinde doğru olan kelimeyi seçiniz.',
          cevap: '<strong>biofuel</strong> · <strong>alternative fuel</strong> · <strong>capture</strong> (veya uydu tahmini için <em>anticipate</em>) · <strong>preserve</strong> · <strong>wastefulness</strong> · <strong>overproduction</strong> · <strong>efficient</strong> · <strong>carbon footprint</strong> · <strong>restoration</strong>' },
        { no: '4', soru: 'Kelimeleri Technological Solutions ve Environmental Problems başlıklarına ayırınız.',
          cevap: `<ul>
<li><strong>Technological Solutions:</strong> biofuel, restore, an alternative fuel, hydroelectric, preserve</li>
<li><strong>Environmental Problems:</strong> carbon, a polluter, contamination, deforestation, overproduction, harm, wastefulness</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-65', sayfalar: [65], guncelleme: G,
    konu: 'Theme 7 Grammar: İlgi Cümlecikleri (Relative Clauses)',
    giris: "Sayfa 65'te ilgi zamirlerini/zarflarını seçiyor (1), iki cümleyi ilgi cümleciğiyle birleştiriyor (2) ve cümleleri kendi fikirlerimizle tamamlıyoruz (3).",
    etkinlikler: [{
      tur: '7 Grammar · Ex. 1-3', baslik: 'Relative clauses alıştırmaları', sayfa: 65,
      sorular: [
        { no: '1 (1-5)', soru: '1-5. boşluklar için doğru ilgi zamirini seçiniz.',
          cevap: '<strong>1. c)</strong> which · <strong>2. d)</strong> who · <strong>3. b)</strong> where · <strong>4. a)</strong> when · <strong>5. d)</strong> whose' },
        { no: '2 (1-4)', soru: '1-4. cümle çiftlerini tek bir cümlede birleştiriniz.',
          cevap: `<ul>
<li><strong>1.</strong> My friend works for an organisation <strong>whose</strong> goal is to reduce deforestation.</li>
<li><strong>2.</strong> They held the conference in October, <strong>when</strong> many experts discussed alternative fuels.</li>
<li><strong>3.</strong> The engineer, <strong>whom</strong> (veya <strong>who</strong>) we met yesterday, designed the new system.</li>
<li><strong>4.</strong> This is the clinic <strong>where</strong> many people suffering from allergies receive treatment.</li>
</ul>` },
        { no: '3 (1-5)', soru: '1-5. cümleleri kendi fikirlerinizle tamamlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> ...scientists test new biofuels safely.</li>
<li><strong>2.</strong> ...advice helped me recover quickly, is very kind.</li>
<li><strong>3.</strong> ...I interviewed for the science magazine won a medal.</li>
<li><strong>4.</strong> ...our city launched its first recycling app.</li>
<li><strong>5.</strong> ...aims to reduce plastic wastefulness in schools.</li>
</ul>`, ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-66', sayfalar: [66], guncelleme: G,
    konu: 'Theme 7 Grammar: Fiilden İsim Türetme (-ing / Gerunds)',
    giris: "Sayfa 66'da parantezdeki fiilleri -ing ekiyle isme dönüştürüyor (4), boşlukları tamamlıyor (5), cümle eşleştiriyor (6) ve açık uçlu soruları yanıtlıyoruz (7).",
    etkinlikler: [{
      tur: '7 Grammar · Ex. 4-7', baslik: 'Gerund (-ing) alıştırmaları', sayfa: 66,
      sorular: [
        { no: '4 (1-6)', soru: 'Parantez içindeki fiillerden -ing isimleri türetiniz.',
          cevap: '<strong>1.</strong> Monitoring · <strong>2.</strong> Researching · <strong>3.</strong> Recovering · <strong>4.</strong> Detecting · <strong>5.</strong> Preventing · <strong>6.</strong> Conducting' },
        { no: '5 (1-6)', soru: '1-6. cümleleri uygun -ing isimleriyle tamamlayınız (bir kelime fazla).',
          cevap: '<strong>1.</strong> Preventing · <strong>2.</strong> preserving · <strong>3.</strong> capturing · <strong>4.</strong> Restoring · <strong>5.</strong> Limiting · <strong>6.</strong> Recovering',
          aciklama: '<em>monitoring</em> kelimesi fazladır.' },
        { no: '6', soru: 'Cümle başlangıçlarını uygun sonlarla (a-e) eşleştiriniz (bir şık fazla).',
          cevap: `<ul>
<li><strong>1. The new database helps in → e)</strong> inputting patient information safely.</li>
<li><strong>2. This app was designed for → d)</strong> detecting early signs of cancer. (veya <strong>a)</strong> monitoring air quality in cities.)</li>
<li><strong>3. Doctors recommend → b)</strong> preventing unnecessary screen exposure.</li>
<li><strong>4. Our school is running a campaign on → c)</strong> encouraging students to reduce plastic use.</li>
</ul>` },
        { no: '7 (1-4)', soru: 'Fiilden türemiş isimler (-ing) kullanarak 1-4. soruları yanıtlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> Recycling plastic and planting trees are very important actions.</li>
<li><strong>2.</strong> Drinking enough water and walking daily are worth practising.</li>
<li><strong>3.</strong> Technology helps by detecting diseases early and connecting doctors with patients.</li>
<li><strong>4.</strong> Reading books and listening to calm music help me relax.</li>
</ul>`, ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-67', sayfalar: [67], guncelleme: G,
    konu: 'Theme 7 Reading: Tech’s Green Hand (Doğanın Geleceği İçin Yenilik)',
    giris: "Sayfa 67'de dronelar, uydu görüntüleme, biyoyakıt ve karbon yakalama teknolojilerini anlatan “Tech's Green Hand” metnini okuyup hazırlık (1) ve çoktan seçmeli soruları (3) çözüyoruz.",
    etkinlikler: [{
      tur: '7 Reading · Ex. 1-3', baslik: 'Hazırlık ve çoktan seçmeli sorular', sayfa: 67,
      sorular: [
        { no: '1 (1-3)', soru: 'Başlığa ve doğa sorunlarına göre tahminlerinizi yazınız.',
          cevap: '<strong>1.</strong> By monitoring forests with drones and generating clean solar/hydro energy. · <strong>2.</strong> It will be about green technologies protecting nature. · <strong>3.</strong> Satellite tracking, alternative fuels and eco-friendly farming.', ornekCevap: true },
        { no: '3 (1-4)', soru: 'Metne göre 1-4. soruları yanıtlayınız.',
          cevap: '<strong>1. b)</strong> Widespread deforestation · <strong>2. d)</strong> They monitor and detect illegal actions. · <strong>3. c)</strong> To significantly reduce climate change. · <strong>4. c)</strong> They lead to more efficient resource use.' },
      ],
    }],
  },
  {
    slug: 'sayfa-68', sayfalar: [68], guncelleme: G,
    konu: 'Theme 7 Reading: Tech’s Green Hand (D/Y, Tamamlama ve Sorular)',
    giris: "Sayfa 68'de “Tech's Green Hand” metnine göre gerekçeli Doğru/Yanlış ifadelerini (4), boşluk doldurmayı (5) ve açık uçlu anlama sorularını (6-7) çözüyoruz.",
    etkinlikler: [
      {
        tur: '7 Reading · Ex. 4-5', baslik: 'Gerekçeli True/False ve tamamlama', sayfa: 68,
        sorular: [
          { no: '4 (1-7)', soru: '1-7. ifadelerin T / F olduğunu gerekçesiyle yazınız.',
            cevap: `<ul>
<li><strong>1. F:</strong> Technological advancement offers innovative solutions to environmental challenges.</li>
<li><strong>2. T:</strong> Satellite imagery with AI identifies areas of contamination caused by polluters.</li>
<li><strong>3. T:</strong> Hydroelectric power and biofuel are given as examples of alternative fuels.</li>
<li><strong>4. F:</strong> It explains how technology monitors, restores and preserves nature.</li>
<li><strong>5. F:</strong> Biofuel reduces our reliance on fossil fuels and lowers our carbon footprint.</li>
<li><strong>6. T:</strong> Drones monitor forest areas and help detect illegal activity.</li>
<li><strong>7. F:</strong> Embracing green technology can benefit and protect the environment.</li>
</ul>` },
          { no: '5 (1-6)', soru: 'Metindeki bilgilere göre 1-6. cümleleri tamamlayınız.',
            cevap: '<strong>1.</strong> monitoring vast forest areas and detecting illegal activity · <strong>2.</strong> fossil fuels · <strong>3.</strong> wastefulness / overproduction · <strong>4.</strong> capturing carbon from the atmosphere (veya monitoring forests / generating alternative fuels) · <strong>5.</strong> wastefulness / inefficient resource use · <strong>6.</strong> biofuel (veya hydroelectric power)' },
        ],
      },
      {
        tur: '7 Reading · Ex. 6-7', baslik: 'Okuma ve yorum soruları', sayfa: 68,
        sorular: [
          { no: '6 (1-4)', soru: 'Metne göre 1-4. soruları yanıtlayınız.',
            cevap: `<ul>
<li><strong>1.</strong> Widespread deforestation and increasing carbon emissions.</li>
<li><strong>2.</strong> AI analyses satellite data to identify contamination areas for quicker intervention.</li>
<li><strong>3.</strong> To help fight climate change by removing carbon from the air.</li>
<li><strong>4.</strong> Monitoring forests with drones and generating alternative fuels (biofuel, hydroelectric power).</li>
</ul>` },
          { no: '7 (1-4)', soru: 'Teknolojinin doğayı korumadaki rolü hakkında fikirlerinizi yazınız.',
            cevap: '<strong>Örnek:</strong> Yes, drones are great for spotting forest fires or illegal logging early. Governments should also invest more in clean fuels to leave a healthier planet for future generations.', ornekCevap: true },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-69', sayfalar: [69], guncelleme: G,
    konu: 'Theme 7 Writing: Alex’ten Sarah’ya Yapay Zekâ ve Sağlık E-postası',
    giris: "Sayfa 69'da Alex'in arkadaşı Sarah'ya sağlıkta yapay zekâ kullanımının yararları ve riskleri hakkında yazdığı e-postayı analiz edip 5 soruyu yanıtlıyoruz.",
    etkinlikler: [{
      tur: '7 Writing · Ex. 1', baslik: 'E-posta inceleme soruları (1-5)', sayfa: 69,
      sorular: [
        { no: '1-5', soru: '1-5. soruları Alex’in e-postasına göre yanıtlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> He is writing to his friend Sarah (<code>s.taylor@rmail.co.uk</code>).</li>
<li><strong>2.</strong> It is informal (<em>“Hi Sarah”, “Take care”, conversational questions</em>).</li>
<li><strong>3.</strong> P1: AI scanning records for early disease detection; P2: home patient monitoring during pandemics; P3: concerns about health data theft and app obsession.</li>
<li><strong>4.</strong> To inform Sarah about the article and question/ask for her opinion.</li>
<li><strong>5.</strong> It ends in a friendly tone (“Take care, Alex”).</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-70', sayfalar: [70], guncelleme: G,
    konu: 'Theme 7 Writing & Reflection: Soru Kontrolü, E-posta ve Değerlendirme',
    giris: "Sayfa 70'te e-postada cevabı bulunan soruları işaretliyor (2), dijital sağlık üzerine e-posta yazıyor (3-4) ve 7. tema Reflection bölümünü çözüyoruz.",
    etkinlikler: [
      {
        tur: '7 Writing · Ex. 2-4', baslik: 'Soru kontrolü ve örnek e-posta', sayfa: 70,
        sorular: [
          { no: '2', soru: '69. sayfadaki e-postada cevabı olan soruları işaretleyiniz.',
            cevap: '<strong>✓ 1, ✓ 2, ✓ 3, ✓ 5, ✓ 7, ✓ 8</strong> numaralı soruların metinde cevabı vardır.',
            aciklama: '<em>4. Where does Alex live?</em> ve <em>6. Has Sarah ever used a health app before?</em> sorularının e-postada cevabı yoktur.' },
          { no: '3-4', soru: 'Sağlıkta teknoloji kullanımı hakkında bir arkadaşınıza kısa bir e-posta yazınız.',
            cevap: '<strong>Örnek E-posta:</strong> Hi Ece, I recently watched a video about how AI helps doctors detect illnesses much earlier. Hospitals also use smart apps for checking patients remotely. However, keeping patient data private is essential. What do you think about using health apps? Write back soon, Can.', ornekCevap: true },
        ],
      },
      {
        tur: 'Reflection · Ex. 1', baslik: '7. Tema öz değerlendirme cevapları', sayfa: 70,
        sorular: [
          { no: '1-4', soru: '1-4. değerlendirme maddelerini yanıtlayınız.',
            cevap: `<ul>
<li><strong>1.</strong> Contamination</li>
<li><strong>2a.</strong> which · <strong>2b.</strong> whom / who</li>
<li><strong>3.</strong> monitoring</li>
<li><strong>4. Örnek:</strong> AI helps doctors detect diseases early, and drones monitor forests to prevent illegal logging.</li>
</ul>` },
        ],
      },
    ],
  },
  {
    slug: 'sayfa-71', sayfalar: [71], guncelleme: G,
    konu: 'Theme 8 Overview: Life in the Universe & Future',
    giris: "Sayfa 71'de 8. tema olan “Life in the Universe & Future” kapsamında zaman yolculuğu, gelecek teknolojileri (robotik), Type 2 koşul cümleleri ve wish / if only kalıpları tanıtılıyor.",
    konuOzeti: [
      'Time travel & future technologies (robots, robotics): Zaman yolculuğu ve gelecek teknolojileri',
      'Grammar focus: Conditionals Type 2 (If + V2, would + V1), wish / if only + past / past perfect',
    ],
    etkinlikler: [{
      tur: 'Bilgi Kutusu', baslik: 'Tema 8 çalışma hedefleri', sayfa: 71,
      sorular: [
        { no: '1', soru: 'Şimdiki gerçekliğe aykırı bir hayali ve geçmişe yönelik bir pişmanlığı nasıl ifade ederiz?',
          cevap: 'Şimdiki hayal için <strong>wish / if only + past simple</strong> (<em>I wish I were an astronaut</em>); geçmiş pişmanlık için <strong>wish / if only + past perfect</strong> (<em>If only humans had made contact before</em>) kullanılır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-72', sayfalar: [72], guncelleme: G,
    konu: 'Theme 8 Vocabulary: Uzay ve Zaman Yolculuğu Kelimeleri',
    giris: "Sayfa 72'de gelecek teknolojileri kelimelerini cümlelere yerleştiriyor (1) ve eş anlam ipuçlarına göre 7 cümleyi tamamlıyoruz (2).",
    etkinlikler: [{
      tur: '8 Vocabulary · Ex. 1-2', baslik: 'Kutudaki kelimelerle cümle tamamlama', sayfa: 72,
      sorular: [
        { no: '1 (1-6)', soru: '1-6. cümleleri tamamlayınız (bir kelime fazla).',
          cevap: '<strong>1.</strong> Agriculture · <strong>2.</strong> observe · <strong>3.</strong> human robot · <strong>4.</strong> wormhole · <strong>5.</strong> crops · <strong>6.</strong> construction',
          aciklama: '<em>gaming</em> kelimesi fazladır.' },
        { no: '2 (1-7)', soru: 'Eş anlam ipuçlarına göre 1-7. boşlukları doldurunuz (bir kelime fazla).',
          cevap: '<strong>1.</strong> Route-finding · <strong>2.</strong> myth · <strong>3.</strong> a multiverse · <strong>4.</strong> rewind time · <strong>5.</strong> whole · <strong>6.</strong> adjust · <strong>7.</strong> change',
          aciklama: '<em>awesome</em> kelimesi fazladır.' },
      ],
    }],
  },
  {
    slug: 'sayfa-73', sayfalar: [73], guncelleme: G,
    konu: 'Theme 8 Vocabulary: Teknolojinin Geleceği Metni ve Tartışma',
    giris: "Sayfa 73'te “How Technology Will Shape Our Lives” metnindeki 9 boşluk için doğru seçeneği işaretliyor (3) ve gelecek hakkındaki soruları yanıtlıyoruz (4).",
    etkinlikler: [{
      tur: '8 Vocabulary · Ex. 3-4', baslik: 'Çoktan seçmeli metin ve yorum soruları', sayfa: 73,
      sorular: [
        { no: '3 (1-9)', soru: '1-9. boşluklar için en uygun seçeneği işaretleyiniz.',
          cevap: '<strong>1. c.</strong> alter · <strong>2. c.</strong> enhance · <strong>3. a.</strong> surgery · <strong>4. b.</strong> adjust · <strong>5. c.</strong> input · <strong>6. a.</strong> inevitable · <strong>7. a.</strong> witness · <strong>8. c.</strong> hypothetical · <strong>9. b.</strong> reinforce' },
        { no: '4 (1-4)', soru: 'Gelecek, zaman yolculuğu ve robotlarla ilgili 1-4. soruları yanıtlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> Yes, smart transport, space travel and helpful robots will change daily work and education.</li>
<li><strong>2.</strong> Travelling forward via time dilation is scientifically real, though travelling backwards remains hypothetical.</li>
<li><strong>3.</strong> No, robots can do repetitive tasks well, but teachers, doctors and artists need human empathy and creativity.</li>
<li><strong>4.</strong> I would prevent major environmental pollution before climate change got worse.</li>
</ul>`, ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-74', sayfalar: [74], guncelleme: G,
    konu: 'Theme 8 Grammar: Jeremy’nin Günlüğü (Type 2, Wish ve If Only)',
    giris: "Sayfa 74'te uzaya meraklı Jeremy'nin günlüğündeki tüm boşlukları hayalî durum (Conditionals Type 2), şimdiki dilek (wish/if only + V2) ve geçmiş pişmanlık (if only + had V3) yapılarıyla tamamlıyoruz.",
    etkinlikler: [{
      tur: '8 Grammar · Ex. 1', baslik: 'Jeremy’s Diary boşluk doldurma', sayfa: 74,
      sorular: [
        { no: '1-5. Paragraf', soru: 'İlk 5 paragraftaki Type 2 koşul cümlelerini tamamlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> If I <strong>travelled</strong> / I <strong>would visit</strong></li>
<li><strong>2.</strong> If humans <strong>found</strong> / We <strong>would be able to</strong> (veya <em>might be able to</em>)</li>
<li><strong>3.</strong> If I <strong>were</strong> (veya <em>was</em>) / I <strong>would discover</strong></li>
<li><strong>4.</strong> If aliens <strong>communicated</strong> / we <strong>would have to</strong></li>
<li><strong>5.</strong> If space tourism <strong>became</strong> / I <strong>would go</strong></li>
</ul>` },
        { no: '6-11. Paragraf', soru: 'Sonraki paragraflardaki wish ve if only boşluklarını tamamlayınız.',
          cevap: `<ul>
<li><strong>6.</strong> I wish I <strong>were</strong> (veya <em>was</em>)</li>
<li><strong>7.</strong> I wish space travel <strong>were</strong> · He wishes he <strong>knew</strong></li>
<li><strong>8.</strong> I wish we <strong>had</strong></li>
<li><strong>9.</strong> If only I <strong>were</strong> / I <strong>could</strong> discover</li>
<li><strong>10.</strong> If only humans <strong>had made</strong> contact / We <strong>would have learned</strong> (veya <em>could have learnt</em>)</li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-75', sayfalar: [75], guncelleme: G,
    konu: 'Theme 8 Grammar: Uzay Soruları ve Bilim İnsanı / Robot Röportajı',
    giris: "Sayfa 75'te uzay ve gelecek teknolojileri üzerine koşul/dilek cümleleriyle soruları yanıtlıyor (2) ve bir bilim insanı veya insansı robotla hayalî röportaj soru-cevapları hazırlıyoruz (3-4).",
    etkinlikler: [{
      tur: '8 Grammar · Ex. 2-4', baslik: 'Hayalî sorular ve röportaj örneği', sayfa: 75,
      sorular: [
        { no: '2 (1-4)', soru: '1-4. uzay ve teknoloji sorularını yanıtlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> If humans could live on another planet, I would want to visit Mars for a week, though Earth would remain my home.</li>
<li><strong>2.</strong> I wish faster eco-friendly rockets and safe wormhole navigation were already invented.</li>
<li><strong>3.</strong> I would ask them how their cities generate energy without pollution.</li>
<li><strong>4.</strong> I wish humans had protected Earth’s environment before looking for other planets.</li>
</ul>`, ornekCevap: true },
        { no: '3-4', soru: 'Bir bilim insanı veya robot için 4 röportaj sorusu ve yanıtı hazırlayınız.',
          cevap: `<ul>
<li><strong>Q1:</strong> How do you adjust to unexpected problems in space? → <strong>A1:</strong> I use accurate AI sensors to detect issues early and adapt safely.</li>
<li><strong>Q2:</strong> What wish do you have for future robotics? → <strong>A2:</strong> I wish robots could collaborate peacefully with humans in hospitals and eco-farms.</li>
<li><strong>Q3:</strong> Will robots replace creative jobs? → <strong>A3:</strong> No, creativity and empathy belong to humans.</li>
<li><strong>Q4:</strong> What is the biggest rule in your work? → <strong>A4:</strong> Never harm humans and always protect privacy.</li>
</ul>`, ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-76', sayfalar: [76], guncelleme: G,
    konu: 'Theme 8 Reading: Yapay Zekâ Etiği (The Ethics of AI)',
    giris: "Sayfa 76'da yapay zekânın faydalarını, risklerini ve güçlü kurallara duyulan ihtiyacı anlatan “The Ethics of AI and Future Technologies” metninin ana fikrini (1) ve paragraf başlıklarını (2) eşleştiriyoruz.",
    etkinlikler: [{
      tur: '8 Reading · Ex. 1-2', baslik: 'Ana fikir ve başlık eşleştirme', sayfa: 76,
      sorular: [
        { no: '1', soru: 'Metnin ana konusu nedir?',
          cevap: '<strong>c) The benefits and dangers of AI</strong>' },
        { no: '2', soru: '1-5. başlıkları A-E paragraflarıyla eşleştiriniz.',
          cevap: `<ul>
<li><strong>A → 2. The Role of AI Today</strong></li>
<li><strong>B → 4. What is AI?</strong></li>
<li><strong>C → 5. The Benefits of AI</strong></li>
<li><strong>D → 1. The Risks of AI</strong></li>
<li><strong>E → 3. Looking Ahead</strong></li>
</ul>` },
      ],
    }],
  },
  {
    slug: 'sayfa-77', sayfalar: [77], guncelleme: G,
    konu: 'Theme 8 Reading: Yapay Zekâ Etiği Soruları ve Değerlendirme',
    giris: "Sayfa 77'de 76. sayfadaki okuma metnine göre çoktan seçmeli soruları (3), kısa cevapları (4) ve yapay zekânın geleceği hakkındaki görüş sorularını (5) çözüyoruz.",
    etkinlikler: [{
      tur: '8 Reading · Ex. 3-5', baslik: 'Okuduğunu anlama ve tartışma soruları', sayfa: 77,
      sorular: [
        { no: '3 (1-4)', soru: '1-4. çoktan seçmeli soruları yanıtlayınız.',
          cevap: '<strong>1. b.</strong> Machines that can think and learn like humans · <strong>2. b.</strong> Helping doctors diagnose diseases faster · <strong>3. b.</strong> It could replace human jobs · <strong>4. b.</strong> Making sure AI is used safely' },
        { no: '4 (1-4)', soru: 'Metne göre 1-4. soruları yanıtlayınız.',
          cevap: `<ul>
<li><strong>1.</strong> Video games and movies.</li>
<li><strong>2.</strong> They can help with surgery, making it more accurate and less risky.</li>
<li><strong>3.</strong> It could replace many human jobs (especially repetitive tasks, causing unemployment if unregulated).</li>
<li><strong>4.</strong> Strong laws are necessary to ensure AI is used safely and responsibly.</li>
</ul>` },
        { no: '5 (1-4)', soru: 'Yapay zekâ ve iş gücü hakkındaki 1-4. soruları yanıtlayınız.',
          cevap: '<strong>Örnek:</strong> Humans—not AI—should make critical decisions about human lives. Strong privacy laws and ethical rules keep AI safe. Jobs requiring empathy and care (teachers, doctors, judges, artists) should always belong to humans.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-78', sayfalar: [78], guncelleme: G,
    konu: 'Theme 8 Writing: 2300 Yılından Gazete Haberleri',
    giris: "Sayfa 78'de 2300 yılına ait 4 bilim kurgu gazete haberinin boşluklarını doğru başlıklarla dolduruyor (1) ve favori haberimizi açıklıyoruz (2).",
    etkinlikler: [{
      tur: '8 Writing · Ex. 1-2', baslik: 'Gazete başlıkları eşleştirme ve yorum', sayfa: 78,
      sorular: [
        { no: '1 (A-D)', soru: 'A-D haberlerini doğru başlıklarla eşleştiriniz (bir başlık fazla).',
          cevap: `<ul>
<li><strong>A.</strong> Students Disappear… and Return Before They Left?</li>
<li><strong>B.</strong> First-Ever Robot Leader Elected on the Moon</li>
<li><strong>C.</strong> Astronaut Says Humans Exist in “Multiple Versions” Across Dimensions</li>
<li><strong>D.</strong> Robot Companions Help Colonists Age Happily</li>
</ul>`,
          aciklama: '<em>Sky School Opens Above the Clouds</em> başlığı fazladır.' },
        { no: '2', soru: 'En beğendiğiniz haber hangisidir ve neden?',
          cevap: '<strong>Örnek:</strong> Article D is my favourite because kind robot companions help elderly colonists stay healthy, safe and never feel lonely.', ornekCevap: true },
      ],
    }],
  },
  {
    slug: 'sayfa-79', sayfalar: [79], guncelleme: G,
    konu: 'Theme 8 Writing & Reflection: Haber Tablosu, Köşe Yazısı ve Öz Değerlendirme',
    giris: "Sayfa 79'da 2300 yılı haberlerinin özet tablosunu dolduruyor (3), kendi gelecek haberimizi yazıyor (4-5) ve 8. tema Reflection bölümünü çözüyoruz.",
    etkinlikler: [
      {
        tur: '8 Writing · Ex. 3-5', baslik: 'Gazete haberleri tablosu ve örnek haber', sayfa: 79,
        sorular: [
          { no: '3 (A-D)', soru: '78. sayfadaki haberlere göre tabloyu tamamlayınız.',
            cevap: `<ul>
<li><strong>A:</strong> Who: Three students | Event: Vanished in a timeline experiment &amp; returned 5 mins early | Interesting: Travelled through a wormhole | When/Where: Yesterday, Next Zone Academy</li>
<li><strong>B:</strong> Who: Lumirobo-12 | Event: Elected as first robot mayor | Interesting: Will launch solar drones &amp; teach dance | When/Where: Last Sunday, Luna-9 (Moon)</li>
<li><strong>C:</strong> Who: Captain Sol Vega | Event: Returned from multiverse mission | Interesting: Met alternate versions (teacher, pirate, talking cat) | When/Where: This morning, space/multiverse</li>
<li><strong>D:</strong> Who: Elderly colonists &amp; robot companions | Event: New companion robot program launched | Interesting: Robots monitor health &amp; tell stories | When/Where: Present/future, New Habitat Colony 5</li>
</ul>` },
          { no: '4-5', soru: 'Gelecekten ilginç bir gazete haberi planlayıp kısa bir makale yazınız.',
            cevap: '<strong>Örnek Haber — First Solar School Opens on Mars!</strong> Yesterday, 50 young students attended the first lesson at Red Planet High School. Thanks to indoor hydroponic gardens and helpful teaching robots, students can grow fresh vegetables while studying science.', ornekCevap: true },
        ],
      },
      {
        tur: 'Reflection · Ex. 1', baslik: '8. Tema öz değerlendirme cevapları', sayfa: 79,
        sorular: [
          { no: '1-6', soru: '1-6. değerlendirme sorularını yanıtlayınız.',
            cevap: `<ul>
<li><strong>1. b.</strong> robotics</li>
<li><strong>2. a.</strong> flying cars</li>
<li><strong>3.</strong> visited / would learn</li>
<li><strong>4.</strong> were / could</li>
<li><strong>5.</strong> had / would</li>
<li><strong>6.</strong> were not (weren’t) / would go (<em>today</em> ifadesi şimdiki gerçekliğe aykırı dilek bildirir; geçmiş pişmanlık için <em>had not been / would have gone</em> kullanılır.)</li>
</ul>` },
        ],
      },
    ],
  },
];
