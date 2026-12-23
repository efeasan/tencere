/* ------------------------------------------------------------------
   DÖNEN SİNİ (yalnızca ana sayfada)
   Tabaklar sininin kenarına eşit açılarla dizilir. "konum" sininin ne
   kadar döndüğünü tabak sayısıyla tutar: 0 = ilk tabak seçili,
   1 = ikinci tabak, 1.5 = ikinci ile üçüncünün tam ortası.
   Sinideki yedi yemek her gün değişir. Hangileri olacağını ve zemin
   renklerini js/ortak.js içindeki EV_YEMEKLERI listesi belirler.
------------------------------------------------------------------- */
// acik: zemin açık renkse üstündeki yazı ve düğmeler koyulaşır
const ZEMINLER = {
  domates: { renk: "#B92D1A" },
  kahve:   { renk: "#8F4E1F" },
  zeytin:  { renk: "#5E6B25" },
  yesil:   { renk: "#35683A" },
  mor:     { renk: "#6E2A4A" },
  safran:  { renk: "#F8C944", acik: true },
  turuncu: { renk: "#EA8636", acik: true }
};

// Yazının üstündeki "Bugünün çorbası" satırı
const GUNUN = {
  ana: "ana yemeği", corba: "çorbası", sebze: "sebze yemeği", kahvalti: "kahvaltısı",
  yan: "yan yemeği", hamur: "hamur işi", tatli: "tatlısı"
};

// Sininin çevresindeki süsler: yemeğin malzemelerinde hangileri geçiyorsa onlar, en çok 5 tane.
// Sırayla şu yerlere konur (css/style.css, .sus--...). Telefonda yalnızca ilk ikisi görünür.
const SUSLER = [
  ["domates", /domates(?! salçası)/], ["yesil-biber", /yeşil biber/], ["limon", /limon/], ["sogan", /(kuru|kırmızı) soğan/],
  ["maydanoz", /maydanoz/], ["sarimsak", /sarımsak/], ["pul-biber", /pul biber/]
];
const SUS_YERLERI = [["sag-kenar", -12], ["sol-alt", 24], ["sag-ust", 10], ["sol-kenar", 14], ["sol-ust", 0]]; // [yer, eğim]

function suslerHTML(tarif) {
  const malzemeler = tarif.malzemeler.map((m) => m.ad.toLocaleLowerCase("tr"));
  return SUSLER.filter(([, desen]) => malzemeler.some((ad) => desen.test(ad))).slice(0, SUS_YERLERI.length).map(([ad], i) => {
    const [yer, egim] = SUS_YERLERI[i];
    return `<img class="sus sus--${yer}" src="img/sus/${ad}.webp" alt="" width="720" height="720" draggable="false" data-egim="${egim}">`;
  }).join("");
}

const SINIDEKILER = gununSinisi(); // [{ grup, tarif, renk }, ...]

const ADET = SINIDEKILER.length;
const ADIM = 360 / ADET;       // İki tabak arasındaki açı
const UZAKLIK = 36;            // Tabağın sini ortasına uzaklığı (sini eninin yüzdesi)
const TABAK_ENI = 22.5;        // Tabağın eni (sini eninin yüzdesi, CSS'teki .sini-tabak ile aynı)
const BUYUME = 0.6;            // Seçilen tabak bu oranda büyür
const DESEN_PAYI = 0.12;       // Zemindeki desen sininin dönüşünün bu kadarını yapar

const sini = document.querySelector("#sini");
const tepsi = sini.querySelector(".sini-tepsi");
const desen = document.querySelector("#giris-desen");
const bilgi = document.querySelector("#sini-bilgi");
const durumYazisi = document.querySelector("#sini-durum");
const darEkran = matchMedia("(max-width: 860px)");

const donus = { konum: 0 };    // GSAP bu sayıyı yumuşakça değiştirir
let hedef = 0;                 // Sininin duracağı tabak. Sınırsız artar, tur atınca başa dönmez

/* ---------- İçeriği yaz ---------- */
document.querySelector("#sini-tabaklar").innerHTML = SINIDEKILER.map(({ tarif: t }) => `
    <a class="tabak sini-tabak" href="tarif.html?id=${t.id}" aria-label="${t.ad} tarifi" draggable="false" style="--odak:${t.odak};--yakin:${t.yakin}">
      <span class="tabak-ic"><img src="img/${t.id}.jpg" alt="" width="960" height="720" draggable="false"></span>
    </a>`).join("");

// Bütün yazılar aynı yerde üst üste durur, yalnızca seçilen görünür.
// Böylece alan en uzun yazıya göre açılır ve sayfa hiç zıplamaz.
bilgi.innerHTML = SINIDEKILER.map(({ grup, tarif: t }) => `
    <div class="sini-yazi">
      <p class="sini-gun">Bugünün ${GUNUN[grup]}</p>
      <h2>${t.ad}</h2>
      <p>${t.ozet}</p>
      <p class="sini-sure">${sureYaz(t.hazirlik + t.pisirme)}, ${t.zorluk.toLocaleLowerCase("tr")}</p>
      <a class="dugme" href="tarif.html?id=${t.id}">Tarife git</a>
    </div>`).join("");

// Her yemeğin malzemeleri ayrı bir katmandadır, yalnızca seçilen yemeğinki görünür
document.querySelector("#sini-suslar").innerHTML = SINIDEKILER.map(({ tarif }) =>
  `<div class="sus-katman">${suslerHTML(tarif)}</div>`).join("");

const katmanlar = [...sini.querySelectorAll(".sus-katman")];
const tabaklar = [...sini.querySelectorAll(".sini-tabak")];
const yazilar = [...bilgi.children];

/* ---------- Çizim ---------- */
// Eksi sayılarda da 0 ile ADET - 1 arasında sonuç verir
const sira = (n) => ((n % ADET) + ADET) % ADET;
// Seçilen tabağın durduğu yer: geniş ekranda solda (yazının yanı), dar ekranda altta (yazının üstü)
const secimAcisi = () => (darEkran.matches ? 90 : 180);

// Malzemeler siniyle aynı yöne hafifçe kayıp döner. Sini durunca onlar da durur.
function suslariCiz() {
  katmanlar.forEach((katman, i) => {
    const uzak = sira(i - donus.konum + ADET / 2) - ADET / 2;
    const gorunurluk = Math.min(1, Math.max(0, 1.5 - 2 * Math.abs(uzak)));
    katman.style.opacity = gorunurluk;
    katman.style.visibility = gorunurluk ? "visible" : "hidden";
    if (!gorunurluk) return;
    for (const sus of katman.children) {
      // Sini ortasına göre sağdakiler aşağı, soldakiler yukarı kayar (saat yönü)
      const yon = sus.className.includes("--sag") ? 1 : -1;
      sus.style.transform = `translateY(${-uzak * yon * 70}px) rotate(${sus.dataset.egim - uzak * 26}deg)`;
    }
  });
}

function ciz() {
  suslariCiz();
  tepsi.style.transform = `rotate(${donus.konum * ADIM}deg)`;
  desen.style.transform = `translate(-50%, -50%) rotate(${donus.konum * ADIM * DESEN_PAYI}deg)`;

  tabaklar.forEach((tabak, i) => {
    // Seçim noktasına kaç tabak uzakta? (-ADET/2 ile ADET/2 arası)
    const uzak = sira(i - donus.konum + ADET / 2) - ADET / 2;
    const aci = (secimAcisi() - uzak * ADIM) * Math.PI / 180;
    const boy = 1 + BUYUME * Math.max(0, 1 - Math.abs(uzak)); // Yaklaştıkça büyür
    // Tabak döndürülmez, yalnızca yeri değişir: fotoğraf hep dik kalır
    const x = Math.cos(aci) * UZAKLIK / TABAK_ENI * 100;
    const y = Math.sin(aci) * UZAKLIK / TABAK_ENI * 100;
    tabak.style.transform = `translate(${x}%, ${y}%) scale(${boy})`;
    tabak.style.zIndex = boy > 1 ? 1 : 0;
  });
}

/* ---------- Seçim ---------- */
function sec(yeniHedef) {
  hedef = yeniHedef;
  const secili = sira(hedef);
  tabaklar.forEach((tabak, i) => { tabak.tabIndex = i === secili ? 0 : -1; });
  yazilar.forEach((yazi, i) => yazi.classList.toggle("secili", i === secili));
  const zemin = ZEMINLER[SINIDEKILER[secili].renk];
  document.body.style.setProperty("--zemin", zemin.renk);
  document.body.classList.toggle("zemin-acik", !!zemin.acik);
}

// Siniyi istenen tabağa götürür
function git(yeniHedef, sure = 0.7) {
  sec(yeniHedef);
  durumYazisi.textContent = `${SINIDEKILER[sira(hedef)].tarif.ad} seçildi`; // Ekran okuyucu için
  if (HAREKET) {
    gsap.to(donus, { konum: hedef, duration: sure, ease: "power3.out", overwrite: true, onUpdate: ciz });
  } else {
    donus.konum = hedef; // Hareketi azalt ayarı açıksa kaymadan doğrudan değişir
    ciz();
  }
}

/* ---------- Düğmeler, ok tuşları ve tabağa tıklama ---------- */
document.querySelector("#sini-geri").addEventListener("click", () => git(hedef - 1));
document.querySelector("#sini-ileri").addEventListener("click", () => git(hedef + 1));

document.addEventListener("keydown", (olay) => {
  const yon = { ArrowRight: 1, ArrowLeft: -1 }[olay.key];
  if (olay.target.closest("#giris-ara, dialog")) return; // Arama kutusunda oklar imleci oynatır
  const yer = sini.getBoundingClientRect();
  const ekranda = yer.bottom > 0 && yer.top < innerHeight;
  if (!yon || !ekranda || olay.altKey || olay.ctrlKey || olay.metaKey || olay.shiftKey) return;
  olay.preventDefault();
  git(hedef + yon);
  // Klavye bir tabağın üzerindeyse yeni seçilen tabağa geçsin
  if (tabaklar.includes(document.activeElement)) tabaklar[sira(hedef)].focus({ preventScroll: true });
});

tabaklar.forEach((tabak, i) => tabak.addEventListener("click", (olay) => {
  if (i === sira(hedef)) return;           // Seçili tabak tarifi açar
  olay.preventDefault();                   // Diğerleri kısa yoldan öne gelir
  const fark = sira(i - hedef);
  git(hedef + (fark > ADET / 2 ? fark - ADET : fark));
}));

/* ---------- Sürükleme ---------- */
let tutus = null; // Sürükleme sırasında: son nokta, gidilen yol ve son hareketler

sini.addEventListener("pointerdown", (olay) => {
  if (!olay.isPrimary || olay.button !== 0 || olay.target.closest("button")) return;
  if (HAREKET) gsap.killTweensOf(donus);
  tutus = { x: olay.clientX, y: olay.clientY, yol: 0, konum: donus.konum, izler: [] };
});

sini.addEventListener("pointermove", (olay) => {
  if (!tutus || !olay.isPrimary) return;
  const dx = olay.clientX - tutus.x;
  const dy = olay.clientY - tutus.y;
  tutus.x = olay.clientX;
  tutus.y = olay.clientY;
  tutus.yol += Math.hypot(dx, dy);
  if (tutus.yol < 6) return;               // Küçük titremeler tıklama sayılır
  if (!sini.hasPointerCapture(olay.pointerId)) sini.setPointerCapture(olay.pointerId);
  sini.classList.add("surukleniyor");

  // Parmağın sini ortasına göre yeri. Ortaya çok yakınsa seçili tabaktan tutulmuş sayılır
  const yer = sini.getBoundingClientRect();
  let kolX = olay.clientX - (yer.left + yer.width / 2);
  let kolY = olay.clientY - (yer.top + yer.height / 2);
  if (Math.hypot(kolX, kolY) < yer.width * 0.18) {
    const aci = secimAcisi() * Math.PI / 180;
    kolX = Math.cos(aci) * yer.width * UZAKLIK / 100;
    kolY = Math.sin(aci) * yer.width * UZAKLIK / 100;
  }
  // Hareketin dönüş yönündeki payı → açı → tabak sayısı
  const donen = (kolX * dy - kolY * dx) / (kolX ** 2 + kolY ** 2) * 180 / Math.PI;
  tutus.konum += donen / ADIM;
  tutus.izler.push({ an: olay.timeStamp, konum: tutus.konum });

  donus.konum = HAREKET ? tutus.konum : Math.round(tutus.konum);
  ciz();
  if (Math.round(tutus.konum) !== hedef) sec(Math.round(tutus.konum));
});

function birak(olay) {
  if (!tutus || !olay.isPrimary) return;
  const { yol, konum, izler } = tutus;
  tutus = null;
  sini.classList.remove("surukleniyor");
  if (yol < 6) return git(hedef);          // Sürüklenmedi, tıklandı

  // Son 0,1 saniyedeki hız (saniyede kaç tabak)
  const sonlar = izler.filter((iz) => olay.timeStamp - iz.an < 100);
  const gecen = sonlar.length > 1 ? sonlar.at(-1).an - sonlar[0].an : 0;
  const hiz = gecen ? (sonlar.at(-1).konum - sonlar[0].konum) / gecen * 1000 : 0;

  // Hızla biraz daha döner, en yakın tabakta durur. Süre, bırakma hızından
  // yumuşakça sıfıra inecek kadar seçilir (power3.out başta yolun 4 katı hızdadır)
  const durak = Math.round(konum + hiz * 0.3);
  const sure = hiz ? 4 * Math.abs(durak - konum) / Math.abs(hiz) : 0;
  git(durak, Math.min(1.6, Math.max(0.45, sure)));
}
sini.addEventListener("pointerup", birak);
sini.addEventListener("pointercancel", birak);

darEkran.addEventListener("change", ciz);
sec(0);
ciz();
// Günün ilk rengi çizildikten sonra renkler yumuşak değişmeye başlar
requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("gecisli")));
