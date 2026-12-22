/* ANA SAYFA: öne çıkanlar, kategoriler ve günün tarifi */

document.querySelector("#one-cikanlar").innerHTML =
  TARIFLER.filter((t) => t.oneCikan).map(kartHTML).join("");

document.querySelector("#kategoriler").innerHTML = KATEGORILER.map((k) => `
  <a class="kategori altlik-${k.id}" href="tarifler.html?kategori=${k.id}">
    <span class="kategori-ic">
      ${tabakHTML(tarifBul(k.tarif))}
      <span class="kategori-ad">${k.ad}</span>
    </span>
  </a>`).join("");

// Yılın kaçıncı günündeysek sıradaki tarifi seç: gün boyu aynı kalır, ertesi gün değişir
const bugun = new Date();
const yilinGunu = Math.round((new Date(bugun.getFullYear(), bugun.getMonth(), bugun.getDate()) - new Date(bugun.getFullYear(), 0, 1)) / 86400000);
const adaylar = TARIFLER.filter((t) => !t.oneCikan); // Yukarıda görünenler tekrar etmesin
const gununTarifi = adaylar[yilinGunu % adaylar.length];

document.querySelector("#gunun-tarifi").innerHTML = `
  ${tabakHTML(gununTarifi)}
  <div class="gunun-yazi">
    <p class="gunun-giris">Bugün ne pişirsem diyorsan</p>
    <h2>${gununTarifi.ad}</h2>
    <p>${gununTarifi.ozet}</p>
    <a class="dugme" href="tarif.html?id=${gununTarifi.id}">Tarifi aç</a>
  </div>`;

girisiOynat();
kaydirincaBelir("#one-cikanlar .kart, .kategori, .gunun .tabak");
