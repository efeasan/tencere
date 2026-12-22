/* ------------------------------------------------------------------
   ORTAK FONKSİYONLAR
   Bütün sayfaların kullandığı işler: favoriler, fotoğraflı liste satırı, süre.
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

const KALP_SVG =
  '<svg class="kalp-ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5.5 15.6 2.5 12.3 2.5 8.6 2.5 5.8 4.7 3.7 7.4 3.7c1.8 0 3.5 1 4.6 2.6 1.1-1.6 2.8-2.6 4.6-2.6 2.7 0 4.9 2.1 4.9 4.9 0 3.7-3 7-9.5 11.9z"/></svg>';

/* ---------- Fotoğraflı liste satırı ---------- */
// data-foto: tarife geçerken hangi fotoğrafın büyüyeceğini animasyon.js buradan bulur
function satirHTML(tarif, baslik = "h2") {
  const favoride = favorileriOku().includes(tarif.id);
  return `
    <li class="tarif-satiri" data-id="${tarif.id}">
      <a href="tarif.html?id=${tarif.id}">
        <img src="img/orta/${tarif.id}.jpg" srcset="img/kucuk/${tarif.id}.jpg 320w, img/orta/${tarif.id}.jpg 1120w"
          sizes="(max-width: 699px) 36vw, 27vw" alt="" width="1120" height="840" loading="lazy" data-foto="${tarif.id}">
        <span class="tarif-satiri-yazi">
          <${baslik}>${tarif.ad}</${baslik}>
          <span class="tarif-satiri-ozet">${tarif.ozet}</span>
          <span class="tarif-satiri-bilgi">${sureYaz(tarif.hazirlik + tarif.pisirme)}, ${tarif.zorluk.toLocaleLowerCase("tr")}</span>
        </span>
      </a>
      <button class="kalp" type="button" aria-pressed="${favoride}" aria-label="${tarif.ad}, favorilere ekle">${KALP_SVG}</button>
    </li>`;
}

// Kalp düğmeleri: tek dinleyici bütün satırlara yeter
document.addEventListener("click", (olay) => {
  const kalp = olay.target.closest(".kalp");
  if (!kalp) return;
  const id = kalp.closest(".tarif-satiri").dataset.id;
  const favoride = favoriDegistir(id);
  kalp.setAttribute("aria-pressed", favoride);
  // Favoriler sayfası bu haberi dinleyip satırı listeden kaldırır
  document.dispatchEvent(new CustomEvent("favori-degisti"));
});

sayaciGuncelle();
