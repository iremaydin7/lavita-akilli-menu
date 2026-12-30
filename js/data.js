const tarifler = [
    // --- kahvaltı ---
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
    // --- akşam ---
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
    },
    {
        id: 13,
        ad: "Mantarlı ve Kaşarlı Omlet",
        gorsel: "images/tarif-13.png",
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
        gorsel: "images/tarif-14.png",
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
        gorsel: "images/tarif-15.png",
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
        gorsel: "images/tarif-16.png",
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
        gorsel: "images/tarif-18.png",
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
        gorsel: "images/tarif-19.png",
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
        gorsel: "images/tarif-20.png",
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
        gorsel: "images/tarif-21.png",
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
        gorsel: "images/tarif-22.png",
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
        gorsel: "images/yemek1.jpg",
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
        gorsel: "images/yemek2.jpg",
        ogun: "kahvalti",
        sure: 20,
        kalori: 380,
        protein: 18,
        alerjenler: ["gluten", "laktoz", "yumurta"],
        diyet: ["vejetaryen", "sekersiz"],
        malzemeler: [
            { ad: "krep hamuru", miktar: 2, birim: "adet" },
            { ad: "ıspanak", miktar: 120, birim: "gr" },
            { ad: "kaşar peyniri", miktar: 50, birim: "gr" },
            { ad: "çeri domates", miktar: 4, birim: "adet" }
        ],
        yapilis: "Sotelenmiş ıspanak ve eriyen peynir harcını kreplerin içine sarıp çeri domates ve frenk soğanı ile servis edin."
    },
    {
        id: 25,
        ad: "Kuşkonmazlı Izgara Tavuk Göğsü",
        gorsel: "images/yemek3.jpg",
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
        gorsel: "images/yemek4.jpg",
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
        gorsel: "images/yemek5.jpg",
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
        gorsel: "images/yemek6.jpg",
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
        yapilis: "Haşlanan makarnayı pesto sosla harmanlayın, üzerine dilimlenmiş ızgara tavuk, çeri domates, fesleğen ve rendelenmiş peynir ekleyin."
    }
];