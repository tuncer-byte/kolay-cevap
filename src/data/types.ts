/** Sayı doğrusu çizimi (kendi çizimimiz; kitaptan görsel alınmaz). */
export interface SayiDogrusu {
  min: number;
  max: number;
  adim?: number; // çentik aralığı, varsayılan 1
  isaretler: { deger: number; etiket?: string }[];
  baslik?: string;
}

/**
 * Kareli kâğıt çizimi (kendi çizimimiz): görünümler, açınımlar.
 * Satırlar yukarıdan aşağıya; "#" dolu kare, "+" ikinci renk dolu kare (komşu yüzleri ayırmak için), "." boş, rakam = içine sayı yazılı dolu kare.
 */
export interface KareCizim {
  baslik: string;
  satirlar: string[];
}

/**
 * Yansıma dönüşümü çizimi (kendi çizimimiz): ızgara üzerinde şekil, simetri doğrusu ve görüntü.
 * Koordinatlar ızgara birimi; x sağa, y aşağı artar. Görüntü, doğruya göre otomatik hesaplanır.
 */
export interface YansimaCizim {
  baslik: string;
  en: number;
  boy: number;
  izgara?: 'kare' | 'nokta' | 'yok';
  /** Simetri doğrusu: iki nokta [x1, y1, x2, y2]. */
  dogru: [number, number, number, number];
  /** Verilen şekiller (köşe listeleri). Tek köşe = nokta, iki köşe = doğru parçası. */
  sekiller: [number, number][][];
  /** Köşe adları (ör. [['A','B','C']]); görüntüde A' biçiminde yazılır. */
  etiketler?: string[][];
  /** false ise yalnızca verilen şekil ve doğru çizilir (ör. simetri doğrusu gösterme). */
  yansit?: boolean;
}

export interface Soru {
  /** Kitaptaki soru numarası/harfi, ör. "1a", "ç". */
  no: string;
  /** Sorunun kendi cümlelerimizle kısa özeti. Kitap metni birebir kopyalanmaz. */
  soru: string;
  /** Cevap (güvenilir, elle yazılmış HTML'e izin verilir). */
  cevap: string;
  /** "Neden böyle?" açıklaması. */
  aciklama?: string;
  /** Açık uçlu/tartışma sorusu: tek doğru cevap yok, örnek cevap verilir. */
  ornekCevap?: boolean;
  cizim?: SayiDogrusu;
  kareler?: KareCizim[];
  yansima?: YansimaCizim[];
}

export interface Etkinlik {
  /** Kitaptaki bölüm türü, ör. "Neler Biliyoruz?", "Uygulayalım 1". */
  tur: string;
  /** Etkinliğin konusu (kendi ifademizle). */
  baslik: string;
  sayfa: number;
  sorular: Soru[];
}

export interface CevapSayfasi {
  slug: string; // ör. "sayfa-15-16"
  sayfalar: number[];
  konu: string; // ör. "Tam Sayılar"
  /** Sayfanın kendi yazdığımız kısa girişi (SEO + kullanıcı için). */
  giris: string;
  /** Konu özeti: kitaptaki bilgi kutusunun kendi cümlelerimizle özeti (isteğe bağlı). */
  konuOzeti?: string[];
  etkinlikler: Etkinlik[];
  guncelleme: string; // YYYY-MM-DD
  /** Öğretmen kontrolü: yalnızca gerçekten kontrol edildiyse doldurulur. */
  kontrol?: { ogretmen: string; brans: string; tarih: string };
}

export interface Tema {
  no: number;
  ad: string;
  sayfalar: CevapSayfasi[];
}

export interface Kitap {
  slug: string; // "ders-kitabi-1"
  ad: string; // "Ders Kitabı 1. Kitap"
  mebKitapId?: number;
  /** Kitabın cilt numarası (1. kitap, 2. kitap); tek ciltse boş bırakılır. */
  no?: number;
  tur: 'ders' | 'calisma';
  yayinevi: string; // "MEB Yayınları"
  egitimYili: string; // "2026-2027"
  resmiSayfa: string; // tymm.meb.gov.tr bağlantısı
  /** Resmî kapak görseli (public/ altında, tymm.meb.gov.tr'den alınmış). */
  kapak?: string;
  temalar: Tema[];
}

export interface Ders {
  slug: string;
  ad: string;
  kitaplar: Kitap[];
}

export interface Sinif {
  no: number;
  slug: string; // "7-sinif"
  ad: string; // "7. Sınıf"
  dersler: Ders[];
}
