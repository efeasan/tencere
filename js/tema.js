const TEMA_ANAHTARI = "sofra-tema";

function temaUygula(tema) {
  document.documentElement.dataset.bsTheme = tema;
  document.querySelectorAll(".tema-dugme").forEach((d) => d.setAttribute("aria-pressed", tema === "dark"));
}

function kayitliTema() {
  try {
    return localStorage.getItem(TEMA_ANAHTARI) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

temaUygula(kayitliTema());

document.addEventListener("DOMContentLoaded", () => temaUygula(document.documentElement.dataset.bsTheme));

document.addEventListener("click", (olay) => {
  if (!olay.target.closest(".tema-dugme")) return;
  const yeni = document.documentElement.dataset.bsTheme === "dark" ? "light" : "dark";
  temaUygula(yeni);
  try {
    localStorage.setItem(TEMA_ANAHTARI, yeni);
  } catch {}
});
