# İTÜ MEDAR — Tıbbi Cihazlar Uygulama ve Araştırma Merkezi Web Platformu

İstanbul Teknik Üniversitesi **Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (İTÜ MEDAR)** için geliştirilen çift dilli (**TR | EN**) web platformu, yönetim paneli ve İTÜ Mozaik (Sitefinity CMS) içerik/tasarım sistemi.

## Özellikler

- **Çift Dilli Mimari (`TR | EN`):** Sayfa içi anlık Türkçe / İngilizce dil geçişi (`localStorage` kalıcılığı ile).
- **Merkez Yönetimi ve Ekip:** Prof. Dr. Nurcan Doğan (Müdür), Doç. Dr. Abdulhalim Kılıç (Müdür Yardımcısı) ve Prof. Dr. Aytekin Uzunoğlu (Müdür Yardımcısı) akademik profilleri, portreleri, İTÜ Akademi ve Google Scholar bağlantıları.
- **Çoklu Akademisyen Google Scholar Entegrasyonu:** 3 yöneticinin SCI / SCI-E makalelerinin araştırmacı bazlı filtrelenmesi, atıf / h-indeksi istatistikleri ve veritabanı önbellekleme.
- **Tam Yetkili Yönetim Paneli (`/admin`):** Haber/duyuru, proje, yönetim ekibi, başvuru yönetimi (CV yükleme/indirme) ve Scholar senkronizasyonu.
- **İTÜ Mozaik (Sitefinity) Tasarım Sistemi:**
  - `mozaik_icerikler/` — İTÜ Uyg-Ar standartlarına uygun 13 temiz, çift dilli HTML sayfa şablonu.
  - `scripts/mozaik_i18n_snippet.js` — Sayfa içi `TR | EN` dil seçici, MEDAR tasarım sistemi CSS'i, site içi canlı arama, e-posta aksiyon penceresi, harita hizalama düzeltmesi ve Sitefinity başvuru formu stilleri.
  - `MOZAIK_KULLANIM_REHBERI.html` — Merkez yönetimi için yazdırılabilir / PDF'e aktarılabilir Mozaik kullanım rehberi.
- **Mobil Uyumluluk:** `390px` mobil ekranlardan geniş masaüstü ekranlara kadar yatay taşmasız responsive tasarım.

## Proje Yapısı

```text
├── INDEX.html                         # Vite giriş sayfası
├── src/                               # React + Vite frontend & Admin Paneli
│   ├── App.jsx                        # Ana site bileşeni
│   ├── pages/AdminPage.jsx            # Yönetim Paneli (/admin)
│   ├── components/ArticlesSection.jsx # Çoklu araştırmacı yayın & Scholar bileşeni
│   └── data/siteContent.js            # Çift dilli (TR/EN) kurumsal içerikler
├── server/                            # Node.js + Express + SQLite3 backend
│   ├── server.js                      # REST API & dosya yükleme (Multer)
│   ├── database.js                    # SQLite şeması & başlangıç verileri
│   └── scholarService.js              # Google Scholar senkronizasyon servisi
├── mozaik_icerikler/                  # İTÜ Mozaik CMS için 13 çift dilli HTML şablonu
├── scripts/
│   ├── mozaik_i18n_snippet.js         # Mozaik global dil, tasarım, arama & form kodu
│   └── generate_clean_mozaik_pages.js # Temiz Mozaik HTML üreticisi
├── MOZAIK_KULLANIM_REHBERI.html       # Yazdırılabilir Mozaik CMS yönetim rehberi
└── PANEL_REHBERI.html                 # Yerel Admin Paneli rehberi
```

## Yerel Kurulum ve Çalıştırma

```bash
# 1. Bağımlılıkları yükleyin
npm install

# 2. Ortam değişkenlerini ayarlayın (isteğe bağlı)
cp .env.example .env

# 3. Frontend derlemesi
npm run build

# 4. Backend + Frontend sunucusunu başlatın (http://localhost:5000)
node server/server.js
```

> **Güvenlik Notu:** Gerçek şifreler, `.env` dosyaları, yerel SQLite veritabanları ve CMS otomasyon scriptleri `.gitignore` ile repo dışında tutulmaktadır.
