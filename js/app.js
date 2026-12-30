function favoriButonuHtml(tarifId) {
    const favMi = favorileriGetir().includes(tarifId);
    return `<button type="button" class="btn-fav btn btn-sm ${favMi ? "btn-warning" : "btn-outline-warning"} position-absolute top-0 end-0 m-2" data-id="${tarifId}" title="Favorilere Ekle">${favMi ? "★" : "☆"}</button>`;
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

function rastgeleSec(liste) {
    if (liste.length === 0) return null;
    return liste[Math.floor(Math.random() * liste.length)];
}

document.addEventListener("DOMContentLoaded", () => {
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

            profilKaydet({ alerjiler, diyet });

            try {
                await fetch("/api/profil", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ alerjiler, diyet })
                });
            } catch (hata) {
                console.warn("Sunucu kaydı yapılamadı, yerel kayıt kullanılıyor.");
            }

            document.getElementById("kayitMesaji").textContent = "La'Vita mutfak profiliniz başarıyla kaydedildi!";
        });
    }

    // menugen.html
    const haftalikBtn = document.getElementById("haftalikOlusturBtn");
    const menuAlani = document.getElementById("haftalikMenuAlani");

    function haftalikPlanCiz(plan) {
        if (!menuAlani) return;
        if (!plan || plan.length === 0) {
            menuAlani.innerHTML = "<p style='text-align:center; color:#5c4033;'>Henüz haftalık menü oluşturulmadı. Yukarıdaki butona tıklayarak planınızı oluşturabilirsiniz.</p>";
            return;
        }

        const ogunKutusu = (baslik, tarif) => {
            if (!tarif) {
                return `
                    <div class="kart" style="background-color:#ffffff;">
                        <strong style="color:#422a22;">${baslik}</strong>
                        <p style="margin-top:6px; font-weight:600;">Uygun tarif yok</p>
                    </div>
                `;
            }

            return `
                <div class="kart position-relative" style="background-color:#ffffff;">
                    ${favoriButonuHtml(tarif.id)}
                    <strong style="color:#422a22;">${baslik}</strong>
                    ${tarif.gorsel ? `<img src="${tarif.gorsel}" alt="${tarif.ad}" class="menu-gorsel" onerror="this.style.display='none'">` : ""}
                    <p style="margin-top:6px; font-weight:600;">${tarif.ad}</p>
                    <small style="color:#8c5828; display:block;">${tarif.kalori} kcal • ${tarif.sure} dk</small>
                    <button type="button" class="btn-tarif-ac">Tarifi Gör</button>
                    <div class="tarif-detay-kutu">
                        <strong>Malzemeler:</strong>
                        <ul>
                            ${tarif.malzemeler.map(m => `<li>${m.ad}: ${m.miktar} ${m.birim}</li>`).join("")}
                        </ul>
                        <p><strong>Yapılış:</strong> ${tarif.yapilis}</p>
                    </div>
                </div>
            `;
        };

        menuAlani.innerHTML = plan.map(gun => `
            <div class="kart">
                <h3>${gun.gun}</h3>
                <div class="grid-3" style="margin-top: 0.8rem;">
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
            const profil = profilGetir();
            const uygunlar = uygunTarifleriGetir(tarifler, profil);

            const kahvaltilar = uygunlar.filter(t => t.ogun === "kahvalti");
            const ogleler = uygunlar.filter(t => t.ogun === "ogle");
            const aksamlar = uygunlar.filter(t => t.ogun === "aksam");

            const gunler = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
            const yeniPlan = gunler.map(gun => ({
                gun,
                kahvalti: rastgeleSec(kahvaltilar),
                ogle: rastgeleSec(ogleler),
                aksam: rastgeleSec(aksamlar)
            }));

            planKaydet(yeniPlan);
            haftalikPlanCiz(yeniPlan);
        });
    }

    // pantry.html
    const tarifBulBtn = document.getElementById("tarifBulBtn");
    const pantrySonuc = document.getElementById("pantrySonucAlani");
    const porsiyonSec = document.getElementById("porsiyonSec");
    const kategoriBtnler = document.querySelectorAll(".kategori-btn");

    let aktifKategori = "tumu";
    let aramaYapildi = false;

    function pantrySonuclariCiz() {
        if (!pantrySonuc) return;

        const secilenler = Array.from(document.querySelectorAll('input[name="malzeme"]:checked')).map(c => c.value.toLowerCase());
        if (secilenler.length === 0) {
            pantrySonuc.className = "";
            pantrySonuc.innerHTML = "<p style='text-align:center; color:#5c4033;'>Lütfen en az bir malzeme seçin.</p>";
            return;
        }

        const kisiSayisi = porsiyonSec ? Number(porsiyonSec.value) : 1;

        const eslesenler = tarifler.filter(tarif => {
            const kategoriUygun = aktifKategori === "tumu" || tarif.ogun === aktifKategori;
            const malzemeUygun = tarif.malzemeler.some(m => secilenler.some(s => m.ad.toLowerCase().includes(s)));
            return kategoriUygun && malzemeUygun;
        });

        if (eslesenler.length === 0) {
            pantrySonuc.className = "";
            pantrySonuc.innerHTML = "<p style='text-align:center; color:#5c4033;'>Seçilen malzemelere ve öğün filtresine uygun tarif bulunamadı.</p>";
            return;
        }

        pantrySonuc.className = "tarif-grid";
        pantrySonuc.innerHTML = eslesenler.map(t => `
            <div class="tarif-kart position-relative">
                ${favoriButonuHtml(t.id)}
                <img src="${t.gorsel || ''}" alt="${t.ad}" class="tarif-gorsel" onerror="this.style.display='none'">
                <div class="tarif-icerik">
                    <div class="tarif-ust">
                        <h3>${t.ad}</h3>
                        <span class="rozet">${t.kalori} kcal • ${t.sure} dk</span>
                    </div>
                    <p style="font-family: 'Segoe UI', sans-serif; font-size: 0.85rem; color: #8c5828; margin-bottom: 6px;">
                        <strong>${kisiSayisi} Kişilik Malzemeler:</strong>
                    </p>
                    <ul style="margin-left: 1.2rem; margin-bottom: 0.8rem; font-size: 0.9rem; font-family: 'Segoe UI', sans-serif;">
                        ${t.malzemeler.map(m => `<li>${m.ad}: ${Number((m.miktar * kisiSayisi).toFixed(1))} ${m.birim}</li>`).join("")}
                    </ul>
                    <p style="color: #4a3b32; font-size: 0.92rem; border-top: 1px solid #ece0d1; padding-top: 8px;">
                        <strong>Yapılış:</strong> ${t.yapilis}
                    </p>
                </div>
            </div>
        `).join("");
    }

    if (tarifBulBtn && pantrySonuc) {
        tarifBulBtn.addEventListener("click", () => {
            aramaYapildi = true;
            pantrySonuclariCiz();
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
            alisverisAlani.innerHTML = "<p style='text-align:center; color:#5c4033;'>Alışveriş listesi için önce <strong>Menü Oluştur</strong> sayfasından haftalık plan üretmelisiniz.</p>";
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
            Object.entries(toplamlar).forEach(([malzeme, miktar]) => {
                const li = document.createElement("li");
                li.textContent = `${malzeme}: ${Number(miktar.toFixed(1))}`;
                li.addEventListener("click", () => li.classList.toggle("alindi"));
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
            e.target.textContent = favMi ? "★" : "☆";
            e.target.classList.toggle("btn-warning", favMi);
            e.target.classList.toggle("btn-outline-warning", !favMi);
        }
    });

    const seckiEslesme = {
        "yemek1.jpg": tarifler[21],
        "yemek2.jpg": tarifler[22],
        "yemek3.jpg": tarifler[23],
        "yemek4.jpg": tarifler[24],
        "yemek5.jpg": tarifler[25],
        "yemek6.jpg": tarifler[26]
    };

    const galeri = document.querySelector(".galeri-grid");
    if (galeri) {
        const resimler = [
            "images/yemek1.jpg", "images/yemek2.jpg", "images/yemek3.jpg",
            "images/yemek4.jpg", "images/yemek5.jpg", "images/yemek6.jpg"
        ];

        resimler.forEach(yol => {
            if (!galeri.querySelector(`img[src="${yol}"]`)) {
                galeri.insertAdjacentHTML("beforeend", `<div class="galeri-kutu"><img src="${yol}" alt="La'Vita Seçkisi"></div>`);
            }
        });

        galeri.querySelectorAll(".galeri-kutu").forEach(kutu => {
            const img = kutu.querySelector("img");
            const dosyaAdi = img.getAttribute("src").split("/").pop();
            const tarif = seckiEslesme[dosyaAdi] || tarifler[0];
            kutu.insertAdjacentHTML("beforeend", favoriButonuHtml(tarif.id));
        });

        galeri.insertAdjacentHTML("afterend", `
            <div class="buton-merkez">
                <button type="button" class="btn-ikincil" id="oncekiBtn">‹ Önceki</button>
                <button type="button" class="btn-ikincil" id="sonrakiBtn">Sonraki ›</button>
            </div>
        `);

        document.getElementById("oncekiBtn").onclick = () => galeri.scrollBy({ left: -360, behavior: "smooth" });
        document.getElementById("sonrakiBtn").onclick = () => galeri.scrollBy({ left: 360, behavior: "smooth" });
    }

    const galeriResimleri = document.querySelectorAll(".galeri-kutu img");
    if (galeriResimleri.length > 0 && typeof bootstrap !== "undefined") {
        const modalHtml = `
            <div class="modal fade" id="seckiTarifModal" tabindex="-1" aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content" style="background-color:#fdfbf7; color:#3d281e; border-radius:16px;">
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

        galeriResimleri.forEach(img => {
            img.addEventListener("click", () => {
                const dosyaAdi = img.getAttribute("src").split("/").pop();
                const tarif = seckiEslesme[dosyaAdi] || tarifler[0];

                document.getElementById("seckiModalBaslik").textContent = tarif.ad;
                document.getElementById("seckiModalIcerik").innerHTML = `
                    <img src="${img.src}" alt="${tarif.ad}" class="w-100 rounded-3 mb-3" style="height:200px; object-fit:cover;">
                    <p class="small mb-2" style="color:#8c5828; font-weight:600;">${tarif.kalori} kcal • ${tarif.sure} dk</p>
                    <strong>Malzemeler:</strong>
                    <ul class="mt-1 mb-2">${tarif.malzemeler.map(m => `<li>${m.ad}: ${m.miktar} ${m.birim}</li>`).join("")}</ul>
                    <p class="mb-0"><strong>Yapılış:</strong> ${tarif.yapilis}</p>
                `;
                seckiModal.show();
            });
        });
    }
});