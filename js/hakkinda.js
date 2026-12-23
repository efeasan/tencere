/* HAKKINDA: fotoğraf kaynaklarını tarif verisinden listeler */

document.querySelector("#tarif-sayisi").textContent = TARIFLER.length;

document.querySelector("#kaynak-listesi").innerHTML = TARIFLER.map((t) => `
  <li>
    <img src="img/${t.id}.jpg" alt="" width="960" height="720" loading="lazy">
    <span>
      <strong>${t.ad}</strong>
      <a href="${t.foto.sayfa}">${t.foto.kisi}</a>, <a href="${t.foto.lisansAdresi}">${t.foto.lisans}</a>
    </span>
  </li>`).join("");

document.querySelector("#sus-listesi").innerHTML = SUSLER.map((s) => `
  <li>
    <img class="sus-kucuk" src="img/sus/${s.id}.webp" alt="" width="720" height="720" loading="lazy">
    <span>
      <strong>${s.ad}</strong>
      <a href="${s.sayfa}">${s.kisi}</a>, <a href="${s.lisansAdresi}">${s.lisans}</a>. ${s.degisiklik}
    </span>
  </li>`).join("");
