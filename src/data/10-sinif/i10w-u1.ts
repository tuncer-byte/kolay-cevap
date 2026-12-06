import type { CevapSayfasi } from '../types';
import { olustur } from './i10w-ortak';

export const sayfalar: CevapSayfasi[] = [
    olustur(
      [9, 10, 11, 12, 13, 14],
      'School Life & Education',
      '<strong>Okul türleri metni:</strong> Başlık eşleştirme A-2, B-6, C-3, D-5, E-1; 4 fazladır. Bilgi bulma: 1-C, 2-E, 3-B, 4-D, 5-A. ' +
        '<strong>Doğru/yanlış:</strong> 1-T, 2-F (ilkokul öğrencileri bütün gün farklı öğretmenlerle çalışmaz), 3-T, 4-T, 5-F. ' +
        '<strong>Tanımlar:</strong> 1-pre-school education, 2-extracurricular activities, 3-secondary education, 4-boarding school, 5-educational system. ' +
        '<strong>Kelime bulmaca:</strong> 1-staffroom, 2-dormitory, 3-courtyard, 4-anxiety, 5-chess, 6-badminton, 7-volleyball, 8-art club, 9-coding club, 10-locker room, 11-food technology room, 12-diploma, 13-prayer room, 14-classwork. ' +
        '<strong>Question tags:</strong> 1-doesn’t it? 2-don’t you? 3-aren’t they? 4-is he? 5-can’t we? ' +
        'Ses dosyasıyla çözülen dinleme ve tonlama etkinlikleri ilgili kayıttan kontrol edilmelidir. Açık uçlu okul tanıtımı sorularında okul türü, yer, tesisler, etkinlikler ve duygular belirtilir.',
    ),
  ];
