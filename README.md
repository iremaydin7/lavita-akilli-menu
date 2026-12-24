# La'Vita – Akıllı Menü Asistanı

**Canlı Demo:** [Render Üzerinden Görüntüle](BURAYA_RENDER_LINKINI_YAZIN)  
*(Not: Ücretsiz sunucu kullanıldığı için ilk açılışta sayfanın uyanması 30–60 saniye sürebilir.)*

**La'Vita Akıllı Menü Asistanı**, kullanıcıların alerjen ve beslenme tercihlerine göre haftalık yemek planı oluşturmasını, evdeki malzemelerle tarif bulmasını, kişi sayısına göre porsiyon hesaplamasını ve alışveriş listesi yönetmesini sağlayan çok sayfalı bir web uygulamasıdır.

## Özellikler ve Sayfalar

- **`index.html` (Mutfak Profili):** Gluten, laktoz, yumurta, kuruyemiş alerjenleri ile yüksek protein, şekersiz, vejetaryen ve ketojenik diyet tercihlerini kaydeder (`localStorage` + SQLite `/api/profil`).
- **`menugen.html` (Menü Oluştur):** Seçilen kısıtlara uymayan tarifleri sıfır toleransla eleyerek Pazartesi–Pazar arası Kahvaltı, Öğle ve Akşam menüsü üretir.
- **`pantry.html` (Elimdekiler):** Evdeki mevcut malzemelere göre eşleşen tarifleri listeler; boş seçimde kullanıcıyı uyarır.
- **`recipes.html` (Tarifler):** Öğün kategorilerine göre filtreleme ve 1, 2 veya 4 kişilik dinamik porsiyon/gramaj hesaplama sunar.
- **`shop.html` (Alışveriş Listesi):** Haftalık menüdeki malzemeleri birim bazında toplar ve tıklanan ürünlerin üstünü çizerek takip sağlar.
- **`login.html` (Giriş / Kayıt):** Node.js + SQLite tabanlı kullanıcı kayıt (`/api/register`) ve giriş (`/api/login`) işlemlerini yürütür.

## Kullanılan Teknolojiler

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Backend:** Node.js, Express.js (`^4.18.2`)
- **Veritabanı:** SQLite (`sqlite3 ^6.0.1`) & Tarayıcı `localStorage`

## Kurulum ve Çalıştırma

```bash
npm install
npm start
