/* Hakkında sayfası: fotoğraf kaynaklarını veri.js dosyasından listeler */

document.getElementById("kaynak-listesi").innerHTML = Object.values(FOTOGRAFLAR)
  .map((foto) => `
    <li>
      <strong>${foto.yemek}</strong>:
      <a href="${foto.sayfa}">${foto.kisi}</a>,
      ${foto.lisansAdresi ? `<a href="${foto.lisansAdresi}">${foto.lisans}</a>` : foto.lisans}
    </li>`)
  .join("");
