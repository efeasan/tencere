/* HAKKINDA: fotoğraf kaynaklarını tarif verisinden listeler */

document.querySelector("#kaynak-listesi").innerHTML = TARIFLER.map((t) => `
  <li>
    <img src="img/kucuk/${t.id}.jpg" alt="" width="320" height="240" loading="lazy">
    <span>
      <strong>${t.ad}</strong>
      <a href="${t.foto.sayfa}">${t.foto.kisi}</a>, <a href="${t.foto.lisansAdresi}">${t.foto.lisans}</a>
    </span>
  </li>`).join("");
