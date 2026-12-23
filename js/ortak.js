/* ------------------------------------------------------------------
   ORTAK FONKSİYONLAR
   Bütün sayfaların kullandığı işler: favoriler, tarif kartı, süre.
------------------------------------------------------------------- */

/* ---------- Favoriler (localStorage) ---------- */
const FAVORI_ANAHTARI = "sofra-favoriler";

function favorileriOku() {
  try {
    const liste = JSON.parse(localStorage.getItem(FAVORI_ANAHTARI));
    return Array.isArray(liste) ? liste.filter(tarifBul) : [];
  } catch {
    return []; // Kayıt yoksa ya da bozuksa boş listeyle başla
  }
}

// Tarif favorideyse çıkarır, değilse ekler. Yeni durumu (true/false) döndürür.
function favoriDegistir(id) {
  const liste = favorileriOku();
  const vardi = liste.includes(id);
  const yeniListe = vardi ? liste.filter((x) => x !== id) : [...liste, id];
  try {
    localStorage.setItem(FAVORI_ANAHTARI, JSON.stringify(yeniListe));
  } catch {
    return vardi; // Tarayıcı saklamaya izin vermiyorsa durum değişmez
  }
  sayaciGuncelle();
  return !vardi;
}

// Menüdeki "Favoriler" yazısının yanındaki sayı
function sayaciGuncelle() {
  const sayi = favorileriOku().length;
  document.querySelectorAll("[data-favori-sayisi]").forEach((el) => {
    el.textContent = sayi;
    el.hidden = sayi === 0;
  });
}

/* ---------- Yardımcılar ---------- */
function tarifBul(id) {
  return TARIFLER.find((t) => t.id === id);
}

function kategoriBul(id) {
  return KATEGORILER.find((k) => k.id === id);
}

// 80 -> "1 sa 20 dk"
function sureYaz(dakika) {
  const saat = Math.floor(dakika / 60);
  const kalan = dakika % 60;
  return [saat && `${saat} sa`, kalan && `${kalan} dk`].filter(Boolean).join(" ");
}

/* ---------- Arama ---------- */
// "Köfte" ile "kofte" aynı sayılsın diye Türkçe harfleri sadeleştir, sonra kelimelere ayır
function kelimelereAyir(yazi) {
  return yazi.toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9]+/).filter(Boolean);
}

const ARAMA_DIZINI = TARIFLER.map((tarif) => ({
  tarif,
  ad: kelimelereAyir(tarif.ad),
  malzemeler: tarif.malzemeler.map((m) => ({ ad: m.ad, kelimeler: kelimelereAyir(m.ad) }))
}));

// Yazılan her kelime, adda ya da malzemelerde bir kelimenin başında geçmeli.
// Böylece "biber" yazınca karabiberli her yemek gelmez.
// Adında geçenler önce sıralanır. malzemeler: yalnızca malzemede bulunan eşleşmeler.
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

/* ---------- Günlük öneriler ---------- */
// Öneriler yalnızca bu listeden çıkar: evde kolayca yapılan, gündelik yemekler.
// Yemek eklemek için tarifin id'sini ve sinideki zemin rengini yaz (renkler js/sini.js içinde).
// Sinide art arda gelen iki yemek aynı renkte olmasın diye her sıranın renkleri komşularından farklıdır.
const EV_YEMEKLERI = {
  ana: {
    "kuru-fasulye": "domates", "izgara-kofte": "kahve", "kapuska": "domates", "tavuk-haslama": "kahve",
    "etli-nohut": "domates", "hamsi-tava": "kahve", "tas-kebabi": "kahve"
  },
  corba: {
    "mercimek-corbasi": "turuncu", "sehriye-corbasi": "safran", "tarhana-corbasi": "turuncu", "tavuk-corbasi": "safran",
    "domates-corbasi": "turuncu", "ayran-corbasi": "safran", "ezogelin": "turuncu"
  },
  sebze: {
    "taze-fasulye": "yesil", "saksuka": "mor", "mucver": "zeytin", "bezelye": "yesil", "turlu": "mor", "pirasa": "zeytin",
    "nohutlu-ispanak": "yesil", "karisik-kizartma": "mor", "kereviz": "zeytin", "pazi-kavurma": "yesil", "barbunya": "mor"
  },
  kahvalti: {
    "menemen": "domates", "kaygana": "safran", "sucuklu-yumurta": "domates", "pisi": "safran", "kavurmali-yumurta": "domates"
  },
  yan: {
    "bulgur-pilavi": "zeytin", "cacik": "yesil", "eriste": "mor", "coban-salata": "yesil", "sehriyeli-pilav": "mor",
    "kisir": "yesil", "patlican-salatasi": "mor", "piyaz": "zeytin", "haydari": "yesil", "mercimek-koftesi": "zeytin"
  },
  hamur: {
    "tepsi-boregi": "turuncu", "bazlama": "kahve", "sigara-boregi": "turuncu", "misir-ekmegi": "kahve", "pacanga": "turuncu"
  },
  tatli: {
    "muhallebi": "mor", "sutlac": "safran", "supangle": "mor", "revani": "safran", "keskul": "mor", "kabak-tatlisi": "safran"
  }
};

const evYemekleri = (grup) => Object.keys(EV_YEMEKLERI[grup]).map(tarifBul);

// Her güne bir sayı: gün boyu aynı kalır, gece yarısı bir artar
function gunNo() {
  const simdi = new Date();
  return Math.floor(Date.UTC(simdi.getFullYear(), simdi.getMonth(), simdi.getDate()) / 86400000);
}

// Ana sayfadaki sini: her gruptan günün bir yemeği. Her gün hepsi değişir.
function gununSinisi() {
  return Object.keys(EV_YEMEKLERI).map((grup) => {
    const adaylar = evYemekleri(grup);
    return { grup, tarif: adaylar[gunNo() % adaylar.length], renk: Object.values(EV_YEMEKLERI[grup])[gunNo() % adaylar.length] };
  });
}

// Dört yemeklik sofra: çorba, ana yemek (bir gün etli, bir gün sebze), yanına pilav ya da meze, tatlı
const SOFRA_DUZENI = [["corba"], ["ana", "sebze"], ["yan"], ["tatli"]];

// Listenin yarısı kadar ileriden seçer, böylece o gün sinide duran yemek burada çıkmaz
function gununSofrasi() {
  return SOFRA_DUZENI.map((gruplar) => {
    const adaylar = evYemekleri(gruplar[gunNo() % gruplar.length]);
    return adaylar[(gunNo() + Math.floor(adaylar.length / 2)) % adaylar.length];
  });
}

const KALP_SVG =
  '<svg class="kalp-ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5.5 15.6 2.5 12.3 2.5 8.6 2.5 5.8 4.7 3.7 7.4 3.7c1.8 0 3.5 1 4.6 2.6 1.1-1.6 2.8-2.6 4.6-2.6 2.7 0 4.9 2.1 4.9 4.9 0 3.7-3 7-9.5 11.9z"/></svg>';

/* ---------- Tarif kartı ---------- */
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

// Kalp düğmeleri: tek dinleyici bütün kartlara yeter
document.addEventListener("click", (olay) => {
  const kalp = olay.target.closest(".kalp");
  if (!kalp) return;
  const id = kalp.closest(".kart").dataset.id;
  const favoride = favoriDegistir(id);
  kalp.setAttribute("aria-pressed", favoride);
  kalbiCanlandir(kalp, favoride);
  // Favoriler sayfası bu haberi dinleyip kartı listeden kaldırır
  document.dispatchEvent(new CustomEvent("favori-degisti"));
});

sayaciGuncelle();
