# 🎨 Renk Yakalama Oyunu - Android Uygulaması

Renk Yakalama Oyunu, hedef renkteki baloncukları yakalama oyunudur. WebView kullanarak HTML/CSS/JavaScript tabanlı oyunu Android'e entegre eder.

## 🎮 Oyun Hakkında

Renk Yakalama Oyunu, hızlı refleksler ve dikkat gerektiren eğlenceli bir oyundur. Ekranda beliren renkli baloncuklardan hedef renkteki olanları yakalayarak puan kazanın!

### Özellikler
- 🎯 Hedef renkteki baloncukları yakalayın
- ⏱️ 60 saniye süre limiti
- 📊 Skor takibi
- 🎨 Renkli ve canlı grafikler
- ✨ Akıcı animasyonlar ve efektler
- 📱 Mobil optimizasyon
- 🎪 Tam ekran oyun deneyimi

## Gereksinimler

- Android Studio Hedgehog (2023.1.1) veya üzeri
- JDK 8 veya üzeri
- Android SDK 21 (Lollipop) veya üzeri
- Gradle 8.2

## Kurulum

1. Android Studio'yu açın
2. "Open an Existing Project" seçeneğini seçin
3. `android-app` klasörünü seçin
4. Gradle sync işleminin tamamlanmasını bekleyin

## Derleme

### Debug APK
```
./gradlew assembleDebug
```

### Release APK
```
./gradlew assembleRelease
```

### Signed APK (Google Play için)
1. Android Studio'da: Build > Generate Signed Bundle / APK
2. APK seçin
3. Keystore oluşturun veya mevcut keystore'u kullanın
4. Release build type'ı seçin
5. V1 ve V2 signature'ları işaretleyin

## Google Play Store'a Yükleme

1. **APK/AAB Oluşturma:**
   - Android Studio'da Build > Generate Signed Bundle / APK
   - Android App Bundle (AAB) formatını seçin (önerilen)
   - Release keystore ile imzalayın

2. **Google Play Console'da:**
   - Yeni uygulama oluşturun
   - Uygulama bilgilerini doldurun
   - Store listing ekleyin (ekran görüntüleri, açıklama, vb.)
   - Content rating alın
   - Privacy policy ekleyin
   - AAB dosyasını yükleyin
   - Test yapın ve yayınlayın

## 📱 Uygulama Özellikleri

- ✅ Tam ekran oyun deneyimi
- ✅ WebView ile HTML5 oyun desteği
- ✅ Dokunmatik kontroller
- ✅ Portre modu (dikey)
- ✅ Sistem UI gizleme
- ✅ Geri tuşu desteği
- ✅ Google AdMob reklam entegrasyonu
- ✅ Google Play Store'a hazır

## Uygulama Bilgileri

- **Paket Adı:** com.renkyakalama.oyunu
- **Min SDK:** 21 (Android 5.0 Lollipop)
- **Target SDK:** 34 (Android 14)
- **Version Code:** 1
- **Version Name:** 1.0.0

## 📁 Proje Yapısı

```
RenkYakalamaAndroid/
├── app/
│   ├── src/
│   │   └── main/
│   │       ├── assets/          # Oyun dosyaları (HTML/CSS/JS)
│   │       ├── java/            # MainActivity.java
│   │       ├── res/             # Layout, strings, styles
│   │       └── AndroidManifest.xml
│   └── build.gradle
├── build.gradle
├── settings.gradle
└── README.md
```

## 📝 Notlar

- Oyun dosyaları `app/src/main/assets/` klasöründe bulunur
- Ana HTML dosyası: `index.html`
- CSS ve JavaScript dosyaları aynı klasörde
- Uygulama icon'larını `res/mipmap-*` klasörlerine ekleyin
- Splash screen için `res/drawable` klasörüne ekleyebilirsiniz

## 🚀 Hızlı Başlangıç

1. Projeyi klonlayın:
```bash
git clone https://github.com/gorkubuk/Renk-Yakalama-.git
cd RenkYakalamaAndroid
```

2. Android Studio'da açın
3. Gradle sync yapın
4. Uygulamayı çalıştırın

## 📚 Dokümantasyon

- `GOOGLE_PLAY_REHBERI.md` - Google Play Store yükleme rehberi
- `ADMOB_ENTEGRASYON_REHBERI.md` - AdMob reklam entegrasyonu
- `ICON_EKLEME_HIZLI.md` - Uygulama ikonu ekleme
- `AAB_OLUSTURMA_REHBERI.md` - AAB dosyası oluşturma

## 📄 Lisans

Bu proje açık kaynaklıdır.

## 👤 Geliştirici

Gorkubuk

## Sorun Giderme

1. **Gradle sync hatası:** File > Invalidate Caches / Restart
2. **WebView yüklenmiyor:** Assets klasöründeki dosyaları kontrol edin
3. **Build hatası:** SDK ve build tools versiyonlarını kontrol edin
