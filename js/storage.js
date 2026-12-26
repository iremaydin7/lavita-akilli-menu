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