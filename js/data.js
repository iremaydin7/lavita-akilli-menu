const tarifler = [
    // --- kahvaltı ---
    {
        id: 1,
        ad: "Lor Peynirli Yulaflı Omlet",
        gorsel: "images/tarif-1.webp",
        ogun: "kahvalti",
        sure: 12,
        kalori: 340,
        protein: 28,
        alerjenler: ["yumurta", "laktoz", "gluten"],
        diyet: ["yuksek-protein", "sekersiz", "vejetaryen"],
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
        gorsel: "images/tarif-2.webp",
        ogun: "kahvalti",
        sure: 10,
        kalori: 310,
        protein: 10,
        alerjenler: ["gluten"],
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
        gorsel: "images/tarif-3.webp",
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
        ad: "Kaşarlı ve Domatesli Tost",
        gorsel: "images/tarif-4.webp",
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
        gorsel: "images/tarif-5.webp",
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
        ad: "Kırmızı Mercimek Çorbası",
        gorsel: "images/tarif-6.webp",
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
        gorsel: "images/tarif-7.webp",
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
        gorsel: "images/tarif-8.webp",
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
    // --- akşam ---
    {
        id: 9,
        ad: "Baharatlı Tavuk ve Kabak Sote",
        gorsel: "images/tarif-9.webp",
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
        gorsel: "images/tarif-10.webp",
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
        gorsel: "images/tarif-11.webp",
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
        gorsel: "images/tarif-12.webp",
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
    },
    {
        id: 13,
        ad: "Mantarlı ve Kaşarlı Omlet",
        gorsel: "images/tarif-13.webp",
        ogun: "kahvalti",
        sure: 12,
        kalori: 350,
        protein: 24,
        alerjenler: ["yumurta", "laktoz"],
        diyet: ["yuksek-protein", "sekersiz", "ketojenik", "vejetaryen"],
        malzemeler: [
            { ad: "yumurta", miktar: 2, birim: "adet" },
            { ad: "mantar", miktar: 80, birim: "gr" },
            { ad: "kaşar peyniri", miktar: 35, birim: "gr" },
            { ad: "maydanoz", miktar: 1, birim: "tutam" }
        ],
        yapilis: "Dilimlenmiş mantarları tavada soteleyin, çırpılmış yumurta ve kaşar peynirini ekleyip katlayarak pişirin."
    },
    {
        id: 14,
        ad: "Fıstık Ezmeli ve Muzlu Chia Puding",
        gorsel: "images/tarif-14.webp",
        ogun: "kahvalti",
        sure: 10,
        kalori: 340,
        protein: 11,
        alerjenler: ["kuruyemis", "laktoz"],
        diyet: ["vejetaryen", "sekersiz"],
        malzemeler: [
            { ad: "chia tohumu", miktar: 2, birim: "yemek kaşığı" },
            { ad: "süt", miktar: 200, birim: "ml" },
            { ad: "muz", miktar: 1, birim: "adet" },
            { ad: "fıstık ezmesi", miktar: 1, birim: "tatlı kaşığı" }
        ],
        yapilis: "Chia tohumunu sütle karıştırıp kıvam alana kadar bekletin, dilimlenmiş muz ve fıstık ezmesi ile servis edin."
    },
    {
        id: 15,
        ad: "Çilekli ve Yulaflı Yoğurt Kasesi",
        gorsel: "images/tarif-15.webp",
        ogun: "kahvalti",
        sure: 5,
        kalori: 290,
        protein: 14,
        alerjenler: ["laktoz", "gluten"],
        diyet: ["vejetaryen"],
        malzemeler: [
            { ad: "yoğurt", miktar: 180, birim: "gr" },
            { ad: "yulaf ezmesi", miktar: 40, birim: "gr" },
            { ad: "çilek", miktar: 5, birim: "adet" },
            { ad: "bal", miktar: 1, birim: "tatlı kaşığı" }
        ],
        yapilis: "Kaseye yoğurt ve yulaf ezmesini alın, üzerine dilimlenmiş çilek ve bal ekleyerek servis edin."
    },
    {
        id: 16,
        ad: "Yeşil Biberli ve Beyaz Peynirli Omlet",
        gorsel: "images/tarif-16.webp",
        ogun: "kahvalti",
        sure: 10,
        kalori: 320,
        protein: 22,
        alerjenler: ["yumurta", "laktoz"],
        diyet: ["yuksek-protein", "sekersiz", "ketojenik", "vejetaryen"],
        malzemeler: [
            { ad: "yumurta", miktar: 2, birim: "adet" },
            { ad: "beyaz peynir", miktar: 50, birim: "gr" },
            { ad: "yeşil biber", miktar: 1, birim: "adet" },
            { ad: "dereotu", miktar: 1, birim: "tutam" }
        ],
        yapilis: "Doğranmış yeşil biberleri hafifçe soteleyin, çırpılmış yumurta ve ufalanmış beyaz peynirle pişirip dereotu serpin."
    },
    {
        id: 18,
        ad: "Nohutlu ve Çeri Domatesli Roka Salatası",
        gorsel: "images/tarif-18.webp",
        ogun: "ogle",
        sure: 12,
        kalori: 310,
        protein: 14,
        alerjenler: [],
        diyet: ["vejetaryen", "sekersiz"],
        malzemeler: [
            { ad: "haşlanmış nohut", miktar: 120, birim: "gr" },
            { ad: "roka", miktar: 80, birim: "gr" },
            { ad: "çeri domates", miktar: 6, birim: "adet" },
            { ad: "zeytinyağı", miktar: 1, birim: "yemek kaşığı" }
        ],
        yapilis: "Yıkanmış roka yapraklarını haşlanmış nohut, ikiye bölünmüş çeri domates ve zeytinyağı ile harmanlayın."
    },
    {
        id: 19,
        ad: "Izgara Köfte ve Sebze Garnitür",
        gorsel: "images/tarif-19.webp",
        ogun: "aksam",
        sure: 25,
        kalori: 470,
        protein: 34,
        alerjenler: [],
        diyet: ["yuksek-protein", "sekersiz"],
        malzemeler: [
            { ad: "dana kıyma", miktar: 180, birim: "gr" },
            { ad: "havuç", miktar: 1, birim: "adet" },
            { ad: "patates", miktar: 1, birim: "adet" },
            { ad: "bezelye", miktar: 60, birim: "gr" }
        ],
        yapilis: "Köfteleri ızgarada pişirin, haşlanmış havuç, patates ve bezelye garnitür ile sıcak servis edin."
    },
    {
        id: 20,
        ad: "Fırında Limonlu Levrek ve Patates",
        gorsel: "images/tarif-20.webp",
        ogun: "aksam",
        sure: 30,
        kalori: 430,
        protein: 38,
        alerjenler: [],
        diyet: ["yuksek-protein", "sekersiz"],
        malzemeler: [
            { ad: "levrek", miktar: 200, birim: "gr" },
            { ad: "patates", miktar: 1, birim: "adet" },
            { ad: "limon", miktar: 0.5, birim: "adet" },
            { ad: "zeytinyağı", miktar: 1, birim: "yemek kaşığı" }
        ],
        yapilis: "Levrek ve dilimlenmiş patatesleri limon dilimleri ve zeytinyağı ile 190°C fırında 25 dakika pişirin."
    },
    {
        id: 21,
        ad: "Mercimek Köftesi ve Yeşillik Tabağı",
        gorsel: "images/tarif-21.webp",
        ogun: "ogle",
        sure: 25,
        kalori: 350,
        protein: 16,
        alerjenler: ["gluten"],
        diyet: ["vejetaryen", "sekersiz"],
        malzemeler: [
            { ad: "kırmızı mercimek", miktar: 100, birim: "gr" },
            { ad: "bulgur", miktar: 60, birim: "gr" },
            { ad: "marul", miktar: 80, birim: "gr" },
            { ad: "limon", miktar: 0.5, birim: "adet" }
        ],
        yapilis: "Haşlanan mercimeği bulgurla demleyip yoğurun, şekil verip marul yaprakları ve limonla servis edin."
    },
    {
        id: 22,
        ad: "Kıymalı Kabak Sandal",
        gorsel: "images/tarif-22.webp",
        ogun: "aksam",
        sure: 30,
        kalori: 380,
        protein: 28,
        alerjenler: [],
        diyet: ["yuksek-protein", "sekersiz", "ketojenik"],
        malzemeler: [
            { ad: "kabak", miktar: 2, birim: "adet" },
            { ad: "dana kıyma", miktar: 150, birim: "gr" },
            { ad: "domates", miktar: 1, birim: "adet" },
            { ad: "zeytinyağı", miktar: 1, birim: "yemek kaşığı" }
        ],
        yapilis: "İçleri oyulmuş kabakları domatesli kıymalı harç ile doldurup 185°C fırında 25 dakika pişirin."
    },
    // --- ek tarifler footer ---
    {
        id: 23,
        ad: "Izgara Köfte, Pilav ve Köz Biber",
        gorsel: "images/yemek1.webp",
        ogun: "aksam",
        sure: 25,
        kalori: 520,
        protein: 32,
        alerjenler: [],
        diyet: ["yuksek-protein", "sekersiz"],
        malzemeler: [
            { ad: "dana kıyma", miktar: 180, birim: "gr" },
            { ad: "pirinç", miktar: 80, birim: "gr" },
            { ad: "yeşil ve kırmızı biber", miktar: 2, birim: "adet" },
            { ad: "çeri domates", miktar: 4, birim: "adet" }
        ],
        yapilis: "Köfteleri ızgarada pişirin, pirinç pilavı ve közlenmiş biberlerle birlikte sıcak servis edin."
    },
    {
        id: 24,
        ad: "Ispanaklı ve Peynirli Krep",
        gorsel: "images/yemek2.webp",
        ogun: "kahvalti",
        sure: 20,
        kalori: 380,
        protein: 18,
        alerjenler: ["gluten", "laktoz", "yumurta"],
        diyet: ["vejetaryen", "sekersiz"],
        malzemeler: [
            { ad: "tam buğdaylı krep hamuru", miktar: 2, birim: "adet" },
            { ad: "ıspanak", miktar: 120, birim: "gr" },
            { ad: "kaşar peyniri", miktar: 50, birim: "gr" },
            { ad: "çeri domates", miktar: 4, birim: "adet" }
        ],
        yapilis: "Sotelenmiş ıspanak ve eriyen peynir harcını kreplerin içine sarıp çeri domates ile servis edin."
    },
    {
        id: 25,
        ad: "Kuşkonmazlı Izgara Tavuk Göğsü",
        gorsel: "images/yemek3.webp",
        ogun: "ogle",
        sure: 20,
        kalori: 410,
        protein: 40,
        alerjenler: [],
        diyet: ["yuksek-protein", "sekersiz", "ketojenik"],
        malzemeler: [
            { ad: "tavuk göğsü", miktar: 200, birim: "gr" },
            { ad: "kuşkonmaz", miktar: 120, birim: "gr" },
            { ad: "çeri domates", miktar: 5, birim: "adet" },
            { ad: "zeytinyağı", miktar: 1, birim: "yemek kaşığı" }
        ],
        yapilis: "Baharatlı tavuk göğsünü ızgarada pişirip dilimleyin, zeytinyağında sotelediğiniz kuşkonmaz ve köz domateslerle tabağa alın."
    },
    {
        id: 26,
        ad: "Zeytinyağlı Enginar Kalbi",
        gorsel: "images/yemek4.webp",
        ogun: "ogle",
        sure: 30,
        kalori: 240,
        protein: 5,
        alerjenler: [],
        diyet: ["vejetaryen", "sekersiz", "ketojenik"],
        malzemeler: [
            { ad: "enginar kalbi", miktar: 4, birim: "adet" },
            { ad: "bezelye ve havuç garnitür", miktar: 100, birim: "gr" },
            { ad: "zeytinyağı", miktar: 2, birim: "yemek kaşığı" },
            { ad: "dereotu ve limon", miktar: 1, birim: "porsiyon" }
        ],
        yapilis: "Enginar kalplerini garnitür ve zeytinyağı ile yumuşayana kadar pişirin, taze dereotu ve limon dilimiyle servis edin."
    },
    {
        id: 27,
        ad: "Orman Meyveli ve Granolalı Yoğurt Kasesi",
        gorsel: "images/yemek5.webp",
        ogun: "kahvalti",
        sure: 5,
        kalori: 310,
        protein: 14,
        alerjenler: ["gluten", "laktoz"],
        diyet: ["vejetaryen"],
        malzemeler: [
            { ad: "süzme yoğurt", miktar: 180, birim: "gr" },
            { ad: "granola", miktar: 45, birim: "gr" },
            { ad: "çilek", miktar: 4, birim: "adet" },
            { ad: "yaban mersini ve bal", miktar: 1, birim: "porsiyon" }
        ],
        yapilis: "Kaseye süzme yoğurt ve granolayı alın, üzerini taze çilek, yaban mersini ve hafif bal gezdirerek süsleyin."
    },
    {
        id: 28,
        ad: "Pesto Soslu Tavuklu Penne Makarna",
        gorsel: "images/yemek6.webp",
        ogun: "aksam",
        sure: 22,
        kalori: 490,
        protein: 34,
        alerjenler: ["gluten", "laktoz", "kuruyemis"],
        diyet: ["yuksek-protein", "sekersiz"],
        malzemeler: [
            { ad: "penne makarna", miktar: 90, birim: "gr" },
            { ad: "tavuk göğsü", miktar: 150, birim: "gr" },
            { ad: "pesto sos", miktar: 2, birim: "yemek kaşığı" },
            { ad: "çeri domates ve parmesan", miktar: 1, birim: "porsiyon" }
        ],
        yapilis: "Haşlanan makarnayı pesto sosla harmanlayın, üzerine dilimlenmiş ızgara tavuk, çeri domates, rendelenmiş peynir ekleyin."
    }
];

// Her öğün için yedi ek tarif
function ekTarif(id, ogun, ad, sure, kalori, protein, malzemeler, yapilis) {
    return {
        id, ogun, ad, sure, kalori, protein, malzemeler, yapilis,
        gorsel: `images/tarif-${id}.webp`,
        alerjenler: ["soya"],
        diyet: ["vejetaryen", "sekersiz", "yuksek-protein", "ketojenik"],
        ek: true
    };
}

tarifler.push(
    // Kahvaltı
    ekTarif(29, "kahvalti", "Biberli Tofu Kavurması", 12, 335, 30, [
        { ad: "tofu", miktar: 180, birim: "gr" },
        { ad: "kapya biber", miktar: 45, birim: "gr" },
        { ad: "çeri domates", miktar: 4, birim: "adet" },
        { ad: "zerdeçal", miktar: 1, birim: "çay kaşığı" },
        { ad: "maydanoz", miktar: 1, birim: "tutam" },
        { ad: "zeytinyağı", miktar: 1, birim: "tatlı kaşığı" }
    ], "Biberi yağda çevirin. Ufalanmış tofu ve zerdeçalı ekleyip 5 dakika pişirin. Domates ve maydanozla servis edin."),
    ekTarif(30, "kahvalti", "Ahududulu Chia Kasesi", 35, 365, 26, [
        { ad: "şekersiz yüksek proteinli soya yoğurdu", miktar: 250, birim: "gr" },
        { ad: "chia tohumu", miktar: 20, birim: "gr" },
        { ad: "ahududu", miktar: 25, birim: "gr" },
        { ad: "kabak çekirdeği içi", miktar: 20, birim: "gr" }
    ], "Chia tohumlarını soya yoğurduna karıştırın. Buzdolabında 30 dakika bekletip ahududu ve kabak çekirdeğini ekleyin."),
    ekTarif(31, "kahvalti", "Tofu Dolgulu Avokado", 10, 395, 27, [
        { ad: "tofu", miktar: 170, birim: "gr" },
        { ad: "avokado", miktar: 0.5, birim: "adet" },
        { ad: "çeri domates", miktar: 3, birim: "adet" },
        { ad: "dereotu", miktar: 1, birim: "tutam" },
        { ad: "limon", miktar: 0.25, birim: "adet" }
    ], "Tofuyu ufalayıp tavada ısıtın. Domates, dereotu ve limon suyu ekleyin. Avokadonun üzerine paylaştırın."),
    ekTarif(32, "kahvalti", "Izgara Tempeh ve Zeytin Tabağı", 15, 350, 27, [
        { ad: "glutensiz sade soya tempehi", miktar: 130, birim: "gr" },
        { ad: "salatalık", miktar: 80, birim: "gr" },
        { ad: "siyah zeytin", miktar: 5, birim: "adet" },
        { ad: "maydanoz", miktar: 1, birim: "tutam" },
        { ad: "zeytinyağı", miktar: 1, birim: "tatlı kaşığı" }
    ], "Tempehi ince dilimleyin ve yağlı tavada iki yüzünü iyice pişirin. Salatalık, zeytin ve maydanoz ekleyin."),
    ekTarif(33, "kahvalti", "Ispanaklı Mantar Dolması", 25, 345, 32, [
        { ad: "iri mantar", miktar: 3, birim: "adet" },
        { ad: "tofu", miktar: 160, birim: "gr" },
        { ad: "ıspanak", miktar: 60, birim: "gr" },
        { ad: "maydanoz", miktar: 1, birim: "tutam" },
        { ad: "zeytinyağı", miktar: 1, birim: "tatlı kaşığı" }
    ], "Mantar saplarını kıyıp ıspanakla yağda soteleyin. Tofu ve maydanozla karıştırıp mantarlara doldurun. 190 °C fırında 15 dakika pişirin."),
    ekTarif(34, "kahvalti", "Çilekli Kakaolu Tofu Kreması", 15, 305, 28, [
        { ad: "tofu", miktar: 180, birim: "gr" },
        { ad: "şekersiz kakao", miktar: 10, birim: "gr" },
        { ad: "çilek", miktar: 3, birim: "adet" },
        { ad: "şekersiz soya içeceği", miktar: 40, birim: "ml" }
    ], "Tofuyu kakao ve soya içeceğiyle pürüzsüz olana kadar çekin. Soğutup çilek dilimleriyle servis edin."),
    ekTarif(35, "kahvalti", "Dereotlu Kabak Mücveri", 25, 370, 29, [
        { ad: "kabak", miktar: 130, birim: "gr" },
        { ad: "tofu", miktar: 150, birim: "gr" },
        { ad: "öğütülmüş keten tohumu", miktar: 15, birim: "gr" },
        { ad: "dereotu", miktar: 1, birim: "tutam" },
        { ad: "zeytinyağı", miktar: 1, birim: "tatlı kaşığı" },
        { ad: "limon", miktar: 0.25, birim: "adet" }
    ], "Rendelenmiş kabağın suyunu sıkın. Ezilmiş tofu, keten tohumu ve dereotuyla yoğurup 5 dakika bekletin. Üç parçaya ayırıp yağlı tavada iki yüzünü pişirin. Limonla sunun."),
    // Öğle
    ekTarif(36, "ogle", "Avokadolu Edamame Salatası", 15, 420, 26, [
        { ad: "ayıklanmış edamame", miktar: 160, birim: "gr" },
        { ad: "salatalık", miktar: 70, birim: "gr" },
        { ad: "avokado", miktar: 0.5, birim: "adet" },
        { ad: "kabak çekirdeği içi", miktar: 15, birim: "gr" },
        { ad: "limon", miktar: 0.25, birim: "adet" }
    ], "Edamameyi paket talimatına göre haşlayıp süzün. Küp doğranmış salatalık ve avokadoyla karıştırın. Limon suyu ve kabak çekirdeği ekleyin."),
    ekTarif(37, "ogle", "Tofulu Marul Kayıkları", 15, 325, 30, [
        { ad: "tofu", miktar: 180, birim: "gr" },
        { ad: "marul", miktar: 70, birim: "gr" },
        { ad: "kapya biber", miktar: 40, birim: "gr" },
        { ad: "maydanoz", miktar: 1, birim: "tutam" },
        { ad: "zeytinyağı", miktar: 1, birim: "tatlı kaşığı" }
    ], "Biberleri küçük doğrayıp yağda soteleyin. Tofuyu ufalayıp ekleyin ve hafif kızartın. Marul yapraklarına paylaştırıp maydanoz serpin."),
    ekTarif(38, "ogle", "Rokalı Tempeh Salatası", 18, 350, 28, [
        { ad: "glutensiz sade soya tempehi", miktar: 130, birim: "gr" },
        { ad: "roka", miktar: 60, birim: "gr" },
        { ad: "çeri domates", miktar: 4, birim: "adet" },
        { ad: "limon", miktar: 0.25, birim: "adet" },
        { ad: "zeytinyağı", miktar: 1, birim: "tatlı kaşığı" }
    ], "Tempehi şeritler halinde kesip yağlı tavada iyice pişirin. Roka ve domatesin üzerine dizip limon suyu gezdirin."),
    ekTarif(39, "ogle", "Fesleğenli Kabak Spagetti", 18, 385, 30, [
        { ad: "kabak", miktar: 180, birim: "gr" },
        { ad: "tofu", miktar: 170, birim: "gr" },
        { ad: "taze fesleğen", miktar: 15, birim: "gr" },
        { ad: "zeytinyağı", miktar: 1, birim: "yemek kaşığı" },
        { ad: "sarımsak", miktar: 1, birim: "diş" }
    ], "Fesleğeni yağ ve sarımsakla ezin. Küp tofuyu kızartın. İnce şerit kabakları 2 dakika çevirip sos ve tofuyla karıştırın."),
    ekTarif(40, "ogle", "Tofulu Kırmızı Biber Dolması", 30, 345, 30, [
        { ad: "kapya biber", miktar: 1, birim: "adet" },
        { ad: "tofu", miktar: 180, birim: "gr" },
        { ad: "ıspanak", miktar: 75, birim: "gr" },
        { ad: "zeytinyağı", miktar: 1, birim: "tatlı kaşığı" }
    ], "Biberi uzunlamasına ikiye bölün. Ispanağı yağda çevirip ufalanmış tofuyla karıştırın. Biberlere doldurup 190 °C fırında 20 dakika pişirin."),
    ekTarif(41, "ogle", "Kabak Çekirdekli Brokoli Çorbası", 20, 340, 31, [
        { ad: "brokoli", miktar: 150, birim: "gr" },
        { ad: "tofu", miktar: 150, birim: "gr" },
        { ad: "su", miktar: 250, birim: "ml" },
        { ad: "kabak çekirdeği içi", miktar: 15, birim: "gr" },
        { ad: "zeytinyağı", miktar: 1, birim: "tatlı kaşığı" }
    ], "Brokoliyi suda yumuşatın. Tofuyu ekleyip 5 dakika daha pişirin. Pürüzsüz olana kadar çekip yağ ve kabak çekirdeği ekleyin."),
    ekTarif(42, "ogle", "Mor Lahanalı Edamame Salatası", 15, 390, 27, [
        { ad: "ayıklanmış edamame", miktar: 170, birim: "gr" },
        { ad: "mor lahana", miktar: 60, birim: "gr" },
        { ad: "salatalık", miktar: 60, birim: "gr" },
        { ad: "kabak çekirdeği içi", miktar: 20, birim: "gr" },
        { ad: "zeytinyağı", miktar: 1, birim: "tatlı kaşığı" }
    ], "Edamameyi haşlayıp süzün. İnce kıyılmış lahana ve salatalıkla harmanlayın. Kabak çekirdeği ve yağ ekleyin."),
    // Akşam
    ekTarif(43, "aksam", "Sebzeli Tofu Şiş", 25, 395, 34, [
        { ad: "tofu", miktar: 200, birim: "gr" },
        { ad: "kabak", miktar: 80, birim: "gr" },
        { ad: "kapya biber", miktar: 40, birim: "gr" },
        { ad: "mantar", miktar: 60, birim: "gr" },
        { ad: "zeytinyağı", miktar: 1, birim: "yemek kaşığı" }
    ], "Tofuyu ve sebzeleri benzer boylarda kesin. Sırayla şişlere dizin. Yağ sürüp 200 °C fırında çevirerek 20 dakika pişirin."),
    ekTarif(44, "aksam", "Tempehli Karnıyarık", 35, 395, 29, [
        { ad: "patlıcan", miktar: 150, birim: "gr" },
        { ad: "glutensiz sade soya tempehi", miktar: 130, birim: "gr" },
        { ad: "çeri domates", miktar: 3, birim: "adet" },
        { ad: "maydanoz", miktar: 1, birim: "tutam" },
        { ad: "zeytinyağı", miktar: 1, birim: "yemek kaşığı" }
    ], "Patlıcanı ikiye kesip yağlayın. 200 °C fırında yumuşatın. Tempehi ufalayıp domatesle iyice kavurun. Patlıcanlara doldurup maydanoz serpin."),
    ekTarif(45, "aksam", "Körili Karnabahar ve Tofu", 25, 405, 32, [
        { ad: "karnabahar", miktar: 130, birim: "gr" },
        { ad: "tofu", miktar: 180, birim: "gr" },
        { ad: "ıspanak", miktar: 50, birim: "gr" },
        { ad: "köri", miktar: 1, birim: "çay kaşığı" },
        { ad: "şekersiz soya kreması", miktar: 60, birim: "ml" },
        { ad: "zeytinyağı", miktar: 1, birim: "tatlı kaşığı" }
    ], "Karnabaharı buharda yumuşatın. Tofuyu yağda kızartın. Sebzeleri, köriyi ve soya kremasını ekleyip kısık ateşte 5 dakika pişirin."),
    ekTarif(46, "aksam", "Brokolili Tempeh Sote", 20, 380, 31, [
        { ad: "glutensiz sade soya tempehi", miktar: 130, birim: "gr" },
        { ad: "brokoli", miktar: 100, birim: "gr" },
        { ad: "mantar", miktar: 80, birim: "gr" },
        { ad: "zeytinyağı", miktar: 1, birim: "tatlı kaşığı" }
    ], "Brokoliyi buharda yumuşatın. Dilimlenmiş tempehi yağda iyice pişirin. Mantarları ekleyip soteleyin ve brokoliyle birleştirin."),
    ekTarif(47, "aksam", "Kuşkonmazlı Izgara Tofu", 20, 395, 34, [
        { ad: "tofu", miktar: 200, birim: "gr" },
        { ad: "kuşkonmaz", miktar: 120, birim: "gr" },
        { ad: "limon", miktar: 0.25, birim: "adet" },
        { ad: "kekik", miktar: 1, birim: "çay kaşığı" },
        { ad: "zeytinyağı", miktar: 1, birim: "yemek kaşığı" }
    ], "Kalın tofu dilimlerine kekik ve yağ sürün. Kuşkonmazlarla birlikte ızgarada iki tarafını pişirin. Üzerine limon sıkın."),
    ekTarif(48, "aksam", "Tempehli Lahana Sarması", 40, 400, 30, [
        { ad: "beyaz lahana", miktar: 100, birim: "gr" },
        { ad: "glutensiz sade soya tempehi", miktar: 130, birim: "gr" },
        { ad: "karnabahar", miktar: 80, birim: "gr" },
        { ad: "domates", miktar: 60, birim: "gr" },
        { ad: "zeytinyağı", miktar: 1, birim: "tatlı kaşığı" },
        { ad: "su", miktar: 100, birim: "ml" }
    ], "Lahana yapraklarını haşlayın. Ufalanmış tempehi rendelenmiş karnabaharla yağda kavurun. Yapraklara sarın. Rendelenmiş domates ve su ekleyip kapalı tencerede 20 dakika pişirin."),
    ekTarif(49, "aksam", "Dereotlu Tofu ve Kabak Yemeği", 25, 350, 31, [
        { ad: "kabak", miktar: 150, birim: "gr" },
        { ad: "tofu", miktar: 180, birim: "gr" },
        { ad: "domates", miktar: 60, birim: "gr" },
        { ad: "dereotu", miktar: 1, birim: "tutam" },
        { ad: "zeytinyağı", miktar: 1, birim: "tatlı kaşığı" }
    ], "Tofuyu küp doğrayıp yağda hafif kızartın. Yarım ay doğranmış kabakları ve domatesi ekleyin. Kısık ateşte yumuşatıp dereotuyla servis edin.")
);
