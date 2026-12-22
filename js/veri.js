/* Sitenin bütün verisi burada.

   Yeni tarif eklemek için:
   1. TARIFLER dizisine aynı yapıda bir nesne ekle.
   2. Fotoğrafı img klasörüne "id.jpg" adıyla koy (örnek: img/manti.jpg).
   3. En alttaki FOTOGRAFLAR nesnesine fotoğrafın kaynağını yaz.

   hazirlik ve pisirme dakika cinsindendir.
   ana: "Dolapta ne var?" bölümünde eşleştirilen temel malzemeler.
   miktar: porsiyon değişince çarpılan sayı; "tuz" gibi ölçüsüz malzemelerde yazılmaz. */

const KATEGORILER = [
  { id: "corba", ad: "Çorbalar" },
  { id: "ana-yemek", ad: "Ana yemekler" },
  { id: "dolma", ad: "Dolma ve sarma" },
  { id: "hamur-isi", ad: "Hamur işleri" },
  { id: "kahvalti", ad: "Kahvaltı" },
  { id: "tatli", ad: "Tatlılar" }
];

const TARIFLER = [
  {
    id: "ezogelin",
    ad: "Ezogelin çorbası",
    kategori: "corba",
    ozet: "Mercimek, bulgur ve pirinç aynı tencerede pişer, naneli tereyağıyla tamamlanır.",
    alt: "Beyaz kâsede turuncu renkli ezogelin çorbası",
    hazirlik: 10, pisirme: 40, kisi: 6, zorluk: "Kolay", yore: "Gaziantep",
    ana: ["Mercimek", "Bulgur", "Pirinç", "Soğan"],
    malzemeler: [
      { miktar: 1, birim: "su bardağı", ad: "kırmızı mercimek" },
      { miktar: 2, birim: "yemek kaşığı", ad: "bulgur" },
      { miktar: 2, birim: "yemek kaşığı", ad: "pirinç" },
      { miktar: 1, birim: "adet", ad: "soğan" },
      { miktar: 2, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 1, birim: "yemek kaşığı", ad: "kuru nane" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "pul biber" },
      { miktar: 7, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Mercimek, bulgur ve pirinci suyu berraklaşana kadar yıkayıp süz.",
      "Soğanı ince doğra, tereyağının yarısında orta ateşte 5 dakika kavur.",
      "Salçayı ekle, kokusu çıkana kadar 1-2 dakika daha kavur.",
      "Mercimek, bulgur, pirinç ve sıcak suyu ekle. Kaynayınca ateşi kıs, ara sıra karıştırarak 30 dakika pişir.",
      "Tuzunu ayarla. Çok koyulaştıysa biraz sıcak su ekle.",
      "Kalan tereyağını küçük bir tavada erit, nane ve pul biberi 10 saniye çevir, çorbaya karıştır."
    ],
    puf: "Nane ve pul biber çabuk yanar, tadı acılaşır. Tereyağı köpürünce ocağı kapatıp öyle ekle."
  },
  {
    id: "toyga",
    ad: "Toyga çorbası",
    kategori: "corba",
    ozet: "Yarma ve nohutla koyulaşan, naneli, doyurucu bir yoğurt çorbası.",
    alt: "Kâsede nohutlu ve naneli, yoğurtlu toyga çorbası",
    hazirlik: 15, pisirme: 50, kisi: 6, zorluk: "Orta", yore: "İç Anadolu",
    ana: ["Yoğurt", "Yumurta", "Un", "Nohut", "Yarma"],
    malzemeler: [
      { miktar: 1, birim: "su bardağı", ad: "yarma (aşurelik buğday), geceden ıslatılmış" },
      { miktar: 1, birim: "su bardağı", ad: "haşlanmış nohut" },
      { miktar: 2, birim: "su bardağı", ad: "yoğurt" },
      { miktar: 1, birim: "adet", ad: "yumurta" },
      { miktar: 2, birim: "yemek kaşığı", ad: "un" },
      { miktar: 6, birim: "su bardağı", ad: "su" },
      { miktar: 2, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "kuru nane" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Islanmış yarmayı süz, 6 bardak suyla yumuşayana kadar yaklaşık 35 dakika haşla.",
      "Haşlanmış nohudu ekle, kısık ateşte tut.",
      "Ayrı bir kapta yoğurt, yumurta ve unu pürüzsüz olana kadar çırp.",
      "Tencerenin sıcak suyundan birkaç kepçe alıp yoğurda azar azar karıştırarak ılıştır.",
      "Yoğurtlu karışımı tencereye yavaşça dök. Kaynayana kadar aynı yöne sürekli karıştır, sonra 10 dakika pişir.",
      "Tereyağında naneyi kısaca yak, çorbanın üzerine gezdir. Tuzunu en son ekle."
    ],
    puf: "Yoğurdun kesilmemesi için hem ılıştırmayı atlama hem de tuzu ocaktan almaya yakın ekle."
  },
  {
    id: "karniyarik",
    ad: "Karnıyarık",
    kategori: "ana-yemek",
    ozet: "Kızarmış patlıcanın içine domatesli kıyma doldurulur, fırında sosuyla pişer.",
    alt: "Domates soslu tepside, üzeri yeşil biberli dört karnıyarık",
    hazirlik: 30, pisirme: 50, kisi: 6, zorluk: "Orta", yore: "Türkiye geneli",
    ana: ["Patlıcan", "Kıyma", "Soğan", "Domates", "Biber"],
    malzemeler: [
      { miktar: 6, birim: "adet", ad: "orta boy patlıcan" },
      { miktar: 300, birim: "gram", ad: "kıyma" },
      { miktar: 2, birim: "adet", ad: "soğan" },
      { miktar: 3, birim: "diş", ad: "sarımsak" },
      { miktar: 2, birim: "adet", ad: "domates" },
      { miktar: 3, birim: "adet", ad: "yeşil biber" },
      { miktar: 2, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 1.5, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Kızartmak için sıvı yağ" },
      { ad: "Tuz, karabiber" }
    ],
    adimlar: [
      "Patlıcanları alacalı soy, tuzlu suda 20 dakika beklet. Çıkarıp iyice kurula.",
      "Patlıcanları bütün halde kızgın yağda her yanı yumuşayana kadar kızart, kâğıt havluya al.",
      "Kıymayı suyunu çekene kadar kavur. Doğranmış soğan ve sarımsağı ekleyip yumuşat.",
      "Doğranmış domatesi ve salçanın yarısını ekle, 5 dakika pişir. Tuz, karabiber ve maydanozla ocaktan al.",
      "Patlıcanları tepsiye diz, uçlarını kesmeden ortalarını boydan yar. İçlerini kaşıkla açıp harcı doldur, üzerlerine biber koy.",
      "Kalan salçayı sıcak suda ez, tepsinin dibine dök. 190 derece fırında 25 dakika pişir."
    ],
    puf: "Patlıcan ne kadar kuru olursa o kadar az yağ çeker. Daha hafif olsun istersen yağlayıp fırında közle."
  },
  {
    id: "kuru-fasulye",
    ad: "Etli kuru fasulye",
    kategori: "ana-yemek",
    ozet: "Ağır ateşte pişen, yanına pilav ve turşu isteyen esnaf lokantası klasiği.",
    alt: "Güveç kapta salçalı kuru fasulye",
    hazirlik: 15, pisirme: 100, kisi: 6, zorluk: "Kolay", yore: "Türkiye geneli",
    ana: ["Kuru fasulye", "Et", "Soğan", "Biber"],
    malzemeler: [
      { miktar: 2.5, birim: "su bardağı", ad: "kuru fasulye, geceden ıslatılmış" },
      { miktar: 300, birim: "gram", ad: "kuşbaşı dana eti" },
      { miktar: 1, birim: "adet", ad: "büyük soğan" },
      { miktar: 2, birim: "adet", ad: "yeşil biber" },
      { miktar: 2, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 2, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 5, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz, pul biber" }
    ],
    adimlar: [
      "Islanmış fasulyeyi süz, temiz suyla 10 dakika kaynatıp suyunu dök.",
      "Eti tereyağında suyunu salıp çekene kadar kavur.",
      "Yemeklik doğranmış soğan ve biberi ekle, soğan yumuşayınca salçayı katıp 2 dakika çevir.",
      "Fasulyeyi ve sıcak suyu ekle, kaynayınca ateşi iyice kıs.",
      "Kapağı aralık bırakıp fasulye ve et yumuşayana kadar yaklaşık 75 dakika pişir.",
      "Tuzu son 10 dakikada ekle. Ocaktan alıp 15 dakika dinlendir."
    ],
    puf: "Tuzu baştan koyarsan fasulyenin kabuğu sert kalabilir. Yemek ertesi gün daha da lezzetli olur."
  },
  {
    id: "izmir-kofte",
    ad: "İzmir köfte",
    kategori: "ana-yemek",
    ozet: "Köfte, patates ve biber, bol domates sosunun içinde fırınlanır.",
    alt: "Beyaz tabakta domates soslu köfte, patates ve biber",
    hazirlik: 30, pisirme: 45, kisi: 4, zorluk: "Orta", yore: "İzmir",
    ana: ["Kıyma", "Patates", "Domates", "Biber", "Soğan", "Yumurta"],
    malzemeler: [
      { miktar: 500, birim: "gram", ad: "kıyma" },
      { miktar: 1, birim: "adet", ad: "soğan, rendelenmiş" },
      { miktar: 1, birim: "adet", ad: "yumurta" },
      { miktar: 4, birim: "yemek kaşığı", ad: "galeta unu" },
      { miktar: 1, birim: "çay kaşığı", ad: "kimyon" },
      { miktar: 4, birim: "adet", ad: "patates" },
      { miktar: 2, birim: "adet", ad: "yeşil biber" },
      { miktar: 2, birim: "adet", ad: "domates, rendelenmiş" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 1.5, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Kızartmak için sıvı yağ" },
      { ad: "Tuz, karabiber" }
    ],
    adimlar: [
      "Rendelenmiş soğanın suyunu sık. Kıyma, yumurta, galeta unu, kimyon, tuz ve karabiberle 5 dakika yoğur.",
      "Köfte harcını buzdolabında 15 dakika dinlendir, sonra parmak şekli ver.",
      "Patatesleri elma dilimi doğra, az yağda hafifçe kızart. Aynı tavada köftelerin dışını mühürle.",
      "Köfte, patates ve doğranmış biberleri fırın kabına yerleştir.",
      "Salçayı rendelenmiş domates ve sıcak suyla karıştır, tuzunu ayarla, üzerine dök.",
      "200 derece fırında, sos koyulaşana kadar yaklaşık 30 dakika pişir."
    ],
    puf: "Köfteyi tavada tam pişirme, yalnızca rengi dönsün. Kalanını sosun içinde pişince yumuşak kalır."
  },
  {
    id: "yaprak-sarma",
    ad: "Zeytinyağlı yaprak sarma",
    kategori: "dolma",
    ozet: "Fıstıklı, kuş üzümlü iç pilavı ince ince sarılır, soğuk servis edilir.",
    alt: "Beyaz tabakta limon dilimleriyle yaprak sarma",
    hazirlik: 60, pisirme: 50, kisi: 6, zorluk: "Zor", yore: "Ege",
    ana: ["Pirinç", "Soğan", "Asma yaprağı", "Limon"],
    malzemeler: [
      { miktar: 300, birim: "gram", ad: "salamura asma yaprağı" },
      { miktar: 2, birim: "su bardağı", ad: "pirinç" },
      { miktar: 4, birim: "adet", ad: "soğan" },
      { miktar: 0.75, birim: "su bardağı", ad: "zeytinyağı" },
      { miktar: 2, birim: "yemek kaşığı", ad: "dolmalık fıstık" },
      { miktar: 2, birim: "yemek kaşığı", ad: "kuş üzümü" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "yenibahar" },
      { miktar: 1, birim: "yemek kaşığı", ad: "kuru nane" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "toz şeker" },
      { miktar: 1, birim: "adet", ad: "limon" },
      { miktar: 3, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz, karabiber" }
    ],
    adimlar: [
      "Yaprakları kaynar suda 3 dakika beklet, süz ve soğuk sudan geçirip tuzunu al.",
      "İnce doğranmış soğanları zeytinyağının çoğunda, kısık ateşte 15 dakika yumuşat. Fıstığı ekleyip kavur.",
      "Yıkanmış pirinci ekle, 5 dakika çevir. Kuş üzümü, baharatlar, şeker, tuz ve 1 bardak sıcak suyu kat, suyunu çekince ocaktan al.",
      "Yaprağın damarlı yüzüne bir tatlı kaşığı iç koy, kenarlarını kapatıp sıkmadan sar.",
      "Sarmaları tencereye sıkı sıkı diz. Limon dilimlerini, kalan zeytinyağını ve kalan suyu ekle, üzerine bir tabak kapat.",
      "Kısık ateşte 35 dakika pişir. Tencerede tamamen soğumasını bekle."
    ],
    puf: "Pirinç pişerken şişer, sarmayı çok sıkı sararsan yaprak patlar. İç harcı da bu yüzden diri kalmalı."
  },
  {
    id: "biber-dolmasi",
    ad: "Fırında biber dolması",
    kategori: "dolma",
    ozet: "Baharatlı pirinçle doldurulan biberlerin üstü fırında hafifçe kızarır.",
    alt: "Geniş tepside üstleri kızarmış, pirinç dolgulu biberler",
    hazirlik: 30, pisirme: 60, kisi: 6, zorluk: "Orta", yore: "Türkiye geneli",
    ana: ["Biber", "Pirinç", "Soğan", "Domates"],
    malzemeler: [
      { miktar: 12, birim: "adet", ad: "dolmalık biber" },
      { miktar: 1.5, birim: "su bardağı", ad: "pirinç" },
      { miktar: 3, birim: "adet", ad: "soğan" },
      { miktar: 2, birim: "adet", ad: "domates, rendelenmiş" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 0.5, birim: "su bardağı", ad: "zeytinyağı" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 1, birim: "yemek kaşığı", ad: "kuru nane" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "yenibahar" },
      { miktar: 2.5, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz, karabiber" }
    ],
    adimlar: [
      "Biberlerin sap kısmını çıkar, içlerini temizleyip yıka.",
      "İnce doğranmış soğanı zeytinyağında yumuşat, salçayı ve yıkanmış pirinci ekleyip 3 dakika çevir.",
      "Domates, nane, yenibahar, tuz, karabiber ve 1 bardak sıcak suyu ekle. Suyunu çekince maydanozu karıştır.",
      "İçi biberlere doldur, üstte bir parmak boşluk bırak.",
      "Biberleri fırın kabına diz, kalan sıcak suyu dibine dök ve kabın üzerini kapat. 190 derecede 35 dakika pişir.",
      "Kapağı aç, üstleri kızarana kadar 10 dakika daha fırınla."
    ],
    puf: "Biberleri doldurmadan önce birkaç yerinden kürdanla delersen pişerken çatlamaz."
  },
  {
    id: "manti",
    ad: "Mantı",
    kategori: "hamur-isi",
    ozet: "Kıymalı minik hamurlar, sarımsaklı yoğurt ve kızdırılmış tereyağıyla.",
    alt: "Koyu renkli tabakta yoğurtlu ve pul biberli mantı",
    hazirlik: 75, pisirme: 15, kisi: 4, zorluk: "Zor", yore: "Kayseri",
    ana: ["Un", "Yumurta", "Kıyma", "Soğan", "Yoğurt"],
    malzemeler: [
      { miktar: 3, birim: "su bardağı", ad: "un" },
      { miktar: 1, birim: "adet", ad: "yumurta" },
      { miktar: 0.75, birim: "su bardağı", ad: "su" },
      { miktar: 250, birim: "gram", ad: "kıyma" },
      { miktar: 1, birim: "adet", ad: "soğan, rendelenmiş" },
      { miktar: 2, birim: "su bardağı", ad: "yoğurt" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "pul biber" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kuru nane" },
      { ad: "Tuz, karabiber" }
    ],
    adimlar: [
      "Un, yumurta, su ve bir çay kaşığı tuzla sert bir hamur yoğur. Üzerini örtüp 30 dakika dinlendir.",
      "Kıymayı suyu sıkılmış soğan, tuz ve karabiberle karıştır.",
      "Hamuru ikiye böl, unlanmış tezgâhta 1-2 milim incelikte aç. Yaklaşık 3 santimlik karelere kes.",
      "Her karenin ortasına nohut kadar iç koy, dört köşeyi üstte birleştirip sıkıca kapat.",
      "Mantıları bol tuzlu kaynar suda, yüzeye çıktıktan sonra 5 dakika daha haşla ve süz.",
      "Ezilmiş sarımsaklı yoğurdu üzerine dök. Tereyağını pul biberle kızdırıp gezdir, nane serp."
    ],
    puf: "Kestiğin karelerin üzerini nemli bezle ört. Hamur kurursa kenarları yapışmaz."
  },
  {
    id: "lahmacun",
    ad: "Lahmacun",
    kategori: "hamur-isi",
    ozet: "İncecik hamur, bol sebzeli kıyma harcı. Limon ve maydanozla dürüp ye.",
    alt: "Üzerinde yeşillik ve soğan olan ince lahmacun",
    hazirlik: 70, pisirme: 20, kisi: 4, zorluk: "Orta", yore: "Güneydoğu Anadolu",
    ana: ["Un", "Kıyma", "Domates", "Biber", "Soğan"],
    malzemeler: [
      { miktar: 4, birim: "su bardağı", ad: "un" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kuru maya" },
      { miktar: 1.25, birim: "su bardağı", ad: "ılık su" },
      { miktar: 300, birim: "gram", ad: "az yağlı kıyma" },
      { miktar: 2, birim: "adet", ad: "domates" },
      { miktar: 2, birim: "adet", ad: "kırmızı biber" },
      { miktar: 1, birim: "adet", ad: "soğan" },
      { miktar: 1, birim: "demet", ad: "maydanoz" },
      { miktar: 1, birim: "yemek kaşığı", ad: "biber salçası" },
      { miktar: 1, birim: "adet", ad: "limon" },
      { ad: "Tuz, pul biber, karabiber" }
    ],
    adimlar: [
      "Un, maya, ılık su ve bir tatlı kaşığı tuzla yumuşak bir hamur yoğur. Üzerini örtüp 45 dakika mayalandır.",
      "Domates, biber, soğan ve maydanozun yarısını çok ince kıy, fazla suyunu sık.",
      "Sebzeleri kıyma, salça ve baharatlarla karıştır. Harç sürülebilir kıvamda olmalı.",
      "Fırını, içinde ters çevrilmiş tepsiyle 250 dereceye ısıt.",
      "Hamuru 8 parçaya böl, her birini 2 milim incelikte aç. Harcı kenarlara kadar ince bir tabaka halinde yay.",
      "Kızgın tepside 6-8 dakika pişir. Limon ve kalan maydanozla servis et."
    ],
    puf: "Tepsi önceden iyice ısınmış olmalı. Hamur ancak o zaman kurumadan altını kızartır."
  },
  {
    id: "sigara-boregi",
    ad: "Sigara böreği",
    kategori: "hamur-isi",
    ozet: "Peynirli, maydanozlu, çıtır çıtır. Çay saatinin en hızlı böreği.",
    alt: "Tabakta üst üste dizilmiş, kızarmış sigara börekleri",
    hazirlik: 20, pisirme: 10, kisi: 4, zorluk: "Kolay", yore: "Türkiye geneli",
    ana: ["Yufka", "Peynir"],
    malzemeler: [
      { miktar: 2, birim: "adet", ad: "yufka" },
      { miktar: 250, birim: "gram", ad: "beyaz peynir" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 1, birim: "çay kaşığı", ad: "pul biber" },
      { ad: "Uçlarını kapatmak için bir kâse su" },
      { ad: "Kızartmak için sıvı yağ" }
    ],
    adimlar: [
      "Peyniri çatalla ez, ince kıyılmış maydanoz ve pul biberle karıştır.",
      "Yufkaları üst üste koy, pizza keser gibi 12 üçgene böl.",
      "Üçgenin geniş kenarına bir tatlı kaşığı iç koy, yanları içe katlayıp rulo yap.",
      "Ucunu suyla ıslatarak yapıştır.",
      "Kızgın yağda çevirerek altın rengi olana kadar 2-3 dakika kızart, kâğıt havluya al."
    ],
    puf: "Çok sulu peynir böreği patlatır. Peynirini önceden süzgeçte beklet."
  },
  {
    id: "menemen",
    ad: "Menemen",
    kategori: "kahvalti",
    ozet: "Domates, biber ve yumurta. Yanında bol ekmekle doğrudan tavadan yenir.",
    alt: "Üzerine beyaz peynir serpilmiş menemen ve iki dilim ekmek",
    hazirlik: 10, pisirme: 15, kisi: 2, zorluk: "Kolay", yore: "Ege",
    ana: ["Yumurta", "Domates", "Biber"],
    malzemeler: [
      { miktar: 4, birim: "adet", ad: "yumurta" },
      { miktar: 3, birim: "adet", ad: "olgun domates" },
      { miktar: 3, birim: "adet", ad: "yeşil biber" },
      { miktar: 2, birim: "yemek kaşığı", ad: "tereyağı veya zeytinyağı" },
      { miktar: 50, birim: "gram", ad: "beyaz peynir (isteğe bağlı)" },
      { ad: "Tuz, pul biber" }
    ],
    adimlar: [
      "Biberleri ince doğra, yağda yumuşayana kadar 4-5 dakika kavur.",
      "Domateslerin kabuğunu soyup küçük küp doğra, biberlere ekle.",
      "Domates suyunu büyük ölçüde çekene kadar yaklaşık 7 dakika pişir. Tuzunu ekle.",
      "Yumurtaları kır, sarılarını hafifçe dağıtıp 2-3 dakika pişir.",
      "Yumurta hâlâ yumuşakken ocaktan al, peynir ve pul biber serp."
    ],
    puf: "Menemenin sulu kalması domatesin az pişmesindendir. Yumurtayı acele etmeden, sos koyulaşınca kır."
  },
  {
    id: "kavurmali-yumurta",
    ad: "Kavurmalı yumurta",
    kategori: "kahvalti",
    ozet: "Sahanda ısınan kavurmanın üzerine kırılan yumurta, 15 dakikada hazır.",
    alt: "Metal sahanda kavurmalı yumurta",
    hazirlik: 5, pisirme: 10, kisi: 2, zorluk: "Kolay", yore: "Türkiye geneli",
    ana: ["Yumurta", "Et"],
    malzemeler: [
      { miktar: 200, birim: "gram", ad: "dana kavurma" },
      { miktar: 4, birim: "adet", ad: "yumurta" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tereyağı" },
      { ad: "Karabiber, pul biber" }
    ],
    adimlar: [
      "Kavurmayı küçük parçalara böl.",
      "Tereyağını sahanda kısık ateşte erit, kavurmayı kendi yağını salana kadar 4 dakika ısıt.",
      "Kavurmaları kenara doğru aç, yumurtaları ortaya kır.",
      "Kapağını kapat, beyazlar pişip sarılar akışkan kalana kadar 3-4 dakika bekle.",
      "Karabiber ve pul biber serpip sahanda servis et."
    ],
    puf: "Kavurma zaten tuzludur. Tadına bakmadan tuz ekleme."
  },
  {
    id: "baklava",
    ad: "Ev baklavası",
    kategori: "tatli",
    ozet: "Hazır baklavalık yufkayla evde de çıtır çıtır, fıstığı bol bir tepsi.",
    alt: "Yan yana dizilmiş, altın renginde kare baklava dilimleri",
    hazirlik: 40, pisirme: 50, kisi: 12, zorluk: "Orta", yore: "Gaziantep",
    ana: ["Baklavalık yufka", "Tereyağı", "Antep fıstığı"],
    malzemeler: [
      { miktar: 500, birim: "gram", ad: "baklavalık yufka" },
      { miktar: 250, birim: "gram", ad: "tereyağı" },
      { miktar: 300, birim: "gram", ad: "çekilmiş Antep fıstığı" },
      { miktar: 3, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 2.5, birim: "su bardağı", ad: "su" },
      { miktar: 1, birim: "yemek kaşığı", ad: "limon suyu" }
    ],
    adimlar: [
      "Şeker ve suyu kaynat, kısık ateşte 12 dakika pişir. Limon suyunu ekleyip 2 dakika sonra ocaktan al ve soğumaya bırak.",
      "Tereyağını erit, üstündeki köpüğü al. Tepsiyi yağla.",
      "Yufkaların yarısını, her iki katta bir tereyağı sürerek tepsiye ser.",
      "Fıstığı eşit yay, kalan yufkaları aynı şekilde yağlayarak üzerine kapat.",
      "Keskin bir bıçakla tabana kadar dilimle, kalan yağı üzerine gezdir.",
      "170 derece fırında altın rengi olana kadar yaklaşık 35 dakika pişir.",
      "Fırından çıkan baklavayı 5 dakika beklet, soğumuş şerbeti üzerine dök. En az 4 saat dinlendir."
    ],
    puf: "Baklava sıcak, şerbet soğuk olmalı. İkisi de sıcak olursa alt katlar hamurlaşır."
  },
  {
    id: "sutlac",
    ad: "Fırın sütlaç",
    kategori: "tatli",
    ozet: "Üstü fırında benek benek kızaran, sütlü ve hafif bir tatlı.",
    alt: "Toprak kâsede, üstü kızarmış fırın sütlaç",
    hazirlik: 10, pisirme: 50, kisi: 6, zorluk: "Kolay", yore: "Karadeniz",
    ana: ["Süt", "Pirinç", "Yumurta"],
    malzemeler: [
      { miktar: 1, birim: "litre", ad: "süt" },
      { miktar: 0.5, birim: "su bardağı", ad: "pirinç" },
      { miktar: 1.5, birim: "su bardağı", ad: "su" },
      { miktar: 0.75, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 2, birim: "yemek kaşığı", ad: "pirinç nişastası" },
      { miktar: 1, birim: "adet", ad: "yumurta sarısı" },
      { miktar: 1, birim: "paket", ad: "vanilin" }
    ],
    adimlar: [
      "Pirinci yıka, suyla birlikte yumuşayıp suyunu çekene kadar yaklaşık 15 dakika haşla.",
      "Sütün bir çay bardağını ayır, kalanını pirince ekleyip kısık ateşte 15 dakika kaynat.",
      "Ayırdığın soğuk sütte nişastayı ve yumurta sarısını pürüzsüz olana kadar aç.",
      "Karışımı tencereye incecik akıtarak ekle. Koyulaşana kadar 5 dakika karıştır.",
      "Şeker ve vanilini ekle, 2 dakika daha pişirip kâselere paylaştır.",
      "Kâseleri içine soğuk su koyduğun tepsiye diz. 200 derecede, yalnızca üst ısıda 10-12 dakika kızart."
    ],
    puf: "Tepsideki soğuk su sütlacın altının kaynamasını önler, yalnızca üstü kızarır."
  },
  {
    id: "kunefe",
    ad: "Künefe",
    kategori: "tatli",
    ozet: "Tel kadayıfın arasında uzayan peynir. Sıcakken, dondurmayla servis edilir.",
    alt: "Tabakta, üzerinde bir top dondurma olan yuvarlak künefe",
    hazirlik: 15, pisirme: 25, kisi: 4, zorluk: "Orta", yore: "Hatay",
    ana: ["Tel kadayıf", "Peynir", "Tereyağı"],
    malzemeler: [
      { miktar: 250, birim: "gram", ad: "tel kadayıf" },
      { miktar: 125, birim: "gram", ad: "tereyağı" },
      { miktar: 200, birim: "gram", ad: "tuzsuz künefe peyniri" },
      { miktar: 1.5, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 1.5, birim: "su bardağı", ad: "su" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "limon suyu" },
      { miktar: 4, birim: "top", ad: "sade dondurma (isteğe bağlı)" }
    ],
    adimlar: [
      "Şeker ve suyu 10 dakika kaynat, limon suyunu ekle ve ılımaya bırak.",
      "Kadayıfı ince ince doğra, eritilmiş tereyağıyla iyice harmanla.",
      "Yağlanmış küçük bir tavaya kadayıfın yarısını yay ve bastır.",
      "Rendelenmiş peyniri kenarlara değdirmeden yay, kalan kadayıfı üzerine kapatıp tekrar bastır.",
      "Kısık ateşte her yüzünü 6-7 dakika, altın rengi olana kadar pişir. Çevirirken üzerine düz bir tabak kapat.",
      "Sıcak künefeye ılık şerbeti dök, bekletmeden servis et."
    ],
    puf: "Tuzsuz künefe peyniri bulamazsan taze dil peynirini suda bekletip tuzunu alarak kullanabilirsin."
  }
];

/* Fotoğrafların sahipleri ve lisansları (Wikimedia Commons ve Flickr) */
const FOTOGRAFLAR = {
  "karsilama": {
    yemek: "Ana sayfa fotoğrafı (karnıyarık)",
    kisi: "Erich Ferdinand",
    lisans: "CC BY 2.0",
    lisansAdresi: "https://creativecommons.org/licenses/by/2.0",
    sayfa: "https://commons.wikimedia.org/wiki/File:Karn%C4%B1yar%C4%B1k.jpg"
  },
  "ezogelin": {
    yemek: "Ezogelin çorbası",
    kisi: "E4024",
    lisans: "CC BY-SA 4.0",
    lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0",
    sayfa: "https://commons.wikimedia.org/wiki/File:Ezo_gelin_soup.jpg"
  },
  "toyga": {
    yemek: "Toyga çorbası",
    kisi: "E4024",
    lisans: "CC BY-SA 4.0",
    lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0",
    sayfa: "https://commons.wikimedia.org/wiki/File:Toyga.jpg"
  },
  "karniyarik": {
    yemek: "Karnıyarık",
    kisi: "Wiki leylek",
    lisans: "CC BY 4.0",
    lisansAdresi: "https://creativecommons.org/licenses/by/4.0",
    sayfa: "https://commons.wikimedia.org/wiki/File:A_Turkish_dish_Karn%C4%B1yar%C4%B1k_11.10.2026.jpg"
  },
  "kuru-fasulye": {
    yemek: "Etli kuru fasulye",
    kisi: "E4024",
    lisans: "CC BY-SA 4.0",
    lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0",
    sayfa: "https://commons.wikimedia.org/wiki/File:Kuru_fasulye_(etli).jpg"
  },
  "izmir-kofte": {
    yemek: "İzmir köfte",
    kisi: "E4024",
    lisans: "CC BY-SA 4.0",
    lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0",
    sayfa: "https://commons.wikimedia.org/wiki/File:Izmir_k%C3%B6fte_(meatballs).jpg"
  },
  "yaprak-sarma": {
    yemek: "Zeytinyağlı yaprak sarma",
    kisi: "lesya761",
    lisans: "CC BY-SA 2.0",
    lisansAdresi: "https://creativecommons.org/licenses/by-sa/2.0/",
    sayfa: "https://www.flickr.com/photos/128268906@N07/17001876292"
  },
  "biber-dolmasi": {
    yemek: "Fırında biber dolması",
    kisi: "Wiki leylek",
    lisans: "CC BY 4.0",
    lisansAdresi: "https://creativecommons.org/licenses/by/4.0",
    sayfa: "https://commons.wikimedia.org/wiki/File:Stuffed_peppers_with_rice_09.09.2026.jpg"
  },
  "manti": {
    yemek: "Mantı",
    kisi: "thebittenword.com",
    lisans: "CC BY 2.0",
    lisansAdresi: "https://creativecommons.org/licenses/by/2.0/",
    sayfa: "https://www.flickr.com/photos/22198928@N00/2240168020"
  },
  "lahmacun": {
    yemek: "Lahmacun",
    kisi: "Garrett Ziegler",
    lisans: "CC BY-SA 4.0",
    lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0",
    sayfa: "https://commons.wikimedia.org/wiki/File:Ac%C4%B1l%C4%B1_Lahmacun.jpg"
  },
  "sigara-boregi": {
    yemek: "Sigara böreği",
    kisi: "CMoi",
    lisans: "CC BY-SA 3.0",
    lisansAdresi: "https://creativecommons.org/licenses/by-sa/3.0",
    sayfa: "https://commons.wikimedia.org/wiki/File:Sigara_B%C3%B6re%C4%9Fi.JPG"
  },
  "menemen": {
    yemek: "Menemen",
    kisi: "やましこ",
    lisans: "CC BY-SA 2.0",
    lisansAdresi: "https://creativecommons.org/licenses/by-sa/2.0/",
    sayfa: "https://www.flickr.com/photos/183837926@N03/49657982813"
  },
  "kavurmali-yumurta": {
    yemek: "Kavurmalı yumurta",
    kisi: "E4024",
    lisans: "CC BY-SA 4.0",
    lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0",
    sayfa: "https://commons.wikimedia.org/wiki/File:Sahanda_kavurma.jpg"
  },
  "baklava": {
    yemek: "Ev baklavası",
    kisi: "Eylem Başak Ekinci",
    lisans: "CC BY-SA 2.0",
    lisansAdresi: "https://creativecommons.org/licenses/by-sa/2.0",
    sayfa: "https://commons.wikimedia.org/wiki/File:Baklavas.jpg"
  },
  "sutlac": {
    yemek: "Fırın sütlaç",
    kisi: "E4024",
    lisans: "CC BY-SA 4.0",
    lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0",
    sayfa: "https://commons.wikimedia.org/wiki/File:S%C3%BCtla%C3%A7_in_Ankara.jpg"
  },
  "kunefe": {
    yemek: "Künefe",
    kisi: "Gerda Arendt",
    lisans: "CC0",
    lisansAdresi: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    sayfa: "https://commons.wikimedia.org/wiki/File:K%C3%BCnefe,_Wiesbaden.jpg"
  }
};
