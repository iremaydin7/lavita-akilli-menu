const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());
app.use(express.static(path.join(__dirname)));

// SQLite Veritabanı Bağlantısı ve Tablo Oluşturma
const db = new sqlite3.Database(path.join(__dirname, "database.sqlite"), (err) => {
    if (err) {
        console.error("Veritabanı bağlantı hatası:", err.message);
    } else {
        console.log("SQLite veritabanına bağlanıldı.");

        db.run(`CREATE TABLE IF NOT EXISTS kullanicilar (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            sifre TEXT NOT NULL,
            tarih DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        db.run(`CREATE TABLE IF NOT EXISTS mutfak_profilleri (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            alerjiler TEXT,
            diyet TEXT,
            tarih DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);
    }
});

// 1. Kullanıcı Kayıt API'si
app.post("/api/register", (req, res) => {
    try {
        const { email, sifre } = req.body;
        if (!email || !sifre || sifre.length < 4) {
            return res.status(400).json({ hata: "Geçerli bir e-posta ve en az 4 karakterli şifre girin." });
        }

        db.run(
            "INSERT INTO kullanicilar (email, sifre) VALUES (?, ?)",
            [email.trim().toLowerCase(), sifre],
            function (err) {
                if (err) {
                    if (err.message.includes("UNIQUE")) {
                        return res.status(409).json({ hata: "Bu e-posta adresi zaten kayıtlı." });
                    }
                    return res.status(500).json({ hata: "Kayıt sırasında veritabanı hatası oluştu." });
                }
                res.json({ mesaj: "Kayıt başarılı! Şimdi giriş yapabilirsiniz.", id: this.lastID });
            }
        );
    } catch (error) {
        res.status(500).json({ hata: "Sunucu hatası oluştu." });
    }
});

// 2. Kullanıcı Giriş API'si
app.post("/api/login", (req, res) => {
    try {
        const { email, sifre } = req.body;
        if (!email || !sifre) {
            return res.status(400).json({ hata: "E-posta ve şifre alanları boş bırakılamaz." });
        }

        db.get(
            "SELECT id, email FROM kullanicilar WHERE email = ? AND sifre = ?",
            [email.trim().toLowerCase(), sifre],
            (err, row) => {
                if (err) {
                    return res.status(500).json({ hata: "Veritabanı okuma hatası." });
                }
                if (!row) {
                    return res.status(401).json({ hata: "E-posta veya şifre hatalı." });
                }
                res.json({ mesaj: "Giriş başarılı! Yönlendiriliyorsunuz...", kullanici: row });
            }
        );
    } catch (error) {
        res.status(500).json({ hata: "Sunucu hatası oluştu." });
    }
});

// 3. Mutfak Profili Kaydetme API'si
app.post("/api/profil", (req, res) => {
    try {
        const { alerjiler, diyet } = req.body;
        if (!Array.isArray(alerjiler) || !Array.isArray(diyet)) {
            return res.status(400).json({ hata: "Geçersiz profil verisi." });
        }

        db.run(
            "INSERT INTO mutfak_profilleri (alerjiler, diyet) VALUES (?, ?)",
            [JSON.stringify(alerjiler), JSON.stringify(diyet)],
            function (err) {
                if (err) {
                    return res.status(500).json({ hata: "Profil veritabanına kaydedilemedi." });
                }
                res.json({ mesaj: "Profil SQLite veritabanına kaydedildi.", id: this.lastID });
            }
        );
    } catch (error) {
        res.status(500).json({ hata: "Sunucu hatası oluştu." });
    }
});

app.listen(PORT, () => {
    console.log(`La'Vita sunucusu http://localhost:${PORT} adresinde çalışıyor.`);
});


