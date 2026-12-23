const tarifler = [
    // --- brkfast ---
    {
        id: 1,
        ad: "Lor Peynirli Yulaflı Omlet",
        gorsel: "images/tarif-1.png",
        ogun: "kahvalti",
        sure: 12,
        kalori: 340,
        protein: 28,
        alerjenler: ["yumurta", "laktoz"],
        diyet: ["yuksek-protein", "sekersiz"],
        malzemeler: [
            { ad: "yumurta", miktar: 2, birim: "adet" },
            { ad: "lor peyniri", miktar: 60, birim: "gr" },
            { ad: "yulaf ezmesi", miktar: 3, birim: "yemek kaşığı" }
        ],
        yapilis: "Tüm malzemeleri çırpıp yapışmaz tavada kısık ateşte arkalı önlü pişirin."
    },
    {
        id: 2,
        ad: "Chia ve Muzlu Yulaf Kasesi",
        gorsel: "images/tarif-2.png",
        ogun: "kahvalti",
        sure: 10,
        kalori: 310,
        protein: 10,
        alerjenler: [],
        diyet: ["vejetaryen", "sekersiz"],
        malzemeler: [
            { ad: "yulaf ezmesi", miktar: 50, birim: "gr" },
            { ad: "muz", miktar: 1, birim: "adet" },
            { ad: "chia tohumu", miktar: 1, birim: "yemek kaşığı" }
        ],
        yapilis: "Yulafı su ile haşlayıp dilimlenmiş muz ve chia tohumu ile servis edin."
    },
    {
        id: 3,
        ad: "Avokadolu Haşlanmış Yumurta Tabağı",
        gorsel: "images/tarif-3.png",
        ogun: "kahvalti",
        sure: 10,
        kalori: 360,
        protein: 16,
        alerjenler: ["yumurta"],
        diyet: ["yuksek-protein", "sekersiz", "ketojenik", "vejetaryen"],
        malzemeler: [
            { ad: "yumurta", miktar: 2, birim: "adet" },
            { ad: "avokado", miktar: 0.5, birim: "adet" },
            { ad: "domates", miktar: 1, birim: "adet" }
        ],
        yapilis: "Yumurtaları 8 dakika haşlayıp avokado ve domates dilimleriyle tabağa alın."
    },
    {
        id: 4,
        ad: "Zeytinli ve Domatesli Tost",
        gorsel: "images/tarif-4.png",
        ogun: "kahvalti",
        sure: 8,
        kalori: 330,
        protein: 12,
        alerjenler: ["gluten", "laktoz"],
        diyet: ["vejetaryen", "sekersiz"],
        malzemeler: [
            { ad: "tam buğday ekmeği", miktar: 2, birim: "dilim" },
            { ad: "kaşar peyniri", miktar: 40, birim: "gr" },
            { ad: "domates", miktar: 1, birim: "adet" }
        ],
        yapilis: "Ekmek arasına peynir ve domates koyup tost makinesinde kızartın."
    },

    // --- öğle ---
    {
        id: 5,
        ad: "Izgara Tavuklu Yeşil Salata",
        gorsel: "images/tarif-5.png",
        ogun: "ogle",
        sure: 18,
        kalori: 390,
        protein: 38,
        alerjenler: [],
        diyet: ["yuksek-protein", "sekersiz", "ketojenik"],
        malzemeler: [
            { ad: "tavuk göğsü", miktar: 180, birim: "gr" },
            { ad: "marul", miktar: 100, birim: "gr" },
            { ad: "zeytinyağı", miktar: 1, birim: "yemek kaşığı" }
        ],
        yapilis: "Tavuğu tavada pişirip doğranmış marul ve zeytinyağı ile karıştırın."
    },
    {
        id: 6,
        ad: "Kırmızı Mercimek Çorbası ve Salata",
        gorsel: "images/tarif-6.png",
        ogun: "ogle",
        sure: 25,
        kalori: 320,
        protein: 16,
        alerjenler: [],
        diyet: ["vejetaryen", "sekersiz"],
        malzemeler: [
            { ad: "kırmızı mercimek", miktar: 80, birim: "gr" },
            { ad: "soğan", miktar: 1, birim: "adet" },
            { ad: "zeytinyağı", miktar: 1, birim: "yemek kaşığı" }
        ],
        yapilis: "Soğan ve mercimeği suyla haşlayıp blenderdan geçirin."
    },
    {
        id: 7,
        ad: "Cevizli ve Peynirli Kinoa Salatası",
        gorsel: "images/tarif-7.png",
        ogun: "ogle",
        sure: 15,
        kalori: 420,
        protein: 18,
        alerjenler: ["kuruyemis", "laktoz"],
        diyet: ["vejetaryen", "sekersiz"],
        malzemeler: [
            { ad: "kinoa", miktar: 70, birim: "gr" },
            { ad: "beyaz peynir", miktar: 50, birim: "gr" },
            { ad: "ceviz", miktar: 20, birim: "gr" }
        ],
        yapilis: "Haşlanmış kinoayı peynir ve ceviz ile harmanlayıp soğuk servis edin."
    },
    {
        id: 8,
        ad: "Ton Balıklı Tam Buğday Makarna",
        gorsel: "images/tarif-8.png",
        ogun: "ogle",
        sure: 15,
        kalori: 460,
        protein: 32,
        alerjenler: ["gluten"],
        diyet: ["yuksek-protein", "sekersiz"],
        malzemeler: [
            { ad: "tam buğday makarna", miktar: 80, birim: "gr" },
            { ad: "ton balığı", miktar: 100, birim: "gr" },
            { ad: "mısır", miktar: 2, birim: "yemek kaşığı" }
        ],
        yapilis: "Makarnayı haşlayıp süzün, ton balığı ve mısırla karıştırın."
    },

    // --- akşam ksımı  ---
    {
        id: 9,
        ad: "Baharatlı Tavuk ve Kabak Sote",
        gorsel: "images/tarif-9.png",
        ogun: "aksam",
        sure: 20,
        kalori: 410,
        protein: 42,
        alerjenler: [],
        diyet: ["yuksek-protein", "sekersiz", "ketojenik"],
        malzemeler: [
            { ad: "tavuk göğsü", miktar: 200, birim: "gr" },
            { ad: "kabak", miktar: 1, birim: "adet" },
            { ad: "zeytinyağı", miktar: 1, birim: "yemek kaşığı" }
        ],
        yapilis: "Küp doğranmış tavuk ve kabakları baharatlayıp tavada 15 dakika soteleyin."
    },
    {
        id: 10,
        ad: "Zeytinyağlı Kabak ve Havuç Sote",
        gorsel: "images/tarif-10.png",
        ogun: "aksam",
        sure: 20,
        kalori: 260,
        protein: 6,
        alerjenler: [],
        diyet: ["vejetaryen", "sekersiz", "ketojenik"],
        malzemeler: [
            { ad: "kabak", miktar: 2, birim: "adet" },
            { ad: "havuç", miktar: 1, birim: "adet" },
            { ad: "zeytinyağı", miktar: 2, birim: "yemek kaşığı" }
        ],
        yapilis: "Sebzeleri jülyen doğrayıp zeytinyağında yumuşayana kadar pişirin."
    },
    {
        id: 11,
        ad: "Fırında Somon ve Brokoli",
        gorsel: "images/tarif-11.png",
        ogun: "aksam",
        sure: 25,
        kalori: 450,
        protein: 36,
        alerjenler: [],
        diyet: ["yuksek-protein", "sekersiz", "ketojenik"],
        malzemeler: [
            { ad: "somon", miktar: 180, birim: "gr" },
            { ad: "brokoli", miktar: 150, birim: "gr" },
            { ad: "zeytinyağı", miktar: 1, birim: "yemek kaşığı" }
        ],
        yapilis: "Somon ve brokoliyi yağlı kağıt üzerinde 190°C fırında 20 dakika pişirin."
    },
    {
        id: 12,
        ad: "Yoğurtlu Sebzeli Bulgur Pilavı",
        gorsel: "images/tarif-12.png",
        ogun: "aksam",
        sure: 22,
        kalori: 380,
        protein: 14,
        alerjenler: ["gluten", "laktoz"],
        diyet: ["vejetaryen", "sekersiz"],
        malzemeler: [
            { ad: "bulgur", miktar: 80, birim: "gr" },
            { ad: "domates", miktar: 1, birim: "adet" },
            { ad: "yoğurt", miktar: 100, birim: "gr" }
        ],
        yapilis: "Domatesli bulgur pilavını demleyip yanında yoğurtla servis edin."
    }
];