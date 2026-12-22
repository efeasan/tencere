/* TARİFLER SAYFASI: arama ve kategori filtresi */

const liste = document.querySelector("#liste");
const arama = document.querySelector("#arama");
const filtreler = document.querySelector("#filtreler");
const sonuc = document.querySelector("#sonuc");
const bos = document.querySelector("#bos");

// Adresteki bilgiyi oku. Örnek: tarifler.html?kategori=tatli&ara=ceviz
const adres = new URLSearchParams(location.search);
let secilenKategori = kategoriBul(adres.get("kategori")) ? adres.get("kategori") : "hepsi";
arama.value = adres.get("ara") || "";

liste.innerHTML = TARIFLER.map((t) => satirHTML(t)).join("");
const satirlar = [...liste.children];

filtreler.innerHTML =
  '<button class="filtre" type="button" data-kategori="hepsi">Hepsi</button>' +
  KATEGORILER.map((k) => `<button class="filtre" type="button" data-kategori="${k.id}">${k.ad}</button>`).join("");

// "Köfte" ile "kofte" aynı sayılsın diye Türkçe harfleri sadeleştir
function sadelestir(yazi) {
  return yazi.toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

function uyuyorMu(tarif) {
  const kategoriUygun = secilenKategori === "hepsi" || tarif.kategori === secilenKategori;
  const metin = sadelestir(tarif.ad + " " + tarif.malzemeler.map((m) => m.ad).join(" "));
  const kelimeler = sadelestir(arama.value).split(/\s+/);
  return kategoriUygun && kelimeler.every((k) => metin.includes(k));
}

function filtrele() {
  const uyanlar = TARIFLER.filter(uyuyorMu).map((t) => t.id);
  satirlar.forEach((satir) => { satir.hidden = !uyanlar.includes(satir.dataset.id); });
  sonuc.textContent = uyanlar.length ? `${uyanlar.length} tarif` : "";
  liste.hidden = uyanlar.length === 0;
  bos.hidden = uyanlar.length > 0;
}

// Seçili kategoriyi kırmızı göster
function dugmeleriBoya() {
  filtreler.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.kategori === secilenKategori));
}

function yenile() {
  dugmeleriBoya();
  filtrele();
  // Seçimi adrese yaz: tarife girip geri dönünce filtre korunur
  const yeni = new URLSearchParams();
  if (secilenKategori !== "hepsi") yeni.set("kategori", secilenKategori);
  if (arama.value.trim()) yeni.set("ara", arama.value.trim());
  try {
    history.replaceState(null, "", yeni.size ? `?${yeni}` : location.pathname);
  } catch { /* Bazı tarayıcılar dosyadan açınca izin vermez, sorun değil */ }
}

filtreler.addEventListener("click", (olay) => {
  const dugme = olay.target.closest("button");
  if (!dugme) return;
  secilenKategori = dugme.dataset.kategori;
  yenile();
});

arama.addEventListener("input", yenile);

document.querySelector("#temizle").addEventListener("click", () => {
  arama.value = "";
  secilenKategori = "hepsi";
  yenile();
  arama.focus();
});

dugmeleriBoya();
filtrele();
