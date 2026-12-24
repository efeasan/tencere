/* ANA SAYFA: girişteki fotoğraflar, öne çıkanlar, kategoriler ve günün sofrası */

/* ---------- Girişteki rastgele yemekler ---------- */
const VITRIN_ADEDI = 6;

// Her açılışta farklı yemekler gelir. Hemen altta duran öne çıkanlar burada tekrarlanmaz
function rastgeleTarifler(adet) {
  const kalan = TARIFLER.filter((t) => !t.oneCikan);
  return Array.from({ length: adet }, () => kalan.splice(Math.floor(Math.random() * kalan.length), 1)[0]);
}

document.querySelector("#vitrin").innerHTML = rastgeleTarifler(VITRIN_ADEDI).map((t) => `
  <a class="vitrin-yemek" href="tarif.html?id=${t.id}">
    <img src="img/orta/${t.id}.jpg" alt="" width="1120" height="840" style="object-position:${t.odak}">
    <span>${t.ad}</span>
  </a>`).join("");


document.querySelector("#tarif-sayisi").textContent = TARIFLER.length;
document.querySelector("#one-cikanlar").innerHTML =
  TARIFLER.filter((t) => t.oneCikan).slice(0, 5).map(kartHTML).join("");

const kategoriHTML = (k) => `
  <a class="kategori" href="tarifler.html?kategori=${k.id}">
    <img src="img/orta/${k.tarif}.jpg" alt="" width="1120" height="840" loading="lazy">
    <span class="kategori-ad">${k.ad}</span>
  </a>`;
document.querySelector("#kategoriler").innerHTML = KATEGORILER.map(kategoriHTML).join("");

/* ---------- Günün sofrası ---------- */
const gununSofraAlani = document.querySelector("#gunun-sofra");
let sofra = gununSofrasi();

function sofrayiYaz() {
  // İlk sırada büyük fotoğrafıyla ana yemek, yanında ötekiler
  const [corba, ana, yan, tatli] = sofra;
  gununSofraAlani.innerHTML = [ana, corba, yan, tatli].map((t) => `
    <a class="ogun" href="tarif.html?id=${t.id}">
      <span class="ogun-foto"><img src="img/orta/${t.id}.jpg" alt="" width="1120" height="840" loading="lazy"></span>
      <div class="ogun-yazi">
        <p>${kategoriBul(t.kategori).tekil}</p>
        <h3>${t.ad}</h3>
        <p class="ogun-ozet">${t.ozet}</p>
        <p>${sureYaz(t.hazirlik + t.pisirme)}, ${t.zorluk.toLocaleLowerCase("tr")}</p>
      </div>
    </a>`).join("");
}

document.querySelector("#gunun-tarih").textContent =
  new Date().toLocaleDateString("tr", { day: "numeric", month: "long", weekday: "long" });
sofrayiYaz();

// Sayfa açık kaldıysa ertesi gün dönüldüğünde yeni günün yemekleri gelsin
const acilisGunu = gunNo();
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && gunNo() !== acilisGunu) location.reload();
});

// Beğenmeyene rastgele yeni bir sofra: her yemek öncekinden farklı olur
document.querySelector("#baska-sofra").addEventListener("click", () => {
  sofra = sofra.map((eski, i) => {
    const adaylar = SOFRA_DUZENI[i].flatMap(evYemekleri).filter((t) => t !== eski);
    return adaylar[Math.floor(Math.random() * adaylar.length)];
  });
  sofrayiYaz();
  document.querySelector("#gunun-durum").textContent = `Yeni öneri: ${sofra.map((t) => t.ad).join(", ")}`;
  if (HAREKET) gsap.from(".ogun", { y: 18, duration: 0.45, stagger: 0.05, ease: "power2.out", clearProps: "transform" });
});

/* ---------- Girişteki arama kutusu ---------- */
const GIRIS_SONUC = 4;         // Kutunun altında en çok bu kadar tarif görünür
const girisAra = document.querySelector("#giris-ara");
const girisKutu = document.querySelector("#giris-kutu");
const girisSonuc = document.querySelector("#giris-sonuc");
const girisListe = girisSonuc.querySelector(".ara-sonuclar");
const girisSik = girisAra.querySelector(".ara-sik");

girisSik.innerHTML = SIK_ARANANLAR.slice(0, 4).map((ad) => `<button type="button">${ad}</button>`).join("");

function girisAramasi() {
  const yazi = girisKutu.value.trim();
  girisSonuc.hidden = !yazi;
  if (yazi) sonuclariYaz(yazi, GIRIS_SONUC, {
    durum: girisSonuc.querySelector(".ara-durum"),
    sonuclar: girisListe,
    hepsi: girisSonuc.querySelector(".dugme")
  });
}

girisKutu.addEventListener("input", girisAramasi);
girisKutu.addEventListener("focus", girisAramasi); // Kapanan sonuçlar kutuya dönünce yine açılır
girisSik.addEventListener("click", (olay) => {
  if (!olay.target.matches("button")) return;
  girisKutu.value = olay.target.textContent;
  girisAramasi();
});
girisAra.querySelector("form").addEventListener("submit", (olay) => {
  if (girisKutu.value.trim()) return;
  olay.preventDefault();
  girisKutu.focus();
});
oklarlaGez(girisAra, girisKutu, girisListe);

// Esc, dışarıya tıklama ya da klavyeyle dışarı çıkma sonuçları kapatır
girisAra.addEventListener("keydown", (olay) => {
  if (olay.key !== "Escape" || girisSonuc.hidden) return;
  olay.preventDefault();       // Yazılan silinmesin, yalnızca sonuçlar kapansın
  girisKutu.focus();
  girisSonuc.hidden = true;
});
for (const tur of ["pointerdown", "focusin"]) {
  document.addEventListener(tur, (olay) => {
    if (!girisAra.contains(olay.target)) girisSonuc.hidden = true;
  });
}
