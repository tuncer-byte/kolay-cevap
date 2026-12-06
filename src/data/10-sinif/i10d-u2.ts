import type { CevapSayfasi } from '../types';
import { olustur } from './i10d-ortak';

export const sayfalar: CevapSayfasi[] = [
    olustur(
      [28, 29, 30, 31, 32, 33],
      'School Life & Education - Okul yaşamı ve dil bilgisi',
      '<strong>Kelime tamamlama:</strong> 1-educational systems, 2-upper secondary, 3-extracurricular activities, 4-anxiety, 5-boarding school, 6-perfectionists, 7-presentation, 8-courtyard, 9-badminton. <strong>Metinde geçmeyen konu:</strong> 2 (school meals and canteen). <strong>Kelime tanımları:</strong> 1-qualification, 2-nursery, 3-quiz, 4-secondary school. ' +
        '<strong>Dil bilgisi:</strong> 1-Simple Present, 2-Present Progressive. Maria usually <em>wakes up</em> and <em>goes</em>; she <em>is staying</em> home because it <em>is raining</em>; her brother usually <em>plays</em>, but today he <em>is helping</em>. Sıklık zarfları: always, usually, often, sometimes, rarely, never. Belirsiz zamir örnekleri: something/anything/nothing. ' +
        '<strong>Question tags:</strong> Our school often organises spelling bees, <em>doesn’t it?</em> The pupils aren’t using the computers, <em>are they?</em> ' +
        '<strong>Örnek çıkarım:</strong> The prayer room <em>must be empty</em>; the basketball court <em>must be busy</em>. Ses kayıtlı etkinlikler sesle kontrol edilir.',
      true,
    ),
    olustur(
      [34, 35, 36, 37, 38],
      'School Life & Education - Okul türleri ve tema değerlendirmesi',
      '<strong>Okul türleri:</strong> Forest School, Vocational School, Fine Arts School ve STEM School. Eşleştirme: 1-b, 2-d, 3-a, 4-e; c (Agricultural School) fazladır. ' +
        '<strong>Doğru/yanlış:</strong> 1-T, 2-T, 3-NM, 4-T, 5-F. STEM öğrencileri spor da yapabilir. ' +
        '<strong>Global citizen metni:</strong> En uygun başlık global awareness at school’dur; metinde geçmeyen konu yerel derslerin müfredattaki önemidir. Global vatandaşlık, dünyayı anlayıp yerelde sorumlu davranmayı; iş birliği, empati ve kültürel farkındalık geliştirmeyi içerir. Erasmus+ ve eTwinning öğrenci ve öğretmenlere uluslararası proje fırsatları sunar. ' +
        '<strong>Örnek yazma:</strong> <em>My dream school is a STEM school. We study science and work on projects every week. After lessons, I join the robotics club. The school has a modern laboratory and a quiet library. I feel supported and confident there.</em> Ses kaydına bağlı konsolidasyon soruları kayıttan yanıtlanmalıdır.',
      true,
    ),
  ];
