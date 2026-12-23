/* ------------------------------------------------------------------
   ANİMASYONLAR (GSAP)
   Sininin dönüşü js/sini.js dosyasında, buradakiler küçük tepkiler.
   Hepsi kullanıcının bir hareketine karşılık verir; hiçbir içerik
   animasyon beklerken görünmez kalmaz.
   Kullanıcı "hareketi azalt" ayarını açtıysa ya da internet olmadığı
   için GSAP yüklenmediyse HAREKET false olur ve site animasyonsuz çalışır.
------------------------------------------------------------------- */
const HAREKET =
  typeof gsap !== "undefined" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

/* Porsiyon değişince miktarlar kısa bir zıplamayla yenilenir */
function miktarlariCanlandir() {
  if (!HAREKET) return;
  gsap.fromTo(".miktar", { y: -5, color: "#C0301C" }, { y: 0, color: "#3A2118", duration: 0.35, stagger: 0.015, ease: "power2.out", overwrite: true, clearProps: "all" });
}
