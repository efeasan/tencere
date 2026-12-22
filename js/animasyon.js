/* ------------------------------------------------------------------
   ANİMASYONLAR (GSAP + ScrollTrigger)
   Kullanıcı "hareketi azalt" ayarını açtıysa ya da internet olmadığı
   için GSAP yüklenmediyse HAREKET false olur ve site animasyonsuz çalışır.
------------------------------------------------------------------- */
const HAREKET =
  typeof gsap !== "undefined" &&
  typeof ScrollTrigger !== "undefined" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (HAREKET) gsap.registerPlugin(ScrollTrigger);

/* Ana sayfa açılışı: sini gelir, tabaklar sırayla konur, başlık belirir */
function girisiOynat() {
  if (!HAREKET) return;

  gsap.timeline({ defaults: { ease: "power3.out" } })
    .from(".sini-tepsi", { scale: 0.8, rotation: -50, opacity: 0, duration: 1 })
    .from(".satir > span", { yPercent: 110, duration: 0.8, stagger: 0.12 }, 0.15)
    .from(".giris-yazi p, .giris-yazi .dugme", { y: 18, opacity: 0, duration: 0.6, stagger: 0.1, clearProps: "all" }, 0.6)
    .from(".sini-tabak .tabak", {
      scale: 1.5, opacity: 0, duration: 0.55, stagger: 0.12, ease: "back.out(1.5)", clearProps: "all"
    }, 0.45);

  // Hafif parallax: her tabak data-hiz kadar farklı kayar
  const kaydirma = { trigger: ".giris", start: "top top", end: "bottom top", scrub: 0.6 };
  gsap.utils.toArray(".sini-tabak").forEach((tabak) => {
    gsap.to(tabak, { yPercent: Number(tabak.dataset.hiz), ease: "none", scrollTrigger: kaydirma });
  });
  gsap.to(".sini", { rotation: 7, ease: "none", scrollTrigger: kaydirma });
}

/* Kaydırdıkça ekrana giren öğeler yumuşakça belirir */
function kaydirincaBelir(secici) {
  if (!HAREKET) return;
  const ogeler = gsap.utils.toArray(secici);
  if (!ogeler.length) return;
  gsap.set(ogeler, { opacity: 0, y: 44 });
  ScrollTrigger.batch(ogeler, {
    start: "top 92%",
    once: true,
    onEnter: (grup) =>
      gsap.to(grup, { opacity: 1, y: 0, duration: 0.7, stagger: 0.09, ease: "power3.out", overwrite: true, clearProps: "opacity,transform" })
  });
}

/* Kalp: küçülüp zıplar, eklenince bir kez halka yayılır */
function kalbiCanlandir(dugme, eklendi) {
  if (!HAREKET) return;
  const ikon = dugme.querySelector(".kalp-ikon");
  gsap.killTweensOf([ikon, dugme]);
  gsap.fromTo(ikon, { scale: 0.4 }, { scale: 1, duration: 0.7, ease: eklendi ? "elastic.out(1.1, 0.4)" : "power2.out", transformOrigin: "50% 50%" });
  if (eklendi) {
    gsap.fromTo(dugme,
      { boxShadow: "0 0 0 0px rgba(192, 48, 28, 0.55)" },
      { boxShadow: "0 0 0 18px rgba(192, 48, 28, 0)", duration: 0.6, ease: "power2.out", clearProps: "boxShadow" });
  }
}

/* Kart listesini yumuşak geçişle değiştirir: eskiler solar, liste
   değişir, yeniler sırayla belirir. degistir(): listeyi güncelleyen fonksiyon */
let suankiGecis = null;
function yumusakDegistir(kartlar, degistir) {
  if (!HAREKET) return degistir();

  if (suankiGecis) suankiGecis.kill();               // Art arda tıklanırsa öncekini bırak
  ScrollTrigger.getAll().forEach((t) => t.kill());   // Kaydırma animasyonuyla çakışmasın
  gsap.killTweensOf(kartlar);

  suankiGecis = gsap.timeline()
    .to(kartlar, { opacity: 0, y: 8, duration: 0.18, ease: "power1.in" })
    .add(() => {
      degistir();
      const gorunenler = kartlar.filter((k) => !k.hidden);
      if (!gorunenler.length) return;
      gsap.fromTo(gorunenler,
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.45, stagger: { amount: 0.2 }, ease: "power3.out", clearProps: "opacity,transform" });
    });
}

/* Porsiyon değişince miktarlar kısa bir zıplamayla yenilenir */
function miktarlariCanlandir() {
  if (!HAREKET) return;
  gsap.fromTo(".miktar", { y: -5, color: "#C0301C" }, { y: 0, color: "#3A2118", duration: 0.35, stagger: 0.015, ease: "power2.out", overwrite: true, clearProps: "all" });
}
