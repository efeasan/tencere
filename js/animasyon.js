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

/* Porsiyon değişince miktarlar kısa bir zıplamayla yenilenir */
function miktarlariCanlandir() {
  if (!HAREKET) return;
  gsap.fromTo(".miktar", { y: -5, color: "#B3261E" }, { y: 0, color: "#1C1B1A", duration: 0.35, stagger: 0.015, ease: "power2.out", overwrite: true, clearProps: "all" });
}
