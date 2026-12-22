/* ANA SAYFA: günlük menü, yandaki fotoğraf ve günün yemeği */

/* ---------- Menü listesi ---------- */
document.querySelector("#menu-listesi").innerHTML = KATEGORILER.map((k) => `
  <section class="grup" aria-labelledby="grup-${k.id}">
    <div class="grup-bas">
      <h2 id="grup-${k.id}">${k.ad}</h2>
      <span>Pişirme</span>
    </div>
    <ul>
      ${TARIFLER.filter((t) => t.kategori === k.id).map((t) => `
      <li><a class="satir" href="tarif.html?id=${t.id}" data-id="${t.id}">
        <img src="img/kucuk/${t.id}.jpg" alt="" width="320" height="240" loading="lazy" data-foto="${t.id}">
        <span class="satir-ad">${t.ad}</span>
        <span class="satir-sure">${t.pisirme} <small>dk</small></span>
      </a></li>`).join("")}
    </ul>
  </section>`).join("");

/* ---------- Yandaki fotoğraf ---------- */
const vitrin = document.querySelector("#vitrin-foto");
let secili = null;

function fotoYap(id) {
  const foto = new Image();
  foto.src = `img/orta/${id}.jpg`;
  foto.alt = "";
  foto.dataset.foto = id;
  return foto;
}

async function yemegiGoster(id) {
  if (id === secili) return;
  const ilk = secili === null;
  secili = id;

  // Seçili satırı kırmızı yap, özeti değiştir
  document.querySelectorAll(".satir").forEach((s) => s.classList.toggle("secili", s.dataset.id === id));
  document.querySelector("#vitrin-ozet").textContent = tarifBul(id).ozet;

  const yeni = fotoYap(id);
  if (ilk) return vitrin.append(yeni);

  // Yeni fotoğraf inene kadar eskisi yerinde durur, alan hiç boş kalmaz
  try { await yeni.decode(); } catch { return; }
  if (secili !== id) return; // Bu arada başka satıra geçildiyse vazgeç
  perdeAc(vitrin, yeni);
}

// Fotoğraf alanı yalnızca geniş ekranda ve fareyle kullanılırken var (CSS'teki koşulun aynısı)
if (matchMedia("(min-width: 900px) and (hover: hover)").matches) {
  const liste = document.querySelector("#menu-listesi");
  const satirdanGoster = (olay) => {
    const satir = olay.target.closest(".satir");
    if (satir) yemegiGoster(satir.dataset.id);
  };
  liste.addEventListener("pointerover", satirdanGoster);
  liste.addEventListener("focusin", satirdanGoster); // Klavyeyle gezenler için
  yemegiGoster("karniyarik");

  // Sayfa açıldıktan sonra diğer fotoğrafları önden indir ki perde beklemesin
  addEventListener("load", () => TARIFLER.forEach((t) => fotoYap(t.id)));
}

/* ---------- Günün yemeği ---------- */
// Haftanın her gününe bir yemek. Tam ekranda net duran fotoğraflar seçildi.
// getDay() pazar için 0, pazartesi için 1 ... cumartesi için 6 verir
const HAFTALIK = ["sigara-boregi", "karniyarik", "biber-dolmasi", "kuru-fasulye", "lahmacun", "kunefe", "imam-bayildi"];
const gunun = tarifBul(HAFTALIK[new Date().getDay()]);

document.querySelector("#gunun-yemegi").innerHTML = `
  <h2 class="gunun-bant">Günün yemeği</h2>
  <img class="genis-foto" data-foto="${gunun.id}" src="img/buyuk/${gunun.id}.jpg" alt="${gunun.alt}" style="object-position:${gunun.odak}">
  <div class="gunun-yazi">
    <h3>${gunun.ad}</h3>
    <div>
      <p>${gunun.ozet}</p>
      <a href="tarif.html?id=${gunun.id}">Tarifi aç</a>
    </div>
  </div>`;
