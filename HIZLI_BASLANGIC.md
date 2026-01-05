# 🚀 Google Play'e Hızlı Başlangıç

## ⚠️ ÖNEMLİ: Direkt Koyamazsınız!

Google Play'e yüklemeden önce şunları yapmanız **ZORUNLU**:

## ✅ Yapılması Gerekenler (Öncelik Sırasına Göre)

### 1️⃣ Google Play Console Hesabı (25$)
- https://play.google.com/console adresine gidin
- 25$ tek seferlik ödeme yapın
- Developer hesabı oluşturun

### 2️⃣ Privacy Policy (Gizlilik Politikası)
**Dosya hazır:** `privacy-policy.html`

**Yapmanız gerekenler:**
1. E-posta adresinizi dosyaya ekleyin
2. GitHub Pages, Netlify veya Google Sites'e yükleyin
3. URL'yi alın (örnek: https://kullaniciadi.github.io/privacy-policy.html)

**Ücretsiz Hosting:**
- **GitHub Pages:** En kolay ve ücretsiz
  1. GitHub'da yeni repo oluştur
  2. privacy-policy.html dosyasını yükle
  3. Settings > Pages > Source: main branch
  4. URL'yi al

### 3️⃣ Uygulama İkonları
**Durum:** ❌ Eksik

**Hızlı Çözüm:**
1. https://romannurik.github.io/AndroidAssetStudio/icons-launcher.html adresine gidin
2. 512x512 px basit bir ikon tasarlayın (renkli baloncuk)
3. "Generate" tıklayın
4. ZIP dosyasını indirin
5. İçindeki dosyaları `app/src/main/res/` klasörlerine kopyalayın

**Gerekli Klasörler:**
- `mipmap-mdpi/`
- `mipmap-hdpi/`
- `mipmap-xhdpi/`
- `mipmap-xxhdpi/`
- `mipmap-xxxhdpi/`

### 4️⃣ Feature Graphic (1024x500 px)
**Durum:** ❌ Eksik

**Hızlı Çözüm:**
- Canva.com (ücretsiz) kullanın
- 1024x500 px banner oluşturun
- "Renk Yakalama Oyunu" yazısı + renkli baloncuklar
- PNG olarak kaydedin

### 5️⃣ Ekran Görüntüleri (En az 2)
**Durum:** ❌ Eksik

**Nasıl Alınır:**
1. Android Studio'da uygulamayı çalıştırın
2. Emulator veya telefon kullanın
3. Her ekranı görüntüleyin:
   - Ana menü
   - Oyun oynanırken
   - Skor ekranı
4. Ekran görüntüsü alın (telefonda veya emulator'de)
5. PNG olarak kaydedin

### 6️⃣ Signed AAB Oluşturma
**Android Studio'da:**
1. Build > Generate Signed Bundle / APK
2. Android App Bundle (AAB) seçin
3. Yeni keystore oluşturun
4. **KEystore bilgilerini GÜVENLİ bir yerde saklayın!**
5. Release build type
6. V1 ve V2 signature
7. Finish

**Çıktı:** `app/build/outputs/bundle/release/app-release.aab`

## 📋 Google Play Console'da Yapılacaklar

### Adım 1: Yeni Uygulama Oluştur
1. Google Play Console'a giriş yapın
2. "Create app" tıklayın
3. Uygulama adı: "Renk Yakalama Oyunu"
4. Varsayılan dil: Türkçe
5. Uygulama türü: Ücretsiz
6. Oluştur

### Adım 2: Store Listing
1. **Store listing** sekmesine gidin
2. Şunları doldurun:
   - Uygulama adı
   - Kısa açıklama (80 karakter)
   - Uzun açıklama (GOOGLE_PLAY_REHBERI.md'de var)
   - Feature graphic yükle (1024x500)
   - Ekran görüntüleri yükle (en az 2)
   - Uygulama ikonu (512x512)
   - Kategori: Oyun > Arcade
   - Privacy policy URL (yukarıda oluşturduğunuz)

### Adım 3: Content Rating
1. **Content rating** sekmesine gidin
2. Anketi doldurun:
   - Şiddet: Hayır
   - Cinsellik: Hayır
   - Uyuşturucu: Hayır
   - Derecelendirme: Everyone (Herkes)

### Adım 4: Production Release
1. **Production** sekmesine gidin
2. "Create new release" tıklayın
3. AAB dosyasını yükleyin
4. Release notları yazın:
   ```
   İlk sürüm
   - Renk yakalama oyunu
   - Tam ekran deneyim
   - Dokunmatik kontroller
   ```
5. "Review release" tıklayın
6. "Start rollout to Production" tıklayın

## ⏱️ Tahmini Süre

- **Minimum:** 2-3 saat (her şeyi hızlıca yaparsanız)
- **Normal:** 1 gün (dikkatli ve profesyonelce)
- **Detaylı:** 2-3 gün (her şeyi mükemmel yapmak)

## 💰 Maliyet

- Google Play Developer hesabı: **25$ (tek seferlik)**
- Privacy Policy hosting: **Ücretsiz**
- İkon/görsel oluşturma: **Ücretsiz**
- **TOPLAM: 25$**

## ⚠️ ÖNEMLİ UYARILAR

1. **Keystore'u kaybetmeyin!** - Uygulamayı güncelleyemezsiniz
2. **Privacy Policy zorunlu** - Web'de yayınlanmalı
3. **İkonlar zorunlu** - Tüm boyutlarda olmalı
4. **İlk yayın** - Internal testing ile başlayın (önerilir)
5. **Content rating** - "Everyone" seçin

## 🎯 Hızlı Kontrol Listesi

Yayınlamadan önce kontrol edin:

- [ ] Google Play Console hesabı var (25$ ödendi)
- [ ] Privacy Policy web'de yayınlandı (URL var)
- [ ] Uygulama ikonları eklendi (tüm boyutlar)
- [ ] Feature graphic hazır (1024x500)
- [ ] Ekran görüntüleri hazır (en az 2)
- [ ] Signed AAB oluşturuldu
- [ ] Store listing dolduruldu
- [ ] Content rating tamamlandı
- [ ] AAB yüklendi
- [ ] Release notları yazıldı

## 📞 Yardım

Detaylı bilgi için:
- `GOOGLE_PLAY_REHBERI.md` - Detaylı rehber
- `GOOGLE_PLAY_HAZIRLIK_LISTESI.md` - Eksikler listesi
- `privacy-policy.html` - Gizlilik politikası şablonu

## 🚀 Başarılar!

Tüm adımları tamamladıktan sonra uygulamanız Google Play Store'da yayınlanacak!

