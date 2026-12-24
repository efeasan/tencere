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
