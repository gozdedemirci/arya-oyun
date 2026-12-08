/*
 * ============================================================
 *  OYUNUN TÜM KİŞİSEL İÇERİĞİ BURADA
 *  Kod bilmeden değiştirebilirsin: sadece tırnak içindeki
 *  yazıları değiştir. "ÖRNEK" yazan yerler benim tahminim,
 *  lütfen gerçekleriyle değiştir.
 *
 *  Fotoğraf / çizim / ses eklemek için:
 *   - Arya'nın çizimleri  -> assets/drawings/  (ör. kedi.png)
 *   - Fotoğraflar         -> assets/photos/    (ör. 2023-yaz.jpg)
 *   - Senin sesin         -> assets/voice/ep1.mp3 ... ep10.mp3
 *  Sonra aşağıda ilgili yere dosya adını yaz.
 * ============================================================
 */
(function (root) {
  'use strict';

  var C = {};

  C.title = "Arya ile Gözde Hala'nın Maceraları";
  C.auntName = "Gözde Hala";       // "Gözde Teyze" yapmak istersen burayı değiştir
  C.homeCountry = "Türkiye";        // Arya'nın yaşadığı yer
  C.auntPlace = "Amerika";          // ÖRNEK: Gözde Hala'nın yaşadığı yer
  C.auntFlag = "🇺🇸";               // ÖRNEK
  C.timeDiff = 8;                   // ÖRNEK: Hala, Arya'dan kaç saat geride
  C.useMyVoice = false;             // assets/voice/ içine ep1.mp3 ... ep10.mp3 ekleyince true yap

  /* Avatarlar (avatar oluşturucudaki seçimlerle aynı) */
  C.people = {
    arya:  { name: "Arya", kind: "kid", skin: "buğday", hair: "kahverengi", style: "uzun", eyes: "kahve", outfit: "pembe", type: "elbise", pat: "puantiye", extra: "fiyonk" },
    laren: { name: "Laren", kind: "baby", skin: "buğday", hair: "kahverengi", eyes: "kahve", outfit: "sarı", pat: "çizgili", extra: "bere" },
    hala:  { name: "Gözde Hala", kind: "adult", skin: "buğday", hair: "koyu kahve", style: "dalgalı", eyes: "kahve", outfit: "turkuaz", type: "pantolon", pat: "düz", extra: "gözlük" }
  };

  /*
   * Arya'nın çizimleri. "file" boşsa emoji kullanılır.
   * Örnek: { name: "Kedi", pic: "🐱", file: "kedi.png" }
   */
  C.drawings = [
    { name: "Kedi", pic: "🐱", file: "" },
    { name: "Köpek", pic: "🐶", file: "" },
    { name: "Tavşan", pic: "🐰", file: "" },
    { name: "Panda", pic: "🐼", file: "" },
    { name: "Aslan", pic: "🦁", file: "" },
    { name: "Baykuş", pic: "🦉", file: "" },
    { name: "Kaplumbağa", pic: "🐢", file: "" },
    { name: "Kelebek", pic: "🦋", file: "" },
    { name: "Ahtapot", pic: "🐙", file: "" },
    { name: "Fil", pic: "🐘", file: "" },
    { name: "Penguen", pic: "🐧", file: "" },
    { name: "Tilki", pic: "🦊", file: "" }
  ];

  /* Ortak anılar — "Zaman Makinesi" bölümünde sıraya dizilir. ÖRNEK */
  C.memories = [
    { year: 2018, text: "Arya doğdu! Hala çok mutlu oldu.", pic: "👶", photo: "" },
    { year: 2019, text: "Hala, Arya'yı ilk kez kucağına aldı.", pic: "🤗", photo: "" },
    { year: 2021, text: "Birlikte denize gittik.", pic: "🏖️", photo: "" },
    { year: 2023, text: "Görüntülü konuşmada dans ettik.", pic: "💃", photo: "" },
    { year: 2025, text: "Laren doğdu, Arya abla oldu!", pic: "🍼", photo: "" },
    { year: 2026, text: "Hala bu oyunu Arya için yaptı.", pic: "🎮", photo: "" }
  ];

  /* Birlikte sevdiğiniz tarif. ÖRNEK */
  C.recipe = {
    name: "Hala'nın kurabiyesi",
    pic: "🍪",
    steps: [
      { text: "Ellerini yıka", pic: "🧼" },
      { text: "Unu kaba koy", pic: "🌾" },
      { text: "Tereyağı ve şekeri ekle", pic: "🧈" },
      { text: "Yumurtayı kır", pic: "🥚" },
      { text: "Hamuru yoğur", pic: "👐" },
      { text: "Şekil ver", pic: "⭐" },
      { text: "Fırına koy", pic: "🔥" },
      { text: "Afiyetle ye!", pic: "🍪" }
    ]
  };

  /* Son bölümde Hala'nın mektubu. Kendi sözlerinle yaz! */
  C.letter = [
    "Sevgili Arya,",
    "Uzakta olsam da seni her gün düşünüyorum.",
    "Bu oyunu senin için, kalbimle yaptım.",
    "Bir sonraki maceramızda görüşmek üzere!",
    "Seni çok seviyorum. — Gözde Hala"
  ];

  /* ---------------- SORU BANKALARI ----------------
     q: soru, a: doğru cevap, wrong: yanlış cevaplar,
     any: true ise her cevap doğru sayılır (fikir soruları) */
  C.banks = {
    hala: [ // ÖRNEK — lütfen gerçek bilgilerle değiştir
      { q: "Gözde Hala'nın en sevdiği renk hangisi?", a: "Mor 💜", wrong: ["Yeşil 💚", "Turuncu 🧡"] },
      { q: "Gözde Hala'nın en sevdiği yemek hangisi?", a: "Mantı 🥟", wrong: ["Pizza 🍕", "Hamburger 🍔"] },
      { q: "Gözde Hala hangi ülkede yaşıyor?", a: "Amerika 🇺🇸", wrong: ["Japonya 🇯🇵", "Brezilya 🇧🇷"] },
      { q: "Gözde Hala'nın en sevdiği hayvan hangisi?", a: "Kedi 🐱", wrong: ["Yılan 🐍", "Örümcek 🕷️"] },
      { q: "Gözde Hala ne iş yapıyor?", a: "Bilgisayarlarla çalışıyor 💻", wrong: ["Pilot ✈️", "Aşçı 👩‍🍳"] },
      { q: "Gözde Hala hangi mevsimi çok seviyor?", a: "Yaz ☀️", wrong: ["Kış ❄️", "Sonbahar 🍂"] },
      { q: "Gözde Hala sabahları ne içer?", a: "Çay 🍵", wrong: ["Süt 🥛", "Limonata 🍋"] },
      { q: "Gözde Hala'nın en sevdiği meyve hangisi?", a: "Çilek 🍓", wrong: ["Muz 🍌", "Ananas 🍍"] },
      { q: "Gözde Hala'nın yeğenleri kimler?", a: "Arya ve Laren 👧👶", wrong: ["Ali ve Ayşe", "Can ve Ece"] },
      { q: "Gözde Hala en çok neyi özlüyor?", a: "Arya'ya sarılmayı 🤗", wrong: ["Televizyonu 📺", "Otobüsü 🚌"] }
    ],
    aile: [
      { q: "Laren kaç aylık?", a: "6 aylık", wrong: ["6 yaşında", "2 yaşında"] },
      { q: "Arya, Laren'in nesi olur?", a: "Ablası 👧", wrong: ["Teyzesi", "Annesi"] },
      { q: "Gözde Hala, Arya'nın babasının nesi olur?", a: "Kız kardeşi", wrong: ["Annesi", "Kuzeni"] },
      { q: "Arya kaç yaşında?", a: "8 yaşında", wrong: ["5 yaşında", "12 yaşında"] },
      { q: "Babanın kız kardeşine Türkçe'de ne denir?", a: "Hala", wrong: ["Teyze", "Yenge"] },
      { q: "Annenin kız kardeşine ne denir?", a: "Teyze", wrong: ["Hala", "Abla"] },
      { q: "Bebekler en çok ne yapar?", a: "Uyur 😴", wrong: ["Araba sürer 🚗", "Ödev yapar 📚"] }
    ],
    cografya: [
      { q: "Türkiye'nin bayrağı hangisi?", a: "🇹🇷", wrong: ["🇯🇵", "🇨🇦"] },
      { q: "Gözde Hala'nın yaşadığı ülkenin bayrağı hangisi?", a: "🇺🇸", wrong: ["🇹🇷", "🇮🇹"] },
      { q: "İki ülke arasında ne var?", a: "Kocaman bir okyanus 🌊", wrong: ["Küçük bir göl", "Bir sokak"] },
      { q: "Okyanusu en hızlı nasıl geçeriz?", a: "Uçakla ✈️", wrong: ["Bisikletle 🚲", "Yürüyerek 🚶"] },
      { q: "Dünyamızın şekli neye benzer?", a: "Top ⚽", wrong: ["Kutu 📦", "Pizza dilimi 🍕"] },
      { q: "Türkiye'nin başkenti neresi?", a: "Ankara", wrong: ["İstanbul", "İzmir"] },
      { q: "Japonya'nın bayrağı hangisi?", a: "🇯🇵", wrong: ["🇹🇷", "🇧🇷"] },
      { q: "En büyük okyanus hangisi?", a: "Büyük Okyanus", wrong: ["Karadeniz", "Van Gölü"] },
      { q: "Pusulada güneşin doğduğu yön hangisi?", a: "Doğu 🌅", wrong: ["Batı", "Kuzey"] }
    ],
    zaman: [
      { q: "Bir günde kaç saat var?", a: "24", wrong: ["12", "60"] },
      { q: "Bir saatte kaç dakika var?", a: "60", wrong: ["100", "24"] },
      { q: "Bir haftada kaç gün var?", a: "7", wrong: ["5", "10"] },
      { q: "Güneş batınca ne olur?", a: "Akşam olur 🌙", wrong: ["Sabah olur", "Öğlen olur"] },
      { q: "Bir yılda kaç ay var?", a: "12", wrong: ["10", "30"] },
      { q: "Pazartesiden sonra hangi gün gelir?", a: "Salı", wrong: ["Pazar", "Cuma"] },
      { q: "Yarım saat kaç dakikadır?", a: "30", wrong: ["50", "15"] }
    ],
    mutfak: [
      { q: "Bir elmayı ikiye bölersek her parçaya ne denir?", a: "Yarım 🍎", wrong: ["Çeyrek", "Bütün"] },
      { q: "Kurabiyeyi nerede pişiririz?", a: "Fırında 🔥", wrong: ["Buzdolabında 🧊", "Lavaboda"] },
      { q: "Yemekten önce ne yaparız?", a: "Ellerimizi yıkarız 🧼", wrong: ["Uyuruz", "Koşarız"] },
      { q: "4 kurabiyeyi Arya ve Hala paylaşırsa her biri kaç tane alır?", a: "2", wrong: ["3", "4"] },
      { q: "Hangisi bir sebzedir?", a: "Havuç 🥕", wrong: ["Çilek 🍓", "Muz 🍌"] },
      { q: "Hangisi süt ürünüdür?", a: "Peynir 🧀", wrong: ["Ekmek 🍞", "Elma 🍎"] },
      { q: "6 yumurtanın yarısı kaç eder?", a: "3", wrong: ["2", "4"] }
    ],
    hayvan: [
      { q: "Hangi hayvan denizde yaşar?", a: "Ahtapot 🐙", wrong: ["Aslan 🦁", "Tavşan 🐰"] },
      { q: "Hangi hayvan uçabilir?", a: "Baykuş 🦉", wrong: ["Fil 🐘", "Kaplumbağa 🐢"] },
      { q: "Pandalar en çok ne yer?", a: "Bambu 🎋", wrong: ["Balık 🐟", "Peynir 🧀"] },
      { q: "Ahtapotun kaç kolu var?", a: "8", wrong: ["4", "6"] },
      { q: "Kelebek önce neydi?", a: "Tırtıl 🐛", wrong: ["Balık 🐟", "Kuş 🐦"] },
      { q: "Penguenler nerede yaşar?", a: "Soğuk yerlerde ❄️", wrong: ["Çölde 🏜️", "Ormanda ağaçta"] },
      { q: "Kedi ne der?", a: "Miyav 🐱", wrong: ["Hav hav", "Mö"] },
      { q: "Hangi hayvanın hortumu var?", a: "Fil 🐘", wrong: ["Tilki 🦊", "Köpek 🐶"] },
      { q: "Kaplumbağa nasıl yürür?", a: "Yavaş yavaş 🐢", wrong: ["Çok hızlı", "Zıplayarak"] },
      { q: "Tavşanın en sevdiği yiyecek?", a: "Havuç 🥕", wrong: ["Et 🍖", "Pasta 🍰"] }
    ],
    laren: [
      { q: "Laren ağlıyor. İlk ne yapalım?", a: "Sarılıp sakinleştirelim 🤗", wrong: ["Bağıralım", "Odadan çıkalım"] },
      { q: "Laren acıkınca ne içer?", a: "Süt 🍼", wrong: ["Kola 🥤", "Kahve ☕"] },
      { q: "Laren uyurken nasıl konuşuruz?", a: "Fısıldayarak 🤫", wrong: ["Bağırarak", "Şarkı söyleyerek yüksek sesle"] },
      { q: "Laren hangi oyuncakla güvenle oynar?", a: "Yumuşak oyuncak 🧸", wrong: ["Makas ✂️", "Küçük boncuk"] },
      { q: "Laren'i güldürmek için ne yapabiliriz?", a: "Ce-e oynarız 🙈", wrong: ["Onu korkuturuz", "Ödev veririz"] },
      { q: "Bebekler neden çok uyur?", a: "Büyümek için 🌱", wrong: ["Sıkıldıkları için", "Okula gitmek için"] },
      { q: "Abla olmak ne demek?", a: "Kardeşine sevgiyle yardım etmek 💗", wrong: ["Her şeyi tek başına yemek", "Kardeşi saklamak"] }
    ],
    uzay: [
      { q: "Dünya'ya en yakın yıldız hangisi?", a: "Güneş ☀️", wrong: ["Ay 🌙", "Mars 🔴"] },
      { q: "Kırmızı gezegen hangisi?", a: "Mars 🔴", wrong: ["Dünya 🌍", "Satürn 🪐"] },
      { q: "Halkaları olan gezegen hangisi?", a: "Satürn 🪐", wrong: ["Mars 🔴", "Merkür"] },
      { q: "Ay nerenin etrafında döner?", a: "Dünya'nın 🌍", wrong: ["Mars'ın", "Satürn'ün"] },
      { q: "Uzaya giden kişiye ne denir?", a: "Astronot 👩‍🚀", wrong: ["Aşçı", "Pilot"] },
      { q: "Uzaya ne ile gideriz?", a: "Roket 🚀", wrong: ["Gemi ⛵", "Tren 🚂"] },
      { q: "En büyük gezegen hangisi?", a: "Jüpiter", wrong: ["Mars", "Dünya"] },
      { q: "Gece gökyüzünde parlayan küçük ışıklar ne?", a: "Yıldızlar ⭐", wrong: ["Ampuller", "Ateş böcekleri"] }
    ],
    anilar: [ // ÖRNEK — gerçek anılarınla değiştir
      { q: "Arya ile Hala birlikte nereye gitti?", a: "Denize 🏖️", wrong: ["Aya 🌙", "Kutup'a ❄️"] },
      { q: "Görüntülü konuşmada ne yaptınız?", a: "Dans ettik 💃", wrong: ["Uyuduk", "Bulaşık yıkadık"] },
      { q: "Laren doğunca Arya ne oldu?", a: "Abla oldu 👧", wrong: ["Teyze oldu", "Anne oldu"] },
      { q: "Hala, Arya'ya uzaktan nasıl sarılır?", a: "Kalpten 💗", wrong: ["Hiç sarılmaz", "Sadece mektupla"] },
      { q: "Hala bu oyunu kim için yaptı?", a: "Arya için 👧", wrong: ["Komşu için", "Kedi için"] },
      { q: "Arya ile Hala hangi dilde konuşur?", a: "Türkçe 🇹🇷", wrong: ["Japonca", "Almanca"] },
      { q: "Hala en son ne zaman sarıldı? (İpucu: kalp hep sarılır)", a: "Her zaman 💗", wrong: ["Hiç", "Bilmiyorum"] }
    ],
    gelecek: [ // fikir soruları: her cevap doğru
      { q: "Bir sonraki maceramızda nereye gidelim?", a: "Deniz kenarına 🏖️", wrong: ["Karlı dağlara 🏔️", "Bir müzeye 🏛️"], any: true },
      { q: "Birlikte ne pişirelim?", a: "Kurabiye 🍪", wrong: ["Pizza 🍕", "Pankek 🥞"], any: true },
      { q: "Hangi oyunu oynayalım?", a: "Saklambaç 🙈", wrong: ["Yapboz 🧩", "Dans yarışması 💃"], any: true },
      { q: "Laren büyüyünce ona ne öğretelim?", a: "Bisiklet sürmeyi 🚲", wrong: ["Resim yapmayı 🎨", "Yüzmeyi 🏊"], any: true },
      { q: "Birlikte hangi hayvanı görmeye gidelim?", a: "Yunuslar 🐬", wrong: ["Zürafalar 🦒", "Pandalar 🐼"], any: true },
      { q: "Hala'ya hangi resmi çizeceksin?", a: "İkimizi 👧👩", wrong: ["Bir kedi 🐱", "Bir gökkuşağı 🌈"], any: true },
      { q: "Tatilde ne yiyelim?", a: "Dondurma 🍦", wrong: ["Simit 🥯", "Karpuz 🍉"], any: true }
    ]
  };

  /* Hafıza kartı setleri (çizimler + emojiler) */
  C.sets = {
    cizimler: null, // otomatik: C.drawings
    bahce: [{ pic: "🌷" }, { pic: "🌻" }, { pic: "🌹" }, { pic: "🐞" }, { pic: "🐝" }, { pic: "🦋" }, { pic: "🍄" }, { pic: "🐌" }, { pic: "🌵" }, { pic: "🍀" }],
    aile: [{ pic: "👧" }, { pic: "👶" }, { pic: "👩" }, { pic: "🍼" }, { pic: "🧸" }, { pic: "💗" }, { pic: "🏠" }, { pic: "✈️" }, { pic: "🎂" }, { pic: "📸" }],
    uzay: [{ pic: "🚀" }, { pic: "🌙" }, { pic: "⭐" }, { pic: "🪐" }, { pic: "☀️" }, { pic: "👩‍🚀" }, { pic: "🛸" }, { pic: "☄️" }, { pic: "🌍" }],
    anilar: [{ pic: "🏖️" }, { pic: "🍪" }, { pic: "💃" }, { pic: "🎂" }, { pic: "📸" }, { pic: "🎈" }, { pic: "🧁" }, { pic: "🎁" }, { pic: "🌈" }]
  };

  /* ---------------- 10 BÖLÜM ----------------
     Her oyun tipi:
       quiz    : bank, count
       memory  : set, pairs [en az, en çok]
       order   : source (recipe | memories | items), count
       sort    : bins, items, count
       pattern : symbols, rounds, level (1 kolay, 2 orta, 3 zor)
       collect : target, distractors, goal [en az, en çok]
       clock   : mode (read | zone), rounds
       flight  : stops
       pack    : trips, count
  */
  C.episodes = [
    {
      id: 1, title: "Tanışma Partisi", icon: "🎉", scenes: ["park", "deniz", "istanbul"],
      intro: [
        ["hala", "Merhaba Arya! Ben Gözde Hala. Maceramıza hoş geldin!"],
        ["arya", "Merhaba Hala! Hazırım!"],
        ["hala", "Önce birbirimizi tanıyalım. Bakalım beni ne kadar tanıyorsun?"]
      ],
      games: [
        { type: "quiz", title: "Hala'yı ne kadar tanıyorsun?", bank: "hala", count: 4 },
        { type: "collect", title: "Parti için balonları topla!", target: { pic: "🎈", name: "balon" }, distractors: ["🍰", "🎁", "🎊"], goal: [5, 8] },
        { type: "memory", title: "Aile kartlarını eşleştir", set: "aile", pairs: [3, 4] },
        { type: "quiz", title: "Ailemizi tanıyalım", bank: "aile", count: 3 },
        { type: "pattern", title: "Parti süslerini tamamla", symbols: ["🎈", "⭐", "🎀", "💗"], rounds: 3, level: 1 }
      ],
      english: [{ en: "Hello", tr: "Merhaba", pic: "👋" }, { en: "Aunt", tr: "Hala / Teyze", pic: "👩" }, { en: "Friend", tr: "Arkadaş", pic: "🤝" }]
    },
    {
      id: 2, title: "Hafıza Bahçesi", icon: "🌷", scenes: ["park", "gece", "orman"],
      intro: [
        ["hala", "Bu bahçede senin çizdiğin hayvanlar saklanıyor!"],
        ["arya", "Benim çizimlerim mi? Harika!"],
        ["hala", "Kartları çevir, eşlerini bul. Hafızan çok güçlü!"]
      ],
      games: [
        { type: "memory", title: "Arya'nın çizimlerini eşleştir", set: "cizimler", pairs: [4, 5] },
        { type: "collect", title: "Bahçedeki çiçekleri topla", target: { pic: "🌷", name: "lale" }, distractors: ["🌻", "🍄", "🌵"], goal: [6, 9] },
        { type: "memory", title: "Bahçe kartları", set: "bahce", pairs: [5, 6] },
        { type: "pattern", title: "Çiçek sırasını tamamla", symbols: ["🌷", "🌻", "🌹", "🍀"], rounds: 3, level: 2 },
        { type: "memory", title: "Süper hafıza!", set: "cizimler", pairs: [6, 8] }
      ],
      english: [{ en: "Flower", tr: "Çiçek", pic: "🌷" }, { en: "Garden", tr: "Bahçe", pic: "🏡" }, { en: "Remember", tr: "Hatırlamak", pic: "🧠" }]
    },
    {
      id: 3, title: "Uçak Yolculuğu", icon: "✈️", scenes: ["deniz", "gece", "istanbul"],
      intro: [
        ["hala", "Arya, ben çok uzakta yaşıyorum. Okyanusun öbür tarafında!"],
        ["arya", "Uçakla gelebilir miyim?"],
        ["hala", "Tabii! Uçağına bin, sorulara cevap verdikçe bana yaklaşacaksın."]
      ],
      games: [
        { type: "pack", title: "Bavulunu hazırla", trips: ["ucak"], count: 4 },
        { type: "flight", title: "Hala'ya uç!", stops: 5 },
        { type: "quiz", title: "Dünya bilgisi", bank: "cografya", count: 4 },
        { type: "collect", title: "Gökyüzündeki bulutları say", target: { pic: "☁️", name: "bulut" }, distractors: ["🐦", "🌈"], goal: [4, 9] }
      ],
      english: [{ en: "Airplane", tr: "Uçak", pic: "✈️" }, { en: "Ocean", tr: "Okyanus", pic: "🌊" }, { en: "Far", tr: "Uzak", pic: "🗺️" }]
    },
    {
      id: 4, title: "Saat Kulesi", icon: "⏰", scenes: ["istanbul", "park", "gece"],
      intro: [
        ["hala", "Sen kahvaltı yaparken ben daha uyuyorum! Neden biliyor musun?"],
        ["arya", "Neden Hala?"],
        ["hala", "Çünkü dünya dönüyor ve saatlerimiz farklı. Hadi saatleri öğrenelim!"]
      ],
      games: [
        { type: "clock", title: "Saat kaç?", mode: "read", rounds: 4 },
        { type: "order", title: "Arya'nın günü: sırala", source: "items", items: [
          { text: "Uyan", pic: "⏰" }, { text: "Kahvaltı yap", pic: "🥣" }, { text: "Okula git", pic: "🎒" },
          { text: "Öğle yemeği", pic: "🍝" }, { text: "Oyun oyna", pic: "⚽" }, { text: "Akşam yemeği", pic: "🍲" }, { text: "Uyu", pic: "😴" }], count: 5 },
        { type: "clock", title: "Hala'nın yanında saat kaç?", mode: "zone", rounds: 3 },
        { type: "quiz", title: "Zaman soruları", bank: "zaman", count: 4 }
      ],
      english: [{ en: "Clock", tr: "Saat", pic: "⏰" }, { en: "Morning", tr: "Sabah", pic: "🌅" }, { en: "Night", tr: "Gece", pic: "🌙" }]
    },
    {
      id: 5, title: "Mutfakta Hala ile", icon: "🍪", scenes: ["mutfak", "ev"],
      intro: [
        ["hala", "Mutfağa hoş geldin şef Arya! Bugün birlikte kurabiye yapacağız."],
        ["arya", "Yaşasın! Ben hamuru yoğururum!"],
        ["hala", "Önce malzemeleri toplayalım, sonra tarifi sırayla yapalım."]
      ],
      games: [
        { type: "collect", title: "Yumurtaları topla", target: { pic: "🥚", name: "yumurta" }, distractors: ["🧀", "🍋", "🥕"], goal: [3, 6] },
        { type: "order", title: "Tarifi sırala", source: "recipe", count: 5 },
        { type: "sort", title: "Meyve mi, sebze mi?", bins: [{ name: "Meyve", pic: "🧺" }, { name: "Sebze", pic: "🥗" }], items: [
          { pic: "🍎", bin: 0 }, { pic: "🍌", bin: 0 }, { pic: "🍓", bin: 0 }, { pic: "🍇", bin: 0 }, { pic: "🍊", bin: 0 }, { pic: "🍒", bin: 0 },
          { pic: "🥕", bin: 1 }, { pic: "🥦", bin: 1 }, { pic: "🌽", bin: 1 }, { pic: "🥒", bin: 1 }, { pic: "🍆", bin: 1 }, { pic: "🫑", bin: 1 }], count: 6 },
        { type: "quiz", title: "Mutfak bilgisi", bank: "mutfak", count: 4 }
      ],
      english: [{ en: "Cookie", tr: "Kurabiye", pic: "🍪" }, { en: "Kitchen", tr: "Mutfak", pic: "🍳" }, { en: "Delicious", tr: "Lezzetli", pic: "😋" }]
    },
    {
      id: 6, title: "Arya'nın Hayvanat Bahçesi", icon: "🦁", scenes: ["orman", "park", "deniz"],
      intro: [
        ["hala", "Arya, çizdiğin hayvanlar canlandı! Hepsi seni bekliyor."],
        ["arya", "Onlara yardım edebilirim!"],
        ["hala", "Her hayvanı doğru evine götürelim."]
      ],
      games: [
        { type: "sort", title: "Hayvanları evlerine götür", bins: [{ name: "Kara", pic: "🌳" }, { name: "Su", pic: "🌊" }, { name: "Hava", pic: "☁️" }], items: [
          { pic: "🦁", bin: 0 }, { pic: "🐘", bin: 0 }, { pic: "🐰", bin: 0 }, { pic: "🦊", bin: 0 }, { pic: "🐼", bin: 0 },
          { pic: "🐙", bin: 1 }, { pic: "🐬", bin: 1 }, { pic: "🐠", bin: 1 }, { pic: "🦈", bin: 1 }, { pic: "🐳", bin: 1 },
          { pic: "🦉", bin: 2 }, { pic: "🦋", bin: 2 }, { pic: "🐦", bin: 2 }, { pic: "🦅", bin: 2 }, { pic: "🐝", bin: 2 }], count: 6 },
        { type: "quiz", title: "Hayvan bilgisi", bank: "hayvan", count: 4 },
        { type: "memory", title: "Çizim hayvanları", set: "cizimler", pairs: [5, 6] },
        { type: "pattern", title: "Hayvan dizisi", symbols: ["🐱", "🐶", "🐰", "🦊"], rounds: 3, level: 2 }
      ],
      english: [{ en: "Cat", tr: "Kedi", pic: "🐱" }, { en: "Lion", tr: "Aslan", pic: "🦁" }, { en: "Fish", tr: "Balık", pic: "🐟" }]
    },
    {
      id: 7, title: "Abla Görevi: Laren", icon: "👶", scenes: ["ev", "park"],
      intro: [
        ["laren", "Agu! Agu!"],
        ["hala", "Laren sana bir şey söylüyor: 'Ablacım, bana yardım eder misin?'"],
        ["arya", "Tabii ki! Ben en iyi ablayım!"]
      ],
      games: [
        { type: "sort", title: "Laren'in eşyalarını yerleştir", bins: [{ name: "Yemek", pic: "🍼" }, { name: "Uyku", pic: "🛏️" }, { name: "Oyun", pic: "🧸" }], items: [
          { pic: "🍼", bin: 0 }, { pic: "🥣", bin: 0 }, { pic: "🥄", bin: 0 }, { pic: "🍌", bin: 0 },
          { pic: "🌙", bin: 1 }, { pic: "🧦", bin: 1 }, { pic: "📖", bin: 1 }, { pic: "🛌", bin: 1 },
          { pic: "🧸", bin: 2 }, { pic: "🪀", bin: 2 }, { pic: "🎵", bin: 2 }, { pic: "🦆", bin: 2 }], count: 6 },
        { type: "order", title: "Laren'in uyku zamanı", source: "items", items: [
          { text: "Banyo yap", pic: "🛁" }, { text: "Pijama giy", pic: "👕" }, { text: "Süt iç", pic: "🍼" },
          { text: "Masal dinle", pic: "📖" }, { text: "Ninni söyle", pic: "🎵" }, { text: "Uyu", pic: "😴" }], count: 4 },
        { type: "collect", title: "Oyuncakları topla", target: { pic: "🧸", name: "ayıcık" }, distractors: ["🧦", "🥄", "📖"], goal: [4, 7] },
        { type: "quiz", title: "Süper abla soruları", bank: "laren", count: 4 }
      ],
      english: [{ en: "Baby", tr: "Bebek", pic: "👶" }, { en: "Sister", tr: "Kız kardeş / Abla", pic: "👧" }, { en: "Love", tr: "Sevgi", pic: "💗" }]
    },
    {
      id: 8, title: "Uzay Macerası", icon: "🚀", scenes: ["uzay", "gece"],
      intro: [
        ["hala", "3, 2, 1... Kalkış! Arya ile uzaydayız!"],
        ["arya", "Vay! Yıldızlar çok yakın!"],
        ["hala", "Roketimizin şifresini çözmek için desenleri bulmalıyız."]
      ],
      games: [
        { type: "pattern", title: "Roket şifresi", symbols: ["🔴", "🔵", "🟡", "🟢", "🟣"], rounds: 4, level: 3 },
        { type: "collect", title: "Yıldızları topla", target: { pic: "⭐", name: "yıldız" }, distractors: ["☄️", "🪐", "🌙"], goal: [6, 10] },
        { type: "quiz", title: "Uzay bilgisi", bank: "uzay", count: 4 },
        { type: "sort", title: "Şekilleri ayır", bins: [{ name: "Yuvarlak", pic: "⚪" }, { name: "Köşeli", pic: "⬜" }], items: [
          { pic: "🌕", bin: 0 }, { pic: "⚽", bin: 0 }, { pic: "🍩", bin: 0 }, { pic: "🔵", bin: 0 }, { pic: "🪙", bin: 0 },
          { pic: "📦", bin: 1 }, { pic: "🟥", bin: 1 }, { pic: "🖼️", bin: 1 }, { pic: "📕", bin: 1 }, { pic: "🧀", bin: 1 }], count: 6 },
        { type: "memory", title: "Uzay kartları", set: "uzay", pairs: [5, 6] }
      ],
      english: [{ en: "Star", tr: "Yıldız", pic: "⭐" }, { en: "Moon", tr: "Ay", pic: "🌙" }, { en: "Rocket", tr: "Roket", pic: "🚀" }]
    },
    {
      id: 9, title: "Zaman Makinesi", icon: "🕰️", scenes: ["gece", "istanbul", "ev"],
      intro: [
        ["hala", "Bu bir zaman makinesi! Birlikte anılarımıza geri dönelim."],
        ["arya", "Ben bebekken mi?"],
        ["hala", "Evet! Anılarımızı doğru sıraya koyabilir misin?"]
      ],
      games: [
        { type: "order", title: "Anılarımızı sırala", source: "memories", count: 4 },
        { type: "quiz", title: "Anılarımız", bank: "anilar", count: 4 },
        { type: "memory", title: "Anı kartları", set: "anilar", pairs: [5, 6] },
        { type: "order", title: "Daha çok anı!", source: "memories", count: 5 }
      ],
      english: [{ en: "Memory", tr: "Anı", pic: "📸" }, { en: "Family", tr: "Aile", pic: "👨‍👩‍👧‍👶" }, { en: "Together", tr: "Birlikte", pic: "🤝" }]
    },
    {
      id: 10, title: "Gelecek Maceramız", icon: "🌈", scenes: ["deniz", "istanbul", "park"],
      intro: [
        ["hala", "Arya, bu son bölüm ama maceramızın sonu değil!"],
        ["arya", "Sonra ne yapacağız Hala?"],
        ["hala", "Bir sonraki buluşmamızı birlikte planlayalım!"]
      ],
      games: [
        { type: "quiz", title: "Hayallerimiz", bank: "gelecek", count: 4 },
        { type: "pack", title: "Tatil bavulu", trips: ["deniz", "kar", "kamp"], count: 4 },
        { type: "flight", title: "Buluşmaya uç!", stops: 6 },
        { type: "order", title: "Buluşma günü planı", source: "items", items: [
          { text: "Havalimanında buluş", pic: "🛬" }, { text: "Sımsıkı sarıl", pic: "🤗" }, { text: "Eve git", pic: "🏠" },
          { text: "Laren'le oyna", pic: "👶" }, { text: "Kurabiye yap", pic: "🍪" }, { text: "Masal oku", pic: "📖" }], count: 5 }
      ],
      english: [{ en: "Future", tr: "Gelecek", pic: "🌈" }, { en: "Trip", tr: "Gezi", pic: "🧳" }, { en: "I love you", tr: "Seni seviyorum", pic: "💗" }]
    }
  ];

  /* Bavul oyunu için geziler */
  C.trips = {
    ucak: { name: "Uçak yolculuğu", pic: "✈️", good: ["🎒", "📚", "🧸", "🎧", "🪥", "👕", "🛂"], bad: ["🛁", "🛋️", "🚲", "🪴"] },
    deniz: { name: "Deniz tatili", pic: "🏖️", good: ["👙", "🕶️", "🧴", "🩴", "👒", "🏐"], bad: ["🧤", "🧣", "⛸️", "🎿"] },
    kar: { name: "Karlı dağ", pic: "🏔️", good: ["🧤", "🧣", "🧥", "🥾", "⛸️", "🎿"], bad: ["👙", "🩴", "🕶️", "🧴"] },
    kamp: { name: "Ormanda kamp", pic: "🏕️", good: ["⛺", "🔦", "🥾", "🧭", "🎒", "🍫"], bad: ["👠", "💻", "🛁", "🎂"] }
  };

  /* Arayüz yazıları */
  C.ui = {
    start: "Maceraya başla",
    continueText: "Devam",
    back: "Geri",
    map: "Macera haritası",
    locked: "Önce önceki bölümü bitir",
    play: "Oyna",
    again: "Tekrar oyna",
    next: "Sıradaki",
    listen: "Dinle",
    great: ["Harika!", "Süpersin!", "Aferin Arya!", "Bravo!", "Muhteşem!", "Çok akıllısın!"],
    tryAgain: ["Neredeyse! Bir daha dene.", "Sorun değil, tekrar dene!", "Az kaldı Arya!", "Hadi bir daha!"],
    episodeDone: "Bölüm tamamlandı!",
    englishTitle: "Hala'dan İngilizce kelimeler",
    settings: "Ayarlar",
    codeTitle: "Başka telefonda devam et",
    codeHelp: "Bu kodu başka telefona yaz, kaldığın yerden devam et.",
    codeEnter: "Kodu gir",
    codeOk: "İlerleme yüklendi!",
    codeBad: "Bu kod tanınmadı. Harflere tekrar bak.",
    reset: "Baştan başla",
    resetSure: "Tüm yıldızlar silinsin mi?",
    yes: "Evet",
    no: "Hayır",
    certificate: "Süper Yeğen Sertifikası",
    certText: "Arya, 10 maceranın hepsini Gözde Hala ile tamamladı!",
    letterTitle: "Hala'dan sana bir mektup",
    tapToFlip: "Kartlara dokun, eşleri bul",
    tapInOrder: "Doğru sırayla dokun",
    tapTarget: "Sadece bunlara dokun:",
    whichNext: "Sırada hangisi var?",
    putInBin: "Her birini doğru kutuya koy",
    packHint: "Bu gezi için doğru eşyaları seç",
    whatTime: "Saat kaç?",
    zoneQ: "Arya'nın yanında saat {a}. Hala'nın yanında saat kaç?",
    zoneHint: "İpucu: Hala {d} saat geride",
    flightQ: "Uçmak için soruyu çöz!",
    howMany: "Kaç tane?",
    larenHappy: ["Agu! 👏", "Hihi!", "Abla süper!", "👏👏", "Yaşasın!"],
    larenPuzzled: ["Hıı?", "Agu?", "🤔"],
    larenTap: ["Hihi! 💗", "Agu agu!", "Ce-ee! 🙈", "Abla! 💗"],
    howManyCollected: "Kaç tane {n} topladın?",
    collected: "Topladığın",
    arrived: "Hala'ya vardın! 🤗",
    packNo: "Buna bu gezide gerek yok",
    oldestFirst: "En eskiden en yeniye dokun",
    countThem: "Kaç tane var? Say!",
    plus: "{a} + {b} = ?",
    minus: "{a} − {b} = ?",
    zoneAnswer: "Hala'nın yanında saat {t} {i}",
    o_clock: "{h}:00",
    half: "{h}:30"
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = C;
  else { root.AG = root.AG || {}; root.AG.content = C; }
})(this);
