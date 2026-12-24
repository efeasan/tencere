const liste = document.querySelector("#liste");
const arama = document.querySelector("#arama");
const filtreler = document.querySelector("#filtreler");
const sonuc = document.querySelector("#sonuc");
const bos = document.querySelector("#bos");

const adres = new URLSearchParams(location.search);
let secilenKategori = kategoriBul(adres.get("kategori")) ? adres.get("kategori") : "hepsi";
arama.value = adres.get("ara") || "";

liste.innerHTML = TARIFLER.map(kartHTML).join("");
const kartlar = [...liste.children];

filtreler.innerHTML =
  '<button class="filtre" type="button" data-kategori="hepsi">Hepsi</button>' +
  KATEGORILER.map((k) => `<button class="filtre altlik-${k.id}" type="button" data-kategori="${k.id}">${k.ad}</button>`).join("");

function filtrele() {
  const uyanlar = tarifAra(arama.value)
    .filter(({ tarif }) => secilenKategori === "hepsi" || tarif.kategori === secilenKategori)
    .map(({ tarif }) => tarif.id);
  kartlar.forEach((kart) => { kart.hidden = !uyanlar.includes(kart.dataset.id); });
  sonuc.textContent = uyanlar.length ? `${uyanlar.length} tarif` : "";
  bos.hidden = uyanlar.length > 0;
}

function dugmeleriBoya() {
  filtreler.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.kategori === secilenKategori));
}

function yenile() {
  dugmeleriBoya();
  filtrele();
  const yeni = new URLSearchParams();
  if (secilenKategori !== "hepsi") yeni.set("kategori", secilenKategori);
  if (arama.value.trim()) yeni.set("ara", arama.value.trim());
  try {
    history.replaceState(null, "", yeni.size ? `?${yeni}` : location.pathname);
  } catch {}
}

filtreler.addEventListener("click", (olay) => {
  const dugme = olay.target.closest("button");
  if (!dugme) return;
  secilenKategori = dugme.dataset.kategori;
  yenile();
});

let bekleme;
arama.addEventListener("input", () => {
  clearTimeout(bekleme);
  bekleme = setTimeout(yenile, 180);
});

document.querySelector("#temizle").addEventListener("click", () => {
  arama.value = "";
  secilenKategori = "hepsi";
  yenile();
  arama.focus();
});

dugmeleriBoya();
filtreler.scrollLeft = filtreler.querySelector("[aria-pressed=true]").offsetLeft - filtreler.offsetLeft - 20;
filtrele();
