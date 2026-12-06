import type { CevapSayfasi } from '../types';
import { olustur } from './i10cog-ortak';

export const sayfalar: CevapSayfasi[] = [
    olustur(
      [31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45],
      'Mekânsal Bilgi Teknolojileri',
      'Coğrafi Bilgi Sistemleri (CBS), konuma bağlı verileri toplama, saklama, sorgulama, analiz etme ve harita üzerinde sunmaya yarar. Uzaktan algılama, yeryüzü hakkında uydu veya hava araçlarındaki algılayıcılarla veri toplamaktır. Afet yönetimi, tarım, şehir planlama, çevre izleme ve ulaşım başlıca uygulama alanlarıdır. Mekânsal veriler koordinat, ölçek ve uygun harita katmanlarıyla aktarılır; sonuç haritanın amacı ve veri doğruluğu dikkate alınarak yorumlanır.',
    ),
  ];
