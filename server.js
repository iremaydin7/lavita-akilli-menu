const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const { randomBytes, scrypt, timingSafeEqual } = require("crypto");
const { promisify } = require("util");
const ozetle = promisify(scrypt);
const oturumlar = new Map();

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());
for (const dizin of ["js", "css", "images"]) {
    app.use("/" + dizin, express.static(path.join(__dirname, dizin)));
}
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "index.html")));
for (const sayfa of ["index", "login", "menugen", "pantry", "shop"]) {
    app.get("/" + sayfa + ".html", (req, res) => res.sendFile(path.join(__dirname, sayfa + ".html")));
}

async function sifreKaydi(sifre) {
    const tuz = randomBytes(16).toString("hex");
    const ozet = await ozetle(sifre, tuz, 64);
    return tuz + ":" + ozet.toString("hex");
}


const db = new sqlite3.Database(process.env.SQLITE_PATH || path.join(__dirname, "database.sqlite"), async (err) => {
    if (err) throw err;
    const calistir = promisify(db.run.bind(db));
    const oku = promisify(db.all.bind(db));
    try {
        await calistir("PRAGMA foreign_keys = ON");
        await calistir("BEGIN");

        await calistir(`CREATE TABLE IF NOT EXISTS kullanicilar (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            sifre TEXT NOT NULL,
            tarih DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        await calistir(`CREATE TABLE IF NOT EXISTS mutfak_profilleri (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            kullanici_id INTEGER REFERENCES kullanicilar(id),
            alerjiler TEXT,
            diyet TEXT,
            tarih DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);
        // Önceki sürümde profillerin sahibi kaydedilmiyordu.
        const alanlar = await oku("PRAGMA table_info(mutfak_profilleri)");
        if (!alanlar.some(alan => alan.name === "kullanici_id")) {
            await calistir("ALTER TABLE mutfak_profilleri ADD COLUMN kullanici_id INTEGER REFERENCES kullanicilar(id)");
        }
        await calistir(`CREATE UNIQUE INDEX IF NOT EXISTS tek_profil
            ON mutfak_profilleri(kullanici_id)`);

        const [surum] = await oku("PRAGMA user_version");
        if (surum.user_version === 0) {
            for (const eski of await oku("SELECT id, sifre FROM kullanicilar")) {
                await calistir("UPDATE kullanicilar SET sifre = ? WHERE id = ?",
                    [await sifreKaydi(eski.sifre), eski.id]);
            }
            await calistir("PRAGMA user_version = 1");
        }
        await calistir("COMMIT");
        app.listen(PORT, () => console.log("La'Vita çalışıyor. Port", PORT));
    } catch (hata) {
        console.error("Veritabanı hazırlanamadı:", hata.message);
        process.exit(1);
    }
});

app.use("/api", (req, res, next) => {
    res.set("Cache-Control", "no-store");
    const cerez = (req.headers.cookie || "").split("; ").find(c => c.startsWith("lavita="));
    req.oturum = cerez?.slice(7);
    req.kullanici = oturumlar.get(req.oturum);
    next();
});

app.get("/api/oturum", (req, res) => {
    const kullanici = req.kullanici;
    if (!kullanici) return res.json({ kullanici: null });
    db.get("SELECT alerjiler, diyet FROM mutfak_profilleri WHERE kullanici_id = ?",
        [kullanici.id], (err, profil) => {
            if (err) return res.status(500).json({ hata: "Profil alınamadı." });
            if (profil) {
                profil.alerjiler = JSON.parse(profil.alerjiler);
                profil.diyet = JSON.parse(profil.diyet);
            }
            res.json({ kullanici, profil });
        });
});

app.post("/api/logout", (req, res) => {
    oturumlar.delete(req.oturum);
    res.clearCookie("lavita");
    res.json({ mesaj: "Oturum kapatıldı." });
});

app.post("/api/register", async (req, res) => {
    try {
        const { email, sifre } = req.body;
        if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
            typeof sifre !== "string" || sifre.trim().length < 8) {
            return res.status(400).json({ hata: "Geçerli bir e-posta ve en az 8 karakterli şifre girin." });
        }

        db.run(
            "INSERT INTO kullanicilar (email, sifre) VALUES (?, ?)",
            [email.trim().toLowerCase(), await sifreKaydi(sifre)],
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

app.post("/api/login", (req, res) => {
    try {
        const { email, sifre } = req.body;
        if (typeof email !== "string" || !email.trim() || typeof sifre !== "string" || !sifre.trim()) {
            return res.status(400).json({ hata: "E-posta ve şifre alanları boş bırakılamaz." });
        }

        db.get(
            "SELECT id, email, sifre FROM kullanicilar WHERE email = ?",
            [email.trim().toLowerCase()],
            (err, row) => {
                if (err) {
                    return res.status(500).json({ hata: "Veritabanı okuma hatası." });
                }
                if (!row) {
                    return res.status(401).json({ hata: "E-posta veya şifre hatalı." });
                }
                const [tuz, ozet] = row.sifre.split(":");
                scrypt(sifre, tuz, 64, (hata, sonuc) => {
                    if (hata) return res.status(500).json({ hata: "Giriş yapılamadı." });
                    if (!timingSafeEqual(sonuc, Buffer.from(ozet, "hex"))) {
                        return res.status(401).json({ hata: "E-posta veya şifre hatalı." });
                    }
                    const kullanici = { id: row.id, email: row.email };
                    const anahtar = randomBytes(32).toString("hex");
                    const sure = 8 * 60 * 60 * 1000;
                    oturumlar.delete(req.oturum);
                    oturumlar.set(anahtar, kullanici);
                    setTimeout(() => oturumlar.delete(anahtar), sure).unref();
                    res.cookie("lavita", anahtar, {
                        httpOnly: true, sameSite: "lax", maxAge: sure,
                        secure: req.secure || process.env.RENDER === "true"
                    });
                    res.json({ mesaj: "Giriş başarılı!", kullanici });
                });
            }
        );
    } catch (error) {
        res.status(500).json({ hata: "Sunucu hatası oluştu." });
    }
});

app.post("/api/profil", (req, res) => {
    try {
        if (!req.kullanici) return res.status(401).json({ hata: "Tekrar giriş yapın." });
        const { alerjiler, diyet } = req.body;
        const alerjenler = ["gluten", "laktoz", "yumurta", "kuruyemis"];
        const tercihler = ["yuksek-protein", "sekersiz", "vejetaryen", "ketojenik"];
        if (!Array.isArray(alerjiler) || !Array.isArray(diyet) ||
            !alerjiler.every(a => alerjenler.includes(a)) || !diyet.every(d => tercihler.includes(d))) {
            return res.status(400).json({ hata: "Geçersiz profil verisi." });
        }

        db.run(
            `INSERT INTO mutfak_profilleri (kullanici_id, alerjiler, diyet)
             VALUES (?, ?, ?)
             ON CONFLICT(kullanici_id) DO UPDATE SET
                 alerjiler = excluded.alerjiler, diyet = excluded.diyet,
                 tarih = CURRENT_TIMESTAMP`,
            [req.kullanici.id, JSON.stringify(alerjiler), JSON.stringify(diyet)],
            function (err) {
                if (err) {
                    return res.status(500).json({ hata: "Profil veritabanına kaydedilemedi." });
                }
                res.json({ mesaj: "Mutfak profiliniz hesabınıza kaydedildi." });
            }
        );
    } catch (error) {
        res.status(500).json({ hata: "Sunucu hatası oluştu." });
    }
});
