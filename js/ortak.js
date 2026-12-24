const FAVORI_ANAHTARI = "sofra-favoriler";

function favorileriOku() {
  try {
    const liste = JSON.parse(localStorage.getItem(FAVORI_ANAHTARI));
    return Array.isArray(liste) ? liste.filter(tarifBul) : [];
  } catch {
    return [];
  }
}

function favoriDegistir(id) {
  const liste = favorileriOku();
  const vardi = liste.includes(id);
  const yeniListe = vardi ? liste.filter((x) => x !== id) : [...liste, id];
  try {
    localStorage.setItem(FAVORI_ANAHTARI, JSON.stringify(yeniListe));
  } catch {
    return vardi;
  }
  sayaciGuncelle();
  return !vardi;
}

function sayaciGuncelle() {
  const sayi = favorileriOku().length;
  document.querySelectorAll("[data-favori-sayisi]").forEach((el) => {
    el.textContent = sayi;
    el.hidden = sayi === 0;
  });
}

function tarifBul(id) {
  return TARIFLER.find((t) => t.id === id);
}

function kategoriBul(id) {
  return KATEGORILER.find((k) => k.id === id);
}

function sureYaz(dakika) {
  const saat = Math.floor(dakika / 60);
  const kalan = dakika % 60;
  return [saat && `${saat} sa`, kalan && `${kalan} dk`].filter(Boolean).join(" ");
}

function kelimelereAyir(yazi) {
  return yazi.toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9]+/).filter(Boolean);
}

const ARAMA_DIZINI = TARIFLER.map((tarif) => ({
  tarif,
  ad: kelimelereAyir(tarif.ad),
  malzemeler: tarif.malzemeler.map((m) => ({ ad: m.ad, kelimeler: kelimelereAyir(m.ad) }))
}));

function tarifAra(yazi) {
  const aranan = kelimelereAyir(yazi);
  const sonuclar = [];
  for (const { tarif, ad, malzemeler } of ARAMA_DIZINI) {
    const geciyor = (kelimeler, k) => kelimeler.some((x) => x.startsWith(k));
    const addaOlmayan = aranan.filter((k) => !geciyor(ad, k));
    const eslesen = addaOlmayan.map((k) => malzemeler.find((m) => geciyor(m.kelimeler, k)));
    if (eslesen.includes(undefined)) continue;
    sonuclar.push({ tarif, addaGecen: aranan.length - addaOlmayan.length, malzemeler: [...new Set(eslesen.map((m) => m.ad))] });
  }
  return sonuclar.sort((a, b) => b.addaGecen - a.addaGecen);
}

const EV_YEMEKLERI = {
  ana: [
    "kuru-fasulye", "izgara-kofte", "kapuska", "tavuk-haslama",
    "etli-nohut", "hamsi-tava", "tas-kebabi"
  ],
  corba: [
    "mercimek-corbasi", "sehriye-corbasi", "tarhana-corbasi", "tavuk-corbasi",
    "domates-corbasi", "ayran-corbasi", "ezogelin"
  ],
  sebze: [
    "taze-fasulye", "saksuka", "mucver", "bezelye", "turlu", "pirasa",
    "nohutlu-ispanak", "karisik-kizartma", "kereviz", "pazi-kavurma", "barbunya"
  ],
  yan: [
    "bulgur-pilavi", "cacik", "eriste", "coban-salata", "sehriyeli-pilav",
    "kisir", "patlican-salatasi", "piyaz", "haydari", "mercimek-koftesi"
  ],
  tatli: [
    "muhallebi", "sutlac", "supangle", "revani", "keskul", "kabak-tatlisi"
  ]
};

const evYemekleri = (grup) => EV_YEMEKLERI[grup].map(tarifBul);

function gunNo() {
  const simdi = new Date();
  return Math.floor(Date.UTC(simdi.getFullYear(), simdi.getMonth(), simdi.getDate()) / 86400000);
}

const SOFRA_DUZENI = [["corba"], ["ana", "sebze"], ["yan"], ["tatli"]];

function gununSofrasi() {
  return SOFRA_DUZENI.map((gruplar) => {
    const adaylar = evYemekleri(gruplar[gunNo() % gruplar.length]);
    return adaylar[gunNo() % adaylar.length];
  });
}

const KALP_SVG =
  '<svg class="kalp-ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5.5 15.6 2.5 12.3 2.5 8.6 2.5 5.8 4.7 3.7 7.4 3.7c1.8 0 3.5 1 4.6 2.6 1.1-1.6 2.8-2.6 4.6-2.6 2.7 0 4.9 2.1 4.9 4.9 0 3.7-3 7-9.5 11.9z"/></svg>';

function kartHTML(tarif) {
  const favoride = favorileriOku().includes(tarif.id);
  return `
    <article class="kart" data-id="${tarif.id}">
      <a class="kart-bag" href="tarif.html?id=${tarif.id}">
        <span class="kart-foto"><img src="img/orta/${tarif.id}.jpg" alt="" width="1120" height="840" loading="lazy"></span>
        <h3>${tarif.ad}</h3>
        <p class="kart-bilgi">${sureYaz(tarif.hazirlik + tarif.pisirme)}, ${tarif.zorluk.toLocaleLowerCase("tr")}</p>
      </a>
      <button class="kalp" type="button" aria-pressed="${favoride}" aria-label="${tarif.ad}, favorilere ekle">${KALP_SVG}</button>
    </article>`;
}

document.addEventListener("click", (olay) => {
  const kalp = olay.target.closest(".kalp");
  if (!kalp) return;
  const id = kalp.closest(".kart").dataset.id;
  const favoride = favoriDegistir(id);
  kalp.setAttribute("aria-pressed", favoride);
  document.dispatchEvent(new CustomEvent("favori-degisti"));
});

sayaciGuncelle();
