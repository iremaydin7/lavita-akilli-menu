function favoriButonuHtml(tarifId) {
    const favMi = favorileriGetir().includes(tarifId);
    const renk = favMi ? "btn-warning" : "btn-outline-warning";
    return `<button type="button" class="btn-fav btn btn-sm ${renk} position-absolute top-0 end-0 m-2"
        data-id="${tarifId}" aria-pressed="${favMi}"
        title="${favMi ? "Favorilerden çıkar" : "Favorilere ekle"}">${favMi ? "★" : "☆"}</button>`;
}

function uygunTarifleriGetir(tarifListesi, profil) {
    return tarifListesi.filter(tarif => {
        const alerjenVar = tarif.alerjenler.some(a => profil.alerjiler.includes(a));
        if (alerjenVar) return false;

        if (profil.diyet.length > 0) {
            const diyetUygun = profil.diyet.every(d => tarif.diyet.includes(d));
            if (!diyetUygun) return false;
        }
        return true;
    });
}

function yediTarifSec(uygunlar, ogun) {
    const adaylar = uygunlar.filter(t => t.ogun === ogun);
    const secilenler = [];
    while (secilenler.length < 7 && adaylar.length) {
        const sira = Math.floor(Math.random() * adaylar.length);
        secilenler.push(adaylar.splice(sira, 1)[0]);
    }
    return secilenler;
}

function haftalikPlanOlustur(profil) {
    const uygunlar = uygunTarifleriGetir(tarifler, profil);
    const kahvalti = yediTarifSec(uygunlar, "kahvalti");
    const ogle = yediTarifSec(uygunlar, "ogle");
    const aksam = yediTarifSec(uygunlar, "aksam");
    const gunler = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];

    return gunler.map((gun, i) => ({
        gun, kahvalti: kahvalti[i], ogle: ogle[i], aksam: aksam[i]
    }));
}

function malzemeListesi(tarif, kisi = 1) {
    return tarif.malzemeler.map(m => {
        const miktar = Number((m.miktar * kisi).toFixed(2));
        return `<li>${m.ad}: ${miktar} ${m.birim}</li>`;
    }).join("");
}

function tarifBilgisi(tarif) {
    return `≈ ${tarif.kalori} kcal • ${tarif.sure} dk` + (tarif.alerjenler.includes("soya") ? " • Soya içerir" : "");
}

document.addEventListener("DOMContentLoaded", async () => {
    try {
        await oturumuYukle();
    } catch {
        const uyari = document.createElement("p");
        uyari.textContent = "Oturum alınamadı. Misafir olarak devam ediyorsunuz.";
        document.querySelector("main").prepend(uyari);
    }
    const navGirisYazi = document.getElementById("navGirisYazi");
    if (navGirisYazi) {
        const aktifKullanici = oturumGetir();
        if (aktifKullanici) {
            navGirisYazi.textContent = "Hesabım";
        } else {
            navGirisYazi.textContent = "Giriş Yap";
        }
    }

    // index.html
    const profilForm = document.getElementById("profilForm");
    if (profilForm) {
        const profil = profilGetir();
        document.querySelectorAll('input[name="alerji"]').forEach(cb => {
            cb.checked = profil.alerjiler.includes(cb.value);
        });
        document.querySelectorAll('input[name="diyet"]').forEach(cb => {
            cb.checked = profil.diyet.includes(cb.value);
        });

        profilForm.addEventListener("submit", async e => {
            e.preventDefault();
            const alerjiler = Array.from(document.querySelectorAll('input[name="alerji"]:checked')).map(c => c.value);
            const diyet = Array.from(document.querySelectorAll('input[name="diyet"]:checked')).map(c => c.value);

            const mesaj = document.getElementById("kayitMesaji");
            const buton = profilForm.querySelector("button");
            buton.disabled = true;
            try {
                let bilgi = "Misafir profili bu tarayıcıya kaydedildi.";
                if (oturumGetir()) {
                    const yanit = await fetch("/api/profil", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ alerjiler, diyet })
                    });
                    const veri = await yanit.json();
                    if (!yanit.ok) {
                        mesaj.textContent = veri.hata || "Profil kaydedilemedi.";
                        return;
                    }
                    bilgi = veri.mesaj;
                }
                profilKaydet({ alerjiler, diyet });
                mesaj.textContent = bilgi;
                galeriyiFiltrele();
            } catch {
                mesaj.textContent = "Kayıt doğrulanamadı. Tekrar deneyin.";
            } finally {
                buton.disabled = false;
            }
        });
    }

    // menugen.html
    const haftalikBtn = document.getElementById("haftalikOlusturBtn");
    const menuAlani = document.getElementById("haftalikMenuAlani");

    function haftalikPlanCiz(plan) {
        if (!menuAlani) return;
        if (!plan || plan.length === 0) {
            menuAlani.innerHTML = "<p class='uyari'>Henüz haftalık menü oluşturulmadı. Yukarıdaki butona tıklayarak planınızı oluşturabilirsiniz.</p>";
            return;
        }

        document.getElementById("planBilgisi").textContent =
            "7 gün, 21 farklı tarif. Kaloriler bir kişilik yaklaşık değerlerdir.";

        function ogunKutusu(baslik, tarif) {
            return `
                <div class="kart ogun position-relative">
                    ${favoriButonuHtml(tarif.id)}
                    <strong>${baslik}</strong>
                    <img loading="lazy" src="${tarif.gorsel}" alt="${tarif.ad}" class="menu-gorsel">
                    <p>${tarif.ad}</p>
                    <small>${tarifBilgisi(tarif)}</small>
                    <button type="button" class="btn-tarif-ac">Tarifi Gör</button>
                    <div class="tarif-detay-kutu">
                        <strong>Malzemeler:</strong>
                        <ul>${malzemeListesi(tarif)}</ul>
                        <p><strong>Yapılış:</strong> ${tarif.yapilis}</p>
                    </div>
                </div>
            `;
        }

        menuAlani.innerHTML = plan.map(gun => `
            <div class="kart">
                <h3>${gun.gun}</h3>
                <div class="grid-3">
                    ${ogunKutusu("Kahvaltı", gun.kahvalti)}
                    ${ogunKutusu("Öğle", gun.ogle)}
                    ${ogunKutusu("Akşam", gun.aksam)}
                </div>
            </div>
        `).join("");

        menuAlani.querySelectorAll(".btn-tarif-ac").forEach(btn => {
            btn.addEventListener("click", () => {
                const detayKutu = btn.nextElementSibling;
                const acikMi = detayKutu.classList.toggle("acik");
                btn.textContent = acikMi ? "Tarifi Gizle" : "Tarifi Gör";
            });
        });
    }

    if (menuAlani) {
        haftalikPlanCiz(planGetir());
    }

    if (haftalikBtn) {
        haftalikBtn.addEventListener("click", () => {
            const yeniPlan = haftalikPlanOlustur(profilGetir());
            planKaydet(yeniPlan);
            haftalikPlanCiz(yeniPlan);
        });
    }

    // pantry.html
    const tarifBulBtn = document.getElementById("tarifBulBtn");
    const pantrySonuc = document.getElementById("pantrySonucAlani");
    const aramaBilgisi = document.getElementById("aramaBilgisi");
    const porsiyonSec = document.getElementById("porsiyonSec");
    const kategoriBtnler = document.querySelectorAll(".kategori-btn");

    let aktifKategori = "tumu";
    let aramaYapildi = false;

    function pantrySonuclariCiz() {
        if (!pantrySonuc) return;
        aramaBilgisi.textContent = "";

        const secilenler = Array.from(document.querySelectorAll('input[name="malzeme"]:checked')).map(c => c.value.toLowerCase());
        if (secilenler.length === 0) {
            pantrySonuc.className = "";
            pantrySonuc.innerHTML = "<p class='uyari'>Lütfen en az bir malzeme seçin.</p>";
            return;
        }

        const kisiSayisi = porsiyonSec ? Number(porsiyonSec.value) : 1;

        const uygunlar = uygunTarifleriGetir(tarifler, profilGetir());
        let eslesenler = uygunlar.filter(tarif => {
            const kategoriUygun = aktifKategori === "tumu" || tarif.ogun === aktifKategori;
            const malzemeUygun = tarif.malzemeler.some(m => {
                const ad = m.ad.toLocaleLowerCase("tr");
                return secilenler.some(s => s === "kabak" ? ad === s : ad.includes(s));
            });
            return kategoriUygun && malzemeUygun;
        });

        if (!eslesenler.length) {
            aramaBilgisi.textContent = "Bu malzemelerle eşleşme yok. Profilinize uygun diğer tarifler aşağıda.";
            const alternatifler = uygunlar.filter(t => aktifKategori === "tumu" || t.ogun === aktifKategori);
            eslesenler = alternatifler.slice(0, 3);
        }

        pantrySonuc.className = "tarif-grid";
        pantrySonuc.innerHTML = eslesenler.map(t => `
            <div class="tarif-kart position-relative">
                ${favoriButonuHtml(t.id)}
                <img loading="lazy" src="${t.gorsel}" alt="${t.ad}" class="tarif-gorsel">
                <div class="tarif-icerik">
                    <div class="tarif-ust">
                        <h3>${t.ad}</h3>
                        <span class="rozet">${tarifBilgisi(t)}</span>
                    </div>
                    <p class="kisi"><strong>${kisiSayisi} Kişilik Malzemeler:</strong></p>
                    <ul>${malzemeListesi(t, kisiSayisi)}</ul>
                    <p class="yapilis"><strong>Yapılış:</strong> ${t.yapilis}</p>
                </div>
            </div>
        `).join("");
    }

    if (tarifBulBtn && pantrySonuc) {
        tarifBulBtn.addEventListener("click", () => {
            aramaYapildi = true;
            pantrySonuclariCiz();
        });

        document.querySelectorAll('input[name="malzeme"]').forEach(kutu => {
            kutu.addEventListener("change", () => {
                if (aramaYapildi) pantrySonuclariCiz();
            });
        });

        if (porsiyonSec) {
            porsiyonSec.addEventListener("change", () => {
                if (aramaYapildi) pantrySonuclariCiz();
            });
        }

        kategoriBtnler.forEach(btn => {
            btn.addEventListener("click", () => {
                kategoriBtnler.forEach(b => b.classList.remove("aktif"));
                btn.classList.add("aktif");
                aktifKategori = btn.dataset.kategori;
                if (aramaYapildi) pantrySonuclariCiz();
            });
        });
    }

    // shop.html
    const alisverisAlani = document.getElementById("alisverisListesiAlani");
    if (alisverisAlani) {
        const plan = planGetir();
        if (!plan) {
            alisverisAlani.innerHTML = "<p class='uyari'>Alışveriş listesi için önce <strong>Menü Oluştur</strong> sayfasından haftalık plan üretmelisiniz.</p>";
        } else {
            const toplamlar = {};
            plan.forEach(gun => {
                [gun.kahvalti, gun.ogle, gun.aksam].forEach(tarif => {
                    if (!tarif) return;
                    tarif.malzemeler.forEach(m => {
                        const anahtar = `${m.ad} (${m.birim})`;
                        toplamlar[anahtar] = (toplamlar[anahtar] || 0) + m.miktar;
                    });
                });
            });

            const ul = document.createElement("ul");
            ul.className = "alisveris-liste";
            const kayit = anahtar("alinanlar");
            const alinanlar = new Set(JSON.parse(localStorage.getItem(kayit) || "[]"));
            Object.entries(toplamlar).forEach(([malzeme, miktar]) => {
                const li = document.createElement("li");
                li.textContent = `${malzeme}: ${Number(miktar.toFixed(2))}`;
                li.classList.toggle("alindi", alinanlar.has(malzeme));
                li.tabIndex = 0;
                li.setAttribute("role", "checkbox");
                li.setAttribute("aria-checked", alinanlar.has(malzeme));
                li.addEventListener("keydown", e => {
                    if (e.key === " " || e.key === "Enter") {
                        e.preventDefault();
                        li.click();
                    }
                });
                li.addEventListener("click", () => {
                    if (li.classList.toggle("alindi")) alinanlar.add(malzeme);
                    else alinanlar.delete(malzeme);
                    li.setAttribute("aria-checked", alinanlar.has(malzeme));
                    localStorage.setItem(kayit, JSON.stringify([...alinanlar]));
                });
                ul.appendChild(li);
            });
            alisverisAlani.appendChild(ul);
        }
    }

    document.addEventListener("click", e => {
        if (e.target.classList.contains("btn-fav")) {
            const id = Number(e.target.dataset.id);
            const guncelFavlar = favoriDegistir(id);
            const favMi = guncelFavlar.includes(id);
            document.querySelectorAll(`.btn-fav[data-id="${id}"]`).forEach(buton => {
                buton.textContent = favMi ? "★" : "☆";
                buton.title = favMi ? "Favorilerden çıkar" : "Favorilere ekle";
                buton.setAttribute("aria-pressed", favMi);
                buton.classList.toggle("btn-warning", favMi);
                buton.classList.toggle("btn-outline-warning", !favMi);
            });
        }
    });

    const galeri = document.querySelector(".galeri-grid");

    function galeriyiFiltrele() {
        if (!galeri) return;
        const uygunlar = uygunTarifleriGetir(tarifler, profilGetir());
        const seckiler = uygunlar.filter(t => t.gorsel.startsWith("images/yemek"));
        const digerleri = uygunlar.filter(t => !seckiler.includes(t));
        const liste = [...seckiler, ...digerleri].slice(0, 6);
        galeri.innerHTML = liste.map(t => `
            <div class="galeri-kutu" data-id="${t.id}">
                <button type="button" class="galeri-ac">
                    <img loading="lazy" src="${t.gorsel}" alt="${t.ad}">
                </button>
                ${favoriButonuHtml(t.id)}
            </div>
        `).join("");
        galeri.scrollLeft = 0;
    }

    if (galeri) {
        galeri.insertAdjacentHTML("afterend", `
            <div class="buton-merkez">
                <button type="button" class="btn-ikincil" id="oncekiBtn">‹ Önceki</button>
                <button type="button" class="btn-ikincil" id="sonrakiBtn">Sonraki ›</button>
            </div>
        `);

        galeriyiFiltrele();

        function kaydir(yon) {
            const kart = galeri.querySelector(".galeri-kutu");
            if (kart) galeri.scrollBy({ left: yon * (kart.offsetWidth + 20), behavior: "smooth" });
        }
        document.getElementById("oncekiBtn").onclick = () => kaydir(-1);
        document.getElementById("sonrakiBtn").onclick = () => kaydir(1);
    }

    if (galeri && typeof bootstrap !== "undefined") {
        const modalHtml = `
            <div class="modal fade" id="seckiTarifModal" tabindex="-1" aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header border-0">
                            <h5 class="modal-title fw-bold" id="seckiModalBaslik"></h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Kapat"></button>
                        </div>
                        <div class="modal-body pt-0" id="seckiModalIcerik"></div>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML("beforeend", modalHtml);

        const seckiModal = new bootstrap.Modal(document.getElementById("seckiTarifModal"));

        galeri.addEventListener("click", e => {
            const buton = e.target.closest(".galeri-ac");
            if (!buton) return;
            const tarif = tarifler.find(t => t.id === Number(buton.parentElement.dataset.id));
            document.getElementById("seckiModalBaslik").textContent = tarif.ad;
            document.getElementById("seckiModalIcerik").innerHTML = `
                <img src="${tarif.gorsel}" alt="${tarif.ad}" class="w-100 rounded-3 mb-3">
                <p class="small mb-2">${tarifBilgisi(tarif)}</p>
                <strong>Malzemeler:</strong>
                <ul>${malzemeListesi(tarif)}</ul>
                <p class="mb-0"><strong>Yapılış:</strong> ${tarif.yapilis}</p>
            `;
            seckiModal.show();
        });
    }
});
