/* ------------------------------------------------------------------
   TARİF VERİLERİ
   Sitedeki bütün tarifler bu dosyadaki TARIFLER dizisinde durur.
   Yeni tarif eklemek için dizinin sonuna aynı yapıda bir nesne yaz
   ve fotoğrafını "id.jpg" adıyla img ve img/orta klasörlerine koy.

   yakin : sinideki yuvarlak tabakta fotoğraf kaç kat yakınlaştırılsın
   odak  : yakınlaştırma fotoğrafın hangi noktasına doğru olsun (yatay dikey)
------------------------------------------------------------------- */

const KATEGORILER = [
  { id: "corba", ad: "Çorbalar", tekil: "Çorba", tarif: "ezogelin" },
  { id: "ana-yemek", ad: "Ana yemekler", tekil: "Ana yemek", tarif: "izmir-kofte" },
  { id: "kahvalti", ad: "Kahvaltı", tekil: "Kahvaltı", tarif: "sigara-boregi" },
  { id: "tatli", ad: "Tatlılar", tekil: "Tatlı", tarif: "baklava" }
];

const TARIFLER = [
  /* ---------- ÇORBALAR ---------- */
  {
    id: "ezogelin",
    ad: "Ezogelin çorbası",
    kategori: "corba",
    ozet: "Mercimek, bulgur ve pirinç aynı tencerede; nanesi en sonda, tereyağında.",
    alt: "Beyaz kâsede turuncu renkli ezogelin çorbası",
    odak: "41% 0%", yakin: 1.3,
    hazirlik: 10, pisirme: 35, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1, birim: "su bardağı", ad: "kırmızı mercimek" },
      { miktar: 2, birim: "yemek kaşığı", ad: "köftelik bulgur" },
      { miktar: 2, birim: "yemek kaşığı", ad: "pirinç" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 7, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 1, birim: "yemek kaşığı", ad: "kuru nane" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "pul biber" },
      { ad: "Tuz ve limon" }
    ],
    adimlar: [
      "Mercimek, bulgur ve pirinci suyu berraklaşana kadar yıka.",
      "Soğanı ince doğra, tereyağının yarısında 5 dakika pembeleştir. Sarımsağı ve salçayı ekle, 1 dakika daha kavur.",
      "Yıkadığın bakliyatı ve sıcak suyu ekle. Kaynayınca altını kıs, ara sıra karıştırarak 30 dakika pişir.",
      "Taneler dağılıp çorba koyulaşınca tuzunu ayarla. Çok koyuysa biraz sıcak su ekle.",
      "Kalan tereyağını erit, ocağı kapat, nane ile pul biberi içine at. Çorbaya gezdirip limonla servis et."
    ],
    ipucu: "Nane ve pul biber çabuk yanar, yanınca acılaşır. Tereyağı köpürdüğünde ocağı kapat, baharatı ondan sonra ekle.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Ezo_gelin_soup.jpg" }
  },
  {
    id: "toyga",
    ad: "Toyga çorbası",
    kategori: "corba",
    ozet: "Yarma ve nohutla koyulaşan, naneli yoğurt çorbası. Tek başına öğün olur.",
    alt: "Nohutlu ve naneli, yoğurtlu toyga çorbası, içinde kaşık",
    odak: "27% 0%", yakin: 1.15,
    hazirlik: 15, pisirme: 50, kisi: 6, zorluk: "Orta",
    malzemeler: [
      { miktar: 1, birim: "su bardağı", ad: "yarma (aşurelik buğday), geceden ıslatılmış" },
      { miktar: 1, birim: "su bardağı", ad: "haşlanmış nohut" },
      { miktar: 2, birim: "su bardağı", ad: "yoğurt" },
      { miktar: 1, birim: "adet", ad: "yumurta" },
      { miktar: 2, birim: "yemek kaşığı", ad: "un" },
      { miktar: 7, birim: "su bardağı", ad: "su" },
      { miktar: 2, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "kuru nane" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Islattığın yarmayı süz. Suyla birlikte tencereye al, yumuşayana kadar yaklaşık 35 dakika haşla.",
      "Haşlanmış nohudu ekle, ocağı kıs.",
      "Yoğurt, yumurta ve unu ayrı bir kapta pürüzsüz olana kadar çırp.",
      "Tencerenin suyundan üç dört kepçeyi yavaş yavaş yoğurda karıştırarak ılıştır.",
      "Yoğurdu ince ince tencereye dök. Kaynayana kadar hep aynı yöne karıştır, sonra 10 dakika kısık ateşte pişir.",
      "Tuzunu en son ekle. Naneyi tereyağında kısaca çevirip üzerine gezdir."
    ],
    ipucu: "Yoğurt iki sebeple kesilir: birden ısınması ve erken eklenen tuz. Ilıştırmayı atlama, tuzu ocaktan alırken koy.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Toyga.jpg" }
  },

  /* ---------- ANA YEMEKLER ---------- */
  {
    id: "karniyarik",
    ad: "Karnıyarık",
    kategori: "ana-yemek",
    ozet: "Kızarmış patlıcanın içi domatesli kıymayla dolar, fırında kendi sosunu bulur.",
    alt: "Tepside kıymalı, üzeri kırmızı biberli karnıyarıklar",
    odak: "35% 100%", yakin: 1.5, oneCikan: true,
    hazirlik: 30, pisirme: 50, kisi: 6, zorluk: "Orta",
    malzemeler: [
      { miktar: 6, birim: "adet", ad: "orta boy patlıcan" },
      { miktar: 300, birim: "gram", ad: "dana kıyma" },
      { miktar: 2, birim: "adet", ad: "kuru soğan" },
      { miktar: 3, birim: "diş", ad: "sarımsak" },
      { miktar: 2, birim: "adet", ad: "domates" },
      { miktar: 2, birim: "adet", ad: "kırmızı biber" },
      { miktar: 2, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 1.5, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Kızartmak için sıvı yağ" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Patlıcanları alacalı soy, tuzlu suda 20 dakika beklet. Yıkayıp iyice kurula.",
      "Patlıcanları bütün hâlde, her yüzü yumuşayana kadar kızart. Kâğıt havluya al.",
      "Soğanı kavur, kıymayı ekle. Suyunu çekince sarımsak, rendelenmiş domates ve salçanın yarısını kat, 10 dakika pişir.",
      "Ocaktan alıp doğranmış maydanozu, tuzu ve karabiberi ekle.",
      "Patlıcanların ortasını boydan yar, uçlarını kesmeden aç. Harcı bastırarak doldur, üzerine biber dilimi koy.",
      "Kalan salçayı sıcak suda ez, tepsiye dök. 180 derecede 25 dakika pişir."
    ],
    ipucu: "Daha az yağ için patlıcanları yağla fırçalayıp 200 derece fırında 30 dakika közle. Gerisi aynı.",
    foto: { kisi: "Erich Ferdinand", lisans: "CC BY 2.0", lisansAdresi: "https://creativecommons.org/licenses/by/2.0", sayfa: "https://commons.wikimedia.org/wiki/File:Karn%C4%B1yar%C4%B1k.jpg" }
  },
  {
    id: "kuru-fasulye",
    ad: "Etli kuru fasulye",
    kategori: "ana-yemek",
    ozet: "Ağır ateşte helmelenen fasulye. Yanına pilav ve turşu ister.",
    alt: "Koyu renkli güveçte salçalı kuru fasulye",
    odak: "19% 0%", yakin: 1.35, oneCikan: true,
    hazirlik: 15, pisirme: 90, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 500, birim: "gram", ad: "kuru fasulye, geceden ıslatılmış" },
      { miktar: 300, birim: "gram", ad: "kuşbaşı dana eti" },
      { miktar: 2, birim: "adet", ad: "kuru soğan" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 2, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "biber salçası" },
      { miktar: 3, birim: "adet", ad: "kuru kırmızı biber" },
      { miktar: 7, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Islattığın fasulyeyi süz. Temiz suda 10 dakika kaynat, bu suyu dök.",
      "Eti tereyağında suyunu salıp çekene kadar kavur.",
      "Yemeklik doğranmış soğanı ekle, pembeleşince salçaları kat ve kokusu çıkana kadar çevir.",
      "Fasulyeyi, kuru biberleri ve sıcak suyu ekle. Kaynayınca altını en kısığa al.",
      "Kapağı aralık, fasulye dağılmadan yumuşayana kadar 75 dakika pişir. Tuzunu son 15 dakikada at.",
      "Ocağı kapat, 15 dakika dinlendir. Suyu bu sırada koyulaşır."
    ],
    ipucu: "Tuzu baştan koyarsan fasulyenin kabuğu sertleşir. Suyu eksilirse mutlaka sıcak su ekle.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Kuru_fasulye_(etli).jpg" }
  },
  {
    id: "izmir-kofte",
    ad: "İzmir köfte",
    kategori: "ana-yemek",
    ozet: "Parmak köfte ve patates, domates sosunda birlikte fırınlanır.",
    alt: "Beyaz tabakta domates soslu köfte ve küp patates",
    odak: "0% 0%", yakin: 1.15,
    hazirlik: 30, pisirme: 45, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 500, birim: "gram", ad: "dana kıyma" },
      { miktar: 1, birim: "adet", ad: "kuru soğan, rendelenmiş" },
      { miktar: 0.5, birim: "su bardağı", ad: "bayat ekmek içi" },
      { miktar: 1, birim: "adet", ad: "yumurta" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kimyon" },
      { miktar: 4, birim: "adet", ad: "patates" },
      { miktar: 2, birim: "adet", ad: "yeşil biber" },
      { miktar: 3, birim: "adet", ad: "domates, rendelenmiş" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 1.5, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Kızartmak için sıvı yağ" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Kıyma, soğan, ekmek içi, yumurta, kimyon, tuz ve karabiberi 5 dakika yoğur. Buzdolabında 20 dakika dinlendir.",
      "Harçtan parmak şeklinde köfteler yap. Patatesleri iri doğra.",
      "Patatesleri ve köfteleri az yağda, yalnızca dışları renk alana kadar kızart.",
      "Rendelenmiş domatesi salçayla 5 dakika pişir, sıcak suyu ekleyip sosu aç.",
      "Köfte, patates ve biberleri tepsiye diz, sosu üzerine dök. 190 derecede 30 dakika pişir."
    ],
    ipucu: "Köfte ve patates fırında pişmeye devam eder. Kızartırken içini pişirmeye çalışırsan fırında kurur.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Izmir_k%C3%B6fte_(meatballs).jpg" }
  },
  {
    id: "imam-bayildi",
    ad: "İmam bayıldı",
    kategori: "ana-yemek",
    ozet: "Bol soğanlı, zeytinyağlı patlıcan. Ilık ya da soğuk yenir.",
    alt: "Tabakta domatesli imam bayıldı, yanında pilav ve yoğurt",
    odak: "50% 50%", yakin: 1,
    hazirlik: 25, pisirme: 50, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 4, birim: "adet", ad: "orta boy patlıcan" },
      { miktar: 4, birim: "adet", ad: "kuru soğan" },
      { miktar: 5, birim: "diş", ad: "sarımsak" },
      { miktar: 3, birim: "adet", ad: "domates" },
      { miktar: 1, birim: "adet", ad: "kırmızı biber" },
      { miktar: 0.5, birim: "su bardağı", ad: "zeytinyağı" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "toz şeker" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 1, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Patlıcanları alacalı soy, tuzlu suda 20 dakika beklet, kurula.",
      "Zeytinyağının yarısında patlıcanları çevirerek yumuşat. Geniş bir tencereye ya da tepsiye diz.",
      "Kalan yağda ince dilimlenmiş soğanı kısık ateşte 15 dakika, yakmadan öldür.",
      "Sarımsak, biber, küp doğranmış domates, şeker ve tuzu ekle. 10 dakika daha pişir, maydanozu kat.",
      "Patlıcanları ortadan yar, harcı doldur. Sıcak suyu kenardan ekle, kapağı kapalı 25 dakika pişir.",
      "Kendi tenceresinde soğumaya bırak, oda sıcaklığında servis et."
    ],
    ipucu: "Zeytinyağlılar dinlendikçe lezzetlenir. Bir gün önceden yaparsan ertesi gün daha güzel olur.",
    foto: { kisi: "AlexanderVanLoon", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:%C4%B0mam_bay%C4%B1ld%C4%B1_AvL.JPG" }
  },
  {
    id: "biber-dolmasi",
    ad: "Fırında biber dolması",
    kategori: "ana-yemek",
    ozet: "Kıymalı, pirinçli dolmalık biberler. Üstleri fırında hafifçe közlenir.",
    alt: "Yuvarlak tepside üzeri kızarmış biber dolmaları",
    odak: "50% 50%", yakin: 1,
    hazirlik: 30, pisirme: 55, kisi: 5, zorluk: "Orta",
    malzemeler: [
      { miktar: 15, birim: "adet", ad: "dolmalık biber" },
      { miktar: 300, birim: "gram", ad: "dana kıyma" },
      { miktar: 1, birim: "su bardağı", ad: "pirinç" },
      { miktar: 2, birim: "adet", ad: "kuru soğan" },
      { miktar: 2, birim: "adet", ad: "domates" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kuru nane" },
      { miktar: 4, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 2, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Biberlerin kapaklarını kes, çekirdeklerini çıkar ve yıka.",
      "Pirinci yıkayıp süz. Kıyma, rendelenmiş soğan, bir domatesin rendesi, salça, maydanoz ve baharatla karıştır.",
      "Biberleri harçla doldur, üstte bir parmak boşluk bırak. Domates parçalarıyla kapat.",
      "Biberleri tepsiye sık sık diz. Sıcak suyu ve zeytinyağını ekle.",
      "Tepsiyi folyoyla kapat, 190 derecede 40 dakika pişir.",
      "Folyoyu aç, üstleri renk alana kadar 15 dakika daha fırında tut."
    ],
    ipucu: "Pirinç pişerken şişer. Biberi ağzına kadar doldurursan taşar ya da çatlar.",
    foto: { kisi: "Wiki leylek", lisans: "CC BY 4.0", lisansAdresi: "https://creativecommons.org/licenses/by/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Stuffed_peppers_with_rice_09.09.2026.jpg" }
  },
  {
    id: "yaprak-sarma",
    ad: "Zeytinyağlı yaprak sarma",
    kategori: "ana-yemek",
    ozet: "Kuş üzümlü, dolmalık fıstıklı iç harç. Limonla, soğuk servis edilir.",
    alt: "Limon dilimleriyle servis edilen zeytinyağlı yaprak sarmalar",
    odak: "50% 100%", yakin: 1.2,
    hazirlik: 60, pisirme: 50, kisi: 6, zorluk: "Zor",
    malzemeler: [
      { miktar: 400, birim: "gram", ad: "salamura asma yaprağı" },
      { miktar: 2, birim: "su bardağı", ad: "pirinç" },
      { miktar: 5, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "su bardağı", ad: "zeytinyağı" },
      { miktar: 2, birim: "yemek kaşığı", ad: "dolmalık fıstık" },
      { miktar: 2, birim: "yemek kaşığı", ad: "kuş üzümü" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "yenibahar" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tarçın" },
      { miktar: 1, birim: "yemek kaşığı", ad: "kuru nane" },
      { miktar: 1, birim: "adet", ad: "limon" },
      { miktar: 2.5, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Yaprakları sıcak suda 10 dakika beklet, tuzu gitsin. Süz, sert saplarını kes.",
      "Soğanı ince doğra. Yağın yarısında fıstıkla birlikte 10 dakika kavur.",
      "Yıkanmış pirinci ekle, 5 dakika çevir. Kuş üzümü, baharat, nane, tuz ve 1 bardak sıcak suyla suyunu çekene kadar pişir. Soğumaya bırak.",
      "Yaprağın damarlı yüzü üste gelsin. Kenara bir tatlı kaşığı harç koy, yanları içe katla ve sıkmadan sar.",
      "Sarmaları tencereye sıkıca diz. Kalan yağı, limon suyunu ve kalan suyu ekle, üzerine bir tabak kapat.",
      "Kısık ateşte 40 dakika pişir. Tenceresinde soğut."
    ],
    ipucu: "Üzerine ters kapattığın tabak sarmaların açılmasını önler. Çok sıkı sararsan pirinç şişince yaprak yırtılır.",
    foto: { kisi: "lesya761", lisans: "CC BY-SA 2.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/2.0/", sayfa: "https://www.flickr.com/photos/128268906@N07/17001876292" }
  },
  {
    id: "manti",
    ad: "Mantı",
    kategori: "ana-yemek",
    ozet: "Elde kapatılmış küçük hamurlar; sarımsaklı yoğurt, salçalı tereyağı ve cevizle.",
    alt: "Salçalı sos, yoğurt, ceviz ve nane ile servis edilen mantı",
    odak: "38% 2%", yakin: 1.2, oneCikan: true,
    hazirlik: 75, pisirme: 15, kisi: 4, zorluk: "Zor",
    malzemeler: [
      { miktar: 3, birim: "su bardağı", ad: "un" },
      { miktar: 1, birim: "adet", ad: "yumurta" },
      { miktar: 0.75, birim: "su bardağı", ad: "su" },
      { miktar: 250, birim: "gram", ad: "dana kıyma" },
      { miktar: 1, birim: "adet", ad: "kuru soğan, rendelenmiş" },
      { miktar: 2, birim: "su bardağı", ad: "yoğurt" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 0.5, birim: "su bardağı", ad: "dövülmüş ceviz" },
      { ad: "Kuru nane, sumak, tuz ve karabiber" }
    ],
    adimlar: [
      "Un, yumurta, su ve 1 tatlı kaşığı tuzla sert bir hamur yoğur. Üzerini örtüp 30 dakika dinlendir.",
      "Kıymayı soğan, tuz ve karabiberle karıştır.",
      "Hamuru unlu tezgâhta ince aç, 3 santimlik kareler kes.",
      "Karelerin ortasına nohut kadar harç koy. Dört köşeyi yukarıda birleştirip kenarlarını sıkıştır.",
      "Mantıları bol tuzlu kaynar suda, yüzeye çıktıktan sonra 5 dakika daha haşla.",
      "Tereyağında salçayı çevir. Tabağa mantı, sarımsaklı yoğurt, sos, ceviz, nane ve sumak sırasıyla koy."
    ],
    ipucu: "Fazla mantıyı haşlamadan, unlu tepside dondur. Buzluktan çıkarıp çözdürmeden kaynar suya at.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Manti_with_walnuts.jpg" }
  },
  {
    id: "lahmacun",
    ad: "Lahmacun",
    kategori: "ana-yemek",
    ozet: "İncecik hamur, bol yeşillikli kıymalı harç. Ev fırınında en yüksek ısı.",
    alt: "Üzeri maydanoz, marul ve soğanla kaplı ince lahmacun",
    odak: "50% 50%", yakin: 1.05,
    hazirlik: 60, pisirme: 20, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 4, birim: "su bardağı", ad: "un" },
      { miktar: 1.5, birim: "su bardağı", ad: "ılık su" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kuru maya" },
      { miktar: 300, birim: "gram", ad: "az yağlı kıyma" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 2, birim: "adet", ad: "domates" },
      { miktar: 2, birim: "adet", ad: "kırmızı biber" },
      { miktar: 1, birim: "yemek kaşığı", ad: "biber salçası" },
      { miktar: 1, birim: "demet", ad: "maydanoz" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "pul biber" },
      { ad: "Tuz, limon ve yanına yeşillik" }
    ],
    adimlar: [
      "Un, maya, tuz ve ılık suyla yumuşak bir hamur yoğur. Üzerini örtüp 40 dakika mayalandır.",
      "Soğan, domates, biber ve maydanozu çok ince kıy. Suyunu sık, kıyma, salça ve baharatla yoğur.",
      "Fırını içindeki tepsiyle birlikte en yüksek ayarda (250 derece) ısıt.",
      "Hamuru 8 parçaya böl, her birini kâğıt gibi ince aç.",
      "Harcı kenarlara kadar, parmaklarınla bastırarak ince yay.",
      "Kızgın tepside 6 ile 8 dakika pişir. Yeşillik ve limonla dürüp ye."
    ],
    ipucu: "Tepsinin kızgın olması şart. Soğuk tepside hamur kurur, altı çıtır olmaz.",
    foto: { kisi: "Garrett Ziegler", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Ac%C4%B1l%C4%B1_Lahmacun.jpg" }
  },

  /* ---------- KAHVALTI ---------- */
  {
    id: "menemen",
    ad: "Menemen",
    kategori: "kahvalti",
    ozet: "Biber, domates, yumurta. Soğan koyup koymamak sana kalmış.",
    alt: "Peynir ve maydanoz serpilmiş menemen, yanında kızarmış ekmek",
    odak: "50% 100%", yakin: 1.35, oneCikan: true,
    hazirlik: 5, pisirme: 15, kisi: 2, zorluk: "Kolay",
    malzemeler: [
      { miktar: 4, birim: "adet", ad: "yumurta" },
      { miktar: 3, birim: "adet", ad: "olgun domates" },
      { miktar: 3, birim: "adet", ad: "yeşil biber" },
      { miktar: 2, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 50, birim: "gram", ad: "beyaz peynir" },
      { miktar: 0.5, birim: "tatlı kaşığı", ad: "pul biber" },
      { ad: "Tuz, karabiber ve biraz maydanoz" }
    ],
    adimlar: [
      "Biberleri ince doğra, tereyağında 3 dakika çevir.",
      "Domatesleri soyup küçük doğra, tavaya ekle. Suyunu çekip sos kıvamına gelene kadar 8 dakika pişir.",
      "Yumurtaları kır, hafifçe karıştır. Tuzu ve pul biberi ekle.",
      "Yumurta hâlâ ıslakken ocaktan al. Peynir ve maydanoz serpip hemen servis et."
    ],
    ipucu: "Domatesin suyu tam çekmeden yumurtayı kırarsan menemen sulu kalır. Kaşığı çektiğinde tavanın dibi görünmeli.",
    foto: { kisi: "やましこ", lisans: "CC BY-SA 2.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/2.0/", sayfa: "https://www.flickr.com/photos/183837926@N03/49657982813" }
  },
  {
    id: "kavurmali-yumurta",
    ad: "Kavurmalı yumurta",
    kategori: "kahvalti",
    ozet: "Bakır sahanda kendi yağıyla ısınan kavurma, üzerine göz göz yumurta.",
    alt: "Metal sahanda kavurmalı yumurta",
    odak: "50% 0%", yakin: 1.15,
    hazirlik: 5, pisirme: 10, kisi: 2, zorluk: "Kolay",
    malzemeler: [
      { miktar: 150, birim: "gram", ad: "dana kavurma" },
      { miktar: 4, birim: "adet", ad: "yumurta" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tereyağı" },
      { ad: "Tuz, karabiber ve pul biber" }
    ],
    adimlar: [
      "Kavurmayı iri parçalara böl.",
      "Sahanı kısık ateşte ısıt, tereyağını ve kavurmayı koy. Yağı eriyip kenarları kızarana kadar 4 dakika çevir.",
      "Yumurtaları aralarına, sarılarını dağıtmadan kır.",
      "Beyazlar tutana kadar kısık ateşte 4 dakika pişir. Baharatını atıp sahanıyla sofraya getir."
    ],
    ipucu: "Kavurma zaten tuzludur. Tadına bakmadan tuz ekleme.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Sahanda_kavurma.jpg" }
  },
  {
    id: "sigara-boregi",
    ad: "Sigara böreği",
    kategori: "kahvalti",
    ozet: "Peynirli, maydanozlu ince rulolar. Çayın yanında ilk biten şey.",
    alt: "Beyaz tabakta üst üste dizilmiş sigara börekleri",
    odak: "50% 50%", yakin: 1,
    hazirlik: 25, pisirme: 15, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 3, birim: "adet", ad: "yufka" },
      { miktar: 250, birim: "gram", ad: "beyaz peynir" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 1, birim: "adet", ad: "yumurta" },
      { ad: "Uçlarını yapıştırmak için su" },
      { ad: "Kızartmak için sıvı yağ" }
    ],
    adimlar: [
      "Peyniri çatalla ez, kıyılmış maydanoz ve yumurtanın akıyla karıştır.",
      "Yufkaları üst üste koy, pizza dilimi gibi 8 üçgene kes.",
      "Üçgenin geniş kenarına bir tatlı kaşığı harç koy. Yanları içe katla ve sıkıca sar, ucunu suyla yapıştır.",
      "Yağı orta ateşte ısıt. Börekleri azar azar, her tarafı altın rengi olana kadar kızart.",
      "Kâğıt havluya al, sıcak servis et."
    ],
    ipucu: "Yağın hazır olduğunu anlamak için küçük bir yufka parçası at. Hemen köpürüp yüzeye çıkıyorsa tamamdır.",
    foto: { kisi: "CMoi", lisans: "CC BY-SA 3.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/3.0", sayfa: "https://commons.wikimedia.org/wiki/File:Sigara_B%C3%B6re%C4%9Fi.JPG" }
  },

  /* ---------- TATLILAR ---------- */
  {
    id: "baklava",
    ad: "Ev baklavası",
    kategori: "tatli",
    ozet: "Hazır baklavalık yufkayla, cevizli ve çıtır. Şerbeti soğuk, tatlısı sıcak.",
    alt: "Tepside kare kesilmiş, üzeri kızarmış cevizli baklava",
    odak: "50% 50%", yakin: 1,
    hazirlik: 40, pisirme: 45, kisi: 12, zorluk: "Orta",
    malzemeler: [
      { miktar: 500, birim: "gram", ad: "baklavalık yufka" },
      { miktar: 250, birim: "gram", ad: "tereyağı" },
      { miktar: 300, birim: "gram", ad: "dövülmüş ceviz" },
      { miktar: 3, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 2.5, birim: "su bardağı", ad: "su" },
      { miktar: 0.5, birim: "adet", ad: "limon" }
    ],
    adimlar: [
      "Şeker ve suyu 15 dakika kaynat, limon suyunu ekleyip 2 dakika daha pişir. Şerbeti soğumaya bırak.",
      "Tereyağını erit, üstündeki köpüğü al.",
      "Yağlanmış tepsiye yufkaların yarısını, her katı yağlayarak ser. Cevizi eşit yay.",
      "Kalan yufkaları da yağlayarak üstüne ser. Keskin bıçakla dibe kadar kare kes, kalan yağı gezdir.",
      "175 derecede üstü altın rengi olana kadar yaklaşık 45 dakika pişir.",
      "Fırından çıkınca 5 dakika bekle, soğuk şerbeti sıcak baklavaya dök. En az 4 saat dinlendir."
    ],
    ipucu: "İkisi de sıcak olursa baklava hamurlaşır. Şerbeti önceden yapıp soğutman çıtırlığın sırrı.",
    foto: { kisi: "Eylem Başak Ekinci", lisans: "CC BY-SA 2.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/2.0", sayfa: "https://commons.wikimedia.org/wiki/File:Baklavas.jpg" }
  },
  {
    id: "sutlac",
    ad: "Fırın sütlaç",
    kategori: "tatli",
    ozet: "Toprak kâsede, üstü benek benek yanmış. Buzdolabından çıkınca en güzeli.",
    alt: "Toprak kâsede üzeri kızarmış fırın sütlaç",
    odak: "41% 0%", yakin: 1.3, oneCikan: true,
    hazirlik: 10, pisirme: 50, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1, birim: "litre", ad: "süt" },
      { miktar: 0.5, birim: "su bardağı", ad: "pirinç" },
      { miktar: 1, birim: "su bardağı", ad: "su" },
      { miktar: 0.75, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 2, birim: "yemek kaşığı", ad: "nişasta" },
      { miktar: 1, birim: "adet", ad: "yumurta sarısı" },
      { miktar: 1, birim: "paket", ad: "vanilya" }
    ],
    adimlar: [
      "Pirinci yıka, suyla birlikte yumuşayıp suyunu çekene kadar haşla.",
      "Sütün bir çay bardağını ayır, kalanını pirince ekle. Kaynayınca şekeri kat, 10 dakika pişir.",
      "Ayırdığın soğuk sütte nişastayı ve yumurta sarısını çırp. Tencereden bir kepçeyle ılıştırıp yavaşça ekle.",
      "Koyulaşana kadar 5 dakika karıştır. Vanilyayı ekle, ısıya dayanıklı kâselere paylaştır.",
      "Kâseleri içine su koyduğun tepsiye diz. 220 derecede, yalnızca üst ısıda 15 dakika, üstleri kızarana kadar tut.",
      "Oda sıcaklığına inince buzdolabında 3 saat soğut."
    ],
    ipucu: "Tepsiye koyduğun su sütlacın altının kesilmesini önler, yalnızca üstü kızarır.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:S%C3%BCtla%C3%A7_in_Ankara.jpg" }
  },
  {
    id: "kunefe",
    ad: "Künefe",
    kategori: "tatli",
    ozet: "Tel kadayıf arasında uzayan peynir, üzerinde Antep fıstığı. Beklemeye gelmez.",
    alt: "Yuvarlak metal tabakta, ortasına Antep fıstığı konmuş künefe",
    odak: "50% 50%", yakin: 1, oneCikan: true,
    hazirlik: 20, pisirme: 20, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 300, birim: "gram", ad: "taze tel kadayıf" },
      { miktar: 250, birim: "gram", ad: "tuzsuz künefe peyniri" },
      { miktar: 125, birim: "gram", ad: "tereyağı" },
      { miktar: 1.5, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 1.5, birim: "su bardağı", ad: "su" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "limon suyu" },
      { miktar: 3, birim: "yemek kaşığı", ad: "çekilmiş Antep fıstığı" }
    ],
    adimlar: [
      "Şeker ve suyu 10 dakika kaynat, limon suyunu ekle, ocaktan al ve ılıt.",
      "Kadayıfı 1 santim boyunda kes. Eritilmiş tereyağıyla iyice ovarak karıştır.",
      "Yağlanmış künefe tabağına kadayıfın yarısını bastırarak yay.",
      "Peyniri kenarlarda boşluk bırakarak dağıt. Kalan kadayıfla kapat, yeniden bastır.",
      "Kısık ateşte, tabağı çevirerek altını 8 dakika kızart. Ters çevir, öbür yüzünü de kızart.",
      "Ilık şerbeti sıcak künefeye dök, fıstığı serp ve bekletmeden servis et."
    ],
    ipucu: "Künefe peyniri bulamazsan dil peynirini bir saat suda beklet, tuzu gitsin.",
    foto: { kisi: "Basak", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:K%C3%BCnefe_20230904.jpg" }
  }
];
