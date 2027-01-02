const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

// Sayfayı açmadan tarayıcıdaki menü işlevlerini çalıştır.
const sayfa = vm.createContext({ document: { addEventListener() {} } });
for (const dosya of ["js/data.js", "js/app.js"]) {
    vm.runInContext(fs.readFileSync(dosya, "utf8"), sayfa);
}
const tarifler = vm.runInContext("tarifler", sayfa);

test("Tarif kimlikleri ve görselleri farklı olmalı", () => {
    assert.equal(new Set(tarifler.map(t => t.id)).size, tarifler.length);
    assert.equal(new Set(tarifler.map(t => t.gorsel)).size, tarifler.length);
    for (const tarif of tarifler) assert.ok(fs.existsSync(tarif.gorsel), tarif.ad);
});

function secimler(liste) {
    let gruplar = [[]];
    for (const secenek of liste) {
        gruplar = gruplar.concat(gruplar.map(grup => [...grup, secenek]));
    }
    return gruplar;
}

test("Her profil için yedi gün ve 21 farklı tarif", () => {
    const alerjiGruplari = secimler(["gluten", "laktoz", "yumurta", "kuruyemis"]);
    const diyetGruplari = secimler(["yuksek-protein", "sekersiz", "vejetaryen", "ketojenik"]);
    for (const alerjiler of alerjiGruplari) {
        for (const diyet of diyetGruplari) {
            const plan = sayfa.haftalikPlanOlustur({ alerjiler, diyet });
            const secilenler = new Set();
            assert.equal(plan.length, 7);
            for (const gun of plan) {
                for (const ogun of ["kahvalti", "ogle", "aksam"]) {
                    const tarif = gun[ogun];
                    assert.equal(tarif.ogun, ogun);
                    assert.ok(!alerjiler.some(a => tarif.alerjenler.includes(a)), tarif.ad);
                    assert.ok(diyet.every(d => tarif.diyet.includes(d)), tarif.ad);
                    secilenler.add(tarif.id);
                }
            }
            assert.equal(secilenler.size, 21);
        }
    }
});
