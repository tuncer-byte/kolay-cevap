import type { CevapSayfasi } from '../types';

const G = '2026-12-06';
const sayfalar = (ilk: number, son: number) => Array.from({ length: son - ilk + 1 }, (_, i) => ilk + i);
const kayit = (ilk: number, son: number, konu: string, cevap: string, ornekCevap = false): CevapSayfasi => ({
  slug: `sayfa-${ilk}-${son}`,
  sayfalar: sayfalar(ilk, son),
  guncelleme: G,
  konu,
  giris: `الوحدة الثالثة: عائلتي — ${konu} etkinliklerinin cevapları.`,
  etkinlikler: [{
    tur: 'تدريبات اللغة العربية',
    baslik: konu,
    sayfa: ilk,
    sorular: [{ no: '1-8', soru: 'Aile üyelerini ve aileyi tanıtan cümleleri tamamlayınız.', cevap, ...(ornekCevap ? { ornekCevap: true } : {}) }],
  }],
});

export const unite3: CevapSayfasi[] = [
  kayit(140, 157, 'أفراد الأسرة — Aile bireyleri',
    '<p>Aile kelimeleri: <strong>أَبٌ</strong> baba, <strong>أُمٌّ</strong> anne, <strong>أَخٌ</strong> erkek kardeş, <strong>أُخْتٌ</strong> kız kardeş, <strong>جَدٌّ</strong> dede, <strong>جَدَّةٌ</strong> nine, <strong>أُسْرَةٌ</strong> aile.</p><p>Örnekler: <strong>هَذَا أَبِي</strong> — Bu benim babam. <strong>هَذِهِ أُمِّي</strong> — Bu benim annem. <strong>هَذَا أَخِي</strong> — Bu benim erkek kardeşim.</p>'),
  kayit(158, 177, 'أُسْرَتِي — Ailem',
    '<p>Aileyi tanıtma örneği: <strong>هَذِهِ أُسْرَتِي. هَذَا أَبِي وَهَذِهِ أُمِّي. لِي أَخٌ وَأُخْتٌ.</strong> (Bu benim ailem. Bu babam ve bu annem. Bir erkek ve bir kız kardeşim var.)</p><p>Aile ağacı ve kişisel tanıtma sorularında isimler kendi aile bilgilerinize göre değiştirilir.</p>', true),
];
