import type { CevapSayfasi } from '../types';
import { G, olustur } from './i10d-ortak';

export const sayfalar: CevapSayfasi[] = [
    olustur(
      [42, 43, 44, 45, 46, 47, 48, 49],
      'Classroom Life & Learning - Öğrenme biçimleri',
      'Görsel öğrenenler renkli, düzenli notlar ve şemalardan; işitsel öğrenenler sesli tekrar ve tartışmalardan; kinestetik öğrenenler uygulama, hareket ve nesnelerle çalışmaktan yararlanır. Öğrenme biçimi testi kişisel tercihlere göre cevaplanır; birden fazla biçim baskın olabilir. ' +
        '<strong>Örnek düzeltmeler:</strong> <em>I must listen</em> (must to listen değil), <em>I can see</em> (can sees değil), <em>close my eyes</em> (me eyes değil), <em>I will try</em> (will trying değil), <em>What is my problem?</em> (mine problem değil). ' +
        '<strong>Örnek öneri:</strong> <em>You should use colourful mind maps and label the pictures. You could also use educational videos and review your notes regularly.</em>',
      true,
    ),
    olustur(
      [50, 51, 52],
      'Classroom Life & Learning - Diyalekt ve dijital öğrenme',
      '<strong>En uygun başlık:</strong> 3 (A Digital Platform for English Learning). Paragraf eşleştirme: A-3, B-1, C-4, D-2. Diyalekt, Türkiye Millî Eğitim Bakanlığının sağladığı dijital İngilizce öğrenme platformudur; dinleme, okuma, konuşma ve yazmayı geliştirir. Öğrenenlerin ilerlemesini takip eder ve öğretmenlerin ders hazırlamasına yardımcı olur. ' +
        '<strong>Çıkarımlar:</strong> 1-T, 2-F, 3-T, 4-T, 5-T, 6-F. ' +
        '<strong>Örnek gelecek planı:</strong> <em>We are going to create a video about our future classroom. We will include interactive boards and flexible study areas. We may also add a quiet room for individual learning.</em> Ses kaydı gerektiren konsolidasyon cevapları kayıttan kontrol edilmelidir.',
      true,
    ),
  ];
