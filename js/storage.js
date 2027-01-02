let kullanici = null;

function oturumGetir() {
    return kullanici?.email;
}

function anahtar(ad) {
    return (oturumGetir() || "misafir") + ":" + ad;
}

async function oturumuYukle() {
    const alan = document.querySelector("main, .login-card");
    alan.inert = true;
    try {
        const yanit = await fetch("/api/oturum");
        if (!yanit.ok) throw new Error("Oturum alınamadı.");
        const veri = await yanit.json();
        kullanici = veri.kullanici;
        if (kullanici) profilKaydet(veri.profil || VARSAYILAN_PROFIL);
    } finally {
        alan.inert = false;
    }
}

window.addEventListener("storage", e => {
    if (e.key === "oturumDegisimi") location.reload();
});

window.addEventListener("pageshow", e => {
    if (e.persisted) location.reload();
});

const VARSAYILAN_PROFIL = {
    alerjiler: [],
    diyet: []
};

function profilKaydet(profil) {
    if (JSON.stringify(profilGetir()) !== JSON.stringify(profil)) {
        planKaydet(null);
    }
    localStorage.setItem(anahtar("mutfakProfili"), JSON.stringify(profil));
}

function profilGetir() {
    const kayitli = localStorage.getItem(anahtar("mutfakProfili"));
    return kayitli ? JSON.parse(kayitli) : VARSAYILAN_PROFIL;
}

function planKaydet(plan) {
    localStorage.removeItem(anahtar("alinanlar"));
    if (!plan) {
        localStorage.removeItem(anahtar("haftalikPlan"));
        return;
    }
    const kayit = plan.map(g => ({
        gun: g.gun, kahvalti: g.kahvalti.id, ogle: g.ogle.id, aksam: g.aksam.id
    }));
    localStorage.setItem(anahtar("haftalikPlan"), JSON.stringify(kayit));
}

function planGetir() {
    const kayit = JSON.parse(localStorage.getItem(anahtar("haftalikPlan")));
    if (!Array.isArray(kayit) || kayit.length !== 7) return null;
    const uygunlar = uygunTarifleriGetir(tarifler, profilGetir());
    const secilenler = new Set();
    for (const gun of kayit) {
        for (const ogun of ["kahvalti", "ogle", "aksam"]) {
            // Eski planlarda kimlik yerine tarifin tamamı saklanıyordu.
            const id = gun[ogun]?.id ?? gun[ogun];
            const tarif = uygunlar.find(t => t.id === id && t.ogun === ogun);
            if (!tarif || secilenler.has(id)) {
                planKaydet(null);
                return null;
            }
            secilenler.add(id);
            gun[ogun] = tarif;
        }
    }
    return kayit;
}

function favorileriGetir() {
    const kayitli = localStorage.getItem(anahtar("favoriTarifler"));
    return kayitli ? JSON.parse(kayitli) : [];
}

function favoriDegistir(tarifId) {
    let favlar = favorileriGetir();
    if (favlar.includes(tarifId)) {
        favlar = favlar.filter(id => id !== tarifId);
    } else {
        favlar.push(tarifId);
    }
    localStorage.setItem(anahtar("favoriTarifler"), JSON.stringify(favlar));
    return favlar;
}
