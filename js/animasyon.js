const HAREKET =
  typeof gsap !== "undefined" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function miktarlariCanlandir() {
  if (!HAREKET) return;
  gsap.fromTo(".miktar", { y: -5, color: "#B3261E" }, { y: 0, color: "#1C1B1A", duration: 0.35, stagger: 0.015, ease: "power2.out", overwrite: true, clearProps: "all" });
}
