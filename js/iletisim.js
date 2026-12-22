/* İletişim formu: alanları kontrol eder, hataları gösterir */

const form = document.getElementById("iletisim-formu");
const hataOzeti = document.getElementById("hata-ozeti");
const basari = document.getElementById("basari");
const mesajAlani = document.getElementById("mesaj");
const sayac = document.getElementById("sayac");

// Her alan için bir kontrol fonksiyonu: hata varsa metnini, yoksa boş metin döndürür.
const KONTROLLER = {
  ad: (deger) => deger.length >= 2 ? "" : "Adını en az 2 harf olacak şekilde yaz.",
  eposta: (deger) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(deger) ? "" : "Geçerli bir e-posta yaz. Örnek: ayse@ornek.com",
  konu: (deger) => deger ? "" : "Listeden bir konu seç.",
  mesaj: (deger) => deger.length >= 10 ? "" : "Mesajın en az 10 karakter olmalı."
};

// Tek bir alanı kontrol eder, altındaki hata yazısını günceller.
function alaniKontrolEt(alanId) {
  const alan = document.getElementById(alanId);
  const hata = KONTROLLER[alanId](alan.value.trim());

  alan.classList.toggle("is-invalid", hata !== "");
  alan.setAttribute("aria-invalid", hata !== "");
  document.getElementById(alanId + "-hata").textContent = hata;
  return hata;
}

Object.keys(KONTROLLER).forEach((alanId) => {
  const alan = document.getElementById(alanId);

  // Alandan çıkınca kontrol et (boş bırakılıp geçildiyse kullanıcıyı hemen uyarma).
  alan.addEventListener("blur", () => {
    if (alan.value.trim()) alaniKontrolEt(alanId);
  });

  // Hatalı alan düzeltilirken hata yazısı hemen kaybolsun.
  alan.addEventListener("input", () => {
    if (alan.classList.contains("is-invalid")) alaniKontrolEt(alanId);
  });
});

mesajAlani.addEventListener("input", () => {
  sayac.textContent = mesajAlani.value.length + " / " + mesajAlani.maxLength;
});

form.addEventListener("submit", (olay) => {
  olay.preventDefault();

  const hatalar = Object.keys(KONTROLLER)
    .map((alanId) => ({ alanId, hata: alaniKontrolEt(alanId) }))
    .filter((sonuc) => sonuc.hata);

  hataOzeti.hidden = hatalar.length === 0;

  if (hatalar.length > 0) {
    hataOzeti.querySelector("ul").innerHTML = hatalar
      .map(({ alanId, hata }) => `<li><a href="#${alanId}">${hata}</a></li>`)
      .join("");
    hataOzeti.focus();
    return;
  }

  // Sunucu olmadığı için mesaj bir yere gönderilmiyor, yalnızca sonuç gösteriliyor.
  document.getElementById("basari-ad").textContent = document.getElementById("ad").value.trim();
  form.hidden = true;
  basari.hidden = false;
  basari.focus();
});

// Hata özetindeki bağlantıya tıklayınca ilgili alana git.
hataOzeti.addEventListener("click", (olay) => {
  const link = olay.target.closest("a");
  if (!link) return;
  olay.preventDefault();
  document.querySelector(link.getAttribute("href")).focus();
});

document.getElementById("yeni-mesaj").addEventListener("click", () => {
  form.reset();
  sayac.textContent = "0 / " + mesajAlani.maxLength;
  basari.hidden = true;
  form.hidden = false;
  document.getElementById("ad").focus();
});
