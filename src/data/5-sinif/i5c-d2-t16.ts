import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT16: CevapSayfasi[] = [
  {
    slug: 'sayfa-127-142', sayfalar: Array.from({ length: 16 }, (_, i) => i + 127), guncelleme: G,
    konu: 'Life in the Universe & Future',
    giris: 'Astronotların uzay yaşamı, uzay keşifleri ve geleceğin teknolojileri.',
    etkinlikler: [{
      tur: 'Coursebook activities', baslik: 'Space exploration and future technologies', sayfa: 130,
      sorular: [
        {
          no: '1-3', soru: 'Uzayla ilgili sözcükleri ve geleceğin teknolojilerini görsellerle eşleştiriniz.',
          cevap: '<p>Sözcükler: <em>starship, astronaut, space station, unidentified flying object (UFO), aliens, virtual reality (VR), solar panels, artificial intelligence (AI), augmented reality (AR) glasses, atmosphere, faster-than-light (FTL)</em>. Tema uzay istasyonlarında yaşamı, uzay araştırmalarını ve gelecekteki yaşamı ele alır.</p>',
        },
        {
          no: '4-6', soru: 'Gelecekteki bir uzay yolculuğu ve 250 yıl sonrasına ilişkin dijital hikâyeyi sıralayıp cevaplayınız.',
          cevap: '<p>Hikâyede bir astronot planlanmamış bir olay sonucu Far Away Skyline’a iner ve yaklaşık 250 yıl geleceğe taşınır. Uzayda yaşam, yapay zekâ, güneş enerjisiyle çalışan gezegenler arası ağlar ve uzay modülleri görülür. “Flying saucers” hakkındaki eski düşüncenin yanlış anlaşılma olduğu açıklanır.</p>',
        },
        {
          no: '7-9', soru: 'Geçmişte gerçekleşmemiş durumlar ve bunların olası sonuçlarıyla ilgili koşul cümlelerini tamamlayınız.',
          cevap: '<p>Geçmişte gerçekleşmemiş koşullar için <em>If + Past Perfect, would/might have + past participle</em> kullanılır. Örnek: <em>If I hadn’t landed at Far Away Skyline, I would never have seen this future.</em> Başka bir örnek: <em>If astronomers hadn’t gone to space, we might not have learned about distant planets.</em></p>',
          ornekCevap: true,
        },
        {
          no: '10-11', soru: 'Gelecekte uzayla ilgili olmasını istediğiniz üç icadı ve kısa bir gelecek öngörüsünü yazınız.',
          cevap: '<p>Örnek icatlar: <em>a faster spacecraft, a self-repairing space station, an AI medical assistant</em>. Örnek: <em>In the future, astronauts will use solar-powered spacecraft to travel farther into space.</em> Kişisel icat ve tahminler farklı olabilir.</p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
