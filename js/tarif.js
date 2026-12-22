/* TARİF DETAYI: adresteki id'ye göre sayfayı doldurur (tarif.html?id=menemen) */

const sec = (id) => document.getElementById(id);
const tarif = tarifBul(new URLSearchParams(location.search).get("id"));

if (tarif) tarifiGoster();
else sec("bulunamadi").hidden = false;

function tarifiGoster() {
  const kategori = kategoriBul(tarif.kategori);
  document.title = `${tarif.ad} | Sofra`;

  // Büyük fotoğraf inene kadar listedeki orta boy hâli arkada görünür, alan boş kalmaz
  sec("foto").style.background = `url("img/orta/${tarif.id}.jpg") ${tarif.odak} / cover`;
  sec("foto").style.objectPosition = tarif.odak;
  sec("foto").src = `img/buyuk/${tarif.id}.jpg`;
  sec("foto").alt = tarif.alt;
  sec("foto-kaynak").innerHTML =
    `Fotoğraf: <a href="${tarif.foto.sayfa}">${tarif.foto.kisi}</a>, <a href="${tarif.foto.lisansAdresi}">${tarif.foto.lisans}</a>`;
  sec("kategori").textContent = kategori.tekil;
  sec("kategori").href = `tarifler.html?kategori=${kategori.id}`;
  sec("ad").textContent = tarif.ad;
  sec("ozet").textContent = tarif.ozet;
  sec("hazirlik").textContent = sureYaz(tarif.hazirlik);
  sec("pisirme").textContent = sureYaz(tarif.pisirme);
  sec("zorluk").textContent = tarif.zorluk;
  sec("ipucu").textContent = tarif.ipucu;

  sec("adim-listesi").innerHTML = tarif.adimlar.map((adim, i) => `
    <li><label class="adim">
      <input type="checkbox" aria-label="${i + 1}. adım tamam">
      <span class="adim-no" aria-hidden="true">${i + 1}</span>
      <span class="adim-yazi">${adim}</span>
    </label></li>`).join("");

  // Önce aynı kategoriden olmayanlar: çorbanın yanına çorba önermeyelim
  const sira = TARIFLER.indexOf(tarif);
  const digerleri = [...TARIFLER.slice(sira + 1), ...TARIFLER.slice(0, sira)];
  const oneriler = KATEGORILER
    .filter((k) => k.id !== tarif.kategori)
    .map((k) => digerleri.find((t) => t.kategori === k.id));
  sec("benzerler").innerHTML = oneriler.map((t) => satirHTML(t, "h3")).join("");

  porsiyonuKur();
  favoriyiKur();
  sec("tarif").hidden = false;
}

/* ---------- Porsiyon hesabı ---------- */
function porsiyonuKur() {
  let kisi = tarif.kisi;

  sec("malzeme-listesi").innerHTML = tarif.malzemeler.map((m) =>
    `<li><span class="rakam"></span> <span>${m.miktar ? m.birim + " " : ""}${m.ad}</span></li>`).join("");
  const rakamlar = sec("malzeme-listesi").querySelectorAll(".rakam");

  // yon: 1 artınca rakamlar yukarı, -1 azalınca aşağı kayar
  function yaz(yon) {
    rakamDegistir(sec("kisi-sayisi"), String(kisi), yon);
    sec("azalt").disabled = kisi === 1;
    sec("artir").disabled = kisi === 20;
    tarif.malzemeler.forEach((m, i) => {
      if (!m.miktar) return;
      // Yeni miktar = tarifteki miktar × (istenen kişi / tarifin kişi sayısı)
      rakamDegistir(rakamlar[i], miktarYaz(m.miktar * kisi / tarif.kisi, m.birim), yon);
    });
  }

  sec("azalt").addEventListener("click", () => { kisi--; yaz(-1); });
  sec("artir").addEventListener("click", () => { kisi++; yaz(1); });
  yaz(0);
}

// Sayıyı mutfakta ölçülebilecek hâle getirir: 1.5 -> "1½", 187 gram -> "185"
function miktarYaz(sayi, birim) {
  if (birim === "gram") return String(Math.max(5, Math.round(sayi / 5) * 5));
  // Adet, diş ve paket yarıma; bardak ve kaşık çeyreğe yuvarlanır
  const adim = ["adet", "diş", "paket"].includes(birim) ? 0.5 : 0.25;
  const yuvarlak = Math.max(adim, Math.round(sayi / adim) * adim);
  const tam = Math.floor(yuvarlak);
  const kesir = { 0: "", 0.25: "¼", 0.5: "½", 0.75: "¾" }[yuvarlak - tam];
  return (tam || "") + kesir;
}

/* ---------- Favori düğmesi ---------- */
function favoriyiKur() {
  const dugme = sec("favori");
  dugme.innerHTML = KALP_SVG + "<span></span>";

  function yaz(favoride) {
    dugme.setAttribute("aria-pressed", favoride);
    dugme.querySelector("span").textContent = favoride ? "Favorilerinde" : "Favorilere ekle";
  }

  dugme.addEventListener("click", () => {
    const favoride = favoriDegistir(tarif.id);
    yaz(favoride);
  });
  yaz(favorileriOku().includes(tarif.id));
}
