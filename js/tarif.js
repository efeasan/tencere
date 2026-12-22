/* Tarif detay sayfası. Hangi tarifin açılacağı adresten okunur: tarif.html?id=manti */

const id = new URLSearchParams(location.search).get("id");
const tarif = TARIFLER.find((t) => t.id === id);

if (tarif) {
  tarifiGoster();
} else {
  document.getElementById("bulunamadi").hidden = false;
}

function tarifiGoster() {
  const kategori = KATEGORILER.find((k) => k.id === tarif.kategori);

  document.title = tarif.ad + " tarifi | Tencere";
  document.getElementById("tarif").hidden = false;

  /* ---------- Başlık, fotoğraf ve bilgiler ---------- */

  const kategoriLinki = document.getElementById("kategori-linki");
  kategoriLinki.textContent = kategori.ad;
  kategoriLinki.href = "tarifler.html?kategori=" + kategori.id;

  document.getElementById("yol-ad").textContent = tarif.ad;
  document.getElementById("ad").textContent = tarif.ad;
  document.getElementById("ozet").textContent = tarif.ozet;
  document.getElementById("hazirlik").textContent = sureYaz(tarif.hazirlik);
  document.getElementById("pisirme").textContent = tarif.pisirme ? sureYaz(tarif.pisirme) : "Pişmiyor";
  document.getElementById("zorluk").textContent = tarif.zorluk;
  document.getElementById("yore").textContent = tarif.yore;
  document.getElementById("puf").textContent = tarif.puf;

  const foto = document.getElementById("foto");
  foto.src = "img/" + tarif.id + ".jpg";
  foto.alt = tarif.alt;

  const kaynak = FOTOGRAFLAR[tarif.id];
  document.getElementById("foto-kaynak").innerHTML =
    `Fotoğraf: <a href="${kaynak.sayfa}">${kaynak.kisi}</a>, ${kaynak.lisans}`;

  /* ---------- Favori ve yazdır ---------- */

  const favoriButonu = document.getElementById("favori");
  favoriButonu.dataset.favori = tarif.id; // tıklamayı ortak.js dinliyor
  favoriButonunuGuncelle(favoriButonu, favoriMi(tarif.id));

  document.getElementById("yazdir").addEventListener("click", () => window.print());

  /* ---------- Malzemeler ve porsiyon ---------- */

  const EN_AZ = 1;
  const EN_COK = 20;
  let kisi = tarif.kisi;

  const kisiYazisi = document.getElementById("kisi");
  const azalt = document.getElementById("azalt");
  const artir = document.getElementById("artir");
  const malzemeListesi = document.getElementById("malzemeler");

  malzemeListesi.innerHTML = tarif.malzemeler.map((malzeme) => `
    <li>
      <label>
        <input type="checkbox" class="isaret">
        <span><strong data-miktar="${malzeme.miktar || ""}"></strong> ${malzeme.birim || ""} ${malzeme.ad}</span>
      </label>
    </li>`).join("");

  function porsiyonuGuncelle() {
    kisiYazisi.textContent = kisi + " kişilik";
    azalt.disabled = kisi === EN_AZ;
    artir.disabled = kisi === EN_COK;

    // Yalnızca miktarlar değişir, alınmış malzemelerin işaretleri korunur.
    malzemeListesi.querySelectorAll("[data-miktar]").forEach((alan) => {
      const miktar = Number(alan.dataset.miktar);
      alan.textContent = miktar ? miktarYaz(miktar * kisi / tarif.kisi) : "";
    });
  }

  azalt.addEventListener("click", () => { kisi--; porsiyonuGuncelle(); });
  artir.addEventListener("click", () => { kisi++; porsiyonuGuncelle(); });
  porsiyonuGuncelle();

  /* ---------- Yapılış adımları ---------- */

  const adimListesi = document.getElementById("adimlar");
  const ilerlemeCubugu = document.getElementById("ilerleme-cubugu");
  const ilerlemeYazisi = document.getElementById("ilerleme-yazisi");

  adimListesi.innerHTML = tarif.adimlar.map((adim) => `
    <li>
      <label>
        <input type="checkbox" class="isaret">
        <span>${adim}</span>
      </label>
    </li>`).join("");

  function ilerlemeyiGuncelle() {
    const toplam = tarif.adimlar.length;
    const biten = adimListesi.querySelectorAll("input:checked").length;
    const yuzde = Math.round((biten / toplam) * 100);

    ilerlemeCubugu.style.width = yuzde + "%";
    ilerlemeCubugu.parentElement.setAttribute("aria-valuenow", yuzde);
    ilerlemeYazisi.textContent = biten === toplam
      ? "Bütün adımlar bitti. Afiyet olsun!"
      : biten + " / " + toplam + " adım tamamlandı";
  }

  adimListesi.addEventListener("change", ilerlemeyiGuncelle);
  ilerlemeyiGuncelle();

  /* ---------- Benzer tarifler ---------- */

  // Önce aynı kategoridekiler, yetmezse diğerleri. sort() eşit olanların sırasını bozmaz.
  document.getElementById("benzerler").innerHTML = TARIFLER
    .filter((t) => t.id !== tarif.id)
    .sort((a, b) => (b.kategori === tarif.kategori) - (a.kategori === tarif.kategori))
    .slice(0, 3)
    .map(kartOlustur)
    .join("");
}

// 0.5 -> "½", 1.25 -> "1¼", 375 -> "375"
function miktarYaz(sayi) {
  if (sayi >= 20) return String(Math.round(sayi / 5) * 5); // gramları 5'e yuvarla

  const ceyrek = Math.max(1, Math.round(sayi * 4)); // en yakın çeyreğe yuvarla
  const tam = Math.floor(ceyrek / 4);
  const kesir = ["", "¼", "½", "¾"][ceyrek % 4];
  return (tam || "") + kesir;
}
