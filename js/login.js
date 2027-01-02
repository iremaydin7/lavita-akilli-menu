let kayitModu = false;

const girisAlani = document.getElementById("girisAlani");
const oturumAlani = document.getElementById("oturumAlani");
const aktifKullaniciAdi = document.getElementById("aktifKullaniciAdi");
const aktifKullaniciEmail = document.getElementById("aktifKullaniciEmail");
const cikisYapBtn = document.getElementById("cikisYapBtn");

const form = document.getElementById("authForm");
const baslik = document.getElementById("formBaslik");
const submitBtn = document.getElementById("submitBtn");
const modBtn = document.getElementById("modDegistirBtn");
const mesajAlani = document.getElementById("authMesaj");

function ekraniGuncelle() {
    const aktifKullanici = oturumGetir();
    if (aktifKullanici) {

        const favListeAlani = document.getElementById("favoriListesi");
        const favIdler = favorileriGetir();
        favListeAlani.innerHTML = favIdler.length === 0
            ? '<li class="list-group-item small text-muted">Henüz favori yemek eklemediniz.</li>'
            : tarifler.filter(t => favIdler.includes(t.id)).map(t => `
            <li class="list-group-item d-flex justify-content-between align-items-center small">
                <span>★ ${t.ad}</span>
                <span class="badge bg-warning text-dark">${t.kalori} kcal</span>
            </li>
            `).join("");

        girisAlani.style.display = "none";
        oturumAlani.style.display = "block";
        aktifKullaniciAdi.textContent = aktifKullanici.split("@")[0];
        aktifKullaniciEmail.textContent = aktifKullanici;
    } else {
        oturumAlani.style.display = "none";
        girisAlani.style.display = "block";
        form.reset();
        kayitModu = false;
        baslik.textContent = "Giriş Yap";
        submitBtn.textContent = "Giriş Yap";
        modBtn.innerHTML = 'Hesabın yok mu? <strong>Kayıt Oluştur</strong>';
        mesajAlani.textContent = "";
    }
}

oturumuYukle().then(ekraniGuncelle).catch(() => {
    mesajAlani.textContent = "Hesap bilgileri alınamadı. Sayfayı yenileyin.";
});

cikisYapBtn.addEventListener("click", async () => {
    try {
        const yanit = await fetch("/api/logout", { method: "POST" });
        if (!yanit.ok) throw new Error();
        localStorage.setItem("oturumDegisimi", Date.now());
        location.replace("login.html");
    } catch {
        alert("Çıkış yapılamadı. Tekrar deneyin.");
    }
});

modBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (submitBtn.disabled) return;
    kayitModu = !kayitModu;
    const parola = document.getElementById("password");
    parola.autocomplete = kayitModu ? "new-password" : "current-password";
    parola.placeholder = kayitModu ? "En az 8 karakter" : "Şifreniz";
    parola.value = "";
    baslik.textContent = kayitModu ? "Kayıt Oluştur" : "Giriş Yap";
    submitBtn.textContent = kayitModu ? "Kayıt Ol" : "Giriş Yap";
    modBtn.innerHTML = kayitModu
        ? 'Zaten hesabın var mı? <strong>Giriş Yap</strong>'
        : 'Hesabın yok mu? <strong>Kayıt Oluştur</strong>';
    mesajAlani.textContent = "";
});

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const sifre = document.getElementById("password").value;
    submitBtn.disabled = true;
    const uc = kayitModu ? "/api/register" : "/api/login";

    try {
        const yanit = await fetch(uc, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, sifre })
        });

        const veri = await yanit.json();

        if (!yanit.ok) {
            mesajAlani.style.color = "#b00020";
            mesajAlani.textContent = veri.hata || "İşlem başarısız.";
            return;
        }

        if (kayitModu) {
            submitBtn.disabled = false;
            modBtn.click();
        } else {
            localStorage.setItem("oturumDegisimi", Date.now());
            location.replace("index.html");
        }
        mesajAlani.style.color = "#2e7d32";
        mesajAlani.textContent = veri.mesaj;
    } catch (err) {
        mesajAlani.style.color = "#b00020";
        mesajAlani.textContent = "Sunucuya bağlanılamadı. Node.js sunucusunun çalıştığından emin olun.";
    } finally {
        submitBtn.disabled = false;
    }
});
