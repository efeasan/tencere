/* ANA SAYFA: öne çıkanlar, kategoriler ve günün sofrası */

document.querySelector("#one-cikanlar").innerHTML =
  TARIFLER.filter((t) => t.oneCikan).map(kartHTML).join("");

const kategoriHTML = (k) => `
  <a class="kategori kategori--${k.id}" href="tarifler.html?kategori=${k.id}">
    <img src="img/orta/${k.tarif}.jpg" alt="" width="1120" height="840" loading="lazy">
    <span class="kategori-ad">${k.ad}</span>
  </a>`;
// İki sıra: üzerine gelinen alan yalnızca kendi sırasındakileri daraltır
document.querySelector("#kategoriler").innerHTML = [KATEGORILER.slice(0, 5), KATEGORILER.slice(5)]
  .map((sira) => `<div class="kategori-sira">${sira.map(kategoriHTML).join("")}</div>`).join("");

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

// Beğenmeyene rastgele yeni bir sofra: her yemek öncekinden farklı olur
document.querySelector("#baska-sofra").addEventListener("click", () => {
  sofra = sofra.map((eski, i) => {
    const adaylar = SOFRA_DUZENI[i].flatMap(sofraAdaylari).filter((t) => t !== eski);
    return adaylar[Math.floor(Math.random() * adaylar.length)];
  });
  sofrayiYaz();
  document.querySelector("#gunun-durum").textContent = `Yeni öneri: ${sofra.map((t) => t.ad).join(", ")}`;
  if (HAREKET) gsap.from(".ogun", { y: 18, duration: 0.45, stagger: 0.05, ease: "power2.out", clearProps: "transform" });
});
