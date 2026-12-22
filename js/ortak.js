/* Bütün sayfalarda kullanılan ortak fonksiyonlar.
   Tarif bilgileri "veri.js" dosyasındaki TARIFLER dizisinden gelir. */

const FAVORI_ANAHTARI = "tencere-favoriler";

/* ---------- Yardımcılar ---------- */

// Aramada büyük/küçük harf ve Türkçe karakter farkını kaldırır.
// Örnek: "KÖFTE", "köfte" ve "kofte" aynı sonucu verir.
function sadelestir(metin) {
  return metin
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function toplamSure(tarif) {
  return tarif.hazirlik + tarif.pisirme;
}

// 95 -> "1 sa 35 dk"
function sureYaz(dakika) {
  if (dakika < 60) return dakika + " dk";
  const saat = Math.floor(dakika / 60);
  const kalan = dakika % 60;
  return saat + " sa" + (kalan ? " " + kalan + " dk" : "");
}

/* ---------- Favoriler (tarayıcının localStorage alanında saklanır) ---------- */

function favorileriGetir() {
  try {
    return JSON.parse(localStorage.getItem(FAVORI_ANAHTARI)) || [];
  } catch (hata) {
    return [];
  }
}

function favoriMi(id) {
  return favorileriGetir().includes(id);
}

// Favorideyse çıkarır, değilse ekler. Yeni durumu (true/false) döndürür.
function favoriDegistir(id) {
  let favoriler = favorileriGetir();
  const eklenecek = !favoriler.includes(id);

  if (eklenecek) {
    favoriler.push(id);
  } else {
    favoriler = favoriler.filter((favori) => favori !== id);
  }

  try {
    localStorage.setItem(FAVORI_ANAHTARI, JSON.stringify(favoriler));
  } catch (hata) {
    bildirimGoster("Tarayıcın kayda izin vermediği için favori saklanamadı.");
    return !eklenecek;
  }
  return eklenecek;
}

// Butonun ikonunu ve ekran okuyucu metnini duruma göre günceller.
function favoriButonunuGuncelle(buton, favoride) {
  buton.setAttribute("aria-pressed", favoride);
  buton.querySelector("i").className = favoride ? "bi bi-heart-fill" : "bi bi-heart";

  const yazi = buton.querySelector("[data-favori-yazi]");
  if (yazi) yazi.textContent = favoride ? "Favorilerimde" : "Favorilere ekle";
}

/* ---------- Bildirim (Bootstrap Toast) ---------- */

function bildirimGoster(mesaj) {
  let kutu = document.getElementById("bildirim");

  if (!kutu) {
    document.body.insertAdjacentHTML("beforeend", `
      <div class="toast-container position-fixed bottom-0 end-0 p-3">
        <div id="bildirim" class="toast" role="status" aria-live="polite" aria-atomic="true" data-bs-delay="3500">
          <div class="toast-body"></div>
        </div>
      </div>`);
    kutu = document.getElementById("bildirim");
  }

  kutu.querySelector(".toast-body").textContent = mesaj;
  // Bootstrap dosyası bulunamazsa site yine de çalışmaya devam etsin.
  if (window.bootstrap) bootstrap.Toast.getOrCreateInstance(kutu).show();
}

/* ---------- Tarif kartı ---------- */

// Ana sayfa, tarifler ve detay sayfasındaki kartların HTML'ini üretir.
function kartOlustur(tarif) {
  const favoride = favoriMi(tarif.id);

  return `
    <div class="col-sm-6 col-lg-4">
      <article class="tarif-karti">
        <div class="foto">
          <img src="img/${tarif.id}.jpg" alt="${tarif.alt}" width="960" height="720" loading="lazy">
        </div>
        <button type="button" class="favori-buton" data-favori="${tarif.id}"
                aria-pressed="${favoride}" aria-label="${tarif.ad} favorilerimde">
          <i class="bi ${favoride ? "bi-heart-fill" : "bi-heart"}" aria-hidden="true"></i>
        </button>
        <h3 class="baslik">
          <a class="stretched-link" href="tarif.html?id=${tarif.id}">${tarif.ad}</a>
        </h3>
        <p class="kart-bilgi">
          <span><i class="bi bi-clock" aria-hidden="true"></i>${sureYaz(toplamSure(tarif))}</span>
          <span><i class="bi bi-people" aria-hidden="true"></i>${tarif.kisi} kişilik</span>
          <span>${tarif.zorluk}</span>
        </p>
      </article>
    </div>`;
}

/* ---------- Kalp butonları ---------- */

// Kartlar sonradan eklendiği için tıklamayı tek yerden, document üzerinden dinliyoruz.
document.addEventListener("click", (olay) => {
  const buton = olay.target.closest("[data-favori]");
  if (!buton) return;

  const id = buton.dataset.favori;
  const tarif = TARIFLER.find((t) => t.id === id);
  const favoride = favoriDegistir(id);

  favoriButonunuGuncelle(buton, favoride);
  bildirimGoster(tarif.ad + (favoride ? " favorilerine eklendi." : " favorilerinden çıkarıldı."));

  // Tarifler sayfası bu olayı dinleyip listesini yeniler.
  document.dispatchEvent(new CustomEvent("favori-degisti"));
});
