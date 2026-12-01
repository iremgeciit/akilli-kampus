
# Akıllı Kampüs 🎓

**Fotoğraflı ve Konum Tabanlı Kampüs Sorun Bildirim Uygulaması**

Mobil Programlama Dersi – Hafta 11 Laboratuvar Çalışması

React Native + Expo + JavaScript

## Projenin Amacı

Akıllı Kampüs, öğrencilerin kampüs içerisinde karşılaştıkları
altyapı, elektrik, internet, temizlik ve donanım sorunlarını
fotoğraf ve konum bilgileriyle birlikte kaydedebilmelerini
sağlayan bir mobil uygulamadır.

Kullanıcılar karşılaştıkları sorunları açıklayabilir, kategori
seçebilir, fotoğraf ekleyebilir ve konum bilgilerini kaydedebilir.

Bildirimler yerel depolama alanında saklanarak uygulama
kapatılıp yeniden açıldığında kayıtların korunması amaçlanmıştır.

Uygulama mobil cihazlar ve web tarayıcıları için geliştirilmiştir.

## Ekran Görüntüleri

![Akıllı Kampüs Uygulama Ekranları](docs/screenshots/akıllı_kampus.jpg)

Yukarıdaki görselde uygulamanın ana sayfası, yeni bildirim
oluşturma, konum alma, başarılı kayıt işlemi ve bildirim
listeleme ekranları gösterilmektedir.

Ekran görüntüleri uygulamanın web ortamında çalıştırılmasıyla
elde edilmiştir.

## Temel Özellikler

- 📷 Mobil cihazda kamera ile fotoğraf çekme
- 🖼️ Galeriden fotoğraf seçme
- 🔐 Kamera ve konum izinlerinin yönetimi
- 📍 GPS ile enlem ve boylam bilgilerinin alınması
- 🏠 Mobil cihazda ters coğrafi kodlama ile adres belirleme
- 📝 Başlık, kategori ve açıklama ile bildirim oluşturma
- 💾 AsyncStorage ile kalıcı veri saklama
- 📁 Fotoğrafların kalıcı olarak saklanması
- 📋 Bildirimleri listeleme
- 🔎 Başlık ve açıklama üzerinden bildirim arama
- 🏷️ Kategoriye göre filtreleme
- 🗺️ Harita üzerinde bildirim konumunu gösterme
- 🌍 Google Maps üzerinden konumu açma
- 📳 Mobil cihazda kayıt sonrası dokunsal geri bildirim
- 🗑️ Onaylı bildirim silme
- 📊 Ana sayfada bildirim istatistiklerini gösterme

## Bildirim Kategorileri

Uygulamada altı farklı sorun kategorisi bulunmaktadır:

- Altyapı
- Elektrik
- İnternet
- Temizlik
- Donanım
- Diğer

## Yapay Zekâ Destekli Eklenen Özellikler (Adım 14)

### 1. Bildirim Durumunu Güncelleme

Kullanıcılar bildirim detay sayfasında oluşturdukları
bildirimlerin durumunu değiştirebilmektedir.

Durum seçenekleri:

- 🟠 Beklemede
- 🔵 İşlemde
- 🟢 Çözüldü

Durum değişiklikleri `durumGuncelle()` fonksiyonu ile
AsyncStorage içerisinde saklanmaktadır.

Ana sayfadaki istatistik kartları ve bildirim listesindeki
durum renkleri güncel verilere göre değişmektedir.

Bu özellik sayesinde kullanıcılar bildirimlerinin
çözüm süreçlerini takip edebilmektedir.

### 2. Bildirim Paylaşma

Bildirim detay sayfasında bulunan Bildirimi Paylaş
butonu ile kayıtların paylaşılması sağlanmaktadır.

Paylaşım içeriğinde aşağıdaki bilgiler bulunmaktadır:

- Bildirim başlığı
- Bildirim kategorisi
- Sorun açıklaması
- Bildirim durumu
- Google Maps konum bağlantısı

Mobil cihazlarda React Native Share API kullanılmaktadır.

Web ortamında ise tarayıcının paylaşım özelliği veya
panoya kopyalama yöntemi kullanılmaktadır.

## Kullanılan Teknolojiler

| Teknoloji / Kütüphane | Kullanım Amacı |
| --- | --- |
| JavaScript | Uygulama geliştirme dili |
| React Native | Kullanıcı arayüzü geliştirme |
| Expo SDK 58 | Geliştirme ve test ortamı |
| Expo Router | Dosya tabanlı navigasyon |
| React Native Web | Web tarayıcısı desteği |
| expo-image-picker | Kamera ve galeri erişimi |
| expo-location | GPS ve adres bilgisi |
| expo-file-system | Fotoğraf dosyalarını saklama |
| AsyncStorage | Kalıcı yerel veri saklama |
| react-native-maps | Mobil harita ve konum işaretçisi |
| expo-haptics | Dokunsal geri bildirim |
| Linking | Harici harita bağlantıları |
| Share API | Bildirim paylaşma |

## Web ve Mobil Platform Uyumluluğu

Uygulamanın farklı platformlarda çalışabilmesi için
platforma özel çözümler geliştirilmiştir.

| Özellik | Mobil | Web |
| --- | --- | --- |
| Kamera | Expo Image Picker | Galeri alternatifi |
| Galeri | Expo Image Picker | Dosya seçimi |
| Konum | Expo Location | Tarayıcı konum izni |
| Adres bilgisi | Reverse Geocoding | Koordinat bilgisi |
| Veri saklama | AsyncStorage | AsyncStorage |
| Fotoğraf saklama | FileSystem | Base64 |
| Harita | React Native Maps | Google Maps iframe |
| Paylaşma | Share API | Web Share / Clipboard |
| Titreşim | Expo Haptics | Kullanılmıyor |

Web ortamında harita kütüphanesinden kaynaklanabilecek
uyumluluk sorunlarını önlemek amacıyla iki ayrı
harita bileşeni oluşturulmuştur:

- `KampusHarita.native.js`
- `KampusHarita.web.js`

## Proje Yapısı

```
hafta_11/
├── app/
│   ├── _layout.js
│   ├── index.js
│   ├── yeni-bildirim.js
│   ├── bildirimler.js
│   └── bildirim/
│       └── [id].js
├── components/
│   ├── Buton.js
│   ├── KampusHarita.native.js
│   └── KampusHarita.web.js
├── utils/
│   └── storage.js
├── docs/
│   └── screenshots/
│       └── akilli-kampus-ekran-goruntuleri.jpg
├── assets/
├── .gitignore
├── app.json
├── package.json
├── package-lock.json
└── README.md
```

## Bildirim Veri Modeli

```json
{
  "id": "1796060000000",
  "baslik": "Kaldırım arızası",
  "aciklama": "Kaldırım taşlarının onarılması gerekiyor.",
  "kategori": "Altyapı",
  "fotograf": "file:///bildirimler/ornek.jpg",
  "konum": {
    "latitude": 41.2,
    "longitude": 32.65
  },
  "adres": "Örnek kampüs adresi",
  "tarih": "2026-12-01T10:30:00.000Z",
  "durum": "Beklemede"
}
```

Yukarıdaki veri modeli eğitim amaçlı örnek veriler
içermektedir.

Web ortamında fotoğraflar Base64 biçiminde saklanmaktadır.

## Kurulum ve Çalıştırma

Proje klasöründe terminal açılarak gerekli bağımlılıklar
yüklenir.

```bash
npm install
```

### Web Ortamında Çalıştırma

```bash
npx expo start --web --clear
```

Terminalde belirtilen localhost adresi tarayıcıda açılır.

### Mobil Cihazda Çalıştırma

```bash
npx expo start --go --clear
```

Telefona proje SDK sürümüyle uyumlu Expo Go uygulaması
yüklenir ve terminalde oluşturulan QR kod okutulur.

Bilgisayar ve telefon aynı ağa bağlı olmalıdır.

Bağlantı sorunu yaşanması durumunda:

```bash
npx expo start --go --tunnel
```

### Bağımlılık Kontrolü

```bash
npx expo-doctor
```

Gerekli durumlarda bağımlılıkları düzenlemek için:

```bash
npx expo install --fix
```

## Test ve Değerlendirme

Web ortamında aşağıdaki işlemler gözlemlenmiştir:

- [x] Ana sayfanın açılması
- [x] Yeni bildirim formunun görüntülenmesi
- [x] Konum bilgisinin alınması
- [x] Bildirimin kaydedilmesi
- [x] Bildirimlerin listelenmesi

Diğer işlevlerin doğrulanması için yapılacak kontroller:

- [ ] Kamera ile fotoğraf çekme
- [ ] İzin reddi durumlarının kontrolü
- [ ] Uygulama yeniden açıldığında kayıtların korunması
- [ ] Kategori filtreleme ve metin ile arama
- [ ] Harita ve konum işaretçisinin görüntülenmesi
- [ ] Harici haritanın açılması
- [ ] Bildirim durumunun güncellenmesi
- [ ] Bildirim paylaşma
- [ ] Bildirim silme
- [ ] Mobil cihazda adres bilgisi ve titreşim kontrolü

## Yapay Zekâ Kullanımı

Projenin geliştirilmesi sırasında yapay zekâdan aşağıdaki
konularda destek alınmıştır:

- Uygulama bileşenlerinin geliştirilmesi
- Kodların düzenlenmesi
- React ve React DOM sürüm uyuşmazlığının giderilmesi
- Web ve mobil platform uyumluluğunun sağlanması
- Bildirim durumu güncelleme özelliğinin geliştirilmesi
- Bildirim paylaşma özelliğinin geliştirilmesi
- Proje dokümantasyonunun hazırlanması

## Sonuç

Bu laboratuvar çalışmasında React Native ve Expo
teknolojileri kullanılarak fotoğraf, konum, harita,
yerel veri saklama ve navigasyon özelliklerini bir araya
getiren bir kampüs sorun bildirim uygulaması geliştirilmiştir.

Durum güncelleme ve bildirim paylaşma özellikleri ile
uygulamanın işlevselliği artırılmıştır.

## Not

Bu uygulama gerçek bir kurumsal arıza bildirim sistemi
değil, eğitim amaçlı yerel kayıt temelli bir prototiptir.

Mobil Programlama Dersi – Hafta 11
