/* Ana sayfa: kategoriler, günün önerisi, "elimde ne var" ve öne çıkan tarifler */

/* ---------- Kategoriler ---------- */

document.getElementById("kategoriler").innerHTML = KATEGORILER.map((kategori) => {
  const adet = TARIFLER.filter((tarif) => tarif.kategori === kategori.id).length;
  return `
    <a class="kategori" href="tarifler.html?kategori=${kategori.id}">
      ${kategori.ad}
      <span>${adet} tarif</span>
    </a>`;
}).join("");

/* ---------- Öne çıkan tarifler ---------- */

const ONE_CIKANLAR = ["karniyarik", "manti", "lahmacun", "ezogelin", "yaprak-sarma", "baklava"];

document.getElementById("one-cikanlar").innerHTML = ONE_CIKANLAR
  .map((id) => TARIFLER.find((tarif) => tarif.id === id))
  .map(kartOlustur)
  .join("");

/* ---------- Günün önerisi ---------- */

const oneriFoto = document.getElementById("oneri-foto");
const oneriAd = document.getElementById("oneri-ad");
const oneriOzet = document.getElementById("oneri-ozet");
const oneriLink = document.getElementById("oneri-link");

// 1970'ten bugüne geçen gün sayısı: her gün farklı bir tarif çıkar.
const gunSayisi = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
let oneriSirasi = gunSayisi % TARIFLER.length;

function oneriyiGoster() {
  const tarif = TARIFLER[oneriSirasi];
  oneriFoto.src = "img/" + tarif.id + ".jpg";
  oneriFoto.alt = tarif.alt;
  oneriAd.textContent = tarif.ad;
  oneriOzet.textContent = tarif.ozet;
  oneriLink.href = "tarif.html?id=" + tarif.id;
}

document.getElementById("oneri-degistir").addEventListener("click", () => {
  // Aynı tarif üst üste gelmesin diye 1 ile (toplam - 1) arasında ilerliyoruz.
  const adim = 1 + Math.floor(Math.random() * (TARIFLER.length - 1));
  oneriSirasi = (oneriSirasi + adim) % TARIFLER.length;
  oneriyiGoster();
});

oneriyiGoster();

/* ---------- Elimde ne var? ---------- */

const MALZEMELER = ["Soğan", "Domates", "Biber", "Patlıcan", "Kıyma", "Mercimek",
                    "Yoğurt", "Yumurta", "Peynir", "Pirinç", "Un", "Süt"];

const malzemeKutusu = document.getElementById("malzeme-secimi");
const eslesmeKutusu = document.getElementById("eslesmeler");
const secilenler = new Set();

malzemeKutusu.innerHTML = MALZEMELER
  .map((ad) => `<button type="button" class="secim" aria-pressed="false" data-malzeme="${ad}">${ad}</button>`)
  .join("");

function eslesmeleriGoster() {
  if (secilenler.size === 0) {
    eslesmeKutusu.innerHTML = `
      <div class="bos-durum">
        <p>Birkaç malzeme seç, onlarla yapabileceğin tarifleri burada sıralayalım.</p>
      </div>`;
    return;
  }

  // Her tarifin ana malzemelerini, elimizde olanlar ve eksikler diye ayırıyoruz.
  const sonuclar = TARIFLER
    .map((tarif) => ({
      tarif,
      olan: tarif.ana.filter((m) => secilenler.has(m)),
      eksik: tarif.ana.filter((m) => !secilenler.has(m))
    }))
    .filter((sonuc) => sonuc.olan.length > 0)
    .sort((a, b) => a.eksik.length - b.eksik.length || b.olan.length - a.olan.length)
    .slice(0, 4);

  eslesmeKutusu.innerHTML = sonuclar.map(({ tarif, eksik }) => `
    <article class="eslesme">
      <img src="img/${tarif.id}.jpg" alt="" width="96" height="84" loading="lazy">
      <div>
        <h3><a class="stretched-link" href="tarif.html?id=${tarif.id}">${tarif.ad}</a></h3>
        <p>${eksik.length === 0 ? "Ana malzemelerin hepsi sende var" : "Eksik: " + eksik.join(", ").toLocaleLowerCase("tr")}</p>
      </div>
    </article>`).join("");
}

malzemeKutusu.addEventListener("click", (olay) => {
  const buton = olay.target.closest("[data-malzeme]");
  if (!buton) return;

  const ad = buton.dataset.malzeme;
  const secildi = !secilenler.has(ad);
  if (secildi) secilenler.add(ad);
  else secilenler.delete(ad);

  buton.setAttribute("aria-pressed", secildi);
  eslesmeleriGoster();
});

eslesmeleriGoster();
