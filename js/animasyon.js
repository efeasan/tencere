const HAREKET =
  typeof gsap !== "undefined" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function miktarlariCanlandir() {
  if (!HAREKET) return;
  const renkler = getComputedStyle(document.documentElement);
  gsap.fromTo(".miktar", { y: -5, color: renkler.getPropertyValue("--kirmizi").trim() }, { y: 0, color: renkler.getPropertyValue("--yazi").trim(), duration: 0.35, stagger: 0.015, ease: "power2.out", overwrite: true, clearProps: "all" });
}
