/* ANA SAYFA: öne çıkanlar, kategoriler ve günün tarifi */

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

// Yılın kaçıncı günündeysek sıradaki tarifi seç: gün boyu aynı kalır, ertesi gün değişir
const bugun = new Date();
const yilinGunu = Math.round((new Date(bugun.getFullYear(), bugun.getMonth(), bugun.getDate()) - new Date(bugun.getFullYear(), 0, 1)) / 86400000);
// Yukarıda görünenler (öne çıkanlar ve sininin ilk tabağı) tekrar etmesin
const adaylar = TARIFLER.filter((t) => !t.oneCikan && t.id !== SINIDEKILER[0].id);
const gununTarifi = adaylar[yilinGunu % adaylar.length];

document.querySelector("#gunun-tarifi").innerHTML = `
  <img class="gunun-foto" src="img/orta/${gununTarifi.id}.jpg" alt="" width="1120" height="840" loading="lazy">
  <div class="gunun-yazi">
    <p class="gunun-giris">Bugün ne pişirsem diyorsan</p>
    <h2>${gununTarifi.ad}</h2>
    <p>${gununTarifi.ozet}</p>
    <a class="dugme" href="tarif.html?id=${gununTarifi.id}">Tarifi aç</a>
  </div>`;
