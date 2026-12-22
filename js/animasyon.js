/* ------------------------------------------------------------------
   ANİMASYONLAR
   Sitede yalnızca üç hareket var:
   1. Menüde fotoğraf değişirken perde (GSAP)
   2. Porsiyon değişince rakamların kayması (GSAP)
   3. Listeden tarife geçerken fotoğrafın büyümesi (View Transitions)
   İçerik her zaman önce yerine konur, hareket sonra oynar. Animasyon
   çalışmasa da hiçbir şey görünmez kalmaz.
------------------------------------------------------------------- */

// GSAP yüklendiyse ve kullanıcı "hareketi azalt" ayarını açmadıysa true
const HAREKET =
  typeof gsap !== "undefined" &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches;

/* 1. Perde: yeni fotoğraf eskisinin üstüne yukarıdan aşağı açılır */
function perdeAc(alan, yeniFoto) {
  const eskiler = [...alan.children];
  const eskileriSil = () => eskiler.forEach((e) => e.remove());
  alan.append(yeniFoto);
  if (!HAREKET) return eskileriSil();

  gsap.fromTo(yeniFoto,
    { clipPath: "inset(0% 0% 100% 0%)" },
    { clipPath: "inset(0% 0% 0% 0%)", duration: 0.35, ease: "power3.inOut", onComplete: eskileriSil });
}

/* 2. Rakam: yenisi kayarak girerken eskisi aynı yöne kayıp çıkar */
function rakamDegistir(kutu, yeni, yon) {
  const eski = kutu.dataset.deger;
  if (eski === yeni) return;
  kutu.dataset.deger = yeni;
  kutu.innerHTML = `<span>${yeni}</span>`;
  if (!HAREKET || !yon) return;

  const giden = document.createElement("span");
  giden.className = "giden";
  giden.setAttribute("aria-hidden", "true");
  giden.textContent = eski;
  kutu.append(giden);
  const hiz = { duration: 0.32, ease: "power3.out" };
  gsap.fromTo(kutu.firstChild, { yPercent: 100 * yon }, { yPercent: 0, ...hiz });
  gsap.to(giden, { yPercent: -100 * yon, ...hiz, onComplete: () => giden.remove() });
}

/* 3. Sayfa geçişi: iki sayfadaki fotoğrafa aynı ad verilir, tarayıcı
   birini öbürüne büyütür. Desteklemeyen tarayıcı bu olayları hiç
   çalıştırmaz ve tarif sayfası normal şekilde açılır. */
const GECIS_ADI = "yemek-foto";

// Eski sayfadan çıkarken: tıklanan yemeğin ekranda görünen fotoğrafını işaretle
addEventListener("pageswap", (olay) => {
  if (!olay.viewTransition) return;
  const hedef = new URL(olay.activation.entry.url);
  const id = hedef.pathname.endsWith("tarif.html") && hedef.searchParams.get("id");
  const foto = [...document.querySelectorAll("[data-foto]")].find((f) => {
    const yer = f.getBoundingClientRect();
    return f.dataset.foto === id && yer.width > 0 && yer.bottom > 0 && yer.top < innerHeight;
  });
  if (foto) foto.style.viewTransitionName = GECIS_ADI;
  else olay.viewTransition.skipTransition(); // Başka sayfaya gidiliyorsa geçiş olmasın
});

// Tarif sayfası açılırken: üstteki geniş fotoğrafı işaretle
addEventListener("pagereveal", async (olay) => {
  const foto = document.querySelector("#foto");
  if (!olay.viewTransition || !foto) return;
  foto.style.viewTransitionName = GECIS_ADI;
  try { await olay.viewTransition.finished; } catch { /* Geçiş yarıda kesilebilir */ }
  foto.style.viewTransitionName = "";
});

// Geri tuşuyla dönülen sayfada eski işaret kalmasın
addEventListener("pageshow", () => {
  document.querySelectorAll("[data-foto]").forEach((f) => { f.style.viewTransitionName = ""; });
});
