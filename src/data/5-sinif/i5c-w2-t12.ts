import type { CevapSayfasi } from '../types';

const G = '2026-12-06';

export const sayfalarT12: CevapSayfasi[] = [
  {
    slug: 'sayfa-33-40', sayfalar: Array.from({ length: 8 }, (_, i) => i + 33), guncelleme: G,
    konu: 'Family Life & Home',
    giris: 'Aile hobileri ve becerileri, ev türleri ve gelecekteki etkinlikler.',
    etkinlikler: [{
      tur: 'Workbook activities', baslik: 'Family activities and homes', sayfa: 34,
      sorular: [
        {
          no: '1-3', soru: 'Fiilleri hobilerle eşleştiriniz, ev türlerini cümlelere yerleştiriniz ve sözcükleri beceri/hobi/ev olarak sınıflandırınız.',
          cevap: '<p>Eşleştirmeler: <strong>collect stamps; play the guitar; go to the museum; paint a picture; ride a bike; camp in the forest; take a photograph.</strong> Ev türleri: 1) <em>villa</em>, 2) <em>cottage</em>, 3) <em>igloo</em>, 4) <em>bungalow</em>, 5) <em>duplex</em>, 6) <em>treehouse</em>, 7) <em>houseboat</em>. Yetenek örnekleri: <em>manage, climb, design, code</em>; hobi örnekleri: <em>barbecue, skateboard, sail, play the guitar</em>.</p>',
        },
        {
          no: '4-6', soru: 'Ev ve hobi sözcük gruplarındaki farklı kelimeleri bulunuz; gelecekte tamamlanmış/devam ediyor olacak eylemleri yazınız.',
          cevap: '<p>Gelecekte belirli bir anda sürmekte olacak eylem: <em>will be + -ing</em>; o zamana kadar tamamlanacak eylem: <em>will have + past participle</em>. Örnek: <em>At 8 p.m., we will be having dinner. By Friday, Dad will have repaired the bike.</em></p>',
          ornekCevap: true,
        },
        {
          no: '7-9', soru: 'Aile üyelerinin becerileri ve hobileriyle ilgili metni ve gelecek planlarını cevaplayınız.',
          cevap: '<p>Hobiler ve beceriler kişilere göre eşleştirilir. Örnek: <em>My aunt can play the guitar. My brother enjoys collecting stamps. We will be staying in a villa this summer.</em></p>',
          ornekCevap: true,
        },
      ],
    }],
  },
];
