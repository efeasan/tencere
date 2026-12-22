/* HAKKINDA: fotoğraf kaynaklarını tarif verisinden listeler */

document.querySelector("#kaynak-listesi").innerHTML = TARIFLER.map((t) => `
  <li>
    ${tabakHTML(t)}
    <span>
      <strong>${t.ad}</strong>
      <a href="${t.foto.sayfa}">${t.foto.kisi}</a>, <a href="${t.foto.lisansAdresi}">${t.foto.lisans}</a>
    </span>
  </li>`).join("");
