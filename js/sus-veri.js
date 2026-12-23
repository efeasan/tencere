/* ------------------------------------------------------------------
   SÜS FOTOĞRAFLARI
   Sininin çevresindeki malzemeler (js/sini.js) ve Hakkında sayfasındaki
   kaynak listesi bu bilgileri kullanır. Dosyalar img/sus/id.webp
------------------------------------------------------------------- */
const UNSPLASH = { lisans: "Unsplash Lisansı", lisansAdresi: "https://unsplash.com/license" };

const SUSLER = [
  { id: "domates", ad: "Domates", kisi: "Mockup Graphics", ...UNSPLASH,
    sayfa: "https://unsplash.com/photos/sliced-tomato-on-white-surface-sgmS2e95QO0", degisiklik: "Arka planı silindi." },
  { id: "yesil-biber", ad: "Yeşil biber", kisi: "Evan-Amos", lisans: "Kamu malı", lisansAdresi: "https://commons.wikimedia.org/wiki/Template:PD-self",
    sayfa: "https://commons.wikimedia.org/wiki/File:Green-Bell-Pepper.jpg", degisiklik: "Arka planı silindi." },
  { id: "limon", ad: "Limon", kisi: "Mockup Graphics", ...UNSPLASH,
    sayfa: "https://unsplash.com/photos/sliced-orange-fruit-on-white-background-G693X4i3F2I", degisiklik: "Arka planı silindi, iki yarımdan biri alındı." },
  { id: "maydanoz", ad: "Maydanoz", kisi: "Mockup Graphics", ...UNSPLASH,
    sayfa: "https://unsplash.com/photos/white-flower-with-green-leaves-x1ZZWyDU8sU", degisiklik: "Arka planı silindi." },
  { id: "sarimsak", ad: "Sarımsak", kisi: "Mockup Graphics", ...UNSPLASH,
    sayfa: "https://unsplash.com/photos/blue-and-white-butterfly-wings-PR79IfX9Hi8", degisiklik: "Arka planı silindi." },
  { id: "sogan", ad: "Soğan", kisi: "Mockup Graphics", ...UNSPLASH,
    sayfa: "https://unsplash.com/photos/red-apple-beside-white-egg-pleChDr5d4w", degisiklik: "Arka planı silindi, yalnızca bir yarım alındı." },
  { id: "pul-biber", ad: "Pul biber", kisi: "Carlett Badenhorst", ...UNSPLASH,
    sayfa: "https://unsplash.com/photos/a-pile-of-spices-next-to-a-red-chili-pepper-j401MN4U3pI", degisiklik: "Arka planı ve yanındaki kırmızı biberler silindi." },
  { id: "asma-yapragi", ad: "Asma yaprağı", kisi: "Olia Bondarenko", ...UNSPLASH,
    sayfa: "https://unsplash.com/photos/green-leaf-KjTPVhZIqcE", degisiklik: "Arka planı silindi." }
];
