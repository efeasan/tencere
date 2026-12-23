/* TARİF DETAYI: adresteki id'ye göre sayfayı doldurur (tarif.html?id=menemen) */

const sec = (id) => document.getElementById(id);
const tarif = tarifBul(new URLSearchParams(location.search).get("id"));

if (tarif) tarifiGoster();
else sec("bulunamadi").hidden = false;

function tarifiGoster() {
  const kategori = kategoriBul(tarif.kategori);
  document.title = `${tarif.ad} | Sofra`;
  sec("tarif").classList.add(`altlik-${tarif.kategori}`);

  sec("foto").src = `img/${tarif.id}.jpg`;
  sec("foto").alt = tarif.alt;
  sec("foto-kaynak").innerHTML =
    `Fotoğraf: <a href="${tarif.foto.sayfa}">${tarif.foto.kisi}</a>, <a href="${tarif.foto.lisansAdresi}">${tarif.foto.lisans}</a>`;
  sec("kategori").textContent = kategori.tekil;
  sec("kategori").href = `tarifler.html?kategori=${kategori.id}`;
  sec("ad").textContent = tarif.ad;
  sec("ozet").textContent = tarif.ozet;
  sec("hazirlik").textContent = sureYaz(tarif.hazirlik);
  // Cacık, kısır, ayran gibi ocağa girmeyenlerde süre yerine "Yok" yazar
  sec("pisirme").textContent = tarif.pisirme ? sureYaz(tarif.pisirme) : "Yok";
  sec("zorluk").textContent = tarif.zorluk;
  sec("ipucu").textContent = tarif.ipucu;

  sec("adim-listesi").innerHTML = tarif.adimlar.map((adim, i) => `
    <li><label class="adim">
      <input type="checkbox" aria-label="${i + 1}. adım tamam">
      <span class="adim-no" aria-hidden="true">${i + 1}</span>
      <span class="adim-yazi">${adim}</span>
    </label></li>`).join("");

  // Aynı kategoriden olmayan üç tarif: çorbanın yanına çorba önermeyelim
  const sira = TARIFLER.indexOf(tarif);
  // Her tarifte farklı kategoriler gelsin diye listeyi tarifin sırası kadar kaydır
  const baska = KATEGORILER.filter((k) => k.id !== tarif.kategori);
  const oneriler = [0, 3, 6].map((ek) => {
    const kategori = baska[(sira + ek) % baska.length];
    const adaylar = TARIFLER.filter((t) => t.kategori === kategori.id);
    return adaylar[sira % adaylar.length];
  });
  sec("benzerler").innerHTML = oneriler.map(kartHTML).join("");

  porsiyonuKur();
  favoriyiKur();
  sec("tarif").hidden = false;
}

/* ---------- Porsiyon hesabı ---------- */
function porsiyonuKur() {
  let kisi = tarif.kisi;

  function yaz() {
    sec("kisi").textContent = `${kisi} kişilik`;
    sec("azalt").disabled = kisi === 1;
    sec("artir").disabled = kisi === 20;
    sec("malzeme-listesi").innerHTML = tarif.malzemeler.map((m) => {
      if (!m.miktar) return `<li>${m.ad}</li>`;
      // Yeni miktar = tarifteki miktar × (istenen kişi / tarifin kişi sayısı)
      const yeni = m.miktar * kisi / tarif.kisi;
      return `<li><span class="miktar">${miktarYaz(yeni, m.birim)}</span> ${m.birim} ${m.ad}</li>`;
    }).join("");
  }

  sec("azalt").addEventListener("click", () => { kisi--; yaz(); miktarlariCanlandir(); });
  sec("artir").addEventListener("click", () => { kisi++; yaz(); miktarlariCanlandir(); });
  yaz();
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
    kalbiCanlandir(dugme, favoride);
  });
  yaz(favorileriOku().includes(tarif.id));
}
