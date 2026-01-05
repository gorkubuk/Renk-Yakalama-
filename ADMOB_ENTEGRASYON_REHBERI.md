# 📱 Google AdMob Reklam Entegrasyonu Rehberi

## ⚠️ ÖNEMLİ: Google Play Üzerinden Değil!

Reklam entegrasyonu **Google Play üzerinden değil**, **Google AdMob** üzerinden yapılır.

## ✅ AdMob Entegrasyonu Tamamlandı!

Kodlar hazır, sadece AdMob hesabı oluşturmanız ve ID'leri güncellemeniz gerekiyor.

## 📋 Adım Adım AdMob Kurulumu

### 1️⃣ AdMob Hesabı Oluşturma

1. **AdMob'a gidin:** https://apps.admob.com/
2. **Google hesabınızla giriş yapın** (Google Play Console ile aynı hesap önerilir)
3. **"Get Started" veya "Başlayın" tıklayın**
4. **Hesap bilgilerini doldurun:**
   - Ülke seçin
   - Ödeme bilgileri (gelirler için)
   - Telefon doğrulama

### 2️⃣ Uygulama Ekleme

1. AdMob dashboard'da **"Apps"** sekmesine gidin
2. **"Add app"** veya **"Uygulama Ekle"** tıklayın
3. **"Android"** seçin
4. **"Yes, add the App ID now"** seçin
5. Uygulama adı: **"Renk Yakalama Oyunu"**
6. **"Add app"** tıklayın

### 3️⃣ App ID ve Ad Unit ID Alma

AdMob size iki önemli ID verecek:

#### App ID (Uygulama ID)
- Format: `ca-app-pub-XXXXXXXXXXXXXXXX~XXXXXXXXXX`
- AndroidManifest.xml'de kullanılacak
- **Tek bir App ID** (tüm uygulama için)

#### Ad Unit ID (Reklam Birimi ID)
- Format: `ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX`
- Her reklam türü için farklı
- **Banner reklam için bir ID** alacaksınız

### 4️⃣ Test Reklamları (Şu An Aktif)

**ÖNEMLİ:** Şu anda kodda **test reklam ID'leri** var. Gerçek reklamlar için değiştirmeniz gerekecek.

**Test ID'leri:**
- App ID: `ca-app-pub-3940256099942544~3347511713`
- Banner Ad Unit: `ca-app-pub-3940256099942544/6300978111`

Bu test ID'leri ile uygulamayı test edebilirsiniz. Gerçek reklamlar için AdMob'dan aldığınız ID'leri kullanmalısınız.

### 5️⃣ Gerçek ID'leri Güncelleme

#### AndroidManifest.xml'de App ID Güncelleme

Dosya: `app/src/main/AndroidManifest.xml`

```xml
<meta-data
    android:name="com.google.android.gms.ads.APPLICATION_ID"
    android:value="ca-app-pub-XXXXXXXXXXXXXXXX~XXXXXXXXXX"/>
```

**Değiştirin:** `ca-app-pub-XXXXXXXXXXXXXXXX~XXXXXXXXXX` → AdMob'dan aldığınız App ID

#### activity_main.xml'de Ad Unit ID Güncelleme

Dosya: `app/src/main/res/layout/activity_main.xml`

```xml
<com.google.android.gms.ads.AdView
    ...
    ads:adUnitId="ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX" />
```

**Değiştirin:** `ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX` → AdMob'dan aldığınız Banner Ad Unit ID

## 🎯 Reklam Türleri

### Banner Reklam (Şu An Aktif)
- **Konum:** Ekranın alt kısmında
- **Sürekli görünür**
- **Kod hazır:** ✅

### Interstitial Reklam (Tam Ekran - Opsiyonel)
Oyun bittiğinde gösterilebilir. İsterseniz ekleyebiliriz.

**Avantajları:**
- Daha yüksek gelir
- Oyun bittiğinde gösterilir
- Kullanıcı deneyimini daha az etkiler

### Rewarded Reklam (Ödüllü - Opsiyonel)
Ekstra can veya puan için gösterilebilir.

## 💰 Gelir ve Ödeme

### Ne Kadar Kazanabilirsiniz?
- **Banner reklam:** Düşük gelir, sürekli görünür
- **Interstitial:** Yüksek gelir, oyun bittiğinde
- **CPM (1000 görüntüleme başına):** $0.50 - $5 arası (ülkeye göre değişir)

### Ödeme
- **Minimum ödeme:** $100
- **Ödeme sıklığı:** Aylık
- **Ödeme yöntemi:** Banka hesabı veya AdSense

## ⚠️ Önemli Notlar

### 1. Test Reklamları
- Geliştirme sırasında **mutlaka test ID'leri kullanın**
- Gerçek ID'lerle test yapmayın (hesap kapatılabilir)

### 2. Reklam Politikaları
- AdMob politikalarına uyun
- Sahte tıklamalar yapmayın
- Reklamları gizlemeyin

### 3. Kullanıcı Deneyimi
- Reklamlar oyun deneyimini bozmamalı
- Banner reklam alt kısımda (oyunu engellemez)
- Interstitial reklam oyun bittiğinde (daha iyi)

### 4. Google Play Console
- AdMob hesabı Google Play Console'dan **ayrıdır**
- Aynı Google hesabını kullanabilirsiniz
- AdMob'da uygulama eklemeniz gerekir

## 🔧 Sorun Giderme

### Reklamlar Görünmüyor
1. **İnternet bağlantısını kontrol edin**
2. **Test ID'lerini kullandığınızı kontrol edin**
3. **AdMob hesabınızın aktif olduğunu kontrol edin**
4. **Logcat'te hata mesajlarını kontrol edin**

### "Ad failed to load" Hatası
1. **Ad Unit ID'nin doğru olduğunu kontrol edin**
2. **AdMob'da reklam biriminin aktif olduğunu kontrol edin**
3. **Test ID'leri kullanıyorsanız, gerçek ID'ye geçmeyi deneyin**

### Reklamlar Çok Sık Görünüyor
- Banner reklam sürekli görünür (normal)
- Interstitial reklam için minimum süre ayarlayabilirsiniz

## 📊 Reklam Performansı

AdMob dashboard'da görebileceğiniz metrikler:
- **Görüntüleme sayısı (Impressions)**
- **Tıklama oranı (CTR)**
- **Gelir (Revenue)**
- **eCPM (1000 görüntüleme başına gelir)**

## 🚀 Sonraki Adımlar

1. ✅ AdMob hesabı oluşturun
2. ✅ Uygulamayı AdMob'a ekleyin
3. ✅ App ID ve Ad Unit ID'leri alın
4. ✅ ID'leri kodda güncelleyin
5. ✅ Test edin (test ID'leri ile)
6. ✅ Gerçek ID'lerle yayınlayın

## 💡 İpuçları

1. **Banner + Interstitial kombinasyonu** en iyi geliri verir
2. **Oyun bittiğinde interstitial** kullanıcı deneyimini bozmaz
3. **Rewarded reklam** kullanıcıları teşvik eder
4. **A/B test** yaparak en iyi reklam yerleşimini bulun

## 📞 Yardım

- **AdMob Dokümantasyon:** https://developers.google.com/admob/android/quick-start
- **AdMob Destek:** https://support.google.com/admob
- **AdMob Forum:** https://groups.google.com/forum/#!forum/google-admob-ads-sdk

## ✅ Kontrol Listesi

- [ ] AdMob hesabı oluşturuldu
- [ ] Uygulama AdMob'a eklendi
- [ ] App ID alındı
- [ ] Banner Ad Unit ID alındı
- [ ] AndroidManifest.xml'de App ID güncellendi
- [ ] activity_main.xml'de Ad Unit ID güncellendi
- [ ] Test edildi (test ID'leri ile)
- [ ] Gerçek ID'lerle yayınlandı

---

**Not:** Şu anda kodda test reklam ID'leri var. Gerçek reklamlar için AdMob'dan aldığınız ID'leri güncellemeniz gerekiyor!

