import type { CevapSayfasi } from '../types';
import { G, olustur } from './i10d-ortak';

export const sayfalar: CevapSayfasi[] = [
    olustur(
      [126, 127, 128, 129, 130, 131, 132, 133],
      'Life in the Universe & the Future - Space Junk',
      'Zero Conditional genel gerçekleri, First Conditional olası gelecek sonuçlarını anlatır: <em>If water freezes, it becomes ice.</em> / <em>If we reduce space junk, future missions will be safer.</em> ' +
        '<strong>Space Junk:</strong> 1-B, 2-C, 3-A, 4-C. Roket parçaları uzayda kalabilir; çalışmayan uydular yörüngede sürüklenir. Uzay çöpleri uydulara zarar vererek GPS, iletişim ve hava tahminlerini etkileyebilir; kirlilik sürerse gelecekteki görevler güvensizleşir. ' +
        '<strong>Örnek önlem:</strong> <em>If space agencies track old satellites, they will avoid collisions. If engineers design reusable spacecraft, they will leave less rubbish in orbit.</em>',
      true,
    ),
    olustur(
      [134, 135, 136],
      'Life in the Universe & the Future - İMECE ve tema değerlendirmesi',
      '<strong>İMECE metni:</strong> En uygun başlık 3 (The Eye of Türkiye in Space). Çıkarımlar: 1, 2, 4, 5 ve 6 doğru; 3, 7 ve 8 yanlıştır. İMECE, TÜBİTAK UZAY ve Türkiye Uzay Ajansı ekiplerinin geliştirdiği yüksek çözünürlüklü yer gözlem uydusudur. 15 Nisan 2023’te fırlatılmış, ilk test görüntüsünü 29 Nisan’da göndermiştir. Görüntüler çevre koruma, tarım, afet yönetimi, şehir planlama ve güvenlikte kullanılabilir. ' +
        '<strong>Örnek:</strong> <em>If a planet has liquid water, scientists will study whether life can exist there.</em> Uzay araştırmalarına yönelik açık uçlu sunum ve posterlerde bilimsel gerçek ile kişisel tahminler ayrılmalıdır. Ses kayıtlı konsolidasyon cevapları sesle kontrol edilmelidir.',
      true,
    ),
  ];
