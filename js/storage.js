const VARSAYILAN_PROFIL = {
    alerjiler: [],
    diyet: []};

function profilKaydet(profil) {
    localStorage.setItem("mutfakProfili", JSON.stringify(profil));}

function profilGetir() {
    const kayitli = localStorage.getItem("mutfakProfili");
    return kayitli ? JSON.parse(kayitli) : VARSAYILAN_PROFIL;}

function planKaydet(plan) {
    localStorage.setItem("haftalikPlan", JSON.stringify(plan));}

function planGetir() {
    const kayitli = localStorage.getItem("haftalikPlan");
    return kayitli ? JSON.parse(kayitli) : null;}

function oturumKaydet(email) {
    localStorage.setItem("aktifKullanici", email);}

function oturumGetir() {
    return localStorage.getItem("aktifKullanici");}

function oturumSil() {
    localStorage.removeItem("aktifKullanici");}

function favorileriGetir() {
    const kayitli = localStorage.getItem("favoriTarifler");
    return kayitli ? JSON.parse(kayitli) : [];
}

function favoriDegistir(tarifId) {
    let favlar = favorileriGetir();
    if (favlar.includes(tarifId)) {
        favlar = favlar.filter(id => id !== tarifId);
    } else {
        favlar.push(tarifId);
    }
    localStorage.setItem("favoriTarifler", JSON.stringify(favlar));
    return favlar;
}