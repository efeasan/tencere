/* Tarifler sayfası: arama, kategori, süre, favori filtresi ve sıralama */

const aramaKutusu = document.getElementById("arama");
const sureSecimi = document.getElementById("sure");
const siralamaSecimi = document.getElementById("siralama");
const favoriFiltresi = document.getElementById("favori-filtresi");
const kategoriButonlari = document.getElementById("kategori-butonlari");
const liste = document.getElementById("tarif-listesi");
const sonucSayisi = document.getElementById("sonuc-sayisi");
const bosSonuc = document.getElementById("bos-sonuc");

let seciliKategori = "hepsi";

/* ---------- Kategori butonları ---------- */

kategoriButonlari.innerHTML = [{ id: "hepsi", ad: "Hepsi" }, ...KATEGORILER]
  .map((k) => `<button type="button" class="secim" data-kategori="${k.id}">${k.ad}</button>`)
  .join("");

function kategoriSec(id) {
  seciliKategori = id;
  kategoriButonlari.querySelectorAll("button").forEach((buton) => {
    buton.setAttribute("aria-pressed", buton.dataset.kategori === id);
  });
}

/* ---------- Adres çubuğu ---------- */

// tarifler.html?kategori=tatli&ara=sut gibi bir adresle gelindiyse filtreleri doldurur.
function adrestenOku() {
  const adres = new URLSearchParams(location.search);
  const kategori = adres.get("kategori");

  kategoriSec(KATEGORILER.some((k) => k.id === kategori) ? kategori : "hepsi");
  aramaKutusu.value = adres.get("ara") || "";
  favoriFiltresi.setAttribute("aria-pressed", adres.get("favori") === "1");
}

// Filtreleri adrese yazar; böylece sayfa yenilenince veya geri gelince kaybolmaz.
function adreseYaz() {
  const adres = new URLSearchParams();
  if (seciliKategori !== "hepsi") adres.set("kategori", seciliKategori);
  if (aramaKutusu.value.trim()) adres.set("ara", aramaKutusu.value.trim());
  if (sadeceFavoriler()) adres.set("favori", "1");

  const sorgu = adres.toString();
  history.replaceState(null, "", sorgu ? "?" + sorgu : location.pathname);
}

/* ---------- Filtreleme ---------- */

function sadeceFavoriler() {
  return favoriFiltresi.getAttribute("aria-pressed") === "true";
}

// Aranan kelime tarifin adında veya malzemelerinde geçiyor mu?
function aramayaUyuyor(tarif, aranan) {
  const metin = tarif.ad + " " + tarif.malzemeler.map((m) => m.ad).join(" ");
  return sadelestir(metin).includes(aranan);
}

function listeyiGoster() {
  const aranan = sadelestir(aramaKutusu.value.trim());
  const enFazlaSure = Number(sureSecimi.value); // "Fark etmez" seçeneği 0'dır

  const sonuclar = TARIFLER.filter((tarif) =>
    (seciliKategori === "hepsi" || tarif.kategori === seciliKategori) &&
    (enFazlaSure === 0 || toplamSure(tarif) <= enFazlaSure) &&
    (!sadeceFavoriler() || favoriMi(tarif.id)) &&
    aramayaUyuyor(tarif, aranan)
  );

  if (siralamaSecimi.value === "sure") {
    sonuclar.sort((a, b) => toplamSure(a) - toplamSure(b));
  } else {
    sonuclar.sort((a, b) => a.ad.localeCompare(b.ad, "tr"));
  }

  liste.innerHTML = sonuclar.map(kartOlustur).join("");
  sonucSayisi.textContent = sonuclar.length + " tarif gösteriliyor";
  liste.hidden = sonuclar.length === 0;
  bosSonuc.hidden = sonuclar.length > 0;
  adreseYaz();
}

/* ---------- Olaylar ---------- */

aramaKutusu.addEventListener("input", listeyiGoster);
sureSecimi.addEventListener("change", listeyiGoster);
siralamaSecimi.addEventListener("change", listeyiGoster);

kategoriButonlari.addEventListener("click", (olay) => {
  const buton = olay.target.closest("[data-kategori]");
  if (!buton) return;
  kategoriSec(buton.dataset.kategori);
  listeyiGoster();
});

favoriFiltresi.addEventListener("click", () => {
  favoriFiltresi.setAttribute("aria-pressed", !sadeceFavoriler());
  listeyiGoster();
});

document.getElementById("filtre-formu").addEventListener("submit", (olay) => olay.preventDefault());

document.getElementById("temizle").addEventListener("click", () => {
  aramaKutusu.value = "";
  sureSecimi.value = "0";
  favoriFiltresi.setAttribute("aria-pressed", "false");
  kategoriSec("hepsi");
  listeyiGoster();
  aramaKutusu.focus();
});

// Favoriler açıkken bir kalp kaldırılırsa kart listeden de düşsün.
document.addEventListener("favori-degisti", () => {
  if (sadeceFavoriler()) listeyiGoster();
});

adrestenOku();
listeyiGoster();
