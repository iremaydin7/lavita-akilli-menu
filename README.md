# La'Vita – Akıllı Menü Asistanı

**Canlı Demo:** [Render Üzerinden Görüntüle](https://lavita-akilli-menu.onrender.com/index.html)
*(Not: Ücretsiz sunucu kullanıldığı için ilk açılışta sayfanın uyanması 30–60 saniye sürebilir.)*

**La'Vita Akıllı Menü Asistanı**, kullanıcıların alerjen ve beslenme tercihlerine göre haftalık yemek planı oluşturmasını, evdeki malzemelerle tarif bulmasını, kişi sayısına göre porsiyon hesaplamasını ve alışveriş listesi yönetmesini sağlayan çok sayfalı bir web uygulamasıdır.

## Özellikler ve Sayfalar

- **`index.html` (Mutfak Profili):** Gluten, laktoz, yumurta, kuruyemiş alerjenleri ile yüksek protein, ilave şekersiz, vejetaryen ve ketojenik diyet tercihlerini kaydeder (`localStorage` + SQLite `/api/profil`).
- **`menugen.html` (Menü Oluştur):** Seçilen kısıtlara uymayan tarifleri etiketlerine göre eleyerek Pazartesi–Pazar arası Kahvaltı, Öğle ve Akşam menüsü üretir. 48 tariften 21 farklı yemek seçer.
- **`pantry.html` (Elimdekiler):** Evdeki mevcut malzemelere göre eşleşen tarifleri listeler; boş seçimde kullanıcıyı uyarır. Eşleşme yoksa aynı öğünde profile uyan üç alternatif gösterir.
- **`shop.html` (Alışveriş Listesi):** Haftalık menüdeki malzemeleri birim bazında toplar ve tıklanan ürünlerin üstünü çizerek takip sağlar.
- **`login.html` (Giriş / Kayıt):** Node.js + SQLite tabanlı kullanıcı kayıt (`/api/register`) ve giriş (`/api/login`) işlemlerini yürütür.

## Kullanılan Teknolojiler

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Backend:** Node.js, Express.js (`^4.18.2`)
- **Veritabanı:** SQLite (`sqlite3 ^6.0.1`) & Tarayıcı `localStorage`

## Kurulum ve Çalıştırma

```bash
npm ci
npm start
```

Node.js 22 veya 24 ile proje klasöründe çalıştırıp http://localhost:3000 adresini açın. SQLite dosyası ilk açılışta oluşur. Eski veritabanını kullanıyorsanız önce yedekleyin. İlk çalıştırmada kayıtlı şifreler tuzlanarak özetlenir. Sahibi bilinmeyen eski profiller bir hesaba atanmaz.

Giriş yaptıktan sonra kaydettiğiniz profil SQLite’ta güncellenir. Misafir profili, plan, favoriler ve alınan ürünler tarayıcıda tutulur. Profil değişince plan temizlenir. Haftalık liste tek kişiliktir. Elimdekiler sayfasındaki porsiyon seçimi sadece o ekrandaki miktarları değiştirir.

Yeni hesaplarda şifre en az 8 karakter olmalıdır. Mevcut hesapların giriş işlemi değişmez. Kalıcı disk bağlıysa `SQLITE_PATH` ile bu diskteki SQLite dosyasının yolunu belirtin. Geçici dosya sisteminde yeni dağıtımda veya yeniden başlatmada kayıtlar silinebilir.

## Tarifler ve kontrol

İlk 27 tarife her öğün için 7 tarif ve bunların görselleri eklendi. Yeni tarifler soya içerir. Soya, dört alerjen filtresinin dışında kalır. Beslenme etiketleri örnek, kalori değerleri yaklaşık değerlerdir. Alerjiniz varsa ürün içeriklerini ayrıca kontrol edin.

Proje klasöründe `node --test` komutu tariflerin görsel yollarını ve 256 profil birleşiminde haftalık planı kontrol eder. Tarayıcıda denemek için Yumurta, Yüksek Protein ve Vejetaryen seçeneklerini birlikte kaydedin. Menü Oluştur sayfasında her gün için üç ayrı yemek görünmelidir.
