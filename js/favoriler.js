/* FAVORİLER SAYFASI: localStorage'daki tarifleri gösterir */

const liste = document.querySelector("#liste");

liste.innerHTML = favorileriOku().map((id) => kartHTML(tarifBul(id))).join("");

function durumuYaz() {
  const sayi = favorileriOku().length;
  document.querySelector("#sonuc").textContent = sayi ? `${sayi} tarif saklıyorsun` : "";
  document.querySelector("#bos").hidden = sayi > 0;
}

// Kalbi kaldırılan kart listeden çıkar
document.addEventListener("favori-degisti", () => {
  const kartlar = [...liste.children];
  yumusakDegistir(kartlar, () => {
    const favoriler = favorileriOku();
    kartlar.forEach((kart) => { kart.hidden = !favoriler.includes(kart.dataset.id); });
    durumuYaz();
  });
});

durumuYaz();
kaydirincaBelir("#liste .kart");
