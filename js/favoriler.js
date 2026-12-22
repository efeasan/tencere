/* FAVORİLER SAYFASI: localStorage'daki tarifleri gösterir */

const liste = document.querySelector("#liste");

liste.innerHTML = favorileriOku().map((id) => satirHTML(tarifBul(id))).join("");

function durumuYaz() {
  const sayi = favorileriOku().length;
  document.querySelector("#sonuc").textContent = sayi ? `${sayi} tarif saklıyorsun` : "";
  liste.hidden = sayi === 0;
  document.querySelector("#bos").hidden = sayi > 0;
}

// Kalbi kaldırılan satır listeden çıkar
document.addEventListener("favori-degisti", () => {
  const favoriler = favorileriOku();
  [...liste.children].forEach((satir) => { satir.hidden = !favoriler.includes(satir.dataset.id); });
  durumuYaz();
});

durumuYaz();
