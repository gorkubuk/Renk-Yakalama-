# Google Play Store Yükleme Rehberi

## 1. Uygulama İkonu Oluşturma

Uygulama ikonları için aşağıdaki boyutlarda PNG dosyaları oluşturun:

- **mipmap-mdpi**: 48x48 px → `app/src/main/res/mipmap-mdpi/ic_launcher.png`
- **mipmap-hdpi**: 72x72 px → `app/src/main/res/mipmap-hdpi/ic_launcher.png`
- **mipmap-xhdpi**: 96x96 px → `app/src/main/res/mipmap-xhdpi/ic_launcher.png`
- **mipmap-xxhdpi**: 144x144 px → `app/src/main/res/mipmap-xxhdpi/ic_launcher.png`
- **mipmap-xxxhdpi**: 192x192 px → `app/src/main/res/mipmap-xxxhdpi/ic_launcher.png`

Aynı boyutlarda yuvarlak ikonlar için `ic_launcher_round.png` dosyaları da oluşturun.

**Önerilen İkon Tasarımı:**
- Renkli bir baloncuk veya renk paleti
- Arka plan: Gradient (mor-mavi tonları)
- Basit ve tanınabilir
- 512x512 px yüksek çözünürlüklü master dosya oluşturun

## 2. Feature Graphic (Store Listing)

Google Play Store'da görünecek 1024x500 px banner oluşturun:
- Oyunun adı
- Renkli baloncuklar
- "Renk Yakalama Oyunu" yazısı
- Çekici ve profesyonel görünüm

## 3. Ekran Görüntüleri

En az 2, en fazla 8 ekran görüntüsü hazırlayın:

**Gerekli Boyutlar:**
- Telefon: 16:9 veya 9:16 oranında, minimum 320px, maksimum 3840px
- Tablet: 16:9 veya 9:16 oranında

**Önerilen Ekran Görüntüleri:**
1. Ana menü ekranı
2. Oyun oynanırken ekran
3. Skor ekranı
4. Oyun bitti ekranı

## 4. Uygulama Bilgileri

### Uygulama Adı
**Renk Yakalama Oyunu**

### Kısa Açıklama (80 karakter)
```
Hedef renkteki baloncukları yakalayın! Eğlenceli ve renkli bir oyun.
```

### Uzun Açıklama (4000 karakter)
```
Renk Yakalama Oyunu, hızlı refleksler ve dikkat gerektiren eğlenceli bir oyun!

🎨 OYUN ÖZELLİKLERİ:
• Hedef renkteki baloncukları yakalayın
• Her doğru yakalama 10 puan kazandırır
• Yanlış renk seçimi 5 puan kaybettirir
• 60 saniye içinde en yüksek skoru yapmaya çalışın
• Renkli ve canlı grafikler
• Akıcı animasyonlar ve efektler

🎮 NASIL OYNANIR:
1. Oyunu başlatın
2. Üstte gösterilen hedef rengi takip edin
3. Ekranda beliren renkli baloncuklardan hedef renkteki olanları dokunun
4. Mümkün olduğunca çok puan toplayın!

✨ ÖZELLİKLER:
• Tam ekran oyun deneyimi
• Dokunmatik kontroller
• Kolay öğrenilebilir, zor ustalaşılabilir
• Her yaş için uygun
• İnternet bağlantısı gerektirmez
• Ücretsiz ve reklamsız

Renk Yakalama Oyunu ile reflekslerinizi test edin ve eğlenceli vakit geçirin!
```

### Kategori
**Oyun > Arcade** veya **Oyun > Casual**

### İçerik Derecelendirmesi
- Şiddet: Yok
- Cinsellik: Yok
- Korku: Yok
- Uyuşturucu: Yok
- **Genel Derecelendirme: Everyone (Herkes)**

## 5. Privacy Policy (Gizlilik Politikası)

Google Play Store, gizlilik politikası gerektirir. Basit bir örnek:

```
Gizlilik Politikası

Renk Yakalama Oyunu, kullanıcı gizliliğine saygı gösterir.

VERİ TOPLAMA:
Bu uygulama hiçbir kişisel veri toplamaz, saklamaz veya paylaşmaz.

İNTERNET ERİŞİMİ:
Uygulama çevrimdışı çalışır ve internet bağlantısı gerektirmez.

ÇOCUKLAR:
Uygulama çocuklar için güvenlidir ve hiçbir veri toplamaz.

DEĞİŞİKLİKLER:
Bu politika güncellenebilir. Güncellemeler bu sayfada yayınlanacaktır.

İLETİŞİM:
Sorularınız için: [E-posta adresiniz]
```

Bu politikayı bir web sitesine yükleyin ve Google Play Console'da URL'yi belirtin.

## 6. APK/AAB Oluşturma

### Android Studio'da:

1. **Build > Generate Signed Bundle / APK**
2. **Android App Bundle (AAB)** seçin (önerilen)
3. **Release** build type seçin
4. Keystore oluşturun veya mevcut keystore'u kullanın
5. Keystore bilgilerini güvenli bir yerde saklayın!
6. **V1 (Jar Signature)** ve **V2 (Full APK Signature)** işaretleyin
7. **Finish** tıklayın

### Komut Satırından:

```bash
cd android-app
./gradlew bundleRelease
```

Çıktı: `app/build/outputs/bundle/release/app-release.aab`

## 7. Google Play Console'a Yükleme

1. **Google Play Console**'a giriş yapın (https://play.google.com/console)
2. **Yeni uygulama oluştur** tıklayın
3. Uygulama adı: "Renk Yakalama Oyunu"
4. Varsayılan dil: Türkçe
5. Uygulama türü: Ücretsiz
6. **Oluştur** tıklayın

### Store Listing Sekmesi:
- Uygulama adı
- Kısa açıklama
- Uzun açıklama
- Feature graphic (1024x500)
- Ekran görüntüleri (en az 2)
- Uygulama ikonu (512x512)
- Kategori
- İletişim bilgileri

### Content Rating (İçerik Derecelendirmesi):
- Anketi doldurun
- Şiddet: Hayır
- Cinsellik: Hayır
- Uyuşturucu: Hayır
- Derecelendirme: Everyone

### Privacy Policy:
- Privacy policy URL'sini ekleyin

### App Content:
- Hedef kitle: Herkes
- Veri toplama: Hayır

### Production Sekmesi:
1. **Create new release** tıklayın
2. AAB dosyasını yükleyin
3. Release notları ekleyin:
   ```
   İlk sürüm
   - Renk yakalama oyunu
   - Tam ekran deneyim
   - Dokunmatik kontroller
   ```
4. **Review release** tıklayın
5. **Start rollout to Production** tıklayın

## 8. Yayın Öncesi Kontrol Listesi

- [ ] Uygulama ikonu eklendi (tüm boyutlar)
- [ ] Feature graphic hazırlandı
- [ ] Ekran görüntüleri eklendi (en az 2)
- [ ] Uygulama açıklaması yazıldı
- [ ] Privacy policy oluşturuldu ve yayınlandı
- [ ] Content rating tamamlandı
- [ ] AAB dosyası oluşturuldu ve imzalandı
- [ ] Uygulama test edildi
- [ ] Store listing tamamlandı
- [ ] Release notları yazıldı

## 9. Yayın Sonrası

- Uygulama yayınlandıktan sonra birkaç saat içinde Google Play Store'da görünecektir
- İlk incelemeleri takip edin
- Kullanıcı geri bildirimlerine yanıt verin
- Güncellemeler için version code'u artırın (1 → 2)

## 10. Güncelleme Yapma

1. `app/build.gradle` dosyasında:
   ```gradle
   versionCode 2  // Her güncellemede artırın
   versionName "1.0.1"  // Kullanıcıya görünen versiyon
   ```

2. Yeni AAB oluşturun
3. Google Play Console'da yeni release oluşturun
4. Yeni AAB'yi yükleyin
5. Release notları ekleyin
6. Yayınlayın

## Önemli Notlar

⚠️ **Keystore Dosyasını Kaybetmeyin!**
- Keystore dosyasını ve şifresini güvenli bir yerde saklayın
- Kaybederseniz uygulamayı güncelleyemezsiniz

⚠️ **Test Edin**
- Farklı Android cihazlarda test edin
- Farklı ekran boyutlarında test edin
- Performansı kontrol edin

⚠️ **İlk Yayın**
- İlk yayın için "Internal testing" veya "Closed testing" kullanabilirsiniz
- Production'a geçmeden önce test edin

## Yardımcı Araçlar

- **Android Asset Studio**: Icon oluşturma (https://romannurik.github.io/AndroidAssetStudio/)
- **App Icon Generator**: Icon oluşturma
- **Screenshot Generator**: Ekran görüntüsü şablonları

## Destek

Sorularınız için Android Studio dokümantasyonunu veya Google Play Console yardım sayfalarını ziyaret edin.
