/* ------------------------------------------------------------------
   ARAMA EKRANI
   Üst menüdeki "Yemek ara" düğmesiyle her sayfada açılır.
   <dialog> kullanıldığı için Esc ile kapanır ve klavye odağı dışarı kaçmaz.
   Aramanın kendisi (tarifAra) js/ortak.js dosyasında.
------------------------------------------------------------------- */

const EN_COK_SONUC = 12;
const SIK_ARANANLAR = ["kıyma", "patlıcan", "tavuk", "mercimek", "yoğurt", "nohut", "ıspanak", "ceviz"];

document.body.insertAdjacentHTML("beforeend", `
  <dialog class="ara-ekran" id="ara-ekran" aria-labelledby="ara-baslik">
    <div class="ara-ust">
      <div class="kap">
        <div class="ara-bas">
          <h2 id="ara-baslik">Canın ne istiyor?</h2>
          <button class="ara-kapat" type="button">Kapat</button>
        </div>
        <form class="ara-form" action="tarifler.html" role="search">
          <label class="gizli" for="ara-kutu">Yemek ya da malzeme ara</label>
          <input id="ara-kutu" name="ara" type="search" placeholder="Yemek ya da malzeme yaz" autocomplete="off" enterkeyhint="search">
        </form>
        <div class="ara-sik" role="group" aria-label="Sık aranan malzemeler">
          ${SIK_ARANANLAR.map((ad) => `<button type="button">${ad}</button>`).join("")}
        </div>
      </div>
    </div>
    <div class="kap ara-govde">
      <p class="ara-durum" id="ara-durum" role="status"></p>
      <div class="ara-sonuclar" id="ara-sonuclar"></div>
      <a class="dugme" id="ara-hepsi" href="tarifler.html" hidden></a>
    </div>
  </dialog>`);

const araEkran = document.querySelector("#ara-ekran");
const araKutu = document.querySelector("#ara-kutu");
const araDurum = document.querySelector("#ara-durum");
const araSonuclar = document.querySelector("#ara-sonuclar");
const araHepsi = document.querySelector("#ara-hepsi");

function sonucHTML({ tarif, malzemeler }) {
  const bilgi = `${kategoriBul(tarif.kategori).tekil}, ${sureYaz(tarif.hazirlik + tarif.pisirme)}`;
  return `
    <a class="ara-sonuc" href="tarif.html?id=${tarif.id}">
      <img src="img/${tarif.id}.jpg" alt="" width="960" height="720" loading="lazy">
      <span>
        <strong>${tarif.ad}</strong>
        <span>${bilgi}</span>
        ${malzemeler.length ? `<span class="ara-malzeme">Malzemede: ${malzemeler.join(", ")}</span>` : ""}
      </span>
    </a>`;
}

function aramayiGoster() {
  const yazi = araKutu.value.trim();
  // Kutu boşken bugünün sofrası durur, ekran boş kalmaz
  const bulunan = yazi ? tarifAra(yazi) : gununSofrasi().map((tarif) => ({ tarif, malzemeler: [] }));

  if (!yazi) araDurum.textContent = "Karar veremediysen bugünün sofrası";
  else if (bulunan.length) araDurum.textContent = `${bulunan.length} tarif bulundu`;
  else araDurum.textContent = `"${yazi}" için tarif bulunamadı. Daha kısa yaz ya da yukarıdaki malzemelerden birini seç.`;

  araSonuclar.innerHTML = bulunan.slice(0, EN_COK_SONUC).map(sonucHTML).join("");
  araHepsi.hidden = bulunan.length <= EN_COK_SONUC;
  araHepsi.textContent = `${bulunan.length} tarifin hepsini gör`;
  araHepsi.href = `tarifler.html?ara=${encodeURIComponent(yazi)}`;
  araEkran.scrollTop = 0;
}

document.querySelector("#ara-ac").addEventListener("click", () => {
  aramayiGoster();
  araEkran.showModal();
  araKutu.focus();
  araKutu.select();
});
document.querySelector(".ara-kapat").addEventListener("click", () => araEkran.close());

araKutu.addEventListener("input", aramayiGoster);

document.querySelector(".ara-sik").addEventListener("click", (olay) => {
  if (!olay.target.matches("button")) return;
  araKutu.value = olay.target.textContent;
  aramayiGoster();
});

// Enter: Tarifler sayfasında bütün sonuçları açar. Kutu boşsa bir şey yapma
document.querySelector(".ara-form").addEventListener("submit", (olay) => {
  if (!araKutu.value.trim()) olay.preventDefault();
});

// Yukarı ve aşağı oklar kutu ile sonuçlar arasında gezdirir
araEkran.addEventListener("keydown", (olay) => {
  if (olay.key !== "ArrowDown" && olay.key !== "ArrowUp") return;
  const duraklar = [araKutu, ...araSonuclar.children];
  const simdiki = duraklar.indexOf(document.activeElement);
  if (simdiki === -1) return;
  olay.preventDefault();
  duraklar[Math.min(Math.max(simdiki + (olay.key === "ArrowDown" ? 1 : -1), 0), duraklar.length - 1)].focus();
});
