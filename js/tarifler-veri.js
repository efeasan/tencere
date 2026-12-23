/* ------------------------------------------------------------------
   TARİF VERİLERİ
   Sitedeki bütün tarifler bu dosyadaki TARIFLER dizisinde durur.
   Yeni tarif eklemek için kategorisinin altına aynı yapıda bir nesne yaz
   ve fotoğrafını "id.jpg" adıyla img ve img/orta klasörlerine koy.

   yakin : sinideki yuvarlak tabakta fotoğraf kaç kat yakınlaştırılsın
   odak  : yakınlaştırma fotoğrafın hangi noktasına doğru olsun (yatay dikey)
------------------------------------------------------------------- */

const KATEGORILER = [
  { id: "corba", ad: "Çorbalar", tekil: "Çorba", tarif: "ezogelin" },
  { id: "ana-yemek", ad: "Ana yemekler", tekil: "Ana yemek", tarif: "izmir-kofte" },
  { id: "kebap", ad: "Kebap ve köfte", tekil: "Kebap ve köfte", tarif: "adana-kebap" },
  { id: "sebze", ad: "Sebze ve dolma", tekil: "Sebze ve dolma", tarif: "yaprak-sarma" },
  { id: "pilav", ad: "Pilavlar", tekil: "Pilav", tarif: "sehriyeli-pilav" },
  { id: "hamur-isi", ad: "Hamur işleri", tekil: "Hamur işi", tarif: "sigara-boregi" },
  { id: "meze", ad: "Meze ve salata", tekil: "Meze ve salata", tarif: "coban-salata" },
  { id: "kahvalti", ad: "Kahvaltı", tekil: "Kahvaltı", tarif: "menemen" },
  { id: "tatli", ad: "Tatlılar", tekil: "Tatlı", tarif: "baklava" },
  { id: "icecek", ad: "İçecekler", tekil: "İçecek", tarif: "turk-kahvesi" }
];

const TARIFLER = [
  /* ---------- ÇORBALAR ---------- */
  {
    id: "ezogelin",
    ad: "Ezogelin çorbası",
    kategori: "corba",
    ozet: "Mercimek, bulgur ve pirinç aynı tencerede; nanesi en sonda, tereyağında.",
    alt: "Beyaz kâsede, üzerine maydanoz yaprakları konmuş turuncu ezogelin çorbası",
    odak: "50% 50%", yakin: 1,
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
    foto: { kisi: "Karyna Panchenko", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-bowl-of-carrot-soup-with-parsley-on-top-2beCqCd8mAc" }
  },
  {
    id: "toyga",
    ad: "Toyga çorbası",
    kategori: "corba",
    ozet: "Yarma ve nohutla koyulaşan, naneli yoğurt çorbası. Tek başına öğün olur.",
    alt: "Nohutlu ve naneli, yoğurtlu toyga çorbası, içinde kaşık",
    odak: "50% 50%", yakin: 1,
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
  {
    id: "mercimek-corbasi",
    ad: "Mercimek çorbası",
    kategori: "corba",
    ozet: "Kırmızı mercimek, havuç ve patates. Süzülmüş kadar pürüzsüz, üzerinde kırmızı biberli tereyağı.",
    alt: "Beyaz kâsede mercimek çorbası, tabağın kenarında bir dilim limon",
    odak: "50% 20%", yakin: 1.3,
    hazirlik: 10, pisirme: 30, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1.5, birim: "su bardağı", ad: "kırmızı mercimek" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "adet", ad: "havuç" },
      { miktar: 1, birim: "adet", ad: "patates" },
      { miktar: 1, birim: "yemek kaşığı", ad: "un" },
      { miktar: 4, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 7, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kimyon" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "toz kırmızı biber" },
      { ad: "Tuz ve limon" }
    ],
    adimlar: [
      "Mercimeği suyu berraklaşana kadar yıka. Soğanı, havucu ve patatesi küçük doğra.",
      "Tereyağının yarısında soğanı 4 dakika çevir, unu ekle ve kokusu çıkana kadar kavur.",
      "Havucu, patatesi, mercimeği ve sıcak suyu ekle. Kısık ateşte 25 dakika pişir.",
      "Kimyonu ve tuzu kat, blenderdan geçir. Koyu geldiyse sıcak su ekle.",
      "Kalan tereyağını erit, kırmızı biberi içine at, çorbaya gezdir. Limonla servis et."
    ],
    ipucu: "Kaynarken üstte biriken köpüğü al, çorbanın rengi daha parlak olur.",
    foto: { kisi: "Abdul Raheem Kannath", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-cup-of-tea-and-a-muffin-on-a-table-91DlxqZY4Jo" }
  },
  {
    id: "yayla-corbasi",
    ad: "Yayla çorbası",
    kategori: "corba",
    ozet: "Pirinçli, naneli yoğurt çorbası. Kesilmemesinin sırrı ılıştırmada.",
    alt: "Beyaz kulplu kâsede, üzerine nane ve kızdırılmış yağ gezdirilmiş yoğurtlu çorba",
    odak: "50% 50%", yakin: 1,
    hazirlik: 10, pisirme: 30, kisi: 6, zorluk: "Orta",
    malzemeler: [
      { miktar: 0.5, birim: "su bardağı", ad: "pirinç" },
      { miktar: 6, birim: "su bardağı", ad: "su" },
      { miktar: 2, birim: "su bardağı", ad: "yoğurt" },
      { miktar: 1, birim: "adet", ad: "yumurta sarısı" },
      { miktar: 2, birim: "yemek kaşığı", ad: "un" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "kuru nane" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Pirinci yıka, suyla birlikte 20 dakika, taneler iyice yumuşayana kadar haşla.",
      "Yoğurdu, yumurta sarısını ve unu ayrı bir kapta pürüzsüz olana kadar çırp.",
      "Tencereden iki kepçe sıcak suyu yoğurda azar azar kat, karıştırarak ılıştır.",
      "Yoğurtlu karışımı ince ince tencereye dök. Kaynayana kadar aynı yöne karıştır, 5 dakika kısık ateşte pişir.",
      "Ocağı kapatınca tuzunu ekle. Tereyağını erit, naneyi içinde köpürt ve çorbaya gezdir."
    ],
    ipucu: "Tuzu en sonda at. Baştan atılan tuz yoğurdun kesilmesini kolaylaştırır.",
    foto: { kisi: "Igor Rand", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/cup-of-dessert-eYIsYAg2Oww" }
  },
  {
    id: "tarhana-corbasi",
    ad: "Tarhana çorbası",
    kategori: "corba",
    ozet: "Yazdan kurutulan yoğurtlu, domatesli hamurun kış çorbası. On beş dakikada koyulaşır.",
    alt: "Geniş kenarlı beyaz tabakta, ortasına maydanoz konmuş turuncu çorba",
    odak: "50% 45%", yakin: 1.35,
    hazirlik: 5, pisirme: 20, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 5, birim: "yemek kaşığı", ad: "toz tarhana" },
      { miktar: 6, birim: "su bardağı", ad: "su" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kuru nane" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "pul biber" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Tarhanayı bir bardak soğuk suda 15 dakika beklet, topakları aç.",
      "Tereyağının yarısında salçayı ve ezilmiş sarımsağı bir dakika kavur.",
      "Kalan suyu ekle. Isınınca tarhanalı karışımı süzerek dök.",
      "Kaynayana kadar hiç durmadan karıştır, sonra kısık ateşte 12 dakika pişir.",
      "Kalan tereyağında nane ile pul biberi köpürt, kâselere paylaştırdığın çorbaya gezdir."
    ],
    ipucu: "Tarhana kaynar suya doğrudan atılırsa topaklanır. Önce mutlaka soğuk suda aç. Tuzunu tattıktan sonra ayarla.",
    foto: { kisi: "Jezebel Rose", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/soup-in-white-ceramic-bowl-KGw62KtHzxA" }
  },
  {
    id: "dugun-corbasi",
    ad: "Düğün çorbası",
    kategori: "corba",
    ozet: "Didiklenmiş kuzu eti, yumurtalı limonlu terbiye. Kalabalık sofraların çorbası.",
    alt: "Beyaz kâsede, üstünde kızarmış tereyağı olan düğün çorbası",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 100, kisi: 6, zorluk: "Orta",
    malzemeler: [
      { miktar: 500, birim: "gram", ad: "kemikli kuzu gerdan" },
      { miktar: 8, birim: "su bardağı", ad: "su" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "adet", ad: "havuç" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 4, birim: "yemek kaşığı", ad: "un" },
      { miktar: 2, birim: "adet", ad: "yumurta sarısı" },
      { miktar: 1, birim: "adet", ad: "limonun suyu" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "toz kırmızı biber" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Eti bütün soğan ve havuçla suya koy. Köpüğünü al, kısık ateşte 90 dakika haşla.",
      "Eti çıkar, kemiğinden ayırıp didikle. Suyunu süz.",
      "Tereyağının yarısında unu 2 dakika kavur. Et suyunu azar azar ekleyip çırparak koyulaştır.",
      "Yumurta sarısını limon suyuyla çırp, sıcak çorbadan iki kepçeyle ılıştır ve tencereye ince ince dök.",
      "Eti geri koy, kaynatmadan ısıt, tuzunu ayarla.",
      "Kalan tereyağında kırmızı biberi yak ve üzerine gezdir."
    ],
    ipucu: "Terbiyeden sonra çorbayı kaynatma, yumurta kesilir. Kenarları titremeye başlayınca altını kapat.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Wedding_soup_from_the_Turkish_cuisine.jpg" }
  },
  {
    id: "iskembe-corbasi",
    ad: "İşkembe çorbası",
    kategori: "corba",
    ozet: "Sarımsaklı sirkesiyle gece yarısının çorbası. Uzun pişer, emeğini belli eder.",
    alt: "Beyaz kâsede işkembe çorbası, kaşıkta işkembe parçaları",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 150, kisi: 6, zorluk: "Zor",
    malzemeler: [
      { miktar: 750, birim: "gram", ad: "temizlenmiş dana işkembe" },
      { miktar: 10, birim: "su bardağı", ad: "su" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 4, birim: "yemek kaşığı", ad: "un" },
      { miktar: 1, birim: "adet", ad: "yumurta sarısı" },
      { miktar: 0.5, birim: "adet", ad: "limonun suyu" },
      { miktar: 5, birim: "diş", ad: "sarımsak" },
      { miktar: 0.5, birim: "çay bardağı", ad: "sirke" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "pul biber" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "İşkembeyi bol suda yıka, 10 dakika kaynat ve ilk suyunu dök.",
      "Yeni suyu ve bütün soğanı ekle. Kısık ateşte 2 saat, çatal rahat girene kadar pişir.",
      "İşkembeyi çıkarıp küçük küp doğra, suyunu süz.",
      "Tereyağının yarısında unu kavur, işkembe suyunu azar azar ekleyip çırp. Doğradığın işkembeyi kat, 10 dakika kaynat.",
      "Yumurta sarısını limonla çırp, sıcak çorbayla ılıştırıp tencereye ekle ve ocağı kapat.",
      "Ezilmiş sarımsağı sirkeyle karıştır. Çorbayı biberli tereyağı ve sarımsaklı sirkeyle servis et."
    ],
    ipucu: "Düdüklü tencerede işkembe 50 dakikada yumuşar.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Turkish_tripe_soup_(details).jpg" }
  },
  {
    id: "beyran",
    ad: "Beyran",
    kategori: "corba",
    ozet: "Antep'in sabah çorbası: didiklenmiş kuzu, pirinç, bol sarımsak ve acı.",
    alt: "Metal kapta kırmızı beyran, kaşıkta didiklenmiş et",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 180, kisi: 4, zorluk: "Zor",
    malzemeler: [
      { miktar: 750, birim: "gram", ad: "kemikli kuzu gerdan" },
      { miktar: 10, birim: "su bardağı", ad: "su" },
      { miktar: 0.5, birim: "su bardağı", ad: "pirinç" },
      { miktar: 6, birim: "diş", ad: "sarımsak" },
      { miktar: 2, birim: "yemek kaşığı", ad: "kuyruk yağı ya da tereyağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "biber salçası" },
      { miktar: 1, birim: "yemek kaşığı", ad: "pul biber" },
      { ad: "Tuz ve limon" }
    ],
    adimlar: [
      "Gerdanı suya koy, köpüğünü al ve çok kısık ateşte 3 saat, et kemikten ayrılana kadar pişir.",
      "Pirinci ayrı tencerede diri kalacak şekilde haşlayıp süz.",
      "Eti didikle, suyunu süz ve sıcak tut.",
      "Yağda ezilmiş sarımsağı, salçayı ve pul biberi bir dakika çevir.",
      "Güveç kâselere önce pirinci, sonra eti koy. Biberli sarımsaklı yağı paylaştır, üstüne kaynar et suyu doldur.",
      "Kâseleri ocakta fokurdayana kadar ısıt, hemen servis et."
    ],
    ipucu: "Et suyunu bir gece dolapta bekletirsen üstte donan fazla yağı kolayca alırsın.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Beyran_soup.jpg" }
  },
  {
    id: "arabasi",
    ad: "Arabaşı çorbası",
    kategori: "corba",
    ozet: "Yozgat ve Konya kışlarının acılı tavuk çorbası. Kaşıkla kesilen un hamuruyla birlikte yutulur.",
    alt: "Beyaz kâsede turuncu renkli arabaşı çorbası",
    odak: "50% 50%", yakin: 1,
    hazirlik: 30, pisirme: 80, kisi: 6, zorluk: "Zor",
    malzemeler: [
      { miktar: 1, birim: "adet", ad: "bütün tavuk (yaklaşık 1,2 kilo)" },
      { miktar: 12, birim: "su bardağı", ad: "su" },
      { miktar: 6, birim: "yemek kaşığı", ad: "un" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 1, birim: "yemek kaşığı", ad: "pul biber" },
      { miktar: 1, birim: "su bardağı", ad: "hamuru için un" },
      { miktar: 5, birim: "su bardağı", ad: "hamuru için su" },
      { ad: "Tuz ve limon" }
    ],
    adimlar: [
      "Önce hamuru yap: bir bardak unu suyla çırp, tuz at ve muhallebi gibi koyulaşana kadar karıştırarak pişir.",
      "Hamuru ıslatılmış tepsiye iki parmak kalınlıkta dök, soğuyunca buzdolabında dondur.",
      "Tavuğu suda 50 dakika haşla, etini didikle, suyunu süz.",
      "Tereyağında 6 kaşık unu pembeleşene kadar kavur. Salçayı ve pul biberi ekle, tavuk suyunu azar azar çırparak kat.",
      "Etleri ekle, 15 dakika kaynat, tuzunu ayarla.",
      "Hamuru baklava dilimi kes. Kaşığa bir parça hamur al, sıcak çorbaya daldırıp limonla ye."
    ],
    ipucu: "Hamuru bir gün önceden dökersen daha düzgün kesilir.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Arabasi_soup.jpg" }
  },
  {
    id: "yuvalama",
    ad: "Yuvalama",
    kategori: "corba",
    ozet: "Nohut iriliğinde pirinçli köfteler, kuzu eti ve süzme yoğurt. Antep'in bayram yemeği.",
    alt: "Yoğurtlu yuvalama, kaşıkta küçük köfteler, üstünde naneli yağ",
    odak: "50% 50%", yakin: 1,
    hazirlik: 60, pisirme: 90, kisi: 6, zorluk: "Zor",
    malzemeler: [
      { miktar: 1, birim: "su bardağı", ad: "pirinç unu" },
      { miktar: 250, birim: "gram", ad: "yağsız çift çekilmiş kıyma" },
      { miktar: 500, birim: "gram", ad: "kuzu kuşbaşı" },
      { miktar: 1, birim: "su bardağı", ad: "haşlanmış nohut" },
      { miktar: 3, birim: "su bardağı", ad: "süzme yoğurt" },
      { miktar: 1, birim: "adet", ad: "yumurta" },
      { miktar: 1, birim: "yemek kaşığı", ad: "un" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "kuru nane" },
      { miktar: 8, birim: "su bardağı", ad: "su" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Pirinç ununu kıyma, tuz ve karabiberle yoğur, gerekirse birkaç kaşık su ekle. Sert bir hamur olsun.",
      "Islak elle nohut kadar parçalar koparıp yuvarla.",
      "Kuzu etini suyla kısık ateşte bir saat haşla.",
      "Nohudu ve köfteleri kaynayan et suyuna at, 15 dakika pişir.",
      "Yoğurdu yumurta ve unla çırp, et suyuyla ılıştır, karıştırarak tencereye ekle. Bir taşım kaynat.",
      "Tereyağında naneyi köpürt ve üzerine gezdir."
    ],
    ipucu: "Yuvarladığın köfteleri unlu tepside bekletirsen birbirine yapışmaz.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Yuvalama_or_yuvarlama_(details).jpg" }
  },
  {
    id: "domates-corbasi",
    ad: "Domates çorbası",
    kategori: "corba",
    ozet: "Yazlık domatesten, üstünde eriyen kaşarla. Çocukların itiraz etmediği çorba.",
    alt: "Desenli kâsede, ortasına fesleğen konmuş domates çorbası",
    odak: "50% 50%", yakin: 1,
    hazirlik: 10, pisirme: 25, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 6, birim: "adet", ad: "olgun domates" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 3, birim: "yemek kaşığı", ad: "un" },
      { miktar: 4, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 1, birim: "su bardağı", ad: "süt" },
      { miktar: 1, birim: "çay bardağı", ad: "rendelenmiş kaşar" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Domateslerin kabuğunu soy, rendele.",
      "Tereyağında unu 2 dakika kavur, salçayı ekleyip bir dakika daha çevir.",
      "Domatesi ekle, 5 dakika pişir.",
      "Sıcak suyu çırparak kat, 12 dakika kısık ateşte kaynat.",
      "Sütü ılıtıp ekle, blenderdan geçir. Tuz ve karabiberle tatlandır.",
      "Kâselere paylaştır, kaşarı serp."
    ],
    ipucu: "Domatesin ekşiyse yarım tatlı kaşığı şeker tadını dengeler.",
    foto: { kisi: "Julia Kicova", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/brown-soup-on-white-and-blue-ceramic-bowl-Qct8v6wdyRs" }
  },
  {
    id: "sehriye-corbasi",
    ad: "Şehriye çorbası",
    kategori: "corba",
    ozet: "Hasta olana da acelesi olana da. Domatesli, limonlu tel şehriye.",
    alt: "Beyaz kâsede salçalı tel şehriye çorbası",
    odak: "50% 50%", yakin: 1,
    hazirlik: 5, pisirme: 20, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1, birim: "çay bardağı", ad: "tel ya da arpa şehriye" },
      { miktar: 2, birim: "adet", ad: "domates" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 2, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 5, birim: "su bardağı", ad: "et ya da tavuk suyu" },
      { miktar: 0.25, birim: "demet", ad: "maydanoz" },
      { ad: "Tuz, karabiber ve limon" }
    ],
    adimlar: [
      "Domatesleri rendele.",
      "Tereyağında salçayı bir dakika kavur, domatesi ekle ve 3 dakika pişir.",
      "Et suyunu kat, kaynamaya bırak.",
      "Şehriyeyi ekle, 10 dakika yumuşayana kadar pişir.",
      "Tuzunu ayarla, kıyılmış maydanozu at ve limonla servis et."
    ],
    ipucu: "Şehriye bekledikçe suyu çeker. Ertesi güne kalırsa ısıtırken sıcak su ekle.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Tel_%C5%9Fehriye_(Turkish_soup).jpg" }
  },
  {
    id: "tavuk-corbasi",
    ad: "Pirinçli tavuk çorbası",
    kategori: "corba",
    ozet: "Didiklenmiş tavuk, pirinç ve limon. Soğuk algınlığının bilinen ilacı.",
    alt: "Beyaz kâsede pirinçli tavuk çorbası, içinde kaşık",
    odak: "50% 50%", yakin: 1,
    hazirlik: 10, pisirme: 55, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 2, birim: "adet", ad: "kemikli tavuk but" },
      { miktar: 8, birim: "su bardağı", ad: "su" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "çay bardağı", ad: "pirinç" },
      { miktar: 2, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 0.25, birim: "demet", ad: "maydanoz" },
      { ad: "Tuz, karabiber ve limon" }
    ],
    adimlar: [
      "Tavuğu ve bütün soğanı suya koy. Köpüğünü alıp 35 dakika haşla.",
      "Tavuğu çıkar, derisini ayır ve etini didikle.",
      "Suyunu süzüp yeniden kaynat, yıkanmış pirinci ekle ve 15 dakika pişir.",
      "Eti geri koy, tuz ve karabiberle tatlandır.",
      "Eritilmiş tereyağını ve kıyılmış maydanozu ekle, limonla servis et."
    ],
    ipucu: "Göğüs eti yerine but kullan, hem suyu lezzetli olur hem et kurumaz.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Tavuk_soup.jpg" }
  },
  {
    id: "balik-corbasi",
    ad: "Balık çorbası",
    kategori: "corba",
    ozet: "Beyaz etli balık, havuç, patates ve limonlu terbiye. Kılçığı baştan ayıklanır, kaşıkla yenir.",
    alt: "Havuçlu, biberli açık renk balık çorbası, içinde kaşık",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 35, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 600, birim: "gram", ad: "levrek ya da mezgit" },
      { miktar: 6, birim: "su bardağı", ad: "su" },
      { miktar: 1, birim: "adet", ad: "havuç" },
      { miktar: 1, birim: "adet", ad: "patates" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 2, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 2, birim: "yemek kaşığı", ad: "un" },
      { miktar: 1, birim: "adet", ad: "yumurta sarısı" },
      { miktar: 1, birim: "adet", ad: "limonun suyu" },
      { miktar: 0.25, birim: "demet", ad: "maydanoz" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Balığı soğanın yarısıyla suda 12 dakika haşla. Eti ayıkla, suyunu süz.",
      "Kalan soğanı, havucu ve patatesi küçük küp doğra.",
      "Zeytinyağında sebzeleri 5 dakika çevir, unu ekle ve bir dakika kavur.",
      "Balık suyunu kat, sebzeler yumuşayana kadar 15 dakika pişir.",
      "Yumurta sarısı ile limonu çırp, çorbayla ılıştırıp tencereye ekle.",
      "Balık etini ve maydanozu kat, kaynatmadan ısıtıp servis et."
    ],
    ipucu: "Kılçığı kaçırmamak için balık suyunu ince süzgeçten geçir, eti de elinle yokla.",
    foto: { kisi: "Benreis", lisans: "CC BY 3.0", lisansAdresi: "https://creativecommons.org/licenses/by/3.0", sayfa: "https://commons.wikimedia.org/wiki/File:Bal%C4%B1k_%C3%A7orbas%C4%B1_Beykoz_Koru_Sosyal_Tesisleri.JPG" }
  },
  {
    id: "ayran-corbasi",
    ad: "Ayran aşı çorbası",
    kategori: "corba",
    ozet: "Doğu'nun soğuk çorbası. Buğday, nohut ve taze otlar buz gibi yoğurdun içinde.",
    alt: "Beyaz kâsede kuru naneli, soğuk ayran aşı çorbası",
    odak: "50% 50%", yakin: 1,
    hazirlik: 10, pisirme: 45, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1, birim: "su bardağı", ad: "aşurelik buğday, geceden ıslatılmış" },
      { miktar: 1, birim: "su bardağı", ad: "haşlanmış nohut" },
      { miktar: 4, birim: "su bardağı", ad: "yoğurt" },
      { miktar: 3, birim: "su bardağı", ad: "soğuk su" },
      { miktar: 0.5, birim: "demet", ad: "dereotu" },
      { miktar: 0.5, birim: "demet", ad: "taze nane" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Buğdayı bol suda 45 dakika, taneleri açılana kadar haşla. Süz ve soğut.",
      "Yoğurdu soğuk su ve tuzla çırpıp ayran kıvamına getir.",
      "Buğdayı ve nohudu ekle.",
      "Dereotunu ve naneyi ince kıy, karıştır.",
      "Buzdolabında en az bir saat soğutup servis et."
    ],
    ipucu: "Buğdayı soğumadan yoğurda katma, çorba sulanır.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Ayran_a%C5%9F%C4%B1_(cold_soup_from_Turkey).jpg" }
  },
  {
    id: "analikizli",
    ad: "Analı kızlı",
    kategori: "corba",
    ozet: "İri içli köfte ana, küçük bulgur topları kız. Çukurova ve Malatya'nın ekşili salçalı çorbası.",
    alt: "Sarı kâsede salçalı suda irili ufaklı bulgur köfteleri",
    odak: "50% 50%", yakin: 1,
    hazirlik: 60, pisirme: 70, kisi: 6, zorluk: "Zor",
    malzemeler: [
      { miktar: 2, birim: "su bardağı", ad: "köftelik ince bulgur" },
      { miktar: 200, birim: "gram", ad: "yağsız çift çekilmiş kıyma" },
      { miktar: 1, birim: "yemek kaşığı", ad: "irmik" },
      { miktar: 250, birim: "gram", ad: "iç için kıyma" },
      { miktar: 2, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "su bardağı", ad: "haşlanmış nohut" },
      { miktar: 2, birim: "yemek kaşığı", ad: "biber salçası" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 2, birim: "yemek kaşığı", ad: "nar ekşisi" },
      { miktar: 8, birim: "su bardağı", ad: "et suyu" },
      { miktar: 1, birim: "yemek kaşığı", ad: "kuru nane" },
      { ad: "Tuz ve pul biber" }
    ],
    adimlar: [
      "İç için soğanı ve kıymayı kavur, tuz ve pul biberle tatlandırıp soğut.",
      "Bulguru bir bardak ılık suyla ıslat, yağsız kıyma, irmik ve tuzla macun gibi olana kadar yoğur.",
      "Hamurun yarısından ceviz kadar parçalar alıp oy, içine kavrulmuş kıyma koyup kapat. Kalanını nohut iriliğinde yuvarla.",
      "Tereyağında salçayı kavur, et suyunu ve nohudu ekleyip kaynat.",
      "Önce iri köfteleri, 5 dakika sonra küçükleri at. 15 dakika pişir.",
      "Nar ekşisini ekle, naneli tereyağıyla servis et."
    ],
    ipucu: "Yoğururken elini soğuk suya batır, hamur çatlamaz.",
    foto: { kisi: "Yemekta", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Anal%C4%B1_K%C4%B1zl%C4%B1_K%C3%B6fte.jpg" }
  },
  {
    id: "kara-lahana",
    ad: "Kara lahana çorbası",
    kategori: "corba",
    ozet: "Barbunyalı, mısır unlu Karadeniz tenceresi. Yanında mısır ekmeği şart.",
    alt: "Beyaz kâsede barbunyalı kara lahana çorbası, içinde kaşık",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 60, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 2, birim: "demet", ad: "kara lahana" },
      { miktar: 1, birim: "su bardağı", ad: "haşlanmış barbunya" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 3, birim: "yemek kaşığı", ad: "mısır unu" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "biber salçası" },
      { miktar: 7, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { ad: "Tuz ve pul biber" }
    ],
    adimlar: [
      "Lahananın kalın saplarını ayır, yaprakları ince kıy.",
      "Kaynar suda 10 dakika haşlayıp acı suyunu dök.",
      "Soğanı tereyağında yumuşat, salçayı ve sarımsağı ekle.",
      "Lahanayı, barbunyayı ve sıcak suyu kat, 35 dakika pişir.",
      "Mısır ununu yarım bardak soğuk suyla aç, karıştırarak ekle.",
      "On dakika daha pişir, pul biberle servis et."
    ],
    ipucu: "Mısır ununu kuru atma, topaklanır.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Pancar_soup.jpg" }
  },

  /* ---------- ANA YEMEKLER ---------- */
  {
    id: "karniyarik",
    ad: "Karnıyarık",
    kategori: "ana-yemek",
    ozet: "Kızarmış patlıcanın içi domatesli kıymayla dolar, fırında kendi sosunu bulur.",
    alt: "Tepside kıymalı, üzeri kırmızı biberli karnıyarıklar",
    odak: "50% 50%", yakin: 1, oneCikan: true,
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
    alt: "Domates soslu kuru fasulyenin yakından görünüşü, üzerinde kıyılmış yeşillik",
    odak: "50% 50%", yakin: 1, oneCikan: true,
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
    foto: { kisi: "Markus Sandhofer", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/green-and-orange-vegetable-dish-5KdRIy3g9Pk" }
  },
  {
    id: "izmir-kofte",
    ad: "İzmir köfte",
    kategori: "ana-yemek",
    ozet: "Parmak köfte ve patates, domates sosunda birlikte fırınlanır.",
    alt: "Beyaz tabakta domates soslu köfte ve küp patates",
    odak: "50% 50%", yakin: 1,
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
    id: "tas-kebabi",
    ad: "Tas kebabı",
    kategori: "ana-yemek",
    ozet: "Kendi suyunda ağır ağır pişen kuşbaşı et. Yanında tereyağlı pilav ister.",
    alt: "Beyaz kâsede, koyu salçalı suyunda kuşbaşı etli tas kebabı",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 90, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 750, birim: "gram", ad: "dana ya da kuzu kuşbaşı" },
      { miktar: 2, birim: "adet", ad: "kuru soğan" },
      { miktar: 2, birim: "adet", ad: "domates" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 2, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 1, birim: "adet", ad: "defne yaprağı" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Eti kızgın tencerede, suyunu bırakıp çekene kadar çevir.",
      "Tereyağını ve yemeklik doğranmış soğanı ekle, 6 dakika kavur.",
      "Salçayı ve rendelenmiş domatesi kat, 3 dakika çevir.",
      "Sıcak suyu, defneyi ve karabiberi ekle. Kapağı kapat, çok kısık ateşte 75 dakika pişir.",
      "Et çatalla ayrılınca tuzunu at, 5 dakika daha pişirip servis et."
    ],
    ipucu: "Suyu soğuk eklersen et büzülür ve geç pişer.",
    foto: { kisi: "Nathan Dumlao", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/cooked-food-in-white-ceramic-bowl-1lAIRAsv3C4" }
  },
  {
    id: "hunkar-begendi",
    ad: "Hünkâr beğendi",
    kategori: "ana-yemek",
    ozet: "Közlenmiş patlıcanlı beşamelin üstünde tas kebabı. Saray mutfağından.",
    alt: "Patlıcan beğendi üstünde kuşbaşı et, közlenmiş biber ve domates",
    odak: "50% 50%", yakin: 1,
    hazirlik: 25, pisirme: 90, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 600, birim: "gram", ad: "kuzu kuşbaşı" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 2, birim: "adet", ad: "domates" },
      { miktar: 4, birim: "adet", ad: "bostan patlıcanı" },
      { miktar: 4, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 3, birim: "yemek kaşığı", ad: "un" },
      { miktar: 2, birim: "su bardağı", ad: "süt" },
      { miktar: 1, birim: "su bardağı", ad: "rendelenmiş kaşar" },
      { ad: "Tuz, karabiber ve muskat" }
    ],
    adimlar: [
      "Eti bir kaşık tereyağında kavur, soğanı, salçayı ve rendelenmiş domatesi ekle. Üstünü geçecek kadar sıcak suyla 80 dakika pişir.",
      "Patlıcanları kabuğu yanana kadar közle, soy, suyunu süz ve kıy.",
      "Kalan tereyağında unu 2 dakika kavur. Ilık sütü çırparak ekle, koyulaştır.",
      "Patlıcanı ve kaşarı kat, muskat ve tuzla tatlandırıp 3 dakika karıştır.",
      "Beğendiyi tabağa yay, ortasına eti suyuyla koy."
    ],
    ipucu: "Soyduğun patlıcana birkaç damla limon sıkarsan rengi kararmaz.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:H%C3%BCnkarbe%C4%9Fendi.jpg" }
  },
  {
    id: "kuzu-tandir",
    ad: "Kuzu tandır",
    kategori: "ana-yemek",
    ozet: "Dört saat kısık fırın, neredeyse sıfır emek. Et kemikten kendiliğinden ayrılır.",
    alt: "Kâsede sebzelerin üzerine konmuş, sosu gezdirilmiş kuzu incik",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 240, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 2000, birim: "gram", ad: "kemikli kuzu kol ya da but" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "tuz" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "karabiber" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kekik" },
      { miktar: 2, birim: "adet", ad: "kuru soğan" },
      { miktar: 6, birim: "diş", ad: "sarımsak" },
      { miktar: 1, birim: "su bardağı", ad: "sıcak su" }
    ],
    adimlar: [
      "Eti bir saat önceden dolaptan çıkar. Tuz, karabiber ve kekikle her yanını ov.",
      "Fırın kabının altına iri doğranmış soğanı ve sarımsağı koy, eti üstüne yerleştir.",
      "Tereyağını parça parça etin üstüne dağıt, suyu kenardan dök.",
      "Önce yağlı kâğıt, sonra folyoyla sıkıca kapat.",
      "160 derecede 3,5 saat pişir.",
      "Folyoyu aç, 220 derecede 20 dakika üstünü kızart."
    ],
    ipucu: "Kapta biriken suyu süzüp pilavını onunla pişir.",
    foto: { kisi: "Neil Marshall", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/lamb-shank-with-mashed-potatoes-and-vegetables-2nJ7fYeuXVI" }
  },
  {
    id: "et-kavurma",
    ad: "Kavurma",
    kategori: "ana-yemek",
    ozet: "Bayramın ilk yemeği. Et, kendi yağı ve tuz; başka bir şey istemez.",
    alt: "Kuşbaşı kuzu kavurma, bulgur pilavı, domates ve sumaklı soğan",
    odak: "50% 50%", yakin: 1,
    hazirlik: 10, pisirme: 100, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1000, birim: "gram", ad: "yağlı kuzu ya da dana kuşbaşı" },
      { miktar: 100, birim: "gram", ad: "kuyruk ya da iç yağı" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tuz" },
      { miktar: 1, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 1, birim: "çay kaşığı", ad: "karabiber" }
    ],
    adimlar: [
      "Yağı küçük doğra, tencerede kısık ateşte erit.",
      "Eti ekle, yüksek ateşte suyunu salıp çekene kadar çevir.",
      "Sıcak suyu kat, kapağını kapat ve kısık ateşte 75 dakika pişir.",
      "Kapağı aç, et kendi yağında cızırdayıp kızarana kadar çevir.",
      "Tuzunu ve karabiberini sonda ekle."
    ],
    ipucu: "Soğuyan kavurmayı kendi yağıyla kavanozlarsan buzdolabında bir hafta durur.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Kavurma_(lamb).jpg" }
  },
  {
    id: "guvec",
    ad: "Etli sebze güveci",
    kategori: "ana-yemek",
    ozet: "Patlıcan, kabak, biber ve et toprak kapta. Hepsi bir kerede girer, fırın halleder.",
    alt: "Toprak güveç kaplarında biberli, domatesli etli güveç",
    odak: "50% 50%", yakin: 1,
    hazirlik: 25, pisirme: 120, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 600, birim: "gram", ad: "kuzu ya da dana kuşbaşı" },
      { miktar: 2, birim: "adet", ad: "patlıcan" },
      { miktar: 2, birim: "adet", ad: "kabak" },
      { miktar: 2, birim: "adet", ad: "patates" },
      { miktar: 3, birim: "adet", ad: "yeşil biber" },
      { miktar: 4, birim: "adet", ad: "domates" },
      { miktar: 2, birim: "adet", ad: "kuru soğan" },
      { miktar: 5, birim: "diş", ad: "sarımsak" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 4, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 1, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz, karabiber ve kekik" }
    ],
    adimlar: [
      "Patlıcanı iri doğra, tuzlu suda 15 dakika beklet ve kurula.",
      "Kalan sebzeleri aynı irilikte doğra.",
      "Güvecin dibine soğanı ve eti, üstüne patates, patlıcan, kabak ve biberi kat kat koy. Arada tuzla.",
      "En üste domatesi ve bütün sarımsakları yerleştir.",
      "Salçayı sıcak suyla aç, zeytinyağı ve kekikle birlikte gezdir.",
      "Kapağını kapatıp 180 derecede 105 dakika, kapaksız 15 dakika pişir."
    ],
    ipucu: "Toprak güveci soğuk fırına koy. Ani ısı kabı çatlatır.",
    foto: { kisi: "Hakan Çınar", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/clay-pots-filled-with-stewed-meat-and-vegetables-QFGOSN99_lU" }
  },
  {
    id: "kadinbudu-kofte",
    ad: "Kadınbudu köfte",
    kategori: "ana-yemek",
    ozet: "Pirinçli köfte, yumurtaya bulanıp kızarır. Dışı ince bir kabuk, içi yumuşacık.",
    alt: "İki kadınbudu köfte, patates püresi ve yeşil biber",
    odak: "50% 50%", yakin: 1,
    hazirlik: 35, pisirme: 20, kisi: 6, zorluk: "Orta",
    malzemeler: [
      { miktar: 600, birim: "gram", ad: "dana kıyma" },
      { miktar: 0.5, birim: "su bardağı", ad: "pirinç" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 3, birim: "adet", ad: "yumurta" },
      { miktar: 1, birim: "su bardağı", ad: "un" },
      { miktar: 1, birim: "su bardağı", ad: "kızartmak için sıvı yağ" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Pirinci yumuşayana kadar haşla, süzüp soğut.",
      "Kıymanın yarısını ince doğranmış soğanla kavur, ılıt.",
      "Kavrulmuş kıymayı çiğ kıyma, pirinç, maydanoz, bir yumurta, tuz ve karabiberle yoğur.",
      "Yassı oval köfteler yap, buzdolabında yarım saat beklet.",
      "Önce una, sonra çırpılmış kalan yumurtaya bula.",
      "Kızgın yağda her yüzünü 3-4 dakika kızart, kâğıt havluya al."
    ],
    ipucu: "Köfteyi önce una bulamazsan yumurta tutunmaz, tavada soyulur.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Kad%C4%B1nbudu_k%C3%B6fte.jpg" }
  },
  {
    id: "eksili-kofte",
    ad: "Ekşili köfte",
    kategori: "ana-yemek",
    ozet: "Pirinçli minik köfteler, havuç ve patatesle limonlu terbiyede.",
    alt: "Beyaz kulplu kapta, suyunun içinde köfteler",
    odak: "50% 50%", yakin: 1,
    hazirlik: 30, pisirme: 35, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 500, birim: "gram", ad: "dana kıyma" },
      { miktar: 0.33, birim: "su bardağı", ad: "pirinç" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 2, birim: "adet", ad: "havuç" },
      { miktar: 2, birim: "adet", ad: "patates" },
      { miktar: 3, birim: "yemek kaşığı", ad: "un" },
      { miktar: 5, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 1, birim: "adet", ad: "yumurta sarısı" },
      { miktar: 1, birim: "adet", ad: "limonun suyu" },
      { miktar: 2, birim: "yemek kaşığı", ad: "yoğurt" },
      { miktar: 1, birim: "yemek kaşığı", ad: "tereyağı" },
      { ad: "Tuz, karabiber ve kuru nane" }
    ],
    adimlar: [
      "Soğanı rendele. Kıyma, yıkanmış pirinç, tuz ve karabiberle yoğur, fındıktan büyük köfteler yuvarla.",
      "Köfteleri unlu tepside sallayarak una bula.",
      "Havucu ve patatesi küp doğra, kaynar suda 8 dakika pişir.",
      "Köfteleri ekle, kısık ateşte 20 dakika pişir.",
      "Yumurta sarısını, yoğurdu ve limonu çırp, yemeğin suyuyla ılıştırıp ince ince dök.",
      "Kaynatmadan 2 dakika ısıt, naneli tereyağıyla servis et."
    ],
    ipucu: "Köfteyi attıktan sonra ilk 5 dakika karıştırma, tencereyi hafifçe salla.",
    foto: { kisi: "Yana Gorbunova", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-bowl-of-soup-on-a-table-with-a-spoon-3ilHThxsymM" }
  },
  {
    id: "dalyan-kofte",
    ad: "Dalyan köfte",
    kategori: "ana-yemek",
    ozet: "Rulo köftenin ortasında haşlanmış yumurta, havuç ve bezelye. Dilimleyince çiçek gibi.",
    alt: "İçinde havuç ve bezelye olan dalyan köfte dilimi, pilav ve salata",
    odak: "50% 50%", yakin: 1,
    hazirlik: 30, pisirme: 50, kisi: 6, zorluk: "Orta",
    malzemeler: [
      { miktar: 800, birim: "gram", ad: "dana kıyma" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "su bardağı", ad: "galeta unu" },
      { miktar: 5, birim: "adet", ad: "yumurta" },
      { miktar: 1, birim: "adet", ad: "havuç" },
      { miktar: 0.5, birim: "su bardağı", ad: "bezelye" },
      { miktar: 3, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 1, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz, karabiber ve kimyon" }
    ],
    adimlar: [
      "Dört yumurtayı 9 dakika haşlayıp soy. Havucu küp doğra, bezelyeyle birlikte haşla.",
      "Kıymayı rendelenmiş soğan, galeta unu, kalan yumurta ve baharatla yoğur.",
      "Eti yağlı kâğıtta dikdörtgen aç. Sebzeleri yay, yumurtaları ortaya dizip kâğıt yardımıyla rulo yap.",
      "Ruloyu tepsiye al, üstüne zeytinyağı sür.",
      "Salçayı sıcak suyla açıp tepsiye dök. 190 derecede 45 dakika pişir.",
      "On dakika dinlendir, kalın dilimle."
    ],
    ipucu: "Sıcakken kesersen dağılır. Dinlenmesini bekle, keskin bıçak kullan.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Dalyan_k%C3%B6fte_with_pilav.jpg" }
  },
  {
    id: "keskek",
    ad: "Keşkek",
    kategori: "ana-yemek",
    ozet: "Buğday ile et dövüle dövüle tek lokma olur. Düğünlerde kazanla pişer.",
    alt: "Beyaz tabakta keşkek, yanında et yemeği",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 180, kisi: 8, zorluk: "Orta",
    malzemeler: [
      { miktar: 3, birim: "su bardağı", ad: "aşurelik buğday, geceden ıslatılmış" },
      { miktar: 750, birim: "gram", ad: "kemikli kuzu ya da tavuk" },
      { miktar: 10, birim: "su bardağı", ad: "su" },
      { miktar: 100, birim: "gram", ad: "tereyağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "toz kırmızı biber" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Buğdayı, eti ve suyu geniş tencereye koy. Kaynayınca köpüğünü al.",
      "Kapağını kapat, çok kısık ateşte 2,5 saat pişir. Suyu azalırsa sıcak su ekle.",
      "Eti çıkar, kemiklerini ayıkla, didikleyip geri koy.",
      "Tahta kaşıkla ya da tokmakla 15 dakika, sakız gibi uzayana kadar döv.",
      "Tuzunu ayarla, tabaklara yay.",
      "Tereyağında kırmızı biberi yak ve üzerine gezdir."
    ],
    ipucu: "Blender kullanma, buğday yapışkan bir lapaya döner. Dövmek liflerini korur.",
    foto: { kisi: "Jim4ewa", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Keshkek_Ludogorie.jpg" }
  },
  {
    id: "ankara-tava",
    ad: "Ankara tava",
    kategori: "ana-yemek",
    ozet: "Haşlanmış kuzu ve arpa şehriye aynı tepside. Et suyunu şehriye içer.",
    alt: "Beyaz tabakta etli arpa şehriyeli Ankara tava",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 100, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1000, birim: "gram", ad: "kemikli kuzu eti" },
      { miktar: 2, birim: "su bardağı", ad: "arpa şehriye" },
      { miktar: 2, birim: "adet", ad: "domates" },
      { miktar: 2, birim: "adet", ad: "yeşil biber" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 6, birim: "su bardağı", ad: "su" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Eti soğanla birlikte suda 70 dakika haşla. Suyunu süz, 4 bardağını ayır.",
      "Şehriyeyi tereyağında altın rengi olana kadar kavur.",
      "Salçayı, doğranmış biberi ve domatesi ekle, 3 dakika çevir.",
      "Şehriyeyi tepsiye al, sıcak et suyunu, tuzu ve karabiberi ekle.",
      "Etleri üstüne yerleştir, 200 derecede 25-30 dakika, suyunu çekene kadar pişir.",
      "Fırından çıkınca 10 dakika dinlendir."
    ],
    ipucu: "Şehriyeyi iyi kavur, hem rengi güzelleşir hem birbirine yapışmaz.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Ankara_tava_(student_restaurant).jpg" }
  },
  {
    id: "belen-tava",
    ad: "Belen tava",
    kategori: "ana-yemek",
    ozet: "Hatay'ın Belen ilçesinden güveçte kuşbaşı, biber, domates ve sarımsak.",
    alt: "Toprak kapta domatesli Belen tava, üstünde maydanoz",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 50, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 600, birim: "gram", ad: "dana ya da kuzu kuşbaşı" },
      { miktar: 5, birim: "adet", ad: "domates" },
      { miktar: 4, birim: "adet", ad: "yeşil biber" },
      { miktar: 1, birim: "adet", ad: "kapya biber" },
      { miktar: 6, birim: "diş", ad: "sarımsak" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "biber salçası" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "pul biber" },
      { ad: "Tuz ve kekik" }
    ],
    adimlar: [
      "Eti küçük doğra, tereyağında suyunu çekene kadar kavur.",
      "Dilimlenmiş sarımsağı ve biberleri ekle, 5 dakika çevir.",
      "Salçayı, soyulmuş ve küp doğranmış domatesi, pul biberi ve kekiği kat.",
      "Yağlanmış güvece aktar.",
      "200 derecede 35 dakika, suyu koyulaşana kadar pişir. Yanında ekmekle servis et."
    ],
    ipucu: "Üstüne kaşar serpeceksen son 5 dakikada serp, erken eklersen kurur.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Belen_tava.jpg" }
  },
  {
    id: "kapuska",
    ad: "Kapuska",
    kategori: "ana-yemek",
    ozet: "Lahananın en kolay hâli. Kıymalı, salçalı, bol karabiberli.",
    alt: "Beyaz tabakta etli kapuska",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 45, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1000, birim: "gram", ad: "beyaz lahana" },
      { miktar: 300, birim: "gram", ad: "dana kıyma" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 2, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "biber salçası" },
      { miktar: 0.33, birim: "su bardağı", ad: "pirinç" },
      { miktar: 4, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 1.5, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz, karabiber ve pul biber" }
    ],
    adimlar: [
      "Lahanayı iri kareler hâlinde doğra.",
      "Soğanı zeytinyağında yumuşat, kıymayı ekleyip suyunu çekene kadar kavur.",
      "Salçaları ve baharatı kat, bir dakika çevir.",
      "Lahanayı ekle, hacmi inene kadar 5 dakika karıştır.",
      "Yıkanmış pirinci ve sıcak suyu ekle. Kısık ateşte, kapağı kapalı 30 dakika pişir.",
      "Yoğurtla servis et."
    ],
    ipucu: "Lahana kendi suyunu salar, bu yüzden suyu az koy.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Kapuska_with_veal.jpg" }
  },
  {
    id: "kuzu-haslama",
    ad: "Kuzu haşlama",
    kategori: "ana-yemek",
    ozet: "Kemikli kuzu, patates, havuç ve limonlu berrak suyu.",
    alt: "Suyunda kuzu incik, patates ve havuç",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 100, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1000, birim: "gram", ad: "kemikli kuzu incik ya da gerdan" },
      { miktar: 8, birim: "su bardağı", ad: "su" },
      { miktar: 3, birim: "adet", ad: "patates" },
      { miktar: 2, birim: "adet", ad: "havuç" },
      { miktar: 8, birim: "adet", ad: "arpacık soğan" },
      { miktar: 1, birim: "adet", ad: "defne yaprağı" },
      { miktar: 1, birim: "adet", ad: "limonun suyu" },
      { miktar: 0.25, birim: "demet", ad: "maydanoz" },
      { ad: "Tuz ve tane karabiber" }
    ],
    adimlar: [
      "Eti soğuk suya koy, kaynayınca köpüğünü al.",
      "Defneyi ve karabiberi ekle, kısık ateşte 70 dakika pişir.",
      "İri doğranmış havucu, soğanları ve patatesi kat, 25 dakika daha pişir.",
      "Tuzunu at, limon suyunu ekle ve ocağı kapat.",
      "Derin tabakta, maydanoz serpip suyuyla servis et."
    ],
    ipucu: "Suyu berrak kalsın istiyorsan hiç fokurdatma, yüzeyi hafif kıpırdasın yeter.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Kuzu_incik_(haslama).jpg" }
  },
  {
    id: "tavuk-haslama",
    ad: "Tavuk haşlama",
    kategori: "ana-yemek",
    ozet: "Bütün tavuk, birkaç sebze, bir tencere su. Hem yemek hem ertesi güne çorba.",
    alt: "Suyunda tavuk butları ve patates",
    odak: "50% 50%", yakin: 1,
    hazirlik: 10, pisirme: 50, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1, birim: "adet", ad: "bütün tavuk (yaklaşık 1,5 kilo)" },
      { miktar: 10, birim: "su bardağı", ad: "su" },
      { miktar: 3, birim: "adet", ad: "patates" },
      { miktar: 2, birim: "adet", ad: "havuç" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "adet", ad: "defne yaprağı" },
      { miktar: 0.25, birim: "demet", ad: "maydanoz" },
      { ad: "Tuz, tane karabiber ve limon" }
    ],
    adimlar: [
      "Tavuğu parçala ve soğuk suya koy. Kaynayınca köpüğünü al.",
      "Bütün soğanı, defneyi ve karabiberi ekle, kısık ateşte 25 dakika pişir.",
      "İri doğranmış havuç ile patatesi kat, 20 dakika daha pişir.",
      "Tuzunu ayarla.",
      "Tavuğu ve sebzeleri tabağa al, suyundan gezdir. Maydanoz ve limonla servis et."
    ],
    ipucu: "Artan suyu süzüp dondur, pilav ve çorbada kullan.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Tavuk_haslama_in_Ankara.jpg" }
  },
  {
    id: "orman-kebabi",
    ad: "Orman kebabı",
    kategori: "ana-yemek",
    ozet: "Kebap denir ama tencerede pişer. Kuşbaşı et, patates, havuç, bezelye ve kekik.",
    alt: "Beyaz tabakta havuçlu, patatesli orman kebabı",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 90, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 600, birim: "gram", ad: "dana ya da kuzu kuşbaşı" },
      { miktar: 3, birim: "adet", ad: "patates" },
      { miktar: 2, birim: "adet", ad: "havuç" },
      { miktar: 1, birim: "su bardağı", ad: "bezelye" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 3, birim: "yemek kaşığı", ad: "sıvı yağ" },
      { miktar: 3, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kekik" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Eti yağda suyunu çekene kadar kavur, soğanı ekleyip 4 dakika çevir.",
      "Salçayı kat, bir dakika kavur. Sıcak suyu ekleyip 50 dakika pişir.",
      "Havucu ve patatesi küp doğra, havucu tencereye at.",
      "On dakika sonra patatesi ve bezelyeyi ekle, 20 dakika pişir.",
      "Kekiği, karabiberi ve tuzu ekle, 5 dakika dinlendir."
    ],
    ipucu: "Patatesi ayrıca kızartıp son 10 dakikada eklersen dağılmaz, lezzeti de artar.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Orman_kebab%C4%B1.jpg" }
  },
  {
    id: "etli-nohut",
    ad: "Etli nohut",
    kategori: "ana-yemek",
    ozet: "Geceden ıslanan nohut, kuşbaşı et, salçalı suyu. Pilavla turşu bekler.",
    alt: "Beyaz tabakta salçalı nohut yemeği, içinde bir çatal",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 100, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 2.5, birim: "su bardağı", ad: "nohut, geceden ıslatılmış" },
      { miktar: 400, birim: "gram", ad: "dana ya da kuzu kuşbaşı" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 2, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 6, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "pul biber" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Nohudu süz, temiz suda 10 dakika kaynatıp suyunu dök.",
      "Eti tereyağında suyunu çekene kadar kavur, soğanı ekleyip yumuşat.",
      "Salçayı ve pul biberi ekle, bir dakika çevir.",
      "Nohudu ve sıcak suyu kat, kısık ateşte 80 dakika pişir.",
      "Nohut yumuşayınca tuzunu at, 10 dakika daha pişir."
    ],
    ipucu: "Tuzu baştan atarsan nohudun kabuğu sertleşir.",
    foto: { kisi: "Hermes Rivera", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/orange-dish-on-plate-e8xPIrLL56E" }
  },
  {
    id: "musakka",
    ad: "Patlıcan musakka",
    kategori: "ana-yemek",
    ozet: "Halka patlıcan, kıymalı domatesli harç. Bizdeki hâli beşamelsiz ve sulu.",
    alt: "Beyaz tabakta kıymalı, domatesli patlıcan musakka",
    odak: "50% 50%", yakin: 1,
    hazirlik: 30, pisirme: 40, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 4, birim: "adet", ad: "patlıcan" },
      { miktar: 300, birim: "gram", ad: "dana kıyma" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 3, birim: "adet", ad: "yeşil biber" },
      { miktar: 3, birim: "adet", ad: "domates" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 1, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 1, birim: "su bardağı", ad: "kızartmak için sıvı yağ" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Patlıcanları alacalı soy, halka doğra. Tuzlu suda 20 dakika beklet, kurula.",
      "Az yağda iki yüzünü kızart, kâğıt havluya al.",
      "Kıymayı kavur, soğanı, sarımsağı ve biberi ekleyip yumuşat.",
      "Salçayı ve doğranmış iki domatesi kat, 5 dakika pişir, baharatla.",
      "Patlıcanları geniş tencereye diz, harcı üstüne yay, kalan domatesi dilimleyip koy.",
      "Sıcak suyu ekle, kısık ateşte 20 dakika pişir."
    ],
    ipucu: "Kızartmak yerine yağlayıp fırınlarsan yemek çok daha hafif olur.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Musakka.jpg" }
  },
  {
    id: "hamsi-tava",
    ad: "Hamsi tava",
    kategori: "ana-yemek",
    ozet: "Mısır ununa bulanıp tavaya çiçek gibi dizilen Karadeniz hamsisi.",
    alt: "Koyu renkli tabakta üst üste konmuş kızarmış küçük balıklar",
    odak: "50% 50%", yakin: 1,
    hazirlik: 25, pisirme: 10, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1000, birim: "gram", ad: "hamsi, ayıklanmış" },
      { miktar: 1.5, birim: "su bardağı", ad: "mısır unu" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tuz" },
      { miktar: 1, birim: "çay bardağı", ad: "sıvı yağ" },
      { miktar: 1, birim: "adet", ad: "kırmızı soğan" },
      { miktar: 1, birim: "adet", ad: "limon" },
      { ad: "Roka" }
    ],
    adimlar: [
      "Hamsileri yıka, süzgeçte iyice süzdür, tuzla.",
      "Mısır ununa bula, fazlasını silkele.",
      "Tavayı yağla, hamsileri kuyrukları ortaya gelecek şekilde sıkıca daire diz.",
      "Orta ateşte 5 dakika, altı kızarana kadar pişir.",
      "Geniş bir kapakla ters çevir, öbür yüzünü de 4 dakika kızart.",
      "Soğan, roka ve limonla hemen servis et."
    ],
    ipucu: "Çevirmeden önce tavayı salla. Hamsiler tek parça hâlinde kayıyorsa hazırdır.",
    foto: { kisi: "Charles Chen", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-plate-of-food-uOSdGbNU738" }
  },
  {
    id: "midye-tava",
    ad: "Midye tava",
    kategori: "ana-yemek",
    ozet: "Çıtır hamurlu midye, yanında cevizli tarator. İskele kenarı atıştırmalığı.",
    alt: "Çöp şişte midye tava, tarator sos ve limon",
    odak: "50% 50%", yakin: 1,
    hazirlik: 25, pisirme: 10, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 40, birim: "adet", ad: "ayıklanmış midye içi" },
      { miktar: 1, birim: "su bardağı", ad: "un" },
      { miktar: 1, birim: "su bardağı", ad: "soğuk maden suyu" },
      { miktar: 1, birim: "adet", ad: "yumurta sarısı" },
      { miktar: 3, birim: "su bardağı", ad: "kızartmak için sıvı yağ" },
      { miktar: 2, birim: "dilim", ad: "bayat ekmek içi" },
      { miktar: 0.5, birim: "su bardağı", ad: "ceviz" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { miktar: 4, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "sirke" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Tarator için ıslatılıp sıkılmış ekmeği, cevizi, sarımsağı, zeytinyağını, sirkeyi ve tuzu blenderdan geçir.",
      "Unu, yumurta sarısını, tuzu ve maden suyunu çırp, akıcı bir hamur yap.",
      "Midyeleri kurula, şişlere beşer beşer diz.",
      "Önce una, sonra hamura batır.",
      "Kızgın yağda 3-4 dakika, altın rengi olana kadar kızart.",
      "Kâğıt havluya al, taratorla sıcak servis et."
    ],
    ipucu: "Midyeyi güvendiğin balıkçıdan al. Kabuklu alıyorsan pişince açılmayanı at.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Fried_mussels.jpg" }
  },
  {
    id: "midye-dolma",
    ad: "Midye dolma",
    kategori: "ana-yemek",
    ozet: "Kuş üzümlü, fıstıklı, tarçınlı pilav midyenin kabuğunda. Limon sıkılıp tek lokmada yenir.",
    alt: "Mavi tabakta halka halka dizilmiş midyeler",
    odak: "50% 50%", yakin: 1,
    hazirlik: 60, pisirme: 40, kisi: 6, zorluk: "Zor",
    malzemeler: [
      { miktar: 40, birim: "adet", ad: "iri kabuklu midye" },
      { miktar: 1.5, birim: "su bardağı", ad: "pirinç" },
      { miktar: 4, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "çay bardağı", ad: "zeytinyağı" },
      { miktar: 2, birim: "yemek kaşığı", ad: "dolmalık fıstık" },
      { miktar: 2, birim: "yemek kaşığı", ad: "kuş üzümü" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tarçın" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "yenibahar" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "karabiber" },
      { miktar: 2, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz ve limon" }
    ],
    adimlar: [
      "Midyeleri fırçala, sakallarını çek, kırık ve açık olanları at.",
      "Soğanı zeytinyağında kısık ateşte 15 dakika yumuşat, fıstığı ekleyip pembeleştir.",
      "Pirinci, üzümü, baharatları, tuzu ve bir bardak suyu kat. Suyunu çekene kadar pişir, soğut.",
      "Midyeleri bıçakla iki kabuğu ayrılmadan arala, suyunu süz.",
      "İçlerine birer kaşık pilav koyup kapat.",
      "Tencereye sıkıca diz, üstüne tabak koy, kalan suyu ekle. Kısık ateşte 25 dakika buharda pişir. Soğuyunca limonla servis et."
    ],
    ipucu: "Pişirdiğin gün ye, buzdolabında bir günden fazla tutma.",
    foto: { kisi: "Alfonso Betancourt", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-plate-of-cooked-mussels-arranged-in-a-circular-pattern-fbmZU0yTq10" }
  },
  {
    id: "balik-ekmek",
    ad: "Balık ekmek",
    kategori: "ana-yemek",
    ozet: "Eminönü'nün klasiği. Izgara uskumru, soğan, marul ve bol limon yarım ekmekte.",
    alt: "Marullu, soğanlı balık ekmek",
    odak: "50% 50%", yakin: 1,
    hazirlik: 10, pisirme: 10, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 4, birim: "adet", ad: "uskumru filetosu" },
      { miktar: 2, birim: "adet", ad: "somun ekmek" },
      { miktar: 1, birim: "adet", ad: "kırmızı soğan" },
      { miktar: 4, birim: "adet", ad: "marul yaprağı" },
      { miktar: 1, birim: "adet", ad: "domates" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 3, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 1, birim: "adet", ad: "limon" },
      { ad: "Tuz ve sumak" }
    ],
    adimlar: [
      "Filetoların kılçıklarını cımbızla al, zeytinyağı ve tuzla ov.",
      "Soğanı ince doğra, sumak ve maydanozla karıştır.",
      "Balığı kızgın ızgarada önce deri tarafı altta 4 dakika, çevirip 2 dakika pişir.",
      "Ekmeği ikiye böl, içini ızgarada ısıt.",
      "Marulu, domatesi, balığı ve soğanı yerleştir. Limonu sık, hemen servis et."
    ],
    ipucu: "Balığı çevirmek için acele etme. Deri kızarınca ızgaradan kendiliğinden ayrılır.",
    foto: { kisi: "Benreis", lisans: "CC BY 3.0", lisansAdresi: "https://creativecommons.org/licenses/by/3.0", sayfa: "https://commons.wikimedia.org/wiki/File:Balik_ekmek_Galata_Bridge.JPG" }
  },
  {
    id: "arnavut-cigeri",
    ad: "Arnavut ciğeri",
    kategori: "ana-yemek",
    ozet: "Küçük küp doğranmış ciğer, biberli unda çevrilip çok kısa kızartılır. Sumaklı soğanla.",
    alt: "Küp doğranmış Arnavut ciğeri, pilav, domates ve turşu",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 10, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 600, birim: "gram", ad: "kuzu ya da dana ciğeri" },
      { miktar: 0.75, birim: "su bardağı", ad: "un" },
      { miktar: 1, birim: "yemek kaşığı", ad: "toz kırmızı biber" },
      { miktar: 1.5, birim: "su bardağı", ad: "kızartmak için sıvı yağ" },
      { miktar: 2, birim: "adet", ad: "kırmızı soğan" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 1, birim: "yemek kaşığı", ad: "sumak" },
      { ad: "Tuz ve pul biber" }
    ],
    adimlar: [
      "Ciğerin zarını ve damarlarını ayır, bir santimlik küpler doğra.",
      "Yıkayıp süz, kâğıt havluyla kurula.",
      "Unu kırmızı biberle karıştır, ciğerleri bula ve fazlasını ele.",
      "Yağı iyice kızdır. Ciğeri küçük partilerle 2 dakika kızart.",
      "Soğanı ince doğra, sumak, maydanoz ve tuzla ov.",
      "Ciğeri tuzla, pul biber serp ve soğanla hemen servis et."
    ],
    ipucu: "Tuzu kızardıktan sonra at. Önceden tuzlanan ciğer sertleşir.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Arnavut_ci%C4%9Feri.jpg" }
  },
  {
    id: "hasanpasa-kofte",
    ad: "Hasanpaşa köftesi",
    kategori: "ana-yemek",
    ozet: "Çukur köftenin üstüne sıkılmış patates püresi, altında salçalı sos. Lokanta tepsisi klasiği.",
    alt: "Üstüne patates püresi sıkılmış köfteler, yanında şehriyeli pilav",
    odak: "50% 50%", yakin: 1,
    hazirlik: 35, pisirme: 45, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 500, birim: "gram", ad: "dana kıyma" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 0.5, birim: "su bardağı", ad: "galeta unu" },
      { miktar: 1, birim: "adet", ad: "yumurta" },
      { miktar: 4, birim: "adet", ad: "patates" },
      { miktar: 2, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 0.5, birim: "çay bardağı", ad: "süt" },
      { miktar: 100, birim: "gram", ad: "kaşar peyniri" },
      { miktar: 2, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 1.5, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz, karabiber ve kimyon" }
    ],
    adimlar: [
      "Kıymayı rendelenmiş soğan, galeta unu, yumurta ve baharatla yoğur.",
      "Sekiz yuvarlak yap, tepsiye diz ve ortalarını kaşıkla çukurlaştır.",
      "200 derecede 15 dakika ön pişir.",
      "Patatesleri haşla, tereyağı, süt ve tuzla püre yap.",
      "Püreyi köftelerin üstüne sık, kaşar serp.",
      "Salçayı sıcak suyla açıp tepsinin dibine dök. 20 dakika daha, üstü kızarana kadar pişir."
    ],
    ipucu: "Püreyi sıcakken sık, soğuyunca şeklini almaz.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Hasanpa%C5%9Fa_kofte.jpg" }
  },

  /* ---------- KEBAP VE KÖFTE ---------- */
  {
    id: "adana-kebap",
    ad: "Adana kebap",
    kategori: "kebap",
    ozet: "Zırhla çekilmiş kuzu eti, kuyruk yağı ve kapya biber. Yassı şişte, kömürde.",
    alt: "Beyaz tabakta lavaş üstünde kıyma kebabı, yanında közlenmiş biber ve bulgur",
    odak: "50% 50%", yakin: 1,
    hazirlik: 40, pisirme: 12, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 800, birim: "gram", ad: "kalın çekilmiş kuzu kıyma" },
      { miktar: 150, birim: "gram", ad: "kuyruk yağı, ince kıyılmış" },
      { miktar: 2, birim: "adet", ad: "kapya biber" },
      { miktar: 1, birim: "yemek kaşığı", ad: "pul biber" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tuz" },
      { miktar: 4, birim: "adet", ad: "lavaş" },
      { miktar: 4, birim: "adet", ad: "domates" },
      { miktar: 6, birim: "adet", ad: "sivri biber" },
      { ad: "Sumaklı soğan ve maydanoz" }
    ],
    adimlar: [
      "Kapya biberi çok ince kıy, avcunda sıkıp suyunu iyice çıkar.",
      "Kıymayı, kuyruk yağını, biberi, pul biberi ve tuzu 5 dakika yoğur. Buzdolabında bir saat dinlendir.",
      "Eti sekize böl. Islak elle yassı şişlere ince ve uzun yay, parmaklarınla boğumlar yap.",
      "Çok kızgın kömürde ya da ızgarada her yüzünü 4-5 dakika pişir.",
      "Domatesle biberi yanında közle.",
      "Lavaşı etin üstüne bastırıp yağını emdir, sumaklı soğanla servis et."
    ],
    ipucu: "Et şişten düşüyorsa ya biberin suyu kalmıştır ya da et ısınmıştır. Dolaba geri koyup tekrar dene.",
    foto: { kisi: "engin akyurt", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/cooked-meat-with-sliced-lemon-on-white-ceramic-plate-Giu791_4pqE" }
  },
  {
    id: "iskender",
    ad: "İskender kebap",
    kategori: "kebap",
    ozet: "Kızarmış pide, ince et, domates sosu ve masada dökülen kızgın tereyağı.",
    alt: "Domates soslu iskender kebap, yanında yoğurt, domates ve biber",
    odak: "50% 50%", yakin: 1,
    hazirlik: 30, pisirme: 20, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 600, birim: "gram", ad: "ince dilimlenmiş dana bonfile ya da hazır döner" },
      { miktar: 3, birim: "adet", ad: "tırnaklı pide" },
      { miktar: 4, birim: "adet", ad: "domates" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 100, birim: "gram", ad: "tereyağı" },
      { miktar: 2, birim: "su bardağı", ad: "yoğurt" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kekik" },
      { miktar: 4, birim: "adet", ad: "sivri biber" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Domatesleri rendele. Bir kaşık tereyağında salçayı kavur, domatesi ekle, 10 dakika koyulaştır.",
      "Pideyi kuşbaşı doğra, yağsız tavada ya da fırında hafif kızart ve tabaklara yay.",
      "Eti çok kızgın tavada kekik ve karabiberle 3-4 dakika çevir, tuzunu en son at.",
      "Pidelerin üzerine biraz sos gezdir, eti yerleştir, kalan sosu dök.",
      "Yanına yoğurdu ve közlenmiş biberi koy.",
      "Kalan tereyağını köpürene kadar kızdır, masada üzerine dök."
    ],
    ipucu: "Eti yarım saat buzlukta bekletirsen bıçakla döner gibi ince kesebilirsin.",
    foto: { kisi: "Adriao", lisans: "CC BY 3.0", lisansAdresi: "https://creativecommons.org/licenses/by/3.0", sayfa: "https://commons.wikimedia.org/wiki/File:%C4%B0skender_kebap.JPG" }
  },
  {
    id: "doner",
    ad: "Ev usulü döner",
    kategori: "kebap",
    ozet: "Şiş yok, dönen ocak yok. Marine edilip dondurulan et, incecik kesilip tavada pişer.",
    alt: "Tabakta ince kesilmiş döner eti, yanında soğan ve maydanoz",
    odak: "50% 50%", yakin: 1,
    hazirlik: 30, pisirme: 15, kisi: 6, zorluk: "Orta",
    malzemeler: [
      { miktar: 800, birim: "gram", ad: "dana but, sinirsiz" },
      { miktar: 150, birim: "gram", ad: "kuzu döş ya da kuyruk yağı" },
      { miktar: 1, birim: "çay bardağı", ad: "yoğurt" },
      { miktar: 1, birim: "adet", ad: "kuru soğanın suyu" },
      { miktar: 3, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kekik" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kimyon" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Eti ve yağı olabildiğince ince dilimle, etleri döverek incelt.",
      "Yoğurdu, soğan suyunu, zeytinyağını ve baharatları karıştır, etleri bu harca bula.",
      "Streç filmin üzerine bir kat et, biraz yağ dizerek üst üste koy. Sıkıca rulo yapıp sar.",
      "Ruloyu buzlukta 6 saat, sertleşene kadar beklet.",
      "Keskin bıçakla kâğıt gibi kes.",
      "Kızgın tavada, tek sıra halinde ve kalabalık etmeden 3-4 dakika kızart. Tuzunu sonda at."
    ],
    ipucu: "Tavaya çok et koyarsan suyunu salıp haşlanır. Küçük partiler hâlinde pişir.",
    foto: { kisi: "Or Hakim", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-plate-of-food-1yEHEeR_x-w" }
  },
  {
    id: "beyti",
    ad: "Beyti sarma",
    kategori: "kebap",
    ozet: "Sarımsaklı kıyma şişi lavaşa sarılır, dilimlenir, yoğurt ve domates sosuyla gelir.",
    alt: "Halka dizilmiş domates soslu beyti dilimleri, ortasında yoğurt",
    odak: "50% 50%", yakin: 1,
    hazirlik: 35, pisirme: 25, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 700, birim: "gram", ad: "dana ve kuzu karışık kıyma" },
      { miktar: 3, birim: "diş", ad: "sarımsak" },
      { miktar: 1, birim: "yemek kaşığı", ad: "pul biber" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 4, birim: "adet", ad: "lavaş" },
      { miktar: 100, birim: "gram", ad: "rendelenmiş kaşar" },
      { miktar: 3, birim: "adet", ad: "domates" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 2, birim: "su bardağı", ad: "yoğurt" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Kıymayı ezilmiş sarımsak, maydanoz, pul biber, tuz ve karabiberle yoğur. Yarım saat dinlendir.",
      "Dört uzun rulo yap, ızgarada ya da 220 derece fırında 15 dakika pişir.",
      "Domatesi rendele, salçayla birlikte tereyağının yarısında 8 dakika pişirip sos yap.",
      "Lavaşlara kaşar serp, köfteleri koyup sıkıca sar.",
      "Ruloları kalan tereyağıyla yağla, tavada her yüzünü kızart.",
      "Üç parmak dilimle, sosu gezdir ve yoğurtla servis et."
    ],
    ipucu: "Lavaşı sarmadan önce tavada 10 saniye ısıt, çatlamadan döner.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 3.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/3.0", sayfa: "https://commons.wikimedia.org/wiki/File:Beyti_with_Pilav.jpg" }
  },
  {
    id: "cag-kebabi",
    ad: "Cağ kebabı",
    kategori: "kebap",
    ozet: "Erzurum'un yatık döneri. Soğan suyunda bekleyen kuzu, ince şişe geçip kömürde kızarır.",
    alt: "Beyaz tabakta tek şiş cağ kebabı",
    odak: "50% 50%", yakin: 1,
    hazirlik: 40, pisirme: 25, kisi: 6, zorluk: "Zor",
    malzemeler: [
      { miktar: 1200, birim: "gram", ad: "kemiksiz kuzu but" },
      { miktar: 200, birim: "gram", ad: "kuzu iç yağı ya da kuyruk" },
      { miktar: 3, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "yemek kaşığı", ad: "tuz" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "karabiber" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "reyhan ya da fesleğen" },
      { miktar: 6, birim: "adet", ad: "lavaş" },
      { ad: "Közlenmiş biber ve soğan" }
    ],
    adimlar: [
      "Eti avuç içi büyüklüğünde ince dilimle.",
      "Soğanları rendele, suyunu sıkıp etin üstüne dök. Tuz, karabiber ve reyhanla ov.",
      "Üstünü kapat, buzdolabında bir gece beklet.",
      "Etleri araya yağ koyarak kalın bir şişe sıkıca diz.",
      "Şişi kızgın kömürün yanında yatay tut, çevirerek dışını kızart.",
      "Kızaran yüzü ince ince kesip küçük şişlere diz, bir kez daha ateşe göster. Lavaşla servis et."
    ],
    ipucu: "Evde ızgaran yoksa etleri doğrudan küçük şişlere dizip 230 derece fırının üst rafında pişir.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Bico_(cagh_kebab).jpg" }
  },
  {
    id: "ciger-sis",
    ad: "Ciğer şiş",
    kategori: "kebap",
    ozet: "Kuşbaşından küçük kuzu ciğeri, arada kuyruk yağı. Urfa'da sabah kahvaltısıdır.",
    alt: "Yeşil yaprakların üzerinde ahşap şişlere dizilmiş ızgara küçük et parçaları",
    odak: "50% 50%", yakin: 1,
    hazirlik: 30, pisirme: 8, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 600, birim: "gram", ad: "kuzu karaciğeri" },
      { miktar: 150, birim: "gram", ad: "kuyruk yağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "pul biber" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kimyon" },
      { miktar: 2, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 4, birim: "adet", ad: "lavaş" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { ad: "Tuz ve sumak" }
    ],
    adimlar: [
      "Ciğerin zarını soy, bir santimlik küpler hâlinde doğra. Kuyruk yağını da aynı boyda kes.",
      "Ciğeri zeytinyağı, pul biber ve kimyonla karıştır.",
      "İnce şişlere üç ciğer, bir yağ düzeniyle diz.",
      "Çok kızgın ateşte her yüzünü 2 dakika, içi pişene kadar çevir.",
      "Ateşten alınca tuzla.",
      "Soğanı ince doğrayıp sumak ve maydanozla ov, lavaşla servis et."
    ],
    ipucu: "Tuzu pişmeden önce atarsan ciğer sertleşir.",
    foto: { kisi: "Sam Loyd", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/cooked-food-on-green-ceramic-plate-somKa7kuAmQ" }
  },
  {
    id: "sis-kebap",
    ad: "Kuzu şiş",
    kategori: "kebap",
    ozet: "Soğan suyunda dinlenmiş kuşbaşı et, aralarında biber ve domates.",
    alt: "Lavaş üstünde şişe dizilmiş etler ve közlenmiş domatesler",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 12, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 800, birim: "gram", ad: "kuzu but, kuşbaşı" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 4, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 1, birim: "çay bardağı", ad: "süt" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kekik" },
      { miktar: 3, birim: "adet", ad: "yeşil biber" },
      { miktar: 3, birim: "adet", ad: "domates" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Soğanı rendele, suyunu sık. Süt, zeytinyağı, kekik ve karabiberle karıştır.",
      "Eti bu karışımda en az 4 saat, buzdolabında beklet.",
      "Biberi ve domatesi et boyunda doğra.",
      "Şişlere et ile sebzeyi sırayla diz.",
      "Kızgın ızgarada çevirerek 10-12 dakika pişir.",
      "Tuzunu ateşten alırken at, 3 dakika dinlendir."
    ],
    ipucu: "Tahta şiş kullanıyorsan yarım saat suda beklet, ucu yanmaz.",
    foto: { kisi: "maryam jahanmehr", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/fried-food-on-blue-and-white-ceramic-plate-JLfRLo-33CQ" }
  },
  {
    id: "patlican-kebabi",
    ad: "Patlıcan kebabı",
    kategori: "kebap",
    ozet: "Bir dilim patlıcan, bir köfte. Şişte ya da tepside, közlenmiş domatesle.",
    alt: "Tabakta közlenmiş patlıcan, domates, biber ve soğan dizili şiş",
    odak: "50% 50%", yakin: 1,
    hazirlik: 30, pisirme: 40, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 5, birim: "adet", ad: "ince uzun patlıcan" },
      { miktar: 600, birim: "gram", ad: "kuzu kıyma" },
      { miktar: 3, birim: "diş", ad: "sarımsak" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "pul biber" },
      { miktar: 4, birim: "adet", ad: "domates" },
      { miktar: 5, birim: "adet", ad: "sivri biber" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 1, birim: "çay bardağı", ad: "sıcak su" },
      { miktar: 3, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Patlıcanları üç parmak kalınlıkta doğra, tuzlu suda 15 dakika beklet ve kurula.",
      "Kıymayı sarımsak, pul biber, tuz ve karabiberle yoğur, ceviz büyüklüğünde köfteler yap.",
      "Şişlere ya da yuvarlak tepsiye bir patlıcan, bir köfte diz.",
      "Domates ve biberleri aralara yerleştir, zeytinyağı gezdir.",
      "Salçayı sıcak suyla açıp tepsiye dök. 200 derecede 40 dakika, patlıcanlar yumuşayana kadar pişir.",
      "Lavaş ve sumaklı soğanla servis et."
    ],
    ipucu: "Patlıcanı kabuğuyla bırak, pişerken dağılmaz.",
    foto: { kisi: "Hakan Çınar", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/grilled-eggplant-and-meat-kebab-platter-TV-Ulxiwvu4" }
  },
  {
    id: "ali-nazik",
    ad: "Ali Nazik",
    kategori: "kebap",
    ozet: "Közlenmiş patlıcanlı sarımsaklı yoğurdun üstünde tereyağlı et.",
    alt: "Yoğurtlu patlıcan yatağında maydanozlu kavrulmuş kıyma",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 40, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 4, birim: "adet", ad: "bostan patlıcanı" },
      { miktar: 500, birim: "gram", ad: "kuzu kuşbaşı ya da kıyma" },
      { miktar: 2, birim: "su bardağı", ad: "süzme yoğurt" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { miktar: 4, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "biber salçası" },
      { miktar: 2, birim: "adet", ad: "yeşil biber" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "pul biber" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Patlıcanları birkaç yerinden del, ocak ateşinde ya da fırında kabuğu yanana kadar közle.",
      "Kabuğunu soy, süzgeçte 10 dakika suyunu bırakmasını bekle, bıçakla kıy.",
      "Yoğurdu ezilmiş sarımsak ve tuzla çırp, patlıcanı karıştır.",
      "Tereyağının yarısında eti suyunu çekene kadar kavur. Biberi ve salçayı ekle, 5 dakika pişir.",
      "Yoğurtlu patlıcanı tabağa yay, eti ortasına koy.",
      "Kalan tereyağında pul biberi köpürt, üzerine gezdir."
    ],
    ipucu: "Yoğurdu dolaptan bir saat önce çıkar. Buz gibi olursa etin sıcağını alır.",
    foto: { kisi: "Mence", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Ali-nazik-2.jpg" }
  },
  {
    id: "cokertme",
    ad: "Çökertme kebabı",
    kategori: "kebap",
    ozet: "Bodrum'dan kibrit patates, sarımsaklı yoğurt ve ince bonfile.",
    alt: "İnce patates üstünde soslu et dilimleri, yanında yeşil biber",
    odak: "50% 50%", yakin: 1,
    hazirlik: 25, pisirme: 25, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 5, birim: "adet", ad: "patates" },
      { miktar: 500, birim: "gram", ad: "dana bonfile ya da kontrfile" },
      { miktar: 2, birim: "su bardağı", ad: "süzme yoğurt" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { miktar: 2, birim: "adet", ad: "domates" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 2, birim: "su bardağı", ad: "kızartmak için sıvı yağ" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Patatesleri kibrit çöpü gibi ince doğra, suda beklet, iyice kurula.",
      "Kızgın yağda çıtır olana kadar partiler hâlinde kızart, kâğıt havluya al ve tuzla.",
      "Domatesi rendele, salçayla bir kaşık tereyağında koyulaştır.",
      "Eti ince şeritler hâlinde kes, kalan tereyağıyla çok kızgın tavada 3-4 dakika çevir.",
      "Yoğurdu sarımsak ve tuzla çırp.",
      "Tabağa patatesi, üstüne yoğurdu, eti ve sosu sırayla koy. Bekletmeden servis et."
    ],
    ipucu: "Patates suda bekleyince nişastası gider, kızarınca yumuşamaz.",
    foto: { kisi: "Jwslubbock", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:%C3%87%C3%B6kertme_kebab%C4%B1_(cropped).jpg" }
  },
  {
    id: "tokat-kebabi",
    ad: "Tokat kebabı",
    kategori: "kebap",
    ozet: "Kuzu, patlıcan, patates ve bir baş sarımsak aynı fırında, dikey şişte pişer.",
    alt: "Közlenmiş patlıcan, patates, domates ve biberle Tokat kebabı",
    odak: "50% 50%", yakin: 1,
    hazirlik: 40, pisirme: 60, kisi: 6, zorluk: "Orta",
    malzemeler: [
      { miktar: 1000, birim: "gram", ad: "kemikli kuzu but ya da kol, iri doğranmış" },
      { miktar: 4, birim: "adet", ad: "patlıcan" },
      { miktar: 4, birim: "adet", ad: "patates" },
      { miktar: 5, birim: "adet", ad: "domates" },
      { miktar: 6, birim: "adet", ad: "yeşil biber" },
      { miktar: 2, birim: "adet", ad: "baş sarımsak" },
      { miktar: 100, birim: "gram", ad: "kuyruk yağı" },
      { miktar: 4, birim: "adet", ad: "lavaş" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Eti tuz ve karabiberle ov, oda sıcaklığında yarım saat beklet.",
      "Patlıcanı iri halka, patatesi kalın dilim doğra.",
      "Şişlere et, kuyruk yağı, patlıcan ve patatesi sırayla diz.",
      "Domates, biber ve üstü kesilmiş sarımsakları tepsiye yerleştir.",
      "Şişleri tepsinin kenarlarına oturt, et suyu sebzelere damlasın. 220 derecede 60 dakika pişir, yarısında çevir.",
      "Lavaşı tepsideki suya batır, etle sebzeyi üstüne sıyırıp servis et."
    ],
    ipucu: "Fırınlanan sarımsağı kabuğundan sıkıp lavaşa sür, tadı tatlılaşır.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Tokat_kebap.jpg" }
  },
  {
    id: "tepsi-kebabi",
    ad: "Tepsi kebabı",
    kategori: "kebap",
    ozet: "Hatay'ın kasap işi yemeği. Biberli, sarımsaklı kıyma tepsiye yayılır, fırında kızarır.",
    alt: "Yuvarlak kapta tepsi kebabı, üstünde közlenmiş domates ve biber",
    odak: "50% 50%", yakin: 1,
    hazirlik: 25, pisirme: 35, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1000, birim: "gram", ad: "az yağlı kuzu ya da dana kıyma" },
      { miktar: 2, birim: "adet", ad: "kapya biber" },
      { miktar: 4, birim: "diş", ad: "sarımsak" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 1, birim: "yemek kaşığı", ad: "pul biber" },
      { miktar: 1, birim: "yemek kaşığı", ad: "biber salçası" },
      { miktar: 3, birim: "adet", ad: "domates" },
      { miktar: 4, birim: "adet", ad: "yeşil biber" },
      { miktar: 1, birim: "çay bardağı", ad: "sıcak su" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Kapya biberi, sarımsağı ve maydanozu bıçakla çok ince kıy.",
      "Kıymayla, pul biberle, tuz ve karabiberle 5 dakika yoğur.",
      "Yağlanmış yuvarlak tepsiye bir parmak kalınlıkta, eşit bastır. Bıçakla dilim çizgilerini çiz.",
      "Domates dilimlerini ve biberleri üstüne diz.",
      "Salçayı sıcak suyla açıp gezdir.",
      "220 derecede 35 dakika, üstü kızarana kadar pişir. Yanında pideyle servis et."
    ],
    ipucu: "Eti elinle bastırırken ortasını hafif çukur bırak, pişerken ortası kabarır.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Tepsi_kebap.jpg" }
  },
  {
    id: "islim-kebabi",
    ad: "İslim kebabı",
    kategori: "kebap",
    ozet: "Patlıcan dilimlerine bohça gibi sarılmış yumuşak et, üstünde domates ve biber.",
    alt: "Patlıcan dilimlerine sarılı et, üstünde domates sosu",
    odak: "50% 50%", yakin: 1,
    hazirlik: 40, pisirme: 60, kisi: 4, zorluk: "Zor",
    malzemeler: [
      { miktar: 4, birim: "adet", ad: "uzun patlıcan" },
      { miktar: 500, birim: "gram", ad: "kuzu ya da dana kuşbaşı" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { miktar: 2, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 2, birim: "adet", ad: "domates" },
      { miktar: 2, birim: "adet", ad: "yeşil biber" },
      { miktar: 2, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 1, birim: "su bardağı", ad: "kızartmak için sıvı yağ" },
      { ad: "Tuz, karabiber ve kekik" }
    ],
    adimlar: [
      "Eti kavur, doğranmış soğanı ve sarımsağı ekle. Salçanın yarısını ve bir bardak suyu kat, 45 dakika yumuşayana kadar pişir.",
      "Patlıcanları boyuna yarım santim dilimle, tuzlu suda beklet, kurula ve hafifçe kızart.",
      "İki dilimi artı şeklinde üst üste koy, ortasına et koy ve uçları kapat.",
      "Bohçaları tepsiye ters çevirerek diz. Üstlerine domates dilimi ve biber koyup kürdanla tuttur.",
      "Kalan salçayı suyla aç, tepsiye dök.",
      "200 derecede 25 dakika pişir."
    ],
    ipucu: "Kızartmak istemezsen dilimleri yağlayıp 200 derece fırında 15 dakika yumuşat.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Patl%C4%B1can_islim_kebap.jpg" }
  },
  {
    id: "kagit-kebabi",
    ad: "Kâğıt kebabı",
    kategori: "kebap",
    ozet: "Kuzu eti ve sebzeler kâğıtta, kendi suyunda. Tencere kirletmez.",
    alt: "Kâğıt içinde pişmiş sebzeli et, yanında şehriyeli pilav",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 90, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 800, birim: "gram", ad: "kuzu kuşbaşı" },
      { miktar: 2, birim: "adet", ad: "patates" },
      { miktar: 2, birim: "adet", ad: "havuç" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 2, birim: "adet", ad: "domates" },
      { miktar: 1, birim: "su bardağı", ad: "bezelye" },
      { miktar: 2, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kekik" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Eti tereyağında 5 dakika, rengi dönene kadar çevir.",
      "Patatesi, havucu ve soğanı küçük küp doğra. Bezelyeyle birlikte ete karıştır, baharatla.",
      "Dört büyük yağlı kâğıt kes, harcı ortalarına paylaştır, üstlerine birer dilim domates koy.",
      "Kâğıtları hava almayacak şekilde katlayıp kapat, tepsiye diz.",
      "180 derecede 80 dakika pişir.",
      "Paketi masada, buharına dikkat ederek aç."
    ],
    ipucu: "Kâğıdın üstüne biraz su serpersen fırında yanmaz.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Ka%C4%9F%C4%B1t_kebab%C4%B1_and_pilav.jpg" }
  },
  {
    id: "tantuni",
    ad: "Tantuni",
    kategori: "kebap",
    ozet: "Mersin'in dürümü. Kuşbaşından küçük et, pamuk yağı ve toz biberle sacda.",
    alt: "Ahşap tahtada ikiye kesilmiş, içi etli lavaş dürüm",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 50, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 600, birim: "gram", ad: "dana but, çok küçük doğranmış" },
      { miktar: 2, birim: "su bardağı", ad: "su" },
      { miktar: 1, birim: "çay bardağı", ad: "pamuk yağı ya da sıvı yağ" },
      { miktar: 1, birim: "yemek kaşığı", ad: "toz kırmızı biber" },
      { miktar: 4, birim: "adet", ad: "lavaş" },
      { miktar: 2, birim: "adet", ad: "domates" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { ad: "Tuz, sumak ve limon" }
    ],
    adimlar: [
      "Eti suyla kısık ateşte 40 dakika, suyunu çekip yumuşayana kadar haşla.",
      "Domatesi küçük küp doğra. Soğanı ince doğrayıp sumak ve maydanozla karıştır.",
      "Geniş tavada yağı kızdır, etin bir porsiyonunu at ve kırmızı biberle çevir.",
      "Birkaç kaşık su serp, tavada köpürsün. Lavaşı üstüne kapatıp yağını emdir.",
      "Eti lavaşa koy, domates ve soğanı ekle, sıkıca sar.",
      "Limon ve biber turşusuyla servis et."
    ],
    ipucu: "Suyu serperken geri çekil, kızgın yağ sıçrar.",
    foto: { kisi: "Bayuaji Abiyu", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-cut-in-half-sandwich-sitting-on-top-of-a-cutting-board-xq04aTV-LVk" }
  },
  {
    id: "izgara-kofte",
    ad: "Izgara köfte",
    kategori: "kebap",
    ozet: "Kıyma, soğan, bayat ekmek. Gerisi yoğurmak ve dinlendirmek.",
    alt: "Patates kızartmasının üzerinde ızgara köfteler, yanında közlenmiş domates ve pilav",
    odak: "50% 50%", yakin: 1,
    hazirlik: 45, pisirme: 12, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 600, birim: "gram", ad: "orta yağlı dana kıyma" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 2, birim: "dilim", ad: "bayat ekmek içi" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { miktar: 0.25, birim: "demet", ad: "maydanoz" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kimyon" },
      { miktar: 0.5, birim: "çay kaşığı", ad: "karbonat" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Soğanı rendele, suyunu hafifçe sık. Ekmeği ufala.",
      "Bütün malzemeyi 7-8 dakika, harç elini bırakana kadar yoğur.",
      "Üstünü kapat, buzdolabında en az yarım saat dinlendir.",
      "Islak elle parmak kalınlığında köfteler yap.",
      "Kızgın ızgarada her yüzünü 4-5 dakika pişir.",
      "Közlenmiş biber, domates ve piyazla servis et."
    ],
    ipucu: "Pişerken üstüne spatulayla bastırma, suyu akar ve kurur.",
    foto: { kisi: "Towfiqu barbhuiya", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-white-plate-topped-with-meat-and-french-fries-3zJKyCKsOIQ" }
  },
  {
    id: "cig-kofte",
    ad: "Etsiz çiğ köfte",
    kategori: "kebap",
    ozet: "İnce bulgur, isot ve salça uzun uzun yoğrulur. Marul yaprağında, limonla.",
    alt: "Marul yapraklarında çiğ köfte, yanında limon dilimi",
    odak: "50% 50%", yakin: 1,
    hazirlik: 50, pisirme: 0, kisi: 6, zorluk: "Orta",
    malzemeler: [
      { miktar: 2, birim: "su bardağı", ad: "köftelik ince bulgur" },
      { miktar: 1.5, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 3, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 2, birim: "yemek kaşığı", ad: "biber salçası" },
      { miktar: 3, birim: "yemek kaşığı", ad: "isot" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 3, birim: "diş", ad: "sarımsak" },
      { miktar: 1, birim: "çay bardağı", ad: "zeytinyağı" },
      { miktar: 3, birim: "yemek kaşığı", ad: "nar ekşisi" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kimyon" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 4, birim: "adet", ad: "taze soğan" },
      { ad: "Tuz, marul ve limon" }
    ],
    adimlar: [
      "Bulgurun üstüne sıcak suyu gezdir, kapağını kapatıp 15 dakika beklet.",
      "Kuru soğanı ve sarımsağı rendele. Salçalar, isot, kimyon ve tuzla bulgura ekle.",
      "Zeytinyağını azar azar katarak 20 dakika, bulgur yumuşayıp macunlaşana kadar yoğur.",
      "Nar ekşisini, kıyılmış maydanozu ve taze soğanı ekle, 3 dakika daha yoğur.",
      "Avucunda sıkıp şekil ver.",
      "Marul ve limonla servis et."
    ],
    ipucu: "Sertleşirse elini suya batırarak yoğur. Suyu bir anda dökersen cıvır.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Turkish_%C3%A7i%C4%9F_k%C3%B6fte.jpg" }
  },
  {
    id: "icli-kofte",
    ad: "İçli köfte",
    kategori: "kebap",
    ozet: "İncecik bulgur kabuğun içinde cevizli kıyma. Sabır isteyen, karşılığını veren köfte.",
    alt: "Marul yaprakları üzerinde içli köfteler, yanında domates ve limon dilimleri",
    odak: "50% 50%", yakin: 1,
    hazirlik: 75, pisirme: 25, kisi: 6, zorluk: "Zor",
    malzemeler: [
      { miktar: 3, birim: "su bardağı", ad: "köftelik ince bulgur" },
      { miktar: 1, birim: "su bardağı", ad: "irmik" },
      { miktar: 2.5, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 1, birim: "adet", ad: "yumurta" },
      { miktar: 2, birim: "yemek kaşığı", ad: "un" },
      { miktar: 1, birim: "yemek kaşığı", ad: "biber salçası" },
      { miktar: 400, birim: "gram", ad: "kıyma" },
      { miktar: 4, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "su bardağı", ad: "dövülmüş ceviz" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 3, birim: "su bardağı", ad: "kızartmak için sıvı yağ" },
      { ad: "Tuz, karabiber ve pul biber" }
    ],
    adimlar: [
      "Kıymayı kavur, ince doğranmış soğanı ekleyip yumuşat. Ceviz, maydanoz ve baharatı kat, buzdolabında soğut.",
      "Bulguru ve irmiği sıcak suyla ıslat, 20 dakika beklet.",
      "Yumurta, un, salça ve tuz ekle, hamur sakız gibi olana kadar yoğur.",
      "Yumurta büyüklüğünde parça al, ıslak parmağınla içini oyarak kabuğu incelt.",
      "İçine harç koy, ağzını kapatıp iki ucunu sivrilt.",
      "Kızgın yağda altın rengi olana kadar kızart, limonla servis et."
    ],
    ipucu: "İç harç soğuk olursa yağı donar, köfteyi kapatırken dışarı sızmaz.",
    foto: { kisi: "Chez Le Libanais", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/kibbeh-appetizer-with-tomato-and-lemon-Go_BsrnVId4" }
  },

  /* ---------- SEBZE VE DOLMA ---------- */
  {
    id: "imam-bayildi",
    ad: "İmam bayıldı",
    kategori: "sebze",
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
    kategori: "sebze",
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
    kategori: "sebze",
    ozet: "Kuş üzümlü, dolmalık fıstıklı iç harç. Limonla, soğuk servis edilir.",
    alt: "Limon dilimleriyle servis edilen zeytinyağlı yaprak sarmalar",
    odak: "50% 50%", yakin: 1,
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
    id: "pirasa",
    ad: "Zeytinyağlı pırasa",
    kategori: "sebze",
    ozet: "Havuçlu, bir avuç pirinçli kış zeytinyağlısı. Ilık ya da soğuk, bol limonla.",
    alt: "Beyaz tabakta havuçlu, pirinçli zeytinyağlı pırasa",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 40, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1000, birim: "gram", ad: "pırasa" },
      { miktar: 2, birim: "adet", ad: "havuç" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 3, birim: "yemek kaşığı", ad: "pirinç" },
      { miktar: 1, birim: "çay bardağı", ad: "zeytinyağı" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "toz şeker" },
      { miktar: 1.5, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 1, birim: "adet", ad: "limon" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Pırasaları temizle, iki parmak kalınlıkta verev doğra ve katlarının arasını yıka.",
      "Soğanı ve halka havucu zeytinyağında 5 dakika çevir.",
      "Pırasayı ekle, 5 dakika daha çevir.",
      "Pirinci, şekeri, tuzu ve sıcak suyu kat.",
      "Kapağı kapalı, kısık ateşte 30 dakika pişir.",
      "Tenceresinde soğut, limonla servis et."
    ],
    ipucu: "Pırasanın kumu yaprak diplerinde kalır. Doğradıktan sonra bol suda bir kez daha yıka.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:PIRASA.jpg" }
  },
  {
    id: "enginar",
    ad: "Zeytinyağlı enginar",
    kategori: "sebze",
    ozet: "Çanak enginarın içinde bezelye, havuç ve patates. Dereotuyla baharın yemeği.",
    alt: "Taze bakla üstünde dört zeytinyağlı enginar, bol dereotlu",
    odak: "50% 50%", yakin: 1,
    hazirlik: 25, pisirme: 35, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 6, birim: "adet", ad: "çanak enginar" },
      { miktar: 1, birim: "adet", ad: "havuç" },
      { miktar: 1, birim: "adet", ad: "patates" },
      { miktar: 1, birim: "su bardağı", ad: "bezelye" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "çay bardağı", ad: "zeytinyağı" },
      { miktar: 1, birim: "adet", ad: "limonun suyu" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "toz şeker" },
      { miktar: 1.5, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 0.5, birim: "demet", ad: "dereotu" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Enginarları kararmaması için limonlu suda beklet.",
      "Havucu, patatesi ve soğanı küçük küp doğra.",
      "Soğanı zeytinyağının yarısında yumuşat, sebzeleri ekleyip 3 dakika çevir.",
      "Enginarları geniş tencereye diz, içlerine sebzeleri doldur.",
      "Suyu, limonu, şekeri, tuzu ve kalan yağı ekle. Üstünü yağlı kâğıtla kapatıp kısık ateşte 30 dakika pişir.",
      "Tenceresinde soğut, dereotu serpip servis et."
    ],
    ipucu: "Kestiğin enginarı bekletmeden limonlu suya at, birkaç dakikada kararır.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Bakla_with_artichokes.jpg" }
  },
  {
    id: "taze-fasulye",
    ad: "Zeytinyağlı taze fasulye",
    kategori: "sebze",
    ozet: "Domatesin suyunda pişen yaz fasulyesi. Ertesi gün daha güzel.",
    alt: "Beyaz tabakta domatesli zeytinyağlı taze fasulye",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 45, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1000, birim: "gram", ad: "taze fasulye" },
      { miktar: 4, birim: "adet", ad: "domates" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 3, birim: "diş", ad: "sarımsak" },
      { miktar: 1, birim: "çay bardağı", ad: "zeytinyağı" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "toz şeker" },
      { miktar: 0.5, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Fasulyelerin uçlarını ve kılçıklarını al, uzunsa ikiye böl.",
      "Soğanı zeytinyağında yumuşat, sarımsağı ekle.",
      "Fasulyeyi kat, rengi parlayana kadar 8 dakika çevir.",
      "Rendelenmiş domatesi, şekeri, tuzu ve suyu ekle.",
      "Kapağı kapalı, kısık ateşte 35 dakika pişir.",
      "Tenceresinde soğut, oda sıcaklığında servis et."
    ],
    ipucu: "Pişerken kapağı sık açma ve karıştırma, fasulyeler dağılmadan yumuşar.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Zeytinya%C4%9Fl%C4%B1_taze_fasulye_in_Ankara.jpg" }
  },
  {
    id: "bamya",
    ad: "Etli bamya",
    kategori: "sebze",
    ozet: "Limonlu, domatesli. Doğru ayıklanınca salyalanmaz.",
    alt: "Beyaz tabakta salçalı bamya yemeği",
    odak: "50% 50%", yakin: 1,
    hazirlik: 25, pisirme: 60, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 500, birim: "gram", ad: "taze bamya" },
      { miktar: 300, birim: "gram", ad: "kuzu kuşbaşı" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 3, birim: "adet", ad: "domates" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 1, birim: "adet", ad: "limonun suyu" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 1.5, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Bamyaların başlarını külah biçiminde, içini delmeden kes. Limon suyunun yarısında 20 dakika beklet.",
      "Eti tereyağında kavur, soğanı ekleyip yumuşat.",
      "Salçayı ve rendelenmiş domatesi kat, sıcak suyla 30 dakika pişir.",
      "Bamyayı ve kalan limonu ekle.",
      "Kısık ateşte, hiç karıştırmadan 25 dakika pişir. Tuzunu sonda ayarla."
    ],
    ipucu: "Karıştırmak yerine tencereyi iki yanından tutup hafifçe salla.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Bamya_plate.jpg" }
  },
  {
    id: "saksuka",
    ad: "Şakşuka",
    kategori: "sebze",
    ozet: "Kızarmış patlıcan, biber ve patates; üstünde sarımsaklı domates sosu.",
    alt: "Koyu renkli kapta domatesli, biberli patlıcan, ortasında yeşil yapraklar",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 25, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 3, birim: "adet", ad: "patlıcan" },
      { miktar: 2, birim: "adet", ad: "patates" },
      { miktar: 3, birim: "adet", ad: "yeşil biber" },
      { miktar: 4, birim: "adet", ad: "domates" },
      { miktar: 3, birim: "diş", ad: "sarımsak" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "sirke" },
      { miktar: 2, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 2, birim: "su bardağı", ad: "kızartmak için sıvı yağ" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Patlıcanı alacalı soyup küp doğra, tuzlu suda beklet ve kurula. Patatesi de küp doğra.",
      "Sebzeleri ayrı ayrı kızart, kâğıt havluya al.",
      "Domatesi rendele, zeytinyağında ezilmiş sarımsakla 10 dakika koyulaştır.",
      "Sirkeyi ve tuzu ekle.",
      "Sebzeleri servis tabağına al, sosu üstüne dök. Ilık ya da soğuk servis et."
    ],
    ipucu: "Sosu sebzelere sıcakken dök, tadını daha iyi çekerler.",
    foto: { kisi: "Farhad Ibrahimzade", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/vegetable-dish-on-blue-ceramic-bowl-TvMWBS6TIsg" }
  },
  {
    id: "mucver",
    ad: "Kabak mücveri",
    kategori: "sebze",
    ozet: "Rendelenmiş kabak, dereotu ve beyaz peynir. Sarımsaklı yoğurtla tabakta durmaz.",
    alt: "Üst üste konmuş kabak mücverleri, yanında maydanoz",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 20, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 3, birim: "adet", ad: "kabak" },
      { miktar: 1, birim: "adet", ad: "havuç" },
      { miktar: 2, birim: "adet", ad: "yumurta" },
      { miktar: 5, birim: "yemek kaşığı", ad: "un" },
      { miktar: 100, birim: "gram", ad: "beyaz peynir" },
      { miktar: 4, birim: "adet", ad: "taze soğan" },
      { miktar: 0.5, birim: "demet", ad: "dereotu" },
      { miktar: 1, birim: "çay bardağı", ad: "sıvı yağ" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Kabakları rendele, tuzla ve 10 dakika beklet. Avcunda iyice sıkıp suyunu çıkar.",
      "Rendelenmiş havucu, kıyılmış soğanı ve dereotunu ekle.",
      "Yumurtaları, ezilmiş peyniri, unu ve karabiberi katıp karıştır.",
      "Yağı orta ateşte kızdır, karışımı kaşıkla dök ve hafifçe yay.",
      "Her yüzünü 3 dakika kızart, kâğıt havluya al.",
      "Sarımsaklı yoğurtla servis et."
    ],
    ipucu: "Harcı bekletme, kabak su salmaya devam eder. Karıştırınca hemen pişir.",
    foto: { kisi: "Max Griss", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/brown-bread-on-black-ceramic-plate-qbjkVIixPCY" }
  },
  {
    id: "kereviz",
    ad: "Zeytinyağlı kereviz",
    kategori: "sebze",
    ozet: "Portakal suyuyla pişen kereviz. Sevmeyenlerin fikrini değiştiren tarif.",
    alt: "Beyaz tabakta havuçlu zeytinyağlı kereviz",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 35, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 3, birim: "adet", ad: "kereviz" },
      { miktar: 2, birim: "adet", ad: "havuç" },
      { miktar: 1, birim: "adet", ad: "patates" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "adet", ad: "portakalın suyu" },
      { miktar: 0.5, birim: "adet", ad: "limonun suyu" },
      { miktar: 1, birim: "çay bardağı", ad: "zeytinyağı" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "toz şeker" },
      { miktar: 1, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 0.5, birim: "demet", ad: "dereotu" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Kerevizleri soy, dilimle ve limonlu suya at.",
      "Soğanı zeytinyağında yumuşat, halka havucu ekleyip 4 dakika çevir.",
      "Kerevizi, küp patatesi, portakal suyunu, şekeri, tuzu ve sıcak suyu kat.",
      "Kapağı kapalı, kısık ateşte 30 dakika pişir.",
      "Tenceresinde soğut, dereotu serpip servis et."
    ],
    ipucu: "Kerevizin yapraklarından birkaçını tencereye at, kokusu belirginleşir.",
    foto: { kisi: "Wiki leylek", lisans: "CC BY 4.0", lisansAdresi: "https://creativecommons.org/licenses/by/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Celery_Dish_With_Oranges_2026-11-23.jpg" }
  },
  {
    id: "barbunya",
    ad: "Barbunya pilaki",
    kategori: "sebze",
    ozet: "Taze barbunya, havuç ve domates. Zeytinyağlıların en doyurucusu.",
    alt: "Tencerede salçalı suyunda pişen fasulyeler",
    odak: "50% 30%", yakin: 1.2,
    hazirlik: 15, pisirme: 60, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1000, birim: "gram", ad: "taze barbunya (kabuklu)" },
      { miktar: 2, birim: "adet", ad: "havuç" },
      { miktar: 1, birim: "adet", ad: "patates" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 4, birim: "diş", ad: "sarımsak" },
      { miktar: 3, birim: "adet", ad: "domates" },
      { miktar: 1, birim: "çay bardağı", ad: "zeytinyağı" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "toz şeker" },
      { miktar: 2, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 0.25, birim: "demet", ad: "maydanoz" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Barbunyaları ayıkla ve yıka. 10 dakika kaynatıp suyunu dök.",
      "Soğanı zeytinyağında yumuşat, havucu ve sarımsağı ekle.",
      "Rendelenmiş domatesi kat, 5 dakika pişir.",
      "Barbunyayı, küp patatesi, şekeri ve sıcak suyu ekle, kısık ateşte 45 dakika pişir.",
      "Tuzunu at, 5 dakika daha pişir ve tenceresinde soğut.",
      "Maydanoz ve limonla servis et."
    ],
    ipucu: "Kuru barbunya kullanacaksan bir gece ıslat ve önceden iyice haşla.",
    foto: { kisi: "P.O.sitive Negative", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/cooked-food-in-black-cooking-pot-6mCyvI55hTY" }
  },
  {
    id: "lahana-sarma",
    ad: "Etli lahana sarma",
    kategori: "sebze",
    ozet: "Parmak kalınlığında, kıymalı pirinçli kış sarması.",
    alt: "Domates soslu suyunda, cam kapta dizili lahana sarmaları",
    odak: "50% 50%", yakin: 1,
    hazirlik: 60, pisirme: 60, kisi: 6, zorluk: "Zor",
    malzemeler: [
      { miktar: 1, birim: "adet", ad: "orta boy sarmalık lahana" },
      { miktar: 400, birim: "gram", ad: "dana kıyma" },
      { miktar: 1, birim: "su bardağı", ad: "pirinç" },
      { miktar: 2, birim: "adet", ad: "kuru soğan" },
      { miktar: 2, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 3, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 1, birim: "adet", ad: "limonun suyu" },
      { ad: "Tuz, karabiber, pul biber ve kuru nane" }
    ],
    adimlar: [
      "Lahananın göbeğini oy, bütün hâlde kaynar tuzlu suya koy. Yumuşayan yaprakları tek tek al.",
      "Kalın damarlarını kes, yaprakları avuç içi boyunda böl.",
      "Kıymayı, pirinci, rendelenmiş soğanı, bir kaşık salçayı ve baharatı yoğur.",
      "Her yaprağa ince bir şerit harç koyup sıkıca sar.",
      "Tencereye diz. Kalan salçayı tereyağında kavur, sıcak su ve limonla açıp üstüne dök.",
      "Tabakla bastırıp kısık ateşte 55 dakika pişir."
    ],
    ipucu: "Lahananın kokusu için haşlama suyuna bir dilim limon at.",
    foto: { kisi: "Karolina Kołodziejczak", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/cooked-food-on-stainless-steel-tray-pgOIplh_jcg" }
  },
  {
    id: "kabak-dolmasi",
    ad: "Kabak dolması",
    kategori: "sebze",
    ozet: "Oyulmuş kabakta kıymalı pirinçli iç, üstünde yoğurt.",
    alt: "Tepside yan yana dizilmiş kabak dolmaları",
    odak: "50% 50%", yakin: 1,
    hazirlik: 35, pisirme: 45, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 8, birim: "adet", ad: "küçük kabak" },
      { miktar: 300, birim: "gram", ad: "dana kıyma" },
      { miktar: 0.75, birim: "su bardağı", ad: "pirinç" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 2, birim: "adet", ad: "domates" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 0.5, birim: "demet", ad: "dereotu" },
      { miktar: 3, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 2, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Kabakları soy, ikiye böl ve içlerini oy.",
      "Kıymayı, yıkanmış pirinci, rendelenmiş soğanı, dereotunu ve baharatı yoğur.",
      "Harcı kabaklara sıkmadan doldur, ağızlarına domates parçası kapat.",
      "Dik olarak tencereye diz.",
      "Salçayı sıcak suyla açıp zeytinyağıyla birlikte ekle.",
      "Kapağı kapalı, kısık ateşte 40 dakika pişir. Sarımsaklı yoğurtla servis et."
    ],
    ipucu: "Pirinç şişer, bu yüzden üstte bir parmak boşluk bırak. Kabağın içiyle mücver yapabilirsin.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Kabak_dolma.jpg" }
  },
  {
    id: "turlu",
    ad: "Türlü",
    kategori: "sebze",
    ozet: "Yazın pazardan ne geldiyse. Patlıcan, kabak, fasulye, biber ve domates aynı tencerede.",
    alt: "Beyaz tabakta kabak, patlıcan ve domatesle pişmiş sebze yemeği",
    odak: "50% 50%", yakin: 1,
    hazirlik: 25, pisirme: 60, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 2, birim: "adet", ad: "patlıcan" },
      { miktar: 2, birim: "adet", ad: "kabak" },
      { miktar: 200, birim: "gram", ad: "taze fasulye" },
      { miktar: 2, birim: "adet", ad: "patates" },
      { miktar: 3, birim: "adet", ad: "yeşil biber" },
      { miktar: 4, birim: "adet", ad: "domates" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 4, birim: "diş", ad: "sarımsak" },
      { miktar: 1, birim: "çay bardağı", ad: "zeytinyağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 1, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Patlıcanı iri doğra, tuzlu suda beklet ve kurula. Diğer sebzeleri de iri doğra.",
      "Soğanı zeytinyağında yumuşat, fasulyeyi ekleyip 8 dakika çevir.",
      "Salçayı kat. Patatesi, patlıcanı, kabağı ve biberi kat kat koy.",
      "En üste domatesi ve sarımsağı yerleştir, tuzla.",
      "Sıcak suyu ekle, kapağı kapalı kısık ateşte 50 dakika pişir.",
      "Karıştırmadan, on dakika dinlendirip servis et."
    ],
    ipucu: "Geç pişeni alta, çabuk pişeni üste koyarsan hiçbiri dağılmaz.",
    foto: { kisi: "Gina's Auckland", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-plate-of-food-on-a-wooden-table-RvJAJK_PU-4" }
  },
  {
    id: "pazi-kavurma",
    ad: "Pazı kavurması",
    kategori: "sebze",
    ozet: "Pazı yaprağı, soğan ve kırmızı biber. Çeyrek saatte biten Karadeniz tabağı.",
    alt: "Beyaz tabakta soğanlı, kırmızı biberli pazı kavurması",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 15, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 2, birim: "demet", ad: "pazı" },
      { miktar: 2, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "adet", ad: "kırmızı biber" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı ya da zeytinyağı" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { ad: "Tuz ve pul biber" }
    ],
    adimlar: [
      "Pazıyı yıka. Saplarını ince, yapraklarını iri doğra.",
      "Yağı ısıt, soğanı ve pazı saplarını 5 dakika çevir.",
      "Kırmızı biberi ve sarımsağı ekle, 2 dakika daha kavur.",
      "Yaprakları kat, kapağı açık 6-7 dakika, suyunu çekene kadar pişir.",
      "Tuz ve pul biberle tatlandır, yoğurtla servis et."
    ],
    ipucu: "Sapları yapraklardan önce at, yoksa biri çiğ, öteki ezilmiş olur.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Paz%C4%B1_kavurma.jpg" }
  },
  {
    id: "karisik-kizartma",
    ad: "Karışık kızartma",
    kategori: "sebze",
    ozet: "Patlıcan, kabak ve biber. Yaz akşamı, üstüne sarımsaklı yoğurt ya da domates sosu.",
    alt: "Beyaz kapta kızarmış patlıcan, kabak ve biberler",
    odak: "50% 50%", yakin: 1,
    hazirlik: 30, pisirme: 25, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 3, birim: "adet", ad: "patlıcan" },
      { miktar: 2, birim: "adet", ad: "kabak" },
      { miktar: 6, birim: "adet", ad: "yeşil biber" },
      { miktar: 2, birim: "adet", ad: "kapya biber" },
      { miktar: 2, birim: "su bardağı", ad: "kızartmak için sıvı yağ" },
      { miktar: 1.5, birim: "su bardağı", ad: "yoğurt" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Patlıcanı alacalı soy, uzun dilimle ve tuzlu suda 20 dakika beklet.",
      "Kabağı aynı kalınlıkta dilimle. Biberleri birkaç yerinden del.",
      "Patlıcanı süzüp kâğıt havluyla iyice kurula.",
      "Yağı kızdır. Önce biberleri, sonra kabağı, en son patlıcanı parti parti kızart.",
      "Kâğıt havluya al, tuzla.",
      "Yoğurdu ezilmiş sarımsakla çırpıp yanında servis et."
    ],
    ipucu: "Biberi delmeden atarsan yağda patlar, sıçrayan yağ yakar.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Karisik_kizartma_(tray).jpg" }
  },
  {
    id: "bezelye",
    ad: "Zeytinyağlı bezelye",
    kategori: "sebze",
    ozet: "Havuçlu, patatesli bezelye. Yanına pilav ve cacık koy, sofra tamam.",
    alt: "Toprak kâsede havuçlu bezelye yemeği",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 35, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 500, birim: "gram", ad: "ayıklanmış bezelye" },
      { miktar: 2, birim: "adet", ad: "havuç" },
      { miktar: 2, birim: "adet", ad: "patates" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 4, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "toz şeker" },
      { miktar: 1.5, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz ve dereotu" }
    ],
    adimlar: [
      "Soğanı zeytinyağında 4 dakika çevir.",
      "Salçayı ekle, bir dakika kavur.",
      "Küp doğranmış havucu kat, 3 dakika karıştır.",
      "Bezelyeyi, patatesi, şekeri, tuzu ve sıcak suyu ekle.",
      "Kapağı kapalı, kısık ateşte 25 dakika pişir.",
      "Dereotu serp, ılık servis et."
    ],
    ipucu: "Dondurulmuş bezelye kullanıyorsan çözme, son 12 dakikada ekle.",
    foto: { kisi: "Ryan Concepcion", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/brown-ceramic-bowl-on-brown-wooden-table-G4chUNq6OKw" }
  },
  {
    id: "nohutlu-ispanak",
    ad: "Nohutlu ıspanak",
    kategori: "sebze",
    ozet: "Ispanak, nohut ve salça. Yanına yoğurt koyunca öğün tamam.",
    alt: "Desenli tabakta nohutlu ıspanak",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 25, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 750, birim: "gram", ad: "ıspanak" },
      { miktar: 1.5, birim: "su bardağı", ad: "haşlanmış nohut" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "adet", ad: "domates" },
      { miktar: 1, birim: "yemek kaşığı", ad: "biber salçası" },
      { miktar: 3, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { miktar: 0.5, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz ve pul biber" }
    ],
    adimlar: [
      "Ispanağı birkaç su yıka, süzüp iri doğra.",
      "Soğanı zeytinyağında 5 dakika çevir, sarımsağı ve salçayı ekle.",
      "Doğranmış domatesi kat, 3 dakika pişir.",
      "Nohudu ve sıcak suyu ekle, 8 dakika kaynat.",
      "Ispanağı ekle, kapağı açık 7-8 dakika, yaprakları sönene kadar pişir.",
      "Tuz ve pul biberle tatlandır, yoğurtla servis et."
    ],
    ipucu: "Ispanağı en son at. Uzun pişerse rengi kararır.",
    foto: { kisi: "Miansari66", lisans: "CC0", lisansAdresi: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", sayfa: "https://commons.wikimedia.org/wiki/File:Nohutlu_Ispanak.JPG" }
  },

  /* ---------- PİLAVLAR ---------- */
  {
    id: "bulgur-pilavi",
    ad: "Şehriyeli bulgur pilavı",
    kategori: "pilav",
    ozet: "Tereyağında kızaran tel şehriye ve salçalı bulgur. Yanında soğuk ayran.",
    alt: "Beyaz tabakta tel şehriyeli bulgur pilavı",
    odak: "50% 50%", yakin: 1,
    hazirlik: 5, pisirme: 25, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 2, birim: "su bardağı", ad: "pilavlık bulgur" },
      { miktar: 0.5, birim: "su bardağı", ad: "tel şehriye" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 3.5, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Tereyağını erit, şehriyeyi sürekli çevirerek kızart.",
      "Küçük doğranmış soğanı ekle, 4 dakika yumuşat.",
      "Salçayı kat, kokusu çıkana kadar çevir.",
      "Yıkanıp süzülmüş bulguru ekle, 2 dakika karıştır.",
      "Sıcak suyu ve tuzu kat. Kapağı kapalı, kısık ateşte 15 dakika pişir.",
      "Kâğıt havluyla 10 dakika demlendir."
    ],
    ipucu: "Demlenirken üstüne bir parça daha tereyağı bırak, karıştırırken erisin.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Bulgur_pilav%C4%B1_(tel_sehriyeli).jpg" }
  },
  {
    id: "sehriyeli-pilav",
    ad: "Şehriyeli pilav",
    kategori: "pilav",
    ozet: "Kavrulmuş arpa şehriye pilava renk ve fındıksı bir tat verir.",
    alt: "Beyaz tabakta kalıptan çıkmış şehriyeli pilav",
    odak: "50% 50%", yakin: 1,
    hazirlik: 35, pisirme: 20, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 2, birim: "su bardağı", ad: "baldo pirinç" },
      { miktar: 3, birim: "yemek kaşığı", ad: "arpa şehriye" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 3, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tuz" }
    ],
    adimlar: [
      "Pirinci ılık tuzlu suda 30 dakika beklet, yıka ve süz.",
      "Tereyağını erit, şehriyeyi koyu altın rengi olana kadar sürekli çevirerek kavur.",
      "Pirinci ekle, 3 dakika daha kavur.",
      "Sıcak suyu ve tuzu kat. Kaynayınca altını kıs, kapağı kapalı 13 dakika pişir.",
      "Kâğıt havluyla 15 dakika demlendir, sonra karıştır."
    ],
    ipucu: "Şehriye bir anda yanar. Rengi dönmeye başlayınca gözünü ayırma.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:%C5%9Eehriyeli_pilav.jpg" }
  },
  {
    id: "midyeli-pilav",
    ad: "Midyeli pilav",
    kategori: "pilav",
    ozet: "Midye dolmanın tencere hâli. Kuş üzümü, fıstık, tarçın ve deniz kokusu.",
    alt: "Siyah tabakta, ortasına midyeler dizilmiş sarı pilav",
    odak: "50% 50%", yakin: 1,
    hazirlik: 30, pisirme: 30, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 2, birim: "su bardağı", ad: "baldo pirinç" },
      { miktar: 300, birim: "gram", ad: "ayıklanmış midye içi" },
      { miktar: 3, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "çay bardağı", ad: "zeytinyağı" },
      { miktar: 2, birim: "yemek kaşığı", ad: "dolmalık fıstık" },
      { miktar: 2, birim: "yemek kaşığı", ad: "kuş üzümü" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "yenibahar" },
      { miktar: 0.5, birim: "tatlı kaşığı", ad: "tarçın" },
      { miktar: 3, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 0.5, birim: "demet", ad: "dereotu" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Pirinci ılık suda 20 dakika beklet, yıka ve süz.",
      "Soğanı zeytinyağında kısık ateşte 12 dakika yumuşat, fıstığı ekleyip pembeleştir.",
      "Pirinci kat, 3 dakika çevir. Üzümü ve baharatları ekle.",
      "Sıcak suyu ve tuzu koy, kapağı kapalı 10 dakika pişir.",
      "Yıkanmış midyeleri üstüne yay, 8 dakika daha, midyeler iyice pişene kadar tut.",
      "On dakika demlendir, dereotuyla karıştır."
    ],
    ipucu: "Midyeyi baştan koyarsan lastik gibi olur, sona bırak.",
    foto: { kisi: "martin becker", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/yellow-flowers-on-black-round-plate-Of6BddUs1C8" }
  },
  {
    id: "hamsili-pilav",
    ad: "Hamsili pilav",
    kategori: "pilav",
    ozet: "Hamsiden bir kabuk, içinde fıstıklı üzümlü pilav. Rize sofrasının gösterişlisi.",
    alt: "Yuvarlak tepside üstü hamsilerle kaplı pilav",
    odak: "50% 50%", yakin: 1,
    hazirlik: 45, pisirme: 45, kisi: 6, zorluk: "Zor",
    malzemeler: [
      { miktar: 1000, birim: "gram", ad: "hamsi, kılçığı ayıklanmış" },
      { miktar: 2, birim: "su bardağı", ad: "pirinç" },
      { miktar: 2, birim: "adet", ad: "kuru soğan" },
      { miktar: 4, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 2, birim: "yemek kaşığı", ad: "dolmalık fıstık" },
      { miktar: 2, birim: "yemek kaşığı", ad: "kuş üzümü" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "yenibahar" },
      { miktar: 0.5, birim: "demet", ad: "dereotu" },
      { miktar: 3, birim: "su bardağı", ad: "sıcak su" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Pirinci ılık suda 30 dakika beklet, yıka.",
      "Soğanı ve fıstığı tereyağında pembeleştir, pirinci ekleyip kavur.",
      "Üzümü, yenibaharı, tuzu ve suyu kat, suyunu çekene kadar pişir. Dereotunu karıştır.",
      "Yuvarlak fırın kabını yağla. Hamsileri derileri dışa gelecek şekilde, kenarlardan sarkıtarak diz.",
      "Pilavı doldur, sarkan hamsileri kapat, üstünü kalan hamsiyle ört.",
      "200 derecede 25 dakika pişir, 5 dakika bekletip tabağa ters çevir."
    ],
    ipucu: "Kabın dibine yağlı kâğıt koyarsan ters çevirirken hamsiler yapışmaz.",
    foto: { kisi: "gülin vardar", lisans: "CC BY 2.0", lisansAdresi: "https://creativecommons.org/licenses/by/2.0", sayfa: "https://commons.wikimedia.org/wiki/File:Hamsili_pilav_-_Flickr_-_gulinvardar.jpg" }
  },
  {
    id: "perde-pilavi",
    ad: "Perde pilavı",
    kategori: "pilav",
    ozet: "Siirt düğünlerinin pilavı. Bademli hamur örtünün içinde tavuklu, üzümlü pirinç.",
    alt: "Ortadan ikiye açılmış, üstü bademli küçük perde pilavı",
    odak: "50% 50%", yakin: 1,
    hazirlik: 60, pisirme: 60, kisi: 6, zorluk: "Zor",
    malzemeler: [
      { miktar: 2, birim: "su bardağı", ad: "baldo pirinç" },
      { miktar: 1, birim: "adet", ad: "küçük tavuk, haşlanmış" },
      { miktar: 3, birim: "su bardağı", ad: "sıcak tavuk suyu" },
      { miktar: 100, birim: "gram", ad: "tereyağı" },
      { miktar: 0.5, birim: "su bardağı", ad: "badem" },
      { miktar: 2, birim: "yemek kaşığı", ad: "dolmalık fıstık" },
      { miktar: 2, birim: "yemek kaşığı", ad: "kuş üzümü" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "yenibahar" },
      { miktar: 2.5, birim: "su bardağı", ad: "un" },
      { miktar: 1, birim: "adet", ad: "yumurta" },
      { miktar: 0.5, birim: "su bardağı", ad: "yoğurt" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Un, yumurta, yoğurt, tuz ve iki kaşık tereyağıyla yumuşak bir hamur yoğur, yarım saat dinlendir.",
      "Fıstığı kalan tereyağının yarısında kavur, pirinci ekle. Üzümü, baharatı ve tavuk suyunu kat, diri kalacak şekilde pişir.",
      "Tavuğu didikle, pilava karıştır.",
      "Derin kabı bolca yağla, soyulmuş bademleri kenarlarına yapıştır.",
      "Hamurun büyük parçasını açıp kabın içini kapla, pilavı doldur, kalan hamurla üstünü ört.",
      "190 derecede 45 dakika kızart, ters çevirip servis et."
    ],
    ipucu: "Pilavın soğuk ve kuru olsun, sıcak konursa hamuru ıslatır.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Perde_pilav.jpg" }
  },
  {
    id: "ic-pilav",
    ad: "İç pilav",
    kategori: "pilav",
    ozet: "Ciğerli, fıstıklı, kuş üzümlü. Kuzu dolmanın içi, bayramın pilavı.",
    alt: "Beyaz tabakta kuş üzümlü iç pilav",
    odak: "50% 50%", yakin: 1,
    hazirlik: 35, pisirme: 30, kisi: 6, zorluk: "Orta",
    malzemeler: [
      { miktar: 2, birim: "su bardağı", ad: "baldo pirinç" },
      { miktar: 200, birim: "gram", ad: "kuzu ciğeri" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 4, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 2, birim: "yemek kaşığı", ad: "dolmalık fıstık" },
      { miktar: 2, birim: "yemek kaşığı", ad: "kuş üzümü" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "yenibahar" },
      { miktar: 0.5, birim: "tatlı kaşığı", ad: "tarçın" },
      { miktar: 3, birim: "su bardağı", ad: "sıcak et suyu" },
      { miktar: 0.5, birim: "demet", ad: "dereotu" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Pirinci ılık tuzlu suda 30 dakika beklet, yıka ve süz. Üzümü ılık suda şişir.",
      "Ciğeri minik küp doğra, bir kaşık tereyağında 3 dakika çevirip ayır.",
      "Kalan tereyağında soğanı ve fıstığı pembeleştir.",
      "Pirinci ekle, 4 dakika kavur. Üzümü, baharatı, tuzu ve et suyunu kat.",
      "Kısık ateşte 13 dakika, suyunu çekene kadar pişir.",
      "Ciğeri ve dereotunu üstüne koy, 15 dakika demlendirip karıştır."
    ],
    ipucu: "Ciğeri pilavla pişirme, sonradan eklersen yumuşak kalır.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:%C4%B0%C3%A7_pilav.jpg" }
  },
  {
    id: "eriste",
    ad: "Ev eriştesi",
    kategori: "pilav",
    ozet: "Ev makarnası ve bol tereyağı. İsteyen üstüne peynir ya da ceviz serpiyor.",
    alt: "Beyaz tabakta tereyağlı ev eriştesi",
    odak: "50% 50%", yakin: 1,
    hazirlik: 5, pisirme: 15, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 300, birim: "gram", ad: "ev eriştesi" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 100, birim: "gram", ad: "tulum peyniri ya da beyaz peynir" },
      { miktar: 0.5, birim: "su bardağı", ad: "iri dövülmüş ceviz" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Bol suyu kaynat, tuzla.",
      "Erişteyi 7-8 dakika, diri kalacak şekilde haşla ve süz.",
      "Tereyağını erit, hafif kızarsın.",
      "Erişteyi ekle, bir dakika çevir.",
      "Tabağa al, peyniri ve cevizi ayrı kaselerde sofraya koy."
    ],
    ipucu: "Haşlama suyundan yarım bardak ayır, erişte kurursa ondan ekle.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Kesme_ev_makarnas%C4%B1.jpg" }
  },

  /* ---------- HAMUR İŞLERİ ---------- */
  {
    id: "manti",
    ad: "Mantı",
    kategori: "hamur-isi",
    ozet: "Elde kapatılmış küçük hamurlar; sarımsaklı yoğurt, salçalı tereyağı ve cevizle.",
    alt: "Salçalı sos, yoğurt, ceviz ve nane ile servis edilen mantı",
    odak: "50% 50%", yakin: 1, oneCikan: true,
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
    kategori: "hamur-isi",
    ozet: "İncecik hamur, bol yeşillikli kıymalı harç. Ev fırınında en yüksek ısı.",
    alt: "Yakından lahmacun, yanında soğan, maydanoz ve limon",
    odak: "50% 50%", yakin: 1,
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
    foto: { kisi: "engin akyurt", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/pasta-with-green-vegetable-on-white-ceramic-plate-iKlu-KxoihI" }
  },
  {
    id: "sigara-boregi",
    ad: "Sigara böreği",
    kategori: "hamur-isi",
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
  {
    id: "siron",
    ad: "Siron",
    kategori: "hamur-isi",
    ozet: "Bayburt ve Gümüşhane'den kızarmış yufka ruloları, sarımsaklı yoğurt ve kızgın tereyağı.",
    alt: "Yoğurtlu siron, üstünde tereyağı ve ceviz",
    odak: "50% 50%", yakin: 1,
    hazirlik: 40, pisirme: 25, kisi: 6, zorluk: "Orta",
    malzemeler: [
      { miktar: 5, birim: "adet", ad: "sac yufkası" },
      { miktar: 3, birim: "su bardağı", ad: "yoğurt" },
      { miktar: 3, birim: "diş", ad: "sarımsak" },
      { miktar: 1.5, birim: "su bardağı", ad: "sıcak et ya da tavuk suyu" },
      { miktar: 100, birim: "gram", ad: "tereyağı" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "pul biber" },
      { miktar: 0.5, birim: "su bardağı", ad: "dövülmüş ceviz" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Yufkaları sıkı rulo yap, iki parmak genişliğinde kes.",
      "Ruloları kesik yüzleri üstte, yağlanmış tepsiye sıkıca diz.",
      "200 derecede 15 dakika, uçları kızarana kadar fırınla.",
      "Sıcak et suyunu üstüne gezdir, 5 dakika çekmesini bekle.",
      "Sarımsaklı yoğurdu yay.",
      "Tereyağını pul biberle kızdırıp dök, ceviz serp ve hemen servis et."
    ],
    ipucu: "Et suyunu azar azar gezdir. Rulolar ıslansın ama yüzmesin.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:A_plate_of_siron.jpg" }
  },
  {
    id: "su-boregi",
    ad: "Su böreği",
    kategori: "hamur-isi",
    ozet: "Haşlanan yufkalar, bol tereyağı, peynir ve maydanoz. Böreklerin en zahmetlisi.",
    alt: "Beyaz tabakta, ince yufka katları görünen bir dilim peynirli börek",
    odak: "50% 50%", yakin: 1,
    hazirlik: 90, pisirme: 50, kisi: 8, zorluk: "Zor",
    malzemeler: [
      { miktar: 6, birim: "su bardağı", ad: "un" },
      { miktar: 5, birim: "adet", ad: "yumurta" },
      { miktar: 1, birim: "su bardağı", ad: "su" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tuz" },
      { miktar: 250, birim: "gram", ad: "tereyağı" },
      { miktar: 400, birim: "gram", ad: "beyaz peynir" },
      { miktar: 1, birim: "demet", ad: "maydanoz" }
    ],
    adimlar: [
      "Un, yumurta, su ve tuzla sert bir hamur yoğur. On iki bezeye böl, nemli bez altında 40 dakika dinlendir.",
      "Bezeleri tepsi boyunda ince aç.",
      "Tepsiyi yağla, dibe bir yufkayı haşlamadan ser.",
      "Kalan yufkaları kaynar tuzlu suda birer dakika haşla, soğuk suya al, bezde süz.",
      "Yufkaları kat kat diz, her kata eritilmiş tereyağı sür. Ortaya peynirle maydanozu yay.",
      "En üste haşlanmamış yufkayı kapat, yağla. 200 derecede 45 dakika, altı üstü kızarana kadar pişir."
    ],
    ipucu: "Haşlanan yufkanın suyunu iyi süz, tepside su kalırsa börek hamurlaşır.",
    foto: { kisi: "Ömer Haktan Bulut", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/white-cream-on-white-ceramic-plate-MRmFd9YSOUU" }
  },
  {
    id: "kol-boregi",
    ad: "Ispanaklı kol böreği",
    kategori: "hamur-isi",
    ozet: "Uzun rulolar tepside yan yana dizilir, dilim dilim kesilir. İçi ıspanaklı, üstü çıtır.",
    alt: "Siyah tepside uzun rulo sarılmış, susamlı börekler",
    odak: "50% 50%", yakin: 1,
    hazirlik: 40, pisirme: 40, kisi: 6, zorluk: "Orta",
    malzemeler: [
      { miktar: 5, birim: "adet", ad: "yufka" },
      { miktar: 750, birim: "gram", ad: "ıspanak" },
      { miktar: 2, birim: "adet", ad: "kuru soğan" },
      { miktar: 150, birim: "gram", ad: "beyaz peynir" },
      { miktar: 1, birim: "su bardağı", ad: "süt" },
      { miktar: 0.5, birim: "su bardağı", ad: "sıvı yağ" },
      { miktar: 2, birim: "adet", ad: "yumurta" },
      { ad: "Tuz, karabiber ve pul biber" }
    ],
    adimlar: [
      "Ispanağı birkaç su yıka, süzüp ince kıy.",
      "Soğanı kavur, ıspanağı ekle ve suyunu çekene kadar pişir. Soğuyunca peyniri ve baharatı kat.",
      "Sütü, yağı ve bir yumurtayı çırp.",
      "Yufkayı aç, sosu sür, ikiye katla ve tekrar sosla.",
      "Uzun kenarına harcı diz, gevşekçe rulo yap ve tepsiye yerleştir.",
      "Kalan yumurtayı sür. 190 derecede 35-40 dakika kızart, dilimleyip servis et."
    ],
    ipucu: "Ispanağın suyu kalırsa yufkanın altı hamur olur. Harcı süzgeçte beklet.",
    foto: { kisi: "P.O.sitive Negative", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/brown-and-white-food-on-black-round-plate-oc7cNwAdc2U" }
  },
  {
    id: "pacanga",
    ad: "Paçanga böreği",
    kategori: "hamur-isi",
    ozet: "Pastırma, kaşar, domates ve biber ince yufkada. Meyhane sofrasının sıcağı.",
    alt: "Beyaz tabakta üç paçanga böreği ve domates dilimleri",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 10, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 3, birim: "adet", ad: "yufka" },
      { miktar: 150, birim: "gram", ad: "pastırma" },
      { miktar: 200, birim: "gram", ad: "kaşar peyniri" },
      { miktar: 2, birim: "adet", ad: "domates" },
      { miktar: 2, birim: "adet", ad: "yeşil biber" },
      { miktar: 1, birim: "adet", ad: "yumurta akı" },
      { miktar: 1.5, birim: "su bardağı", ad: "kızartmak için sıvı yağ" }
    ],
    adimlar: [
      "Domatesin çekirdeklerini çıkar, biberle birlikte küçük doğra.",
      "Kaşarı rendele, pastırmayı şerit kes ve hepsini karıştır.",
      "Yufkaları dörde böl.",
      "Geniş kenara harcı koy, yanları katla ve yassı rulo yap. Ucunu yumurta akıyla yapıştır.",
      "Orta ateşte kızdırılmış yağda her yüzünü 2 dakika kızart.",
      "Kâğıt havluya al, sıcak servis et."
    ],
    ipucu: "Pastırma tuzludur, ayrıca tuz ekleme.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Pa%C3%A7anga_-_3.jpg" }
  },
  {
    id: "cig-borek",
    ad: "Çiğ börek",
    kategori: "hamur-isi",
    ozet: "Eskişehir'in Tatar böreği. İncecik hamur, içinde sulu kıyma. İlk ısırıkta dikkat.",
    alt: "Tabakta kabarmış, kenarları kıvrılmış kızarmış çiğ börekler",
    odak: "50% 50%", yakin: 1,
    hazirlik: 40, pisirme: 15, kisi: 6, zorluk: "Orta",
    malzemeler: [
      { miktar: 4, birim: "su bardağı", ad: "un" },
      { miktar: 1.25, birim: "su bardağı", ad: "ılık su" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tuz" },
      { miktar: 300, birim: "gram", ad: "yağlı dana kıyma" },
      { miktar: 2, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "çay bardağı", ad: "su" },
      { miktar: 3, birim: "su bardağı", ad: "kızartmak için sıvı yağ" },
      { ad: "Karabiber" }
    ],
    adimlar: [
      "Un, ılık su ve tuzla yumuşak bir hamur yoğur, yarım saat dinlendir.",
      "Soğanı rendele. Kıyma, su, tuz ve karabiberle akışkan bir harç yap.",
      "Hamuru ceviz büyüklüğünde parçalara ayır, tabak boyunda ince aç.",
      "Yarısına harcı ince yay, kapatıp kenarını çatalla ya da ruletle bastır.",
      "Bol kızgın yağda her yüzünü 1-2 dakika, içi pişip dışı kabarana kadar kızart.",
      "Kâğıt havluya al, hemen servis et."
    ],
    ipucu: "Harç ince yayılmazsa hamur kızarır ama et çiğ kalır.",
    foto: { kisi: "Büşra Salkım", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-plate-of-food-on-a-wooden-table-ib1xly7sxwI" }
  },
  {
    id: "gozleme",
    ad: "Gözleme",
    kategori: "hamur-isi",
    ozet: "Sacda pişen ince hamur, içinde ıspanak ve peynir. Üstüne tereyağı sürülür.",
    alt: "Beyaz tabakta üçgen katlanmış, üzerine sumak serpilmiş gözlemeler",
    odak: "50% 50%", yakin: 1,
    hazirlik: 45, pisirme: 20, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 4, birim: "su bardağı", ad: "un" },
      { miktar: 1.25, birim: "su bardağı", ad: "ılık su" },
      { miktar: 2, birim: "yemek kaşığı", ad: "sıvı yağ" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tuz" },
      { miktar: 300, birim: "gram", ad: "ıspanak" },
      { miktar: 200, birim: "gram", ad: "beyaz peynir" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" }
    ],
    adimlar: [
      "Un, su, yağ ve tuzla yumuşak bir hamur yoğur. Sekiz bezeye böl, 30 dakika dinlendir.",
      "Ispanağı ince kıy, tuzla ovup suyunu sık. Doğranmış soğan ve peynirle karıştır.",
      "Bezeleri olabildiğince ince aç.",
      "Harcı yarısına yay, kapat ve kenarlarını bastır.",
      "Kızgın sacda ya da yağsız tavada her yüzünü 2-3 dakika pişir.",
      "Sıcakken tereyağı sür."
    ],
    ipucu: "Ispanağın suyunu sıkmazsan hamur delinir.",
    foto: { kisi: "Farhad Ibrahimzade", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/sliced-bread-with-sliced-tomato-and-green-vegetable-on-white-ceramic-plate-c0P2r55UOxw" }
  },
  {
    id: "pide",
    ad: "Kuşbaşılı pide",
    kategori: "hamur-isi",
    ozet: "Kayık gibi kapatılan mayalı hamur, küçük doğranmış et ve biber. En yüksek ısıda, çabucak.",
    alt: "Beyaz tabakta dilimlenmiş kuşbaşılı, biberli pideler",
    odak: "50% 50%", yakin: 1,
    hazirlik: 80, pisirme: 25, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 4, birim: "su bardağı", ad: "un" },
      { miktar: 1.25, birim: "su bardağı", ad: "ılık su" },
      { miktar: 1, birim: "paket", ad: "kuru maya" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "toz şeker" },
      { miktar: 2, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 400, birim: "gram", ad: "dana but, çok küçük doğranmış" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 2, birim: "adet", ad: "domates" },
      { miktar: 2, birim: "adet", ad: "yeşil biber" },
      { miktar: 1, birim: "adet", ad: "yumurta" },
      { ad: "Tuz, karabiber ve kekik" }
    ],
    adimlar: [
      "Un, maya, şeker, tuz, zeytinyağı ve suyla yumuşak hamur yoğur, bir saat mayalandır.",
      "Eti kızgın tavada 5 dakika çevir. Doğranmış soğan ve biberi ekle, 5 dakika daha kavur.",
      "Domatesi ve baharatı kat, suyunu çekince soğut.",
      "Hamuru dörde böl, uzun oval aç. Harcı yay, kenarları içe katla ve uçları sıkıp kayık şekli ver.",
      "Kenarlarına çırpılmış yumurta sür.",
      "Fırın 250 dereceye gelince, kızgın tepside 12-15 dakika pişir. Dilimleyip servis et."
    ],
    ipucu: "Etin suyu çekilmeden hamura koyarsan ortası çiğ kalır.",
    foto: { kisi: "engin akyurt", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/pizza-on-white-ceramic-plate-SA1Ni6jSImk" }
  },
  {
    id: "simit",
    ad: "Simit",
    kategori: "hamur-isi",
    ozet: "Pekmezli suya batırılıp susama bulanan halka. Dışı çıtır, içi yumuşak.",
    alt: "Üst üste yığılmış susamlı simitler",
    odak: "50% 50%", yakin: 1,
    hazirlik: 90, pisirme: 18, kisi: 6, zorluk: "Orta",
    malzemeler: [
      { miktar: 4, birim: "su bardağı", ad: "un" },
      { miktar: 1.25, birim: "su bardağı", ad: "ılık su" },
      { miktar: 1, birim: "paket", ad: "kuru maya" },
      { miktar: 1, birim: "yemek kaşığı", ad: "toz şeker" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tuz" },
      { miktar: 2, birim: "yemek kaşığı", ad: "sıvı yağ" },
      { miktar: 0.5, birim: "su bardağı", ad: "üzüm pekmezi" },
      { miktar: 0.5, birim: "su bardağı", ad: "su" },
      { miktar: 2, birim: "su bardağı", ad: "susam" }
    ],
    adimlar: [
      "Un, maya, şeker, tuz, yağ ve ılık suyla hamur yoğur, bir saat mayalandır.",
      "Susamı kuru tavada hafif kavur. Pekmezi suyla aç.",
      "Hamuru on ikiye böl, her parçayı uzun fitil yap.",
      "İki fitili birbirine sar, uçlarını birleştirip halka yap.",
      "Halkaları önce pekmezli suya, sonra susama bula ve 15 dakika dinlendir.",
      "220 derecede 15-18 dakika, koyu renk alana kadar pişir."
    ],
    ipucu: "Fırının tabanına bir kap su koyarsan kabuğu daha çıtır olur.",
    foto: { kisi: "Zeki Okur", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-pile-of-pretzels-sitting-on-top-of-a-basket-8PV0DwdS4nU" }
  },
  {
    id: "pogaca",
    ad: "Peynirli poğaça",
    kategori: "hamur-isi",
    ozet: "Yumuşacık mayalı hamur, içinde peynir ve maydanoz. Çayın yanına.",
    alt: "Tabakta çörek otlu poğaçalar, ikiye kesilenin içi görünüyor",
    odak: "50% 50%", yakin: 1,
    hazirlik: 75, pisirme: 25, kisi: 8, zorluk: "Kolay",
    malzemeler: [
      { miktar: 5, birim: "su bardağı", ad: "un" },
      { miktar: 1, birim: "su bardağı", ad: "ılık süt" },
      { miktar: 0.5, birim: "su bardağı", ad: "sıvı yağ" },
      { miktar: 0.5, birim: "su bardağı", ad: "yoğurt" },
      { miktar: 1, birim: "paket", ad: "kuru maya" },
      { miktar: 2, birim: "yemek kaşığı", ad: "toz şeker" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tuz" },
      { miktar: 1, birim: "adet", ad: "yumurta" },
      { miktar: 250, birim: "gram", ad: "beyaz peynir" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 2, birim: "yemek kaşığı", ad: "çörek otu" }
    ],
    adimlar: [
      "Süt, yağ, yoğurt, maya, şeker ve yumurtanın akını karıştır. Unu ve tuzu ekle, ele yapışmayan hamur yoğur.",
      "Üstünü ört, 45 dakika mayalandır.",
      "Peyniri maydanozla ez.",
      "Hamurdan mandalina kadar parçalar al, avucunda aç, peynir koyup kapat.",
      "Tepsiye diz, 15 dakika dinlendir. Yumurta sarısı sür, çörek otu serp.",
      "180 derecede 22-25 dakika pişir."
    ],
    ipucu: "Fırından çıkınca üstünü temiz bezle ört, kabuğu yumuşak kalır.",
    foto: { kisi: "Karina Kungla", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-plate-with-a-sandwich-cut-in-half-AS5XrhIzUPY" }
  },
  {
    id: "acma",
    ad: "Açma",
    kategori: "hamur-isi",
    ozet: "Kat kat yumuşak halka. Simitin tereyağlı, susamsız kardeşi.",
    alt: "Beyaz tabakta ikiye bölünmüş susamlı açma",
    odak: "50% 50%", yakin: 1,
    hazirlik: 100, pisirme: 20, kisi: 8, zorluk: "Orta",
    malzemeler: [
      { miktar: 5, birim: "su bardağı", ad: "un" },
      { miktar: 1, birim: "su bardağı", ad: "ılık süt" },
      { miktar: 0.5, birim: "su bardağı", ad: "ılık su" },
      { miktar: 0.5, birim: "su bardağı", ad: "sıvı yağ" },
      { miktar: 1, birim: "paket", ad: "kuru maya" },
      { miktar: 3, birim: "yemek kaşığı", ad: "toz şeker" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tuz" },
      { miktar: 125, birim: "gram", ad: "yumuşak tereyağı" },
      { miktar: 1, birim: "adet", ad: "yumurta sarısı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "çörek otu" }
    ],
    adimlar: [
      "Süt, su, yağ, maya ve şekeri karıştır. Unu ve tuzu ekleyip yumuşak hamur yoğur, bir saat mayalandır.",
      "Hamuru on ikiye böl, her birini tabak kadar aç.",
      "Üstüne tereyağı sür, rulo yap.",
      "Ruloyu burarak uzat, uçlarını birleştirip halka yap.",
      "Tepside 20 dakika dinlendir, yumurta sarısı sür, çörek otu serp.",
      "190 derecede 18-20 dakika pişir."
    ],
    ipucu: "Tereyağını erime, oda sıcaklığında yumuşat. Katları o oluşturur.",
    foto: { kisi: "Andy Li", lisans: "CC0", lisansAdresi: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", sayfa: "https://commons.wikimedia.org/wiki/File:Acma_with_feta_cheese_-_Simit_Palace_2024-04-01.jpg" }
  },
  {
    id: "boyoz",
    ad: "Boyoz",
    kategori: "hamur-isi",
    ozet: "İzmir'e Sefarad mutfağından kalan yağlı, kat kat çörek. Yanında haşlanmış yumurta.",
    alt: "Beş adet kızarmış boyoz",
    odak: "50% 50%", yakin: 1,
    hazirlik: 150, pisirme: 25, kisi: 6, zorluk: "Zor",
    malzemeler: [
      { miktar: 5, birim: "su bardağı", ad: "un" },
      { miktar: 1.5, birim: "su bardağı", ad: "ılık su" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tuz" },
      { miktar: 1, birim: "yemek kaşığı", ad: "toz şeker" },
      { miktar: 1.5, birim: "su bardağı", ad: "sıvı yağ" },
      { miktar: 2, birim: "yemek kaşığı", ad: "tahin" }
    ],
    adimlar: [
      "Un, su, tuz ve şekerle ele yapışmayan yumuşak bir hamur yoğur, 30 dakika dinlendir.",
      "Altıya böl, bezeleri sıvı yağın içine otur ve bir saat beklet.",
      "Tezgâhı yağla. Bezeyi elinle çekerek zar gibi aç, kenarlarını ortaya katla.",
      "Tahin sürüp rulo yap, yarım saat dinlendir.",
      "İkişer parmak kes, uçlarını içe sokup yuvarla ve tepsiye diz.",
      "220 derecede 25 dakika, üstü benek benek kızarana kadar pişir."
    ],
    ipucu: "Hamur çekerken yırtılıyorsa yeterince dinlenmemiştir. On dakika daha bekle.",
    foto: { kisi: "BSRF", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Boyoz_in_%C4%B0zmir.jpg" }
  },
  {
    id: "bazlama",
    ad: "Bazlama",
    kategori: "hamur-isi",
    ozet: "Fırın istemeyen köy ekmeği. Yoğurtlu mayalı hamur, kalın tavada kabarır.",
    alt: "Çizgili örtü üstünde kabarık bazlama",
    odak: "50% 50%", yakin: 1,
    hazirlik: 80, pisirme: 20, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 4, birim: "su bardağı", ad: "un" },
      { miktar: 1, birim: "su bardağı", ad: "ılık su" },
      { miktar: 0.5, birim: "su bardağı", ad: "yoğurt" },
      { miktar: 1, birim: "paket", ad: "kuru maya" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "toz şeker" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tuz" },
      { miktar: 2, birim: "yemek kaşığı", ad: "zeytinyağı" }
    ],
    adimlar: [
      "Bütün malzemeyi yoğur, yumuşak ve hafif yapışkan bir hamur elde et.",
      "Üstünü örtüp bir saat mayalandır.",
      "Altıya böl, unlu tezgâhta bir santim kalınlıkta aç.",
      "Bezin altında 10 dakika dinlendir.",
      "Orta ateşte ısınmış döküm tavada her yüzünü 2-3 dakika, benek benek kızarana kadar pişir.",
      "Temiz beze sarıp yumuşak tut."
    ],
    ipucu: "Ateş çok açık olursa dışı yanar, içi hamur kalır.",
    foto: { kisi: "Manaurum0123", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Bazlama_cooked.jpg" }
  },
  {
    id: "misir-ekmegi",
    ad: "Mısır ekmeği",
    kategori: "hamur-isi",
    ozet: "Karadeniz'in sarı ekmeği. Kara lahanayla, hamsiyle, ayranla.",
    alt: "Ahşap tahtada bütün mısır ekmeği, yanında mısır yaprakları",
    odak: "50% 50%", yakin: 1,
    hazirlik: 10, pisirme: 35, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 3, birim: "su bardağı", ad: "mısır unu" },
      { miktar: 0.5, birim: "su bardağı", ad: "buğday unu" },
      { miktar: 1, birim: "su bardağı", ad: "yoğurt" },
      { miktar: 1, birim: "su bardağı", ad: "ılık su" },
      { miktar: 0.5, birim: "su bardağı", ad: "sıvı yağ" },
      { miktar: 1, birim: "adet", ad: "yumurta" },
      { miktar: 1, birim: "paket", ad: "kabartma tozu" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tuz" }
    ],
    adimlar: [
      "Yoğurdu, suyu, yağı ve yumurtayı çırp.",
      "Mısır ununu, buğday ununu, kabartma tozunu ve tuzu ekleyip karıştır. Boza kıvamında olsun.",
      "Döküm tavayı ya da tepsiyi yağla, mısır unu serp.",
      "Harcı dök, üstünü düzelt.",
      "200 derecede 35 dakika, kenarları tepsiden ayrılana kadar pişir.",
      "On dakika bekletip dilimle."
    ],
    ipucu: "Tepsiyi önceden fırında ısıtırsan altı çıtır olur.",
    foto: { kisi: "Rafael Cisneros Méndez", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/brown-bread-on-brown-wooden-plate-qbplECHX4JU" }
  },
  {
    id: "kumpir",
    ad: "Kumpir",
    kategori: "hamur-isi",
    ozet: "Tereyağı ve kaşarla ezilen iri patates, üstünde ne istersen. Ortaköy usulü.",
    alt: "Mısırlı, yoğurtlu ve ketçaplı kumpir, arkada salata",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 70, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 4, birim: "adet", ad: "iri fırınlık patates" },
      { miktar: 100, birim: "gram", ad: "tereyağı" },
      { miktar: 200, birim: "gram", ad: "rendelenmiş kaşar" },
      { miktar: 1, birim: "su bardağı", ad: "haşlanmış mısır" },
      { miktar: 1, birim: "su bardağı", ad: "haşlanmış bezelye" },
      { miktar: 4, birim: "adet", ad: "sosis" },
      { miktar: 0.5, birim: "su bardağı", ad: "dilimlenmiş zeytin" },
      { miktar: 8, birim: "adet", ad: "kornişon turşu" },
      { miktar: 1, birim: "su bardağı", ad: "yoğurt" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Patatesleri fırçalayıp yıka, kurula ve birkaç yerinden del.",
      "Folyosuz, 200 derece fırında 65-70 dakika, içi yumuşayana kadar pişir.",
      "Boyuna yar, açma ama içini çatalla kabart.",
      "Her birine tereyağı, kaşar ve tuz koy, sakız gibi uzayana kadar ez.",
      "Sosisleri tavada çevirip doğra.",
      "Mısır, bezelye, sosis, zeytin ve turşuyu paylaştır, yoğurt gezdir."
    ],
    ipucu: "Tereyağını ve kaşarı patates fırından çıkar çıkmaz ez, soğuyunca erimez.",
    foto: { kisi: "Atilim Gunes Baydin", lisans: "CC BY-SA 3.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/3.0/", sayfa: "https://commons.wikimedia.org/wiki/File:Kumpir2.jpg" }
  },
  {
    id: "gul-boregi",
    ad: "Gül böreği",
    kategori: "hamur-isi",
    ozet: "İnce rulo kendi çevresinde kıvrılır, tepside gül olur. Kişi başı bir tane, dilimleme derdi yok.",
    alt: "Beyaz tabakta gül gibi sarılmış küçük börekler",
    odak: "50% 50%", yakin: 1,
    hazirlik: 30, pisirme: 35, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 4, birim: "adet", ad: "yufka" },
      { miktar: 250, birim: "gram", ad: "beyaz peynir" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 1, birim: "su bardağı", ad: "süt" },
      { miktar: 0.5, birim: "su bardağı", ad: "sıvı yağ" },
      { miktar: 2, birim: "adet", ad: "yumurta" },
      { miktar: 1, birim: "yemek kaşığı", ad: "çörek otu" }
    ],
    adimlar: [
      "Peyniri ez, kıyılmış maydanozla karıştır.",
      "Sütü, yağı ve bir yumurtayı çırp.",
      "Yufkayı dörde böl, her parçaya sos sür.",
      "Geniş kenarına peynirli harcı diz, rulo yap.",
      "Ruloyu kendi çevresinde sar, ucunu altına sıkıştırıp yağlı tepsiye diz.",
      "Kalan yumurtayı sür, çörek otu serp. 190 derecede 30-35 dakika kızart."
    ],
    ipucu: "Yufka kuruysa kıvırırken çatlar. Sosu sürüp bir dakika beklet, yumuşar.",
    foto: { kisi: "LeCoquin Foods", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/brown-bread-on-white-ceramic-plate-mRaTM_LSyI8" }
  },
  {
    id: "tepsi-boregi",
    ad: "Peynirli tepsi böreği",
    kategori: "hamur-isi",
    ozet: "Yufka, peynir ve yoğurtlu sos. Akşamdan hazırla, sabah fırına ver.",
    alt: "Oymalı ahşap tahtada kare kesilmiş, üstü kızarmış börek dilimleri",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 40, kisi: 8, zorluk: "Kolay",
    malzemeler: [
      { miktar: 5, birim: "adet", ad: "yufka" },
      { miktar: 300, birim: "gram", ad: "beyaz peynir" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 3, birim: "adet", ad: "yumurta" },
      { miktar: 1, birim: "su bardağı", ad: "yoğurt" },
      { miktar: 1, birim: "su bardağı", ad: "süt" },
      { miktar: 0.75, birim: "su bardağı", ad: "sıvı yağ" }
    ],
    adimlar: [
      "Peyniri ez, kıyılmış maydanozla karıştır.",
      "Yumurta, yoğurt, süt ve yağı çırp. Bir çay bardağını üstü için ayır.",
      "Bir yufkayı yağlı tepsiye, kenarlarından taşacak şekilde ser ve sosla.",
      "İki yufkayı parçalayıp arasına sos sürerek diz, peyniri yay.",
      "Kalan yufkaları aynı şekilde koy, taşan kenarları üstüne kapat.",
      "Dilimle, ayırdığın sosu dök. 190 derecede 35-40 dakika kızart."
    ],
    ipucu: "Bir saat dolapta beklerse yufkalar sosu çeker, börek kabarır.",
    foto: { kisi: "Irina Vieru", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/brown-bread-on-brown-wooden-tray-EFKnvCI26Zo" }
  },

  /* ---------- MEZE VE SALATA ---------- */
  {
    id: "kisir",
    ad: "Kısır",
    kategori: "meze",
    ozet: "Sıcak suyla şişen ince bulgur, nar ekşisi, bol yeşillik. Altın günlerinin demirbaşı.",
    alt: "Beyaz tabakta yeşillikli kısır",
    odak: "50% 50%", yakin: 1,
    hazirlik: 30, pisirme: 0, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 2, birim: "su bardağı", ad: "köftelik ince bulgur" },
      { miktar: 1.5, birim: "su bardağı", ad: "kaynar su" },
      { miktar: 2, birim: "yemek kaşığı", ad: "biber salçası" },
      { miktar: 1, birim: "yemek kaşığı", ad: "domates salçası" },
      { miktar: 1, birim: "çay bardağı", ad: "zeytinyağı" },
      { miktar: 3, birim: "yemek kaşığı", ad: "nar ekşisi" },
      { miktar: 1, birim: "adet", ad: "limonun suyu" },
      { miktar: 5, birim: "adet", ad: "taze soğan" },
      { miktar: 1, birim: "demet", ad: "maydanoz" },
      { miktar: 0.5, birim: "demet", ad: "taze nane" },
      { miktar: 2, birim: "adet", ad: "domates" },
      { miktar: 1, birim: "adet", ad: "salatalık" },
      { ad: "Tuz ve pul biber" }
    ],
    adimlar: [
      "Bulgurun üstüne kaynar suyu dök, kapağını kapatıp 15 dakika beklet.",
      "Salçaları zeytinyağının yarısında bir dakika kavur, bulgura karıştır.",
      "Limon suyunu, nar ekşisini, kalan yağı ve baharatı ekle.",
      "Yeşillikleri ve sebzeleri ince doğra.",
      "Bulgur soğuyunca hepsini harmanla. Marul yaprağında servis et."
    ],
    ipucu: "Domatesi ve salatalığı servise yakın ekle, yoksa kısır sulanır.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Kisir_(small_portion).jpg" }
  },
  {
    id: "coban-salata",
    ad: "Çoban salata",
    kategori: "meze",
    ozet: "Domates, salatalık, biber, soğan, maydanoz. Her sofranın ortasındaki tabak.",
    alt: "Kâsede domates, salatalık ve kırmızı soğanlı çoban salata",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 0, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 4, birim: "adet", ad: "domates" },
      { miktar: 3, birim: "adet", ad: "salatalık" },
      { miktar: 2, birim: "adet", ad: "yeşil biber" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 4, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 0.5, birim: "adet", ad: "limonun suyu" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Soğanı ince doğra, tuzla ovup yıka ve sık.",
      "Domatesi, salatalığı ve biberi küçük küp doğra.",
      "Maydanozu kıy.",
      "Hepsini geniş kâsede birleştir.",
      "Zeytinyağı, limon ve tuzu ekle, hemen servis et."
    ],
    ipucu: "Tuzunu servisten hemen önce at, domates suyunu tabağa bırakmasın.",
    foto: { kisi: "Murat Ts.", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-white-bowl-filled-with-vegetables-on-top-of-a-wooden-table-rEZhyCKHLYw" }
  },
  {
    id: "gavurdagi",
    ad: "Gavurdağı salatası",
    kategori: "meze",
    ozet: "Çok ince kıyılmış domates, ceviz ve nar ekşisi. Kebabın yanına.",
    alt: "Beyaz kâsede cevizli Gavurdağı salatası, üstünde domates ve nar",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 0, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 4, birim: "adet", ad: "sert domates" },
      { miktar: 1, birim: "adet", ad: "kırmızı soğan" },
      { miktar: 2, birim: "adet", ad: "yeşil biber" },
      { miktar: 0.75, birim: "su bardağı", ad: "iri dövülmüş ceviz" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 2, birim: "yemek kaşığı", ad: "nar ekşisi" },
      { miktar: 4, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "sumak" },
      { ad: "Tuz ve pul biber" }
    ],
    adimlar: [
      "Domatesin çekirdeklerini çıkar, bıçakla çok küçük doğra.",
      "Soğanı, biberi ve maydanozu aynı incelikte kıy.",
      "Süzgeçte 5 dakika bekletip fazla suyunu al.",
      "Cevizi ekle.",
      "Nar ekşisi, zeytinyağı, sumak, tuz ve pul biberle harmanla."
    ],
    ipucu: "Rondo kullanma, domates püreye döner. Keskin bıçakla sabırlı ol.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Salad_from_Turkey.jpg" }
  },
  {
    id: "piyaz",
    ad: "Fasulye piyazı",
    kategori: "meze",
    ozet: "Haşlanmış kuru fasulye, sumaklı soğan ve sirke. Köftenin yanından ayrılmaz.",
    alt: "Kırmızı örtü üstünde yumurtalı, biberli fasulye piyazı",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 60, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1.5, birim: "su bardağı", ad: "kuru fasulye, geceden ıslatılmış" },
      { miktar: 1, birim: "adet", ad: "kırmızı soğan" },
      { miktar: 2, birim: "adet", ad: "domates" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 2, birim: "adet", ad: "yumurta" },
      { miktar: 4, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 2, birim: "yemek kaşığı", ad: "sirke" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "sumak" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Fasulyeyi bol suda 60 dakika, dağılmadan yumuşayana kadar haşla. Süz ve soğut.",
      "Yumurtaları 9 dakika haşla, soyup dilimle.",
      "Soğanı ince doğra, tuz ve sumakla ov.",
      "Fasulyeyi soğan, doğranmış domates ve maydanozla karıştır.",
      "Sirke, zeytinyağı ve tuzu çırpıp dök. Yumurtayı üstüne diz."
    ],
    ipucu: "Sosu fasulye ılıkken dökersen tadını içine çeker.",
    foto: { kisi: "Miansari66", lisans: "CC0", lisansAdresi: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", sayfa: "https://commons.wikimedia.org/wiki/File:Piyaz.JPG" }
  },
  {
    id: "patlican-salatasi",
    ad: "Közlenmiş patlıcan salatası",
    kategori: "meze",
    ozet: "Ateşte közlenen patlıcan, sarımsak, limon ve zeytinyağı. Dumanı üstünde değil, içinde.",
    alt: "Beyaz kapta közlenmiş patlıcan ve kırmızı biber salatası",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 25, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 4, birim: "adet", ad: "bostan patlıcanı" },
      { miktar: 2, birim: "adet", ad: "kapya biber" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { miktar: 0.5, birim: "adet", ad: "limonun suyu" },
      { miktar: 4, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 0.25, birim: "demet", ad: "maydanoz" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Patlıcanları birkaç yerinden del. Biberlerle birlikte ocak ateşinde ya da ızgarada, kabukları yanana kadar közle.",
      "Kapalı kapta 10 dakika terlet, kabuklarını soy.",
      "Patlıcanı süzgeçte suyunu bırakmaya al.",
      "Tahta üstünde bıçakla kıy, biberi küçük doğra.",
      "Ezilmiş sarımsak, limon, zeytinyağı ve tuzla karıştır.",
      "Maydanoz serpip soğuk servis et."
    ],
    ipucu: "Fırında közleyeceksen sonunda birkaç dakika ızgarayı aç, is kokusu gelsin.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Patl%C4%B1can_salata_(Eggplant_salad).jpg" }
  },
  {
    id: "cacik",
    ad: "Cacık",
    kategori: "meze",
    ozet: "Yoğurt, salatalık, sarımsak ve nane. Yazın buzla içilir, pilavla yenir.",
    alt: "Beyaz kâsede cacık, üstünde nane ve dereotu",
    odak: "50% 50%", yakin: 1,
    hazirlik: 10, pisirme: 0, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 3, birim: "su bardağı", ad: "yoğurt" },
      { miktar: 1, birim: "su bardağı", ad: "soğuk su" },
      { miktar: 3, birim: "adet", ad: "salatalık" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kuru nane" },
      { miktar: 2, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Yoğurdu suyla ve tuzla pürüzsüz olana kadar çırp.",
      "Salatalığı küçük doğra ya da rendele.",
      "Sarımsağı ez, yoğurda kat.",
      "Salatalığı ekleyip karıştır, buzdolabında yarım saat soğut.",
      "Kâselere paylaştır, zeytinyağı ve nane gezdir."
    ],
    ipucu: "Salatalığı rendelersen hafifçe sık, cacık fazla sulanmasın.",
    foto: { kisi: "Rainer Zenz", lisans: "CC BY-SA 3.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/3.0/", sayfa: "https://commons.wikimedia.org/wiki/File:Cacik-1.jpg" }
  },
  {
    id: "haydari",
    ad: "Haydari",
    kategori: "meze",
    ozet: "Süzme yoğurt, beyaz peynir ve tereyağında açılmış nane. Koyu, ekmeğe sürülür.",
    alt: "Kâsede dereotlu yoğurt mezesi, içinde tahta kaşık",
    odak: "50% 50%", yakin: 1,
    hazirlik: 10, pisirme: 3, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 2, birim: "su bardağı", ad: "süzme yoğurt" },
      { miktar: 75, birim: "gram", ad: "beyaz peynir" },
      { miktar: 1, birim: "diş", ad: "sarımsak" },
      { miktar: 1, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "kuru nane" },
      { miktar: 2, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Peyniri çatalla pürüzsüz olana kadar ez.",
      "Süzme yoğurdu ve ezilmiş sarımsağı ekleyip karıştır.",
      "Tereyağını erit, ocağı kapat ve naneyi içine at. Ilıt.",
      "Naneli yağı yoğurda yedir.",
      "Buzdolabında bir saat dinlendir, zeytinyağı gezdirip servis et."
    ],
    ipucu: "Evdeki yoğurdu tülbentte 3 saat süzersen süzme yoğurt olur.",
    foto: { kisi: "Cosmin Ursea", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-bowl-of-mashed-potatoes-next-to-a-bowl-of-mashed-potatoes-NG2nlW0IfIU" }
  },
  {
    id: "acili-ezme",
    ad: "Acılı ezme",
    kategori: "meze",
    ozet: "Bıçakla kıyılmış domates, biber ve soğan. Kebapçı masasının ilk tabağı.",
    alt: "Beyaz tabakta maydanozlu acılı ezme, yanında kaşık",
    odak: "50% 50%", yakin: 1,
    hazirlik: 25, pisirme: 0, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 4, birim: "adet", ad: "domates" },
      { miktar: 2, birim: "adet", ad: "kapya biber" },
      { miktar: 2, birim: "adet", ad: "sivri biber" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 1, birim: "yemek kaşığı", ad: "biber salçası" },
      { miktar: 2, birim: "yemek kaşığı", ad: "nar ekşisi" },
      { miktar: 3, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "pul biber" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Domatesleri soy, çekirdeklerini al ve çok ince kıy. Süzgeçte 10 dakika beklet.",
      "Biberleri, soğanı, sarımsağı ve maydanozu aynı incelikte kıy, fazla suyunu sık.",
      "Hepsini tahtada bir kez daha birlikte kıy.",
      "Salçayı, nar ekşisini, zeytinyağını, pul biberi ve tuzu ekle.",
      "Buzdolabında en az bir saat dinlendir."
    ],
    ipucu: "Suyunu iyi süzmezsen salçayla bile toparlanmaz.",
    foto: { kisi: "Garrett Ziegler", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Ac%C4%B1l%C4%B1_Ezme.jpg" }
  },
  {
    id: "humus",
    ad: "Humus",
    kategori: "meze",
    ozet: "Nohut, tahin, limon ve kimyon. Antakya'da tereyağlı pastırmayla da yenir.",
    alt: "Mavi kenarlı tabakta, üzerine zeytinyağı, pul biber ve badem serpilmiş humus",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 90, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1.5, birim: "su bardağı", ad: "nohut, geceden ıslatılmış" },
      { miktar: 0.5, birim: "su bardağı", ad: "tahin" },
      { miktar: 1, birim: "adet", ad: "limonun suyu" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kimyon" },
      { miktar: 4, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "toz kırmızı biber" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Nohudu bol suda 90 dakika, parmakla ezilecek kadar yumuşayana dek haşla.",
      "Bir bardak haşlama suyunu ayır. Nohutların kabuklarını ovarak ayıkla.",
      "Nohudu sıcakken tahin, limon, sarımsak, kimyon ve tuzla blenderdan geçir.",
      "Ayırdığın sudan azar azar ekleyerek krema kıvamına getir.",
      "Tabağa yay, ortasını çukurlaştır. Zeytinyağı ve kırmızı biber gezdir."
    ],
    ipucu: "Kabukları ayıklamak on dakika sürer, humusun pürüzsüz olmasını o sağlar.",
    foto: { kisi: "Imad 786", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-plate-of-hummus-pita-bread-and-a-bowl-of-olive-oil-n5I4Ix008-0" }
  },
  {
    id: "muhammara",
    ad: "Muhammara",
    kategori: "meze",
    ozet: "Közlenmiş kırmızı biber, ceviz ve nar ekşisi. Antakya'nın kahvaltılığı, mezesi, ekmek üstü.",
    alt: "Kâsede cevizli kırmızı biber ezmesi, üzerinde fesleğen yaprakları",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 20, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 5, birim: "adet", ad: "kapya biber" },
      { miktar: 1.5, birim: "su bardağı", ad: "ceviz" },
      { miktar: 2, birim: "dilim", ad: "bayat ekmek" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { miktar: 1, birim: "yemek kaşığı", ad: "biber salçası" },
      { miktar: 2, birim: "yemek kaşığı", ad: "nar ekşisi" },
      { miktar: 4, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kimyon" },
      { ad: "Tuz ve pul biber" }
    ],
    adimlar: [
      "Biberleri 220 derece fırında 20 dakika, kabukları kararana kadar közle.",
      "Kapalı kapta terletip soy, çekirdeklerini çıkar.",
      "Ekmeği kızart ve ufala.",
      "Cevizi iri çek, birkaç kaşığını ayır.",
      "Biber, ceviz, ekmek ve diğer malzemeleri rondodan geçir, pürüzlü kalsın.",
      "Tabağa yay, zeytinyağı ve ayırdığın cevizi serp."
    ],
    ipucu: "Biberleri soyduktan sonra yıkama, közün tadı suyla gider.",
    foto: { kisi: "Dextar Studio", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-bowl-of-red-sauce-with-nuts-on-top--1VeZhI2DPQ" }
  },
  {
    id: "mercimek-koftesi",
    ad: "Mercimek köftesi",
    kategori: "meze",
    ozet: "Kırmızı mercimek ve ince bulgur, avuç içinde şekillenir. Marulla, limonla.",
    alt: "İki mercimek köftesi, yanında yeşil salata",
    odak: "50% 50%", yakin: 1,
    hazirlik: 30, pisirme: 25, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1.5, birim: "su bardağı", ad: "kırmızı mercimek" },
      { miktar: 1.5, birim: "su bardağı", ad: "köftelik ince bulgur" },
      { miktar: 4, birim: "su bardağı", ad: "su" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 2, birim: "yemek kaşığı", ad: "biber salçası" },
      { miktar: 1, birim: "çay bardağı", ad: "sıvı yağ" },
      { miktar: 5, birim: "adet", ad: "taze soğan" },
      { miktar: 1, birim: "demet", ad: "maydanoz" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kimyon" },
      { ad: "Tuz, pul biber, marul ve limon" }
    ],
    adimlar: [
      "Mercimeği yıka, suyla 20 dakika, iyice yumuşayana kadar pişir. Suyu tamamen çekilmesin.",
      "Ocağı kapat, bulguru ekle. Kapağını kapatıp 20 dakika şişmesini bekle.",
      "Kuru soğanı yağda yumuşat, salçayı ekleyip kavur.",
      "Salçalı soğanı, kimyonu, tuzu ve pul biberi mercimeğe katıp yoğur.",
      "Kıyılmış taze soğan ve maydanozu ekle.",
      "Avucunda sıkarak şekil ver, marul ve limonla servis et."
    ],
    ipucu: "Harç cıvıksa buzdolabında yarım saat beklet, bulgur suyunu çeker.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Mercimek_k%C3%B6ftesi.jpg" }
  },
  {
    id: "fava",
    ad: "Fava",
    kategori: "meze",
    ozet: "Kuru iç bakla ezmesi, dilim dilim kesilir. Dereotu ve zeytinyağıyla Ege mezesi.",
    alt: "Beyaz kâsede, üzerine zeytinyağı gezdirilmiş açık yeşil ezme",
    odak: "50% 50%", yakin: 1,
    hazirlik: 10, pisirme: 50, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 2, birim: "su bardağı", ad: "kuru iç bakla, geceden ıslatılmış" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 1, birim: "çay bardağı", ad: "zeytinyağı" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "toz şeker" },
      { miktar: 4, birim: "su bardağı", ad: "su" },
      { miktar: 0.5, birim: "adet", ad: "limonun suyu" },
      { miktar: 0.5, birim: "demet", ad: "dereotu" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Baklayı süz, doğranmış soğan, su, şeker ve zeytinyağının yarısıyla tencereye koy.",
      "Köpüğünü al, kısık ateşte 45 dakika, dağılana kadar pişir.",
      "Tuzu ve limonu ekle, blenderdan geçir.",
      "Islatılmış düz kaba dök, üstünü düzelt.",
      "Soğuyunca buzdolabında 4 saat dondur.",
      "Dilimle, dereotu ve kalan zeytinyağıyla servis et."
    ],
    ipucu: "Soğuyunca koyulaşır. Ocaktan alırken muhallebiden biraz akıcı olsun.",
    foto: { kisi: "mk. s", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-white-bowl-filled-with-a-yellow-substance-mp7pWDUxfh0" }
  },
  {
    id: "borani",
    ad: "Ispanak borani",
    kategori: "meze",
    ozet: "Soğanla çevrilen ıspanak, üstünde sarımsaklı yoğurt ve biberli tereyağı.",
    alt: "Yuvarlak kapta ıspanak borani, üstünde ceviz ve biberli yağ",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 15, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 750, birim: "gram", ad: "ıspanak" },
      { miktar: 1, birim: "adet", ad: "kuru soğan" },
      { miktar: 3, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 2, birim: "yemek kaşığı", ad: "pirinç" },
      { miktar: 2, birim: "su bardağı", ad: "süzme yoğurt" },
      { miktar: 2, birim: "diş", ad: "sarımsak" },
      { miktar: 1, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "pul biber" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Ispanağı birkaç su yıka, iri doğra.",
      "Soğanı zeytinyağında yumuşat, pirinci ekleyip bir dakika çevir.",
      "Ispanağı parti parti kat. Kendi suyunda, kısık ateşte 12 dakika, pirinç yumuşayana kadar pişir.",
      "Tuzla, ılımaya bırak.",
      "Sarımsaklı yoğurdu üstüne yay.",
      "Tereyağında pul biberi köpürtüp gezdir."
    ],
    ipucu: "Yoğurdu ıspanak ılıyınca ekle, sıcakken koyarsan kesilir.",
    foto: { kisi: "Maderibeyza", lisans: "CC BY-SA 3.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/3.0/", sayfa: "https://commons.wikimedia.org/wiki/File:Ispanakl%C4%B1_boran%C4%B1.JPG" }
  },
  {
    id: "deniz-borulcesi",
    ad: "Deniz börülcesi",
    kategori: "meze",
    ozet: "Ege kıyısının tuzlu otu. Haşlanır, kılçığı sıyrılır, sarımsaklı zeytinyağına yatar.",
    alt: "Beyaz tabakta deniz börülcesi salatası, yanında domates",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 12, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 500, birim: "gram", ad: "deniz börülcesi" },
      { miktar: 3, birim: "diş", ad: "sarımsak" },
      { miktar: 5, birim: "yemek kaşığı", ad: "zeytinyağı" },
      { miktar: 1, birim: "adet", ad: "limonun suyu" }
    ],
    adimlar: [
      "Börülceyi bol suda birkaç kez yıka, sert köklerini kes.",
      "Tuzsuz kaynar suda 10-12 dakika haşla.",
      "Soğuk suya al. Kökünden tutup çekerek etli kısmını ortadaki sert kılçıktan sıyır.",
      "Ezilmiş sarımsak, limon ve zeytinyağını çırp.",
      "Sosu dök, yarım saat dinlendirip servis et."
    ],
    ipucu: "Kendisi tuzludur. Haşlama suyuna da sosa da tuz koyma.",
    foto: { kisi: "Benreis", lisans: "CC BY 3.0", lisansAdresi: "https://creativecommons.org/licenses/by/3.0", sayfa: "https://commons.wikimedia.org/wiki/File:Meze_Deniz_b%C3%B6r%C3%BClcesi.JPG" }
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
    odak: "50% 50%", yakin: 1,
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
    id: "cilbir",
    ad: "Çılbır",
    kategori: "kahvalti",
    ozet: "Sarımsaklı yoğurdun üstünde suda pişmiş yumurta, biberli tereyağı.",
    alt: "Yoğurtlu yumurtanın üzerine kızdırılmış biberli yağ gezdirilmiş çılbır, kenarında ekmek dilimleri",
    odak: "50% 50%", yakin: 1,
    hazirlik: 10, pisirme: 8, kisi: 2, zorluk: "Orta",
    malzemeler: [
      { miktar: 4, birim: "adet", ad: "yumurta" },
      { miktar: 1.5, birim: "su bardağı", ad: "süzme yoğurt" },
      { miktar: 1, birim: "diş", ad: "sarımsak" },
      { miktar: 2, birim: "yemek kaşığı", ad: "sirke" },
      { miktar: 2, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "pul biber" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Yoğurdu ezilmiş sarımsak ve tuzla çırp, oda sıcaklığına getir ve tabaklara yay.",
      "Geniş tencerede suyu kaynat, sirkeyi ekle ve altını kıs.",
      "Yumurtaları önce küçük kâseye kır. Suyu kaşıkla döndür, yumurtayı ortasına bırak.",
      "Üç dakika, akı toplanana kadar pişir. Kevgirle alıp kâğıt havluda süz.",
      "Yumurtaları yoğurdun üstüne yerleştir.",
      "Tereyağında pul biberi köpürt ve gezdir."
    ],
    ipucu: "Yumurta ne kadar tazeyse akı o kadar toplu durur.",
    foto: { kisi: "Alexandra Tran", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-plate-of-food-with-tortillas-and-cheese-XaUAGu245rk" }
  },
  {
    id: "mihlama",
    ad: "Mıhlama",
    kategori: "kahvalti",
    ozet: "Tereyağında kavrulan mısır unu ve uzayan Karadeniz peyniri. Tavadan, ekmek banarak.",
    alt: "Kulplu bakır sahanda mıhlama ve tahta kaşık",
    odak: "50% 50%", yakin: 1,
    hazirlik: 5, pisirme: 15, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 4, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 4, birim: "yemek kaşığı", ad: "mısır unu" },
      { miktar: 2, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 300, birim: "gram", ad: "kolot ya da telli peynir" },
      { ad: "Tuz" }
    ],
    adimlar: [
      "Tereyağını kalın tavada erit.",
      "Mısır ununu ekle, kokusu çıkıp rengi dönene kadar 4 dakika kavur.",
      "Sıcak suyu azar azar çırparak kat, 3 dakika koyulaşmasını bekle.",
      "Peyniri ince dilimleyip ekle.",
      "Kısık ateşte, peynir eriyip yağı üste çıkana kadar yavaşça çevir.",
      "Tavasıyla sofraya götür, bekletmeden ye."
    ],
    ipucu: "Peynir eridikten sonra fazla karıştırırsan sertleşir.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Muhlama.jpg" }
  },
  {
    id: "pisi",
    ad: "Pişi",
    kategori: "kahvalti",
    ozet: "Mayalı hamurun yağda kabaran hâli. Pazar sabahı peynirle, reçelle.",
    alt: "Beyaz tabakta üç pişi",
    odak: "50% 50%", yakin: 1,
    hazirlik: 60, pisirme: 15, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 4, birim: "su bardağı", ad: "un" },
      { miktar: 1, birim: "su bardağı", ad: "ılık su" },
      { miktar: 0.5, birim: "su bardağı", ad: "ılık süt" },
      { miktar: 1, birim: "paket", ad: "kuru maya" },
      { miktar: 1, birim: "yemek kaşığı", ad: "toz şeker" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tuz" },
      { miktar: 3, birim: "su bardağı", ad: "kızartmak için sıvı yağ" }
    ],
    adimlar: [
      "Unu, mayayı, şekeri, tuzu, suyu ve sütü yoğur. Yumuşak, ele hafif yapışan bir hamur olsun.",
      "Üstünü örtüp 45 dakika mayalandır.",
      "Unlu tezgâhta yarım santim aç, bardakla ya da bıçakla parçalara böl.",
      "Ortalarına küçük bir kesik at.",
      "Kızgın yağda her yüzünü 1-2 dakika kızart.",
      "Kâğıt havluya al, sıcak servis et."
    ],
    ipucu: "Yağın kızdığını küçük bir hamur parçasıyla dene. Hemen yüzeye çıkıyorsa hazırdır.",
    foto: { kisi: "Honacan", lisans: "CC BY-SA 3.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/3.0/", sayfa: "https://commons.wikimedia.org/wiki/File:%C4%B0krama_haz%C4%B1r_pi%C5%9Fi.jpg" }
  },
  {
    id: "sucuklu-yumurta",
    ad: "Sucuklu yumurta",
    kategori: "kahvalti",
    ozet: "Sucuk kendi yağını bırakır, yumurta o yağda pişer. Tavadan yenir.",
    alt: "Tavada iki sarılı sucuklu yumurta",
    odak: "50% 50%", yakin: 1,
    hazirlik: 5, pisirme: 8, kisi: 2, zorluk: "Kolay",
    malzemeler: [
      { miktar: 150, birim: "gram", ad: "kangal sucuk" },
      { miktar: 4, birim: "adet", ad: "yumurta" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tereyağı" },
      { ad: "Karabiber ve pul biber" }
    ],
    adimlar: [
      "Sucuğun zarını soy, yarım santim dilimle.",
      "Tavada tereyağını erit, sucukları orta ateşte her yüzü bir dakika çevir.",
      "Yumurtaları aralara kır.",
      "Kısık ateşte, aklar tutana kadar 4 dakika pişir.",
      "Karabiber ve pul biber serp, tavasıyla servis et."
    ],
    ipucu: "Sucuğu fazla kızartma, kurur ve acılaşır. Tuz ekleme, yeterince tuzludur.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Sucuklu_yumurta_(sucuk_with_eggs).jpg" }
  },
  {
    id: "kaygana",
    ad: "Kaygana",
    kategori: "kahvalti",
    ozet: "Krep ile omlet arası Karadeniz kahvaltılığı. Otlu, incecik.",
    alt: "Beyaz tabakta bol yeşillikli kaygana, yanında çatal ve bıçak",
    odak: "50% 50%", yakin: 1,
    hazirlik: 10, pisirme: 10, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 4, birim: "adet", ad: "yumurta" },
      { miktar: 1, birim: "su bardağı", ad: "süt" },
      { miktar: 5, birim: "yemek kaşığı", ad: "un" },
      { miktar: 0.5, birim: "demet", ad: "maydanoz" },
      { miktar: 4, birim: "adet", ad: "taze soğan" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { ad: "Tuz ve karabiber" }
    ],
    adimlar: [
      "Yumurtaları sütle çırp.",
      "Unu azar azar ekle, topak kalmayana kadar karıştır.",
      "Kıyılmış maydanozu, taze soğanı, tuzu ve karabiberi kat.",
      "Tavada biraz tereyağı erit, harçtan bir kepçe dök ve ince yay.",
      "Altı kızarınca çevir, bir dakika daha pişir.",
      "Rulo yapıp ya da katlayıp sıcak servis et."
    ],
    ipucu: "Harcı 10 dakika dinlendirirsen kaygana yırtılmadan çevrilir.",
    foto: { kisi: "Melissia Ohol", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/pizza-with-green-vegetable-on-white-ceramic-plate-ll--JgIgKb8" }
  },

  /* ---------- TATLILAR ---------- */
  {
    id: "baklava",
    ad: "Ev baklavası",
    kategori: "tatli",
    ozet: "Hazır baklavalık yufkayla, cevizli ve çıtır. Şerbeti soğuk, tatlısı sıcak.",
    alt: "Üst üste dizilmiş fıstıklı baklava dilimleri",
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
    foto: { kisi: "Encal Media", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-close-up-of-a-tray-of-food-lzmJLQj75Dc" }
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
    alt: "Metal tabakta, üzerine Antep fıstığı ve kaymak konmuş künefe",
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
    foto: { kisi: "Jean Carlo Emer", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/cooked-food-on-grey-stainless-steel-sauce-r9DznAVDmUs" }
  },
  {
    id: "asure",
    ad: "Aşure",
    kategori: "tatli",
    ozet: "Buğday, nohut, fasulye ve kuru meyveler aynı kazanda. Pişer, komşuya dağıtılır.",
    alt: "Cam kâsede nar taneli, fındıklı aşure",
    odak: "50% 50%", yakin: 1,
    hazirlik: 40, pisirme: 90, kisi: 10, zorluk: "Orta",
    malzemeler: [
      { miktar: 2, birim: "su bardağı", ad: "aşurelik buğday, geceden ıslatılmış" },
      { miktar: 1, birim: "su bardağı", ad: "haşlanmış nohut" },
      { miktar: 1, birim: "su bardağı", ad: "haşlanmış kuru fasulye" },
      { miktar: 12, birim: "su bardağı", ad: "su" },
      { miktar: 2, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 10, birim: "adet", ad: "kuru kayısı" },
      { miktar: 8, birim: "adet", ad: "kuru incir" },
      { miktar: 0.5, birim: "su bardağı", ad: "kuru üzüm" },
      { miktar: 1, birim: "adet", ad: "portakalın rendelenmiş kabuğu" },
      { miktar: 4, birim: "adet", ad: "karanfil" },
      { ad: "Nar, ceviz, fındık ve tarçın" }
    ],
    adimlar: [
      "Buğdayı suyla kısık ateşte 60 dakika, taneleri açılana kadar pişir.",
      "Nohudu ve fasulyeyi ekle, 10 dakika kaynat.",
      "Doğranmış kayısı ve inciri, üzümü, portakal kabuğunu ve karanfili kat, 10 dakika daha pişir.",
      "Şekeri ekle, 10 dakika karıştırarak kaynat.",
      "Kâselere paylaştır, soğumaya bırak.",
      "Üstünü nar, ceviz, fındık ve tarçınla süsle."
    ],
    ipucu: "Soğudukça koyulaşır. Ocaktan sulu al, şekeri buğday yumuşamadan ekleme.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:A%C5%9Fure.jpg" }
  },
  {
    id: "kazandibi",
    ad: "Kazandibi",
    kategori: "tatli",
    ozet: "Dibi bilerek yakılan muhallebi. Karamelli yüzü dışa gelecek şekilde sarılır.",
    alt: "Beyaz tabakta üstü karamelleşmiş kazandibi",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 40, kisi: 6, zorluk: "Orta",
    malzemeler: [
      { miktar: 5, birim: "su bardağı", ad: "süt" },
      { miktar: 1, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 0.5, birim: "su bardağı", ad: "pirinç unu" },
      { miktar: 3, birim: "yemek kaşığı", ad: "nişasta" },
      { miktar: 1, birim: "paket", ad: "vanilya" },
      { miktar: 1, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 4, birim: "yemek kaşığı", ad: "pudra şekeri" }
    ],
    adimlar: [
      "Sütün bir bardağıyla pirinç ununu ve nişastayı aç.",
      "Kalan sütü şekerle ısıt, karışımı çırparak ekle.",
      "Koyulaşana kadar 15 dakika karıştır, vanilyayı kat.",
      "Altı kalın tepsiyi tereyağıyla yağla, pudra şekerini eşit serp.",
      "Muhallebiyi dök. Tepsiyi ocakta gezdirerek dibi koyu karamel olana kadar 8-10 dakika tut.",
      "Soğut, buzdolabında 4 saat beklet. Dikdörtgen kes, spatulayla kazıyıp rulo yap."
    ],
    ipucu: "Tepsiyi ateşte sürekli çevir, yoksa bir noktası yanar, gerisi beyaz kalır.",
    foto: { kisi: "Garrett Ziegler", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Kazandibi_Dessert.jpg" }
  },
  {
    id: "keskul",
    ad: "Keşkül",
    kategori: "tatli",
    ozet: "Bademli süt tatlısı. Üstüne hindistan cevizi, badem ya da fıstık.",
    alt: "Ayaklı cam kâsede, üzeri Antep fıstıklı sütlü tatlı",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 25, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1, birim: "su bardağı", ad: "soyulmuş çiğ badem" },
      { miktar: 5, birim: "su bardağı", ad: "süt" },
      { miktar: 1, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 3, birim: "yemek kaşığı", ad: "pirinç unu" },
      { miktar: 2, birim: "yemek kaşığı", ad: "nişasta" },
      { miktar: 1, birim: "adet", ad: "yumurta sarısı" },
      { miktar: 2, birim: "yemek kaşığı", ad: "Antep fıstığı" }
    ],
    adimlar: [
      "Bademi rondoda un gibi çek.",
      "Sütün bir bardağıyla pirinç ununu, nişastayı ve yumurta sarısını çırp.",
      "Kalan sütü şeker ve bademle kaynama noktasına getir.",
      "Sıcak sütten iki kepçeyle karışımı ılıştır, tencereye ince ince dök.",
      "Kısık ateşte 12 dakika karıştırarak koyulaştır.",
      "Kâselere paylaştır, soğut ve fıstıkla süsle."
    ],
    ipucu: "Bademi çekerken bir kaşık şeker eklersen yağını salıp ezme olmaz.",
    foto: { kisi: "Srujan Shetty", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/white-ceramic-bowl-with-white-cream-and-strawberry-CvzDi8hrOVY" }
  },
  {
    id: "tavukgogsu",
    ad: "Tavukgöğsü",
    kategori: "tatli",
    ozet: "Lifleri kayboluncaya kadar dövülen tavuk, süt ve şeker. Anlatmadan tahmin eden az çıkar.",
    alt: "Beyaz tabakta tarçınlı tavukgöğsü",
    odak: "50% 50%", yakin: 1,
    hazirlik: 40, pisirme: 45, kisi: 8, zorluk: "Zor",
    malzemeler: [
      { miktar: 150, birim: "gram", ad: "taze tavuk göğsü" },
      { miktar: 6, birim: "su bardağı", ad: "süt" },
      { miktar: 1.25, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 0.75, birim: "su bardağı", ad: "pirinç unu" },
      { miktar: 2, birim: "yemek kaşığı", ad: "nişasta" },
      { miktar: 1, birim: "paket", ad: "vanilya" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tarçın" }
    ],
    adimlar: [
      "Tavuğu 25 dakika haşla. Soğuk suda birkaç kez suyunu değiştirerek yıka, kokusu gitsin.",
      "Eti lif lif ayır, tahta tokmakla ezip pamuk gibi yap.",
      "Sütün bir bardağıyla pirinç ununu ve nişastayı aç.",
      "Kalan sütü şekerle kaynat, karışımı ekleyip koyulaştır.",
      "Tavuk liflerini biraz sıcak muhallebiyle aç, tencereye kat. 15 dakika, sakız gibi uzayana kadar çırp.",
      "Vanilyayı ekle, ıslatılmış tepsiye dök. Soğuyunca dilimle, tarçın serp."
    ],
    ipucu: "Eti sıcakken liflerine ayır. Soğuyunca topak topak kalır.",
    foto: { kisi: "Garrett Ziegler", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Tavuk_G%C3%B6%C4%9Fs%C3%BC_Dessert.jpg" }
  },
  {
    id: "muhallebi",
    ad: "Sakızlı muhallebi",
    kategori: "tatli",
    ozet: "Süt, şeker, nişasta ve bir parça damla sakızı. Sade ve serin.",
    alt: "Cam kavanozda, üzerine Antep fıstığı serpilmiş muhallebi",
    odak: "50% 50%", yakin: 1,
    hazirlik: 5, pisirme: 20, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 5, birim: "su bardağı", ad: "süt" },
      { miktar: 0.75, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 4, birim: "yemek kaşığı", ad: "nişasta" },
      { miktar: 2, birim: "yemek kaşığı", ad: "pirinç unu" },
      { miktar: 3, birim: "adet", ad: "damla sakızı" },
      { miktar: 1, birim: "yemek kaşığı", ad: "tereyağı" },
      { ad: "Tarçın ya da Antep fıstığı" }
    ],
    adimlar: [
      "Sakızı bir tatlı kaşığı şekerle havanda döv.",
      "Soğuk sütte nişastayı ve pirinç ununu topaksız aç.",
      "Şekeri ekle, orta ateşte sürekli karıştırarak kaynat.",
      "Göz göz olunca altını kıs, 5 dakika daha pişir.",
      "Ocaktan al, tereyağını ve sakızı çırp.",
      "Kâselere paylaştır, soğutup tarçınla servis et."
    ],
    ipucu: "Üstü kabuk tutmasın dersen sıcakken yüzeyine değecek şekilde streç film ört.",
    foto: { kisi: "Kouji Tsuru", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-spoon-and-a-jar-of-food-on-a-table-XdNnXWh2ipY" }
  },
  {
    id: "supangle",
    ad: "Supangle",
    kategori: "tatli",
    ozet: "Koyu çikolatalı puding, dibinde bir parça kek. Pastane buzdolabının klasiği.",
    alt: "Beyaz kâsede çikolatalı supangle, üzerinde krema ve bir ahududu",
    odak: "50% 50%", yakin: 1,
    hazirlik: 10, pisirme: 20, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 4, birim: "su bardağı", ad: "süt" },
      { miktar: 0.75, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 3, birim: "yemek kaşığı", ad: "kakao" },
      { miktar: 3, birim: "yemek kaşığı", ad: "un" },
      { miktar: 1, birim: "yemek kaşığı", ad: "nişasta" },
      { miktar: 1, birim: "adet", ad: "yumurta sarısı" },
      { miktar: 100, birim: "gram", ad: "bitter çikolata" },
      { miktar: 1, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 6, birim: "dilim", ad: "sade ya da kakaolu kek" }
    ],
    adimlar: [
      "Kekleri kâselerin dibine paylaştır.",
      "Şekeri, kakaoyu, unu ve nişastayı karıştır, sütün bir bardağı ve yumurta sarısıyla çırp.",
      "Kalan sütü ekle, orta ateşte sürekli karıştırarak kaynat.",
      "Koyulaşınca 3 dakika daha pişir.",
      "Ocaktan al, çikolatayı ve tereyağını içinde erit.",
      "Kâselere dök, soğutup rendelenmiş çikolatayla servis et."
    ],
    ipucu: "Son sıcaklığıyla 2 dakika mikserle çırparsan ipek gibi olur.",
    foto: { kisi: "American Heritage Chocolate", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/two-bowls-of-chocolate-pudding-with-raspberries-on-the-side-YxjIO0LmDO0" }
  },
  {
    id: "trilece",
    ad: "Trileçe",
    kategori: "tatli",
    ozet: "Üç sütü içen pandispanya, üstünde ince karamel. Balkanlardan geldi, yerleşti.",
    alt: "Bir dilim karamelli trileçe",
    odak: "50% 50%", yakin: 1,
    hazirlik: 25, pisirme: 35, kisi: 10, zorluk: "Orta",
    malzemeler: [
      { miktar: 5, birim: "adet", ad: "yumurta" },
      { miktar: 1, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 1, birim: "su bardağı", ad: "un" },
      { miktar: 1, birim: "paket", ad: "kabartma tozu" },
      { miktar: 1, birim: "paket", ad: "vanilya" },
      { miktar: 3, birim: "su bardağı", ad: "süt" },
      { miktar: 1, birim: "su bardağı", ad: "krema" },
      { miktar: 0.5, birim: "su bardağı", ad: "yoğunlaştırılmış süt" },
      { miktar: 1, birim: "su bardağı", ad: "karamel için toz şeker" },
      { miktar: 2, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 1, birim: "su bardağı", ad: "karamel için krema" }
    ],
    adimlar: [
      "Yumurtaları şekerle 8 dakika, üç katına çıkana kadar çırp.",
      "Un, kabartma tozu ve vanilyayı eleyip spatulayla yedir.",
      "Yağlanmış tepside 175 derecede 28-30 dakika pişir, soğut.",
      "Süt, krema ve yoğunlaştırılmış sütü karıştır. Keki çatalla delip hepsini üstüne dök.",
      "Karamel için şekeri erit, tereyağını ve ılık kremayı dikkatle ekle, pürüzsüz olunca ılıt.",
      "Karameli kekin üstüne yay, buzdolabında 4 saat dinlendir."
    ],
    ipucu: "Kremayı karamele eklerken geri dur, köpürüp sıçrar.",
    foto: { kisi: "Sentimentalna", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:%D0%A2%D1%80%D0%B8%D0%BB%D0%B5%D1%87%D0%B5_%D0%BA%D0%BE%D0%BB%D0%B0%D1%87.jpg" }
  },
  {
    id: "gullac",
    ad: "Güllaç",
    kategori: "tatli",
    ozet: "Nişasta yaprakları, gül suyu ve ılık süt. Ramazanın tatlısı.",
    alt: "Beyaz tabakta bir dilim güllaç, üstünde çilek",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 10, kisi: 8, zorluk: "Kolay",
    malzemeler: [
      { miktar: 10, birim: "adet", ad: "güllaç yaprağı" },
      { miktar: 1.5, birim: "litre", ad: "süt" },
      { miktar: 1.75, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 1, birim: "yemek kaşığı", ad: "gül suyu" },
      { miktar: 1.5, birim: "su bardağı", ad: "dövülmüş ceviz" },
      { ad: "Nar taneleri ve Antep fıstığı" }
    ],
    adimlar: [
      "Sütü şekerle, şeker eriyene kadar ısıt. Ocaktan al, ılıt ve gül suyunu ekle.",
      "Bir yaprağı parlak yüzü üstte tepsiye koy, bir kepçe sütle ıslat.",
      "Beş yaprağı aynı şekilde üst üste diz.",
      "Cevizi eşit yay.",
      "Kalan yaprakları da sütle ıslatarak ört, artan sütü üstüne dök.",
      "Buzdolabında 3 saat dinlendir, dilimleyip nar ve fıstıkla süsle."
    ],
    ipucu: "Süt parmağını yakmayacak kadar ılık olsun. Sıcak süt yaprakları hamur eder.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Gullach_and_strawberry.jpg" }
  },
  {
    id: "revani",
    ad: "Revani",
    kategori: "tatli",
    ozet: "İrmikli, yoğurtlu, şerbetli kek. Üstüne kaymak ya da hindistan cevizi.",
    alt: "Uzun beyaz tabakta, üzerine badem serpilmiş irmik tatlısı dilimleri",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 35, kisi: 10, zorluk: "Kolay",
    malzemeler: [
      { miktar: 4, birim: "adet", ad: "yumurta" },
      { miktar: 1, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 1, birim: "su bardağı", ad: "yoğurt" },
      { miktar: 0.5, birim: "su bardağı", ad: "sıvı yağ" },
      { miktar: 1, birim: "su bardağı", ad: "irmik" },
      { miktar: 1, birim: "su bardağı", ad: "un" },
      { miktar: 1, birim: "paket", ad: "kabartma tozu" },
      { miktar: 1, birim: "adet", ad: "limonun rendelenmiş kabuğu" },
      { miktar: 3, birim: "su bardağı", ad: "şerbet için toz şeker" },
      { miktar: 3, birim: "su bardağı", ad: "şerbet için su" },
      { miktar: 1, birim: "yemek kaşığı", ad: "limon suyu" }
    ],
    adimlar: [
      "Şerbet için şekeri ve suyu 10 dakika kaynat, limon suyunu ekle ve soğut.",
      "Yumurtayı şekerle köpürene kadar çırp. Yoğurdu, yağı ve limon kabuğunu ekle.",
      "İrmik, un ve kabartma tozunu kat, karıştır.",
      "Yağlanmış tepside 180 derecede 32-35 dakika pişir.",
      "Fırından çıkınca 5 dakika beklet, dilimle.",
      "Soğuk şerbeti sıcak tatlıya gezdir, 2 saat dinlendir."
    ],
    ipucu: "Kek sıcak, şerbet soğuk olsun. İkisi de sıcaksa revani dağılır.",
    foto: { kisi: "Mohammad Fahim", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/rectangular-cake-with-nuts-on-top-on-a-white-plate-oyVe1GRV7K8" }
  },
  {
    id: "sekerpare",
    ad: "Şekerpare",
    kategori: "tatli",
    ozet: "Ortasında bir fındık, altı üstü şerbet. İrmikli yumuşak kurabiye.",
    alt: "Siyah tepside fındıklı şekerpareler, kenarda kaşık",
    odak: "50% 50%", yakin: 1,
    hazirlik: 25, pisirme: 30, kisi: 8, zorluk: "Kolay",
    malzemeler: [
      { miktar: 250, birim: "gram", ad: "yumuşak tereyağı" },
      { miktar: 1, birim: "su bardağı", ad: "pudra şekeri" },
      { miktar: 2, birim: "adet", ad: "yumurta" },
      { miktar: 0.5, birim: "su bardağı", ad: "irmik" },
      { miktar: 3.5, birim: "su bardağı", ad: "un" },
      { miktar: 1, birim: "paket", ad: "kabartma tozu" },
      { miktar: 1, birim: "paket", ad: "vanilya" },
      { miktar: 30, birim: "adet", ad: "fındık" },
      { miktar: 3, birim: "su bardağı", ad: "şerbet için toz şeker" },
      { miktar: 3, birim: "su bardağı", ad: "şerbet için su" },
      { miktar: 1, birim: "yemek kaşığı", ad: "limon suyu" }
    ],
    adimlar: [
      "Şerbet malzemesini 10 dakika kaynat, limonu ekleyip soğut.",
      "Tereyağını pudra şekeriyle çırp, bir yumurtayı ve diğerinin akını ekle.",
      "İrmik, un, kabartma tozu ve vanilyayı kat, yumuşak hamur yoğur.",
      "Ceviz büyüklüğünde yuvarlayıp yassılt, tepsiye diz.",
      "Ortalarına fındık bastır, yumurta sarısı sür. 180 derecede 25-30 dakika kızart.",
      "Sıcakken soğuk şerbeti dök, 2 saat dinlendir."
    ],
    ipucu: "Fındığı iyice bastır, pişerken hamur kabarınca yerinden çıkar.",
    foto: { kisi: "Haeferl", lisans: "CC BY-SA 3.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/3.0", sayfa: "https://commons.wikimedia.org/wiki/File:Wasserweltfest_2012_-_Mehlspeise_am_t%C3%BCrkischen_Buffet.jpg" }
  },
  {
    id: "tulumba",
    ad: "Tulumba tatlısı",
    kategori: "tatli",
    ozet: "Yıldız uçtan sıkılıp soğuk yağda pişmeye başlayan çıtır hamur, soğuk şerbette.",
    alt: "Şerbetli dört tulumba tatlısı",
    odak: "50% 50%", yakin: 1,
    hazirlik: 30, pisirme: 25, kisi: 8, zorluk: "Orta",
    malzemeler: [
      { miktar: 1.5, birim: "su bardağı", ad: "su" },
      { miktar: 100, birim: "gram", ad: "tereyağı" },
      { miktar: 1.5, birim: "su bardağı", ad: "un" },
      { miktar: 2, birim: "yemek kaşığı", ad: "irmik" },
      { miktar: 1, birim: "yemek kaşığı", ad: "nişasta" },
      { miktar: 3, birim: "adet", ad: "yumurta" },
      { miktar: 0.5, birim: "çay kaşığı", ad: "tuz" },
      { miktar: 3, birim: "su bardağı", ad: "kızartmak için sıvı yağ" },
      { miktar: 3, birim: "su bardağı", ad: "şerbet için toz şeker" },
      { miktar: 2.5, birim: "su bardağı", ad: "şerbet için su" },
      { miktar: 1, birim: "yemek kaşığı", ad: "limon suyu" }
    ],
    adimlar: [
      "Şerbeti 10 dakika kaynat, limonu ekle ve tamamen soğut.",
      "Suyu tereyağı ve tuzla kaynat, unu bir anda ekle. Kısık ateşte 5 dakika, hamur toparlanana kadar karıştır.",
      "Ilıt. İrmiği, nişastayı ve yumurtaları birer birer yedir.",
      "Yıldız uçlu sıkma torbasına doldur.",
      "Soğuk yağa üç santimlik parçalar sık, ocağı orta ateşte aç. Karıştırarak altın rengi olana kadar kızart.",
      "Yağdan alıp hemen soğuk şerbete at, 5 dakika sonra süz."
    ],
    ipucu: "Her partide yağı soğutman gerekir. Kızgın yağda dışı yanar, içi çiğ kalır.",
    foto: { kisi: "Mohammad Ali Huzam", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:%D8%A8%D9%84%D8%AD_%D8%A7%D9%84%D8%B4%D8%A7%D9%85.jpg" }
  },
  {
    id: "lokma",
    ad: "Lokma",
    kategori: "tatli",
    ozet: "Akışkan mayalı hamur avuçtan sıkılır, yağda top top kabarır. İzmir'de hayır için dökülür.",
    alt: "Mavi cam kâsede şerbetli lokmalar",
    odak: "50% 50%", yakin: 1,
    hazirlik: 60, pisirme: 20, kisi: 8, zorluk: "Orta",
    malzemeler: [
      { miktar: 2, birim: "su bardağı", ad: "un" },
      { miktar: 1.5, birim: "su bardağı", ad: "ılık su" },
      { miktar: 1, birim: "paket", ad: "kuru maya" },
      { miktar: 1, birim: "yemek kaşığı", ad: "toz şeker" },
      { miktar: 1, birim: "yemek kaşığı", ad: "nişasta" },
      { miktar: 0.5, birim: "tatlı kaşığı", ad: "tuz" },
      { miktar: 3, birim: "su bardağı", ad: "kızartmak için sıvı yağ" },
      { miktar: 2.5, birim: "su bardağı", ad: "şerbet için toz şeker" },
      { miktar: 2, birim: "su bardağı", ad: "şerbet için su" },
      { miktar: 1, birim: "yemek kaşığı", ad: "limon suyu" }
    ],
    adimlar: [
      "Şerbeti 10 dakika kaynat, limonu ekleyip soğut.",
      "Un, su, maya, şeker, nişasta ve tuzu çırp, boza kıvamında bir hamur olsun.",
      "Üstünü örtüp 45 dakika, göz göz olana kadar mayalandır.",
      "Hamuru yağlı avcunla sıkıp yağlı kaşıkla kızgın yağa bırak.",
      "Sürekli çevirerek 4-5 dakika kızart.",
      "Sıcakken soğuk şerbete at, 2 dakika sonra süz. Tarçınla servis et."
    ],
    ipucu: "Kaşığı her seferinde yağa batır, hamur yapışmadan düşer.",
    foto: { kisi: "Muhammad talha", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/brown-round-fruits-on-clear-glass-bowl-wJ818PxbMy0" }
  },
  {
    id: "kemalpasa",
    ad: "Kemalpaşa tatlısı",
    kategori: "tatli",
    ozet: "Tuzsuz peynirli küçük hamurlar şerbetin içinde kaynayarak şişer. Kaymakla.",
    alt: "Üç kemalpaşa tatlısı, ortasında kaymak",
    odak: "50% 50%", yakin: 1,
    hazirlik: 30, pisirme: 40, kisi: 8, zorluk: "Orta",
    malzemeler: [
      { miktar: 200, birim: "gram", ad: "tuzsuz taze peynir (lor)" },
      { miktar: 1, birim: "adet", ad: "yumurta" },
      { miktar: 0.75, birim: "su bardağı", ad: "un" },
      { miktar: 0.25, birim: "su bardağı", ad: "irmik" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "kabartma tozu" },
      { miktar: 3, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 4, birim: "su bardağı", ad: "su" },
      { miktar: 1, birim: "yemek kaşığı", ad: "limon suyu" }
    ],
    adimlar: [
      "Peyniri ez, yumurtayı ekle. Un, irmik ve kabartma tozunu katıp yumuşak hamur yoğur.",
      "Fındıktan biraz büyük parçalar yuvarla, tepsiye diz.",
      "180 derecede 20 dakika, hafif kızarana kadar pişir ve soğut.",
      "Şekeri suyla kaynat, limonu ekle.",
      "Hamurları kaynayan şerbete at, kapağı kapalı 15 dakika kısık ateşte pişir.",
      "Şerbetinde soğut, kaymakla servis et."
    ],
    ipucu: "Geniş tencere kullan, tatlılar iki katına çıkar.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Kemalpa%C5%9Fa.jpg" }
  },
  {
    id: "kalburabasti",
    ad: "Kalburabastı",
    kategori: "tatli",
    ozet: "Cevizli hamur, kalburun üstünde bastırılıp desen alır. Şerbetli bayram kurabiyesi.",
    alt: "Beyaz tabakta cevizli iki kalburabastı, yanında çatal",
    odak: "50% 50%", yakin: 1,
    hazirlik: 35, pisirme: 35, kisi: 10, zorluk: "Orta",
    malzemeler: [
      { miktar: 250, birim: "gram", ad: "yumuşak tereyağı" },
      { miktar: 0.5, birim: "su bardağı", ad: "sıvı yağ" },
      { miktar: 0.5, birim: "su bardağı", ad: "yoğurt" },
      { miktar: 1, birim: "adet", ad: "yumurta" },
      { miktar: 5, birim: "su bardağı", ad: "un" },
      { miktar: 1, birim: "paket", ad: "kabartma tozu" },
      { miktar: 1.5, birim: "su bardağı", ad: "dövülmüş ceviz" },
      { miktar: 3, birim: "su bardağı", ad: "şerbet için toz şeker" },
      { miktar: 3, birim: "su bardağı", ad: "şerbet için su" },
      { miktar: 1, birim: "yemek kaşığı", ad: "limon suyu" }
    ],
    adimlar: [
      "Şerbeti 10 dakika kaynat, limonu ekle ve soğut.",
      "Tereyağı, sıvı yağ, yoğurt ve yumurtayı karıştır. Unu ve kabartma tozunu ekleyip yumuşak hamur yoğur.",
      "Ceviz büyüklüğünde parça al, rendenin ya da kevgirin üstüne bastırarak yay.",
      "Ortasına ceviz koy, rulo gibi kapat. Desenli yüzü üstte tepsiye diz.",
      "180 derecede 30-35 dakika kızart.",
      "Sıcakken soğuk şerbeti dök, 3 saat dinlendir."
    ],
    ipucu: "Rendeye bastırırken hamuru hafifçe yağla, deseni bozulmadan ayrılır.",
    foto: { kisi: "Miomir Magdevski", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Tutinske_hurma%C5%A1ice_02.jpg" }
  },
  {
    id: "irmik-helvasi",
    ad: "İrmik helvası",
    kategori: "tatli",
    ozet: "Tereyağında sabırla kavrulan irmik ve çam fıstığı. Ortasına dondurma koyan çok.",
    alt: "Beyaz tabakta iki top irmik helvası, yanında dondurma",
    odak: "50% 50%", yakin: 1,
    hazirlik: 5, pisirme: 30, kisi: 6, zorluk: "Orta",
    malzemeler: [
      { miktar: 2, birim: "su bardağı", ad: "irmik" },
      { miktar: 125, birim: "gram", ad: "tereyağı" },
      { miktar: 3, birim: "yemek kaşığı", ad: "dolmalık fıstık" },
      { miktar: 1.5, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 2, birim: "su bardağı", ad: "süt" },
      { miktar: 1, birim: "su bardağı", ad: "su" },
      { ad: "Tarçın" }
    ],
    adimlar: [
      "Sütü, suyu ve şekeri, şeker eriyene kadar ısıt.",
      "Tereyağını erit, irmiği ve fıstığı ekle.",
      "Kısık ateşte, hiç durmadan 18-20 dakika, fıstıklar kızarana kadar kavur.",
      "Ocağı kapatıp sıcak sütü dikkatle dök, karıştır.",
      "Kapağını kapat, çok kısık ateşte suyunu çekene kadar 5 dakika pişir.",
      "Kâğıt havluyla 15 dakika demlendir, tarçınla servis et."
    ],
    ipucu: "Sütü eklerken buhar yükselir, uzun saplı kaşık kullan.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:%C4%B0rmik_helva.jpg" }
  },
  {
    id: "un-helvasi",
    ad: "Un helvası",
    kategori: "tatli",
    ozet: "Un, tereyağı, şeker. Kaşıkla şekil verilir, kavurması kol ister.",
    alt: "Beyaz tabakta kaşıkla şekil verilmiş un helvası",
    odak: "50% 50%", yakin: 1,
    hazirlik: 5, pisirme: 35, kisi: 8, zorluk: "Orta",
    malzemeler: [
      { miktar: 2, birim: "su bardağı", ad: "un" },
      { miktar: 200, birim: "gram", ad: "tereyağı" },
      { miktar: 1.5, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 2, birim: "su bardağı", ad: "su" },
      { miktar: 0.5, birim: "su bardağı", ad: "süt" },
      { miktar: 3, birim: "yemek kaşığı", ad: "dövülmüş ceviz ya da fıstık" }
    ],
    adimlar: [
      "Şekeri suyla kaynat, sütü ekleyip sıcak tut.",
      "Tereyağını kalın tencerede erit, unu ekle.",
      "Kısık ateşte sürekli karıştırarak 25 dakika, fındık rengi olana kadar kavur.",
      "Ocağı kapat, sıcak şerbeti yavaşça dök ve hızla karıştır.",
      "Toparlanınca kapağını kapatıp 10 dakika dinlendir.",
      "İki kaşıkla oval şekil ver, cevizle servis et."
    ],
    ipucu: "Ateşi açıp kestirmeden gitme. Un dıştan yanar, içi çiğ kokar.",
    foto: { kisi: "Noumenon", lisans: "CC BY-SA 3.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/3.0/", sayfa: "https://commons.wikimedia.org/wiki/File:UnHelvasi.jpg" }
  },
  {
    id: "kabak-tatlisi",
    ad: "Kabak tatlısı",
    kategori: "tatli",
    ozet: "Bal kabağı kendi suyunda, yalnızca şekerle pişer. Tahin ve cevizle biter.",
    alt: "Ahşap tabakta, üzerine ceviz serpilmiş kabak tatlısı",
    odak: "52% 100%", yakin: 1.25,
    hazirlik: 15, pisirme: 50, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 1500, birim: "gram", ad: "bal kabağı" },
      { miktar: 2, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 3, birim: "adet", ad: "karanfil" },
      { miktar: 0.5, birim: "su bardağı", ad: "tahin" },
      { miktar: 1, birim: "su bardağı", ad: "dövülmüş ceviz" }
    ],
    adimlar: [
      "Kabağı soy, çekirdeklerini al ve iri dilimle.",
      "Geniş tencereye diz, şekeri üstüne serp. Bir gece ya da en az 4 saat beklet.",
      "Saldığı suyla birlikte, karanfili ekleyip kısık ateşte 45 dakika pişir.",
      "Kabaklar yumuşayıp şerbeti koyulaşınca ocağı kapat.",
      "Tenceresinde soğut.",
      "Tahin gezdir, ceviz serp."
    ],
    ipucu: "Su ekleme. Şeker, kabağın suyunu gece boyunca çıkarır.",
    foto: { kisi: "Yana Gorbunova", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-wooden-plate-topped-with-a-donut-covered-in-nuts-lk9qhvfiyDA" }
  },
  {
    id: "ayva-tatlisi",
    ad: "Ayva tatlısı",
    kategori: "tatli",
    ozet: "Çekirdeğiyle pişen ayva kendiliğinden kızarır. Üstüne kaymak.",
    alt: "Kırmızı şerbetinde dört yarım ayva",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 75, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 3, birim: "adet", ad: "iri ayva" },
      { miktar: 1.5, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 1.5, birim: "su bardağı", ad: "su" },
      { miktar: 4, birim: "adet", ad: "karanfil" },
      { miktar: 0.5, birim: "adet", ad: "limonun suyu" },
      { miktar: 150, birim: "gram", ad: "kaymak" },
      { miktar: 2, birim: "yemek kaşığı", ad: "dövülmüş ceviz" }
    ],
    adimlar: [
      "Ayvaları soy, ikiye böl. Çekirdeklerini çıkar ama atma. Meyveyi limonlu suda beklet.",
      "Ayvaları oyuk yüzleri üstte tencereye diz. Çekirdekleri, kabukların birkaçını ve karanfili ekle.",
      "Şekeri oyuklara paylaştır, suyu kenardan dök.",
      "Kapağı kapalı, çok kısık ateşte 70 dakika, yumuşayıp pembeleşene kadar pişir.",
      "Arada şerbetinden üstüne gezdir.",
      "Soğut, kaymak ve cevizle servis et."
    ],
    ipucu: "Rengini veren çekirdeklerdir. Gıda boyasına gerek yok, sabır yeter.",
    foto: { kisi: "SutKartonu", lisans: "CC0", lisansAdresi: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", sayfa: "https://commons.wikimedia.org/wiki/File:Turkish_Quince_Compote_%27Ayva_Tatl%C4%B1s%C4%B1%27.jpg" }
  },
  {
    id: "ekmek-kadayifi",
    ad: "Ekmek kadayıfı",
    kategori: "tatli",
    ozet: "Şerbeti sünger gibi çeken kuru kadayıf, üstünde kalın kaymak. Afyon işi.",
    alt: "Yuvarlak tepside kaymaklı ekmek kadayıfı",
    odak: "50% 50%", yakin: 1,
    hazirlik: 15, pisirme: 40, kisi: 8, zorluk: "Orta",
    malzemeler: [
      { miktar: 1, birim: "adet", ad: "kuru ekmek kadayıfı" },
      { miktar: 6, birim: "su bardağı", ad: "sıcak su" },
      { miktar: 4, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 3, birim: "su bardağı", ad: "su" },
      { miktar: 1, birim: "yemek kaşığı", ad: "limon suyu" },
      { miktar: 300, birim: "gram", ad: "manda ya da inek kaymağı" },
      { miktar: 3, birim: "yemek kaşığı", ad: "Antep fıstığı" }
    ],
    adimlar: [
      "Kadayıfı geniş tepsiye koy, sıcak suyu üstüne dök. 15 dakika şişmesini bekle.",
      "Fazla suyunu temiz bezle bastırarak al.",
      "Yarım bardak şekeri tavada koyu altın rengi olana kadar erit. Kalan şekeri ve suyu dikkatle ekle, 10 dakika kaynat, limonu kat.",
      "Şerbeti kadayıfın üstüne dök.",
      "Kısık ateşte, tepsiyi çevirip şerbetinden üstüne gezdirerek 25 dakika pişir.",
      "Soğuyunca kaymağı yay, fıstık serp."
    ],
    ipucu: "Suyu iyi alınmazsa şerbet içine işlemez, tatlı yavan kalır.",
    foto: { kisi: "Maderibeyza", lisans: "CC BY-SA 3.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/3.0/", sayfa: "https://commons.wikimedia.org/wiki/File:Kaymakl%C4%B1_Ekmek_Kaday%C4%B1f%C4%B1.jpg" }
  },
  {
    id: "burma-kadayif",
    ad: "Burma kadayıf",
    kategori: "tatli",
    ozet: "Tel kadayıf fıstığın etrafına burulur, tereyağında kızarır. Diyarbakır usulü.",
    alt: "Yuvarlak tepside cevizli burma kadayıf",
    odak: "50% 50%", yakin: 1,
    hazirlik: 40, pisirme: 40, kisi: 8, zorluk: "Orta",
    malzemeler: [
      { miktar: 500, birim: "gram", ad: "taze tel kadayıf" },
      { miktar: 250, birim: "gram", ad: "eritilmiş sade tereyağı" },
      { miktar: 2, birim: "su bardağı", ad: "dövülmüş Antep fıstığı ya da ceviz" },
      { miktar: 3, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 2, birim: "su bardağı", ad: "su" },
      { miktar: 1, birim: "yemek kaşığı", ad: "limon suyu" }
    ],
    adimlar: [
      "Şerbeti 10 dakika kaynat, limonu ekleyip ılıt.",
      "Kadayıfı tezgâha uzunlamasına yay, tellerini aç ve biraz tereyağı gezdir.",
      "Fıstığı uzun kenara diz.",
      "İnce bir oklavaya sıkıca sararak bur, oklavayı çek.",
      "Ruloları yağlanmış tepsiye diz, kalan tereyağını dök. 180 derecede 35-40 dakika kızart.",
      "Ilık şerbeti dök, dinlendirip parmak boyunda kes."
    ],
    ipucu: "Çalışırken kadayıfın kalanını nemli bezle ört, kuruyan teller kırılır.",
    foto: { kisi: "Mehmetabdukaya", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Cevizli_%C3%87ubuk_Burma_Kaday%C4%B1f.jpg" }
  },
  {
    id: "sobiyet",
    ad: "Şöbiyet",
    kategori: "tatli",
    ozet: "Üçgen baklava hamuru, içinde irmikli kaymak ve fıstık.",
    alt: "Üstü Antep fıstıklı şöbiyetler",
    odak: "50% 50%", yakin: 1,
    hazirlik: 60, pisirme: 40, kisi: 8, zorluk: "Zor",
    malzemeler: [
      { miktar: 20, birim: "adet", ad: "baklavalık yufka" },
      { miktar: 250, birim: "gram", ad: "eritilmiş sade tereyağı" },
      { miktar: 1.5, birim: "su bardağı", ad: "süt" },
      { miktar: 4, birim: "yemek kaşığı", ad: "irmik" },
      { miktar: 100, birim: "gram", ad: "kaymak" },
      { miktar: 1.5, birim: "su bardağı", ad: "dövülmüş Antep fıstığı" },
      { miktar: 3, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 2, birim: "su bardağı", ad: "su" },
      { miktar: 1, birim: "yemek kaşığı", ad: "limon suyu" }
    ],
    adimlar: [
      "Şerbeti 10 dakika kaynat, limonu ekle ve ılıt.",
      "Sütü irmikle koyulaşana kadar pişir, soğut ve kaymağı karıştır.",
      "Yufkaları aralarına tereyağı sürerek onlu iki deste yap.",
      "Desteleri sekiz santimlik karelere kes.",
      "Ortalarına irmikli kaymak ve fıstık koy, üçgen kapat. Tepsiye dizip kalan tereyağını dök.",
      "180 derecede 35-40 dakika kızart, ılık şerbeti gezdir."
    ],
    ipucu: "Yufkaları nemli bez altında tut, kuruyunca katlarken kırılır.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:%C5%9E%C3%B6biyet.jpg" }
  },
  {
    id: "hosmerim",
    ad: "Höşmerim",
    kategori: "tatli",
    ozet: "Tuzsuz taze peynir, irmik ve şeker. Balıkesir'in peynir tatlısı.",
    alt: "Kâseye dökülen sarı renkli höşmerim",
    odak: "50% 50%", yakin: 1,
    hazirlik: 5, pisirme: 35, kisi: 6, zorluk: "Orta",
    malzemeler: [
      { miktar: 500, birim: "gram", ad: "tuzsuz taze peynir (lor)" },
      { miktar: 3, birim: "yemek kaşığı", ad: "tereyağı" },
      { miktar: 0.75, birim: "su bardağı", ad: "irmik" },
      { miktar: 1, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 1, birim: "su bardağı", ad: "süt" },
      { miktar: 1, birim: "adet", ad: "yumurta sarısı" },
      { miktar: 2, birim: "yemek kaşığı", ad: "dövülmüş ceviz" }
    ],
    adimlar: [
      "Peyniri çatalla iyice ez.",
      "Tereyağını erit, irmiği 5 dakika kavur.",
      "Peyniri ekle, kısık ateşte suyunu salıp çekene kadar karıştır.",
      "Sütü yumurta sarısıyla çırpıp kat, 10 dakika koyulaştır.",
      "Şekeri ekle, tencerenin dibinden ayrılana kadar 10 dakika daha çevir.",
      "Tabağa yay, ılıkken cevizle servis et."
    ],
    ipucu: "Peynir tuzluysa bir gece suda beklet, suyunu birkaç kez değiştir.",
    foto: { kisi: "Bilirmehmet", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Ev_yap%C4%B1m%C4%B1_h%C3%B6%C5%9Fmerim.jpg" }
  },
  {
    id: "zerde",
    ad: "Zerde",
    kategori: "tatli",
    ozet: "Safranla sararan sütsüz pirinç tatlısı. Eski düğünlerin son tabağı.",
    alt: "Cam kapta sarı zerde, üstünde kuş üzümü ve dolmalık fıstık",
    odak: "50% 50%", yakin: 1,
    hazirlik: 10, pisirme: 35, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 0.5, birim: "su bardağı", ad: "pirinç" },
      { miktar: 6, birim: "su bardağı", ad: "su" },
      { miktar: 1.25, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 1, birim: "çay kaşığı", ad: "safran" },
      { miktar: 3, birim: "yemek kaşığı", ad: "nişasta" },
      { miktar: 2, birim: "yemek kaşığı", ad: "gül suyu" },
      { miktar: 2, birim: "yemek kaşığı", ad: "kuş üzümü" },
      { miktar: 2, birim: "yemek kaşığı", ad: "dolmalık fıstık" }
    ],
    adimlar: [
      "Safranı yarım bardak sıcak suda 15 dakika beklet.",
      "Pirinci yıka, suyla 20 dakika, iyice yumuşayana kadar pişir.",
      "Şekeri ve safranlı suyu ekle, 5 dakika kaynat.",
      "Nişastayı biraz soğuk suyla aç, karıştırarak ekle ve 5 dakika koyulaştır.",
      "Gül suyunu ve üzümün yarısını kat.",
      "Kâselere dök, soğutup fıstık ve kalan üzümle süsle."
    ],
    ipucu: "Şekeri pirinç yumuşamadan ekleme, taneler sert kalır.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Zerde.jpg" }
  },
  {
    id: "katmer",
    ad: "Antep katmeri",
    kategori: "tatli",
    ozet: "Cam gibi açılan hamurun içinde kaymak ve fıstık. Antep'te sabah yenir.",
    alt: "Metal tabakta, üzeri Antep fıstıklı katmer",
    odak: "50% 50%", yakin: 1,
    hazirlik: 30, pisirme: 10, kisi: 4, zorluk: "Orta",
    malzemeler: [
      { miktar: 4, birim: "adet", ad: "hazır baklavalık ya da çok ince açılmış yufka" },
      { miktar: 200, birim: "gram", ad: "kaymak" },
      { miktar: 1.5, birim: "su bardağı", ad: "dövülmüş Antep fıstığı" },
      { miktar: 4, birim: "yemek kaşığı", ad: "toz şeker" },
      { miktar: 100, birim: "gram", ad: "eritilmiş sade tereyağı" }
    ],
    adimlar: [
      "Yufkayı tezgâha ser, tereyağı sür.",
      "Kaymağı küçük parçalar hâlinde ortasına dağıt.",
      "Fıstığı ve şekeri serp.",
      "Kenarlarını ortaya katlayıp kare bir paket yap, üstünü yağla.",
      "Orta ateşte ısınmış tavada her yüzünü 3-4 dakika kızart.",
      "Dörde böl, fıstık serpip sıcak servis et."
    ],
    ipucu: "Kaymağı soğuk kullan, pişerken dışarı akmaz.",
    foto: { kisi: "Özer Güzel", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-plate-of-food-on-a-wooden-table-WY1J8SGmVZA" }
  },
  {
    id: "laz-boregi",
    ad: "Laz böreği",
    kategori: "tatli",
    ozet: "Adı börek, kendisi tatlı. Baklavalık yufkaların arasında karabiberli muhallebi.",
    alt: "Beyaz tabakta bir dilim Laz böreği, arkada çay",
    odak: "50% 50%", yakin: 1,
    hazirlik: 60, pisirme: 45, kisi: 10, zorluk: "Zor",
    malzemeler: [
      { miktar: 25, birim: "adet", ad: "baklavalık yufka" },
      { miktar: 200, birim: "gram", ad: "eritilmiş tereyağı" },
      { miktar: 5, birim: "su bardağı", ad: "süt" },
      { miktar: 0.5, birim: "su bardağı", ad: "un" },
      { miktar: 3, birim: "yemek kaşığı", ad: "nişasta" },
      { miktar: 0.5, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 2, birim: "adet", ad: "yumurta sarısı" },
      { miktar: 0.5, birim: "çay kaşığı", ad: "karabiber" },
      { miktar: 2.5, birim: "su bardağı", ad: "şerbet için toz şeker" },
      { miktar: 2, birim: "su bardağı", ad: "şerbet için su" },
      { miktar: 1, birim: "yemek kaşığı", ad: "limon suyu" }
    ],
    adimlar: [
      "Şerbeti 10 dakika kaynat, limonu ekle ve ılıt.",
      "Sütü un, nişasta, şeker, yumurta sarısı ve karabiberle çırp. Karıştırarak koyu bir muhallebi pişir, soğut.",
      "Tepsiyi yağla. Yufkaların yarısını her kata tereyağı sürerek diz.",
      "Muhallebiyi eşit yay, kalan yufkaları yağlayarak kapat.",
      "Kare dilimle, 180 derecede 40-45 dakika kızart.",
      "İlk sıcağı çıkınca ılık şerbeti dök, 2 saat dinlendir."
    ],
    ipucu: "Muhallebiyi soğutmadan yayarsan alttaki yufkalar hamurlaşır.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Lazb%C3%B6re%C4%9Fi_-_Ankara.jpg" }
  },
  {
    id: "cezerye",
    ad: "Cezerye",
    kategori: "tatli",
    ozet: "Mersin'in havuç lokumu. Ceviz ya da fındıkla koyulaşır, hindistan cevizine bulanır.",
    alt: "Beyaz tabakta iki dilim cezerye",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 50, kisi: 10, zorluk: "Orta",
    malzemeler: [
      { miktar: 1000, birim: "gram", ad: "havuç" },
      { miktar: 2, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 1, birim: "su bardağı", ad: "su" },
      { miktar: 4, birim: "yemek kaşığı", ad: "nişasta" },
      { miktar: 1, birim: "yemek kaşığı", ad: "limon suyu" },
      { miktar: 1.5, birim: "su bardağı", ad: "kavrulmuş fındık ya da ceviz" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "tarçın" },
      { miktar: 1, birim: "su bardağı", ad: "hindistan cevizi" }
    ],
    adimlar: [
      "Havuçları soy, haşla ve pürüzsüz bir püre yap.",
      "Püreyi şekerle geniş tencerede, suyunu çekene kadar 25 dakika karıştırarak pişir.",
      "Nişastayı suyla aç, tencereye ekle.",
      "Limonu ve tarçını kat. Hamur tencereden topluca ayrılana kadar 15 dakika çevir.",
      "Fındığı karıştır, hindistan cevizi serpilmiş tepsiye bastırarak yay.",
      "Bir gece oda sıcaklığında beklet, küp kesip hindistan cevizine bula."
    ],
    ipucu: "Soğuk suya damlattığın parça dağılmıyorsa kıvamı tamamdır.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Turkish_cezerye.jpg" }
  },
  {
    id: "sillik",
    ad: "Şıllık tatlısı",
    kategori: "tatli",
    ozet: "Urfa'dan cevizli ince krep ruloları, üstünde ılık şerbet ve tereyağı.",
    alt: "Metal tabakta Antep fıstıklı şıllık tatlısı",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 25, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 2, birim: "su bardağı", ad: "un" },
      { miktar: 3, birim: "su bardağı", ad: "süt ya da su" },
      { miktar: 1, birim: "adet", ad: "yumurta" },
      { miktar: 0.5, birim: "çay kaşığı", ad: "tuz" },
      { miktar: 2, birim: "su bardağı", ad: "dövülmüş ceviz" },
      { miktar: 100, birim: "gram", ad: "tereyağı" },
      { miktar: 1.5, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 1.5, birim: "su bardağı", ad: "su" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "limon suyu" }
    ],
    adimlar: [
      "Şekeri suyla 8 dakika kaynat, limonu ekleyip ılıt.",
      "Un, süt, yumurta ve tuzu pürüzsüz olana kadar çırp.",
      "Az yağlı tavada ince krepler pişir.",
      "Her krepin kenarına ceviz diz, sıkı rulo yap.",
      "Ruloları tepsiye yan yana koy.",
      "Tereyağını kızdırıp gezdir, ılık şerbeti dök. Fıstık ya da cevizle servis et."
    ],
    ipucu: "Harcı yarım saat dinlendirirsen krepler daha ince yayılır.",
    foto: { kisi: "Kutlusafa", lisans: "CC BY 4.0", lisansAdresi: "https://creativecommons.org/licenses/by/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:%C5%9E%C4%B1ll%C4%B1k_dessert_served_at_Hac%C4%B1baba_in_%C5%9Eanl%C4%B1urfa,_close-up.jpg" }
  },
  {
    id: "bulbul-yuvasi",
    ad: "Bülbül yuvası",
    kategori: "tatli",
    ozet: "Oklavada büzülüp halka yapılan yufka, ortasındaki çukurda Antep fıstığı.",
    alt: "Tepside ortası cevizli bülbül yuvaları",
    odak: "50% 50%", yakin: 1,
    hazirlik: 45, pisirme: 35, kisi: 8, zorluk: "Orta",
    malzemeler: [
      { miktar: 20, birim: "adet", ad: "baklavalık yufka" },
      { miktar: 200, birim: "gram", ad: "eritilmiş sade tereyağı" },
      { miktar: 1.5, birim: "su bardağı", ad: "ince çekilmiş ceviz" },
      { miktar: 0.5, birim: "su bardağı", ad: "dövülmüş Antep fıstığı" },
      { miktar: 2.5, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 2, birim: "su bardağı", ad: "su" },
      { miktar: 1, birim: "yemek kaşığı", ad: "limon suyu" }
    ],
    adimlar: [
      "Şerbeti 10 dakika kaynat, limonu ekle ve ılıt.",
      "Bir yufkayı ser, tereyağı sür, ince ceviz serp.",
      "Kenarında boşluk bırakıp ince oklavaya gevşekçe sar.",
      "İki ucundan ortaya doğru iterek büz, oklavadan çıkar.",
      "Ruloyu halka yapıp tepsiye diz, kalan tereyağını gezdir.",
      "180 derecede 30-35 dakika kızart. Ilık şerbeti dök, ortalarına fıstık doldur."
    ],
    ipucu: "Büzerken yavaş git, yufka bir anda itilirse yırtılır.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Bulbulyuvasi,_Turkish_dessert.jpg" }
  },

  /* ---------- İÇECEKLER ---------- */
  {
    id: "ayran",
    ad: "Ayran",
    kategori: "icecek",
    ozet: "Yoğurt, su ve tuz. Köpüğü çırpmanın süresine bağlı.",
    alt: "İki bakır maşrapada köpüklü ayran",
    odak: "50% 50%", yakin: 1,
    hazirlik: 5, pisirme: 0, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 2, birim: "su bardağı", ad: "tam yağlı yoğurt" },
      { miktar: 2, birim: "su bardağı", ad: "soğuk su" },
      { miktar: 0.5, birim: "tatlı kaşığı", ad: "tuz" }
    ],
    adimlar: [
      "Yoğurdu geniş bir kapta pürüzsüz olana kadar çırp.",
      "Tuzu ekle.",
      "Soğuk suyu azar azar katarak çırpmaya devam et.",
      "Blender ya da çırpıcıyla bir dakika daha, köpürene kadar çırp.",
      "Soğuk bardaklara yüksekten dök."
    ],
    ipucu: "Suyun yarısı yerine sade maden suyu koyarsan köpüğü daha kalın olur.",
    foto: { kisi: "bnhsu", lisans: "CC BY-SA 2.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/2.0", sayfa: "https://commons.wikimedia.org/wiki/File:Some_ayran_in_copper_cups.jpg" }
  },
  {
    id: "turk-kahvesi",
    ad: "Türk kahvesi",
    kategori: "icecek",
    ozet: "Cezvede, kısık ateşte, köpüğü kaçmadan. Yanında su ve bir lokum.",
    alt: "Kilim desenli örtüde, desenli fincanlarda üç Türk kahvesi",
    odak: "50% 50%", yakin: 1,
    hazirlik: 2, pisirme: 5, kisi: 2, zorluk: "Orta",
    malzemeler: [
      { miktar: 2, birim: "kahve fincanı", ad: "soğuk su" },
      { miktar: 4, birim: "çay kaşığı", ad: "ince çekilmiş Türk kahvesi" },
      { miktar: 2, birim: "çay kaşığı", ad: "toz şeker (orta şekerli için)" }
    ],
    adimlar: [
      "Soğuk suyu fincanla ölçüp cezveye koy.",
      "Kahveyi ve şekeri ekle, ocağa koymadan önce karıştır.",
      "Çok kısık ateşe al, bir daha karıştırma.",
      "Köpük kabarmaya başlayınca fincanlara paylaştır.",
      "Kalan kahveyi bir taşım daha ısıt, fincanların kenarından yavaşça dök.",
      "Telvesi çöksün diye iki dakika bekle."
    ],
    ipucu: "Kaynatırsan köpüğü söner. Kabardığı anda ocaktan al.",
    foto: { kisi: "svklimkin", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/three-multicolored-floral-ceramic-cups-and-saucers-k5noya9O1Ss" }
  },
  {
    id: "cay",
    ad: "Demleme çay",
    kategori: "icecek",
    ozet: "Çaydanlıkta demlenir, ince belli bardakta içilir. Rengi tavşan kanı olacak.",
    alt: "İnce belli bardakta çay, içinde kaşık",
    odak: "50% 50%", yakin: 1,
    hazirlik: 5, pisirme: 20, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 5, birim: "tatlı kaşığı", ad: "siyah çay" },
      { miktar: 8, birim: "su bardağı", ad: "su" }
    ],
    adimlar: [
      "Alt demliğe suyu koyup kaynat.",
      "Çayı üst demliğe koy, altın buharıyla 3 dakika ısınsın.",
      "Kaynayan sudan iki bardağı çayın üstüne dök.",
      "Alt demliğe eksilen suyu ekle, altını kıs.",
      "On beş dakika, kaynatmadan demle.",
      "Bardağın üçte birine demi, kalanına sıcak suyu koy."
    ],
    ipucu: "Çayı kaynar suya değil, kaynaması az önce durmuş suya kavuştur, acılaşmaz.",
    foto: { kisi: "Zeki Okur", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/a-cup-of-tea-sitting-on-top-of-a-table-_tLxpvQtrDE" }
  },
  {
    id: "salep",
    ad: "Salep",
    kategori: "icecek",
    ozet: "Kışın iki elle tutulan bardak. Koyu, sıcak ve tarçınlı.",
    alt: "Beyaz fincanda tarçınlı salep",
    odak: "50% 50%", yakin: 1,
    hazirlik: 5, pisirme: 15, kisi: 4, zorluk: "Kolay",
    malzemeler: [
      { miktar: 4, birim: "su bardağı", ad: "süt" },
      { miktar: 1, birim: "tatlı kaşığı", ad: "saf salep ya da 2 yemek kaşığı hazır salep" },
      { miktar: 4, birim: "yemek kaşığı", ad: "toz şeker" },
      { ad: "Tarçın" }
    ],
    adimlar: [
      "Salebi şekerle kuru olarak karıştır.",
      "Soğuk sütün üstüne ince ince serpip çırp.",
      "Kısık ateşte sürekli karıştırarak ısıt.",
      "Kaynayınca 8-10 dakika daha, koyulaşana kadar çevir.",
      "Bardaklara paylaştır, tarçın serp."
    ],
    ipucu: "Salebi şekerle karıştırmadan süte atarsan topaklanır.",
    foto: { kisi: "E4024", lisans: "CC BY-SA 4.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/4.0", sayfa: "https://commons.wikimedia.org/wiki/File:Salep_on_a_wooden_table.jpg" }
  },
  {
    id: "boza",
    ad: "Boza",
    kategori: "icecek",
    ozet: "Mayalı bulgur içeceği. Leblebi ve tarçınla, kaşıkla.",
    alt: "Cam bardakta tarçınlı boza",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 60, kisi: 8, zorluk: "Orta",
    malzemeler: [
      { miktar: 2, birim: "su bardağı", ad: "pilavlık bulgur" },
      { miktar: 0.5, birim: "su bardağı", ad: "pirinç" },
      { miktar: 12, birim: "su bardağı", ad: "su" },
      { miktar: 1.5, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 0.5, birim: "çay kaşığı", ad: "kuru maya" },
      { ad: "Tarçın ve sarı leblebi" }
    ],
    adimlar: [
      "Bulguru ve pirinci yıka, suyla kısık ateşte 60 dakika, lapa olana kadar pişir.",
      "Blenderdan geçir, ince süzgeçten ezerek süz.",
      "Şekeri sıcakken karıştır, ılımaya bırak.",
      "Mayayı yarım bardak ılık suyla aç, karışıma ekle.",
      "Üstünü bezle ört, oda sıcaklığında 24 saat, günde birkaç kez karıştırarak mayalandır.",
      "Hafif ekşiyip kabarcıklanınca buzdolabına al. Tarçın ve leblebiyle servis et."
    ],
    ipucu: "Buzdolabında üç günden fazla bekletme, ekşimeye devam eder.",
    foto: { kisi: "FoPen", lisans: "CC BY-SA 3.0", lisansAdresi: "https://creativecommons.org/licenses/by-sa/3.0/", sayfa: "https://commons.wikimedia.org/wiki/File:Boza.jpg" }
  },
  {
    id: "limonata",
    ad: "Ev limonatası",
    kategori: "icecek",
    ozet: "Limon kabuğu şekerle ovulur, bütün koku oradan gelir.",
    alt: "Bardakta naneli limonata, yanında limonlar",
    odak: "50% 50%", yakin: 1,
    hazirlik: 20, pisirme: 0, kisi: 6, zorluk: "Kolay",
    malzemeler: [
      { miktar: 6, birim: "adet", ad: "limon" },
      { miktar: 1, birim: "su bardağı", ad: "toz şeker" },
      { miktar: 6, birim: "su bardağı", ad: "soğuk su" },
      { miktar: 0.5, birim: "demet", ad: "taze nane" }
    ],
    adimlar: [
      "Limonları iyice yıka, dördünün kabuğunu beyazına inmeden rendele.",
      "Kabuğu şekerle 3 dakika, şeker sararıp nemlenene kadar ov.",
      "Bütün limonların suyunu sık, şekere ekle.",
      "Bir bardak suyla şekeri erit, nanenin yarısını kat ve 2 saat buzdolabında beklet.",
      "Süz, kalan soğuk suyla aç.",
      "Buz ve taze naneyle servis et."
    ],
    ipucu: "Kabuğun beyaz kısmı acıdır, rendeye fazla bastırma.",
    foto: { kisi: "Francesca Hotchin", lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license", sayfa: "https://unsplash.com/photos/lime-juice-on-drinking-glass-beside-sliced-limes-p5EiqkBYIEE" }
  }
];
