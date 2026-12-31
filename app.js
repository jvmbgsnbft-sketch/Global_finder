const nameInput = document.querySelector("#person");
const countryInput = document.querySelector("#country");
const cityInput = document.querySelector("#city");
const notice = document.querySelector("#notice");

function search() {
  const name = nameInput.value.trim();
  if (!name) {
    notice.textContent = "Escribe el nombre o las palabras clave que deseas buscar.";
    nameInput.focus();
    return;
  }
  const country = countryInput.value;
  const city = cityInput.value.trim();
  const kind = document.querySelector('input[name="kind"]:checked').value;
  let query = `"${name}"`;
  if (country) query += ` "${country}"`;
  if (city) query += ` "${city}"`;

  if (kind === "professional") query += " (perfil profesional OR LinkedIn)";
  if (kind === "public") query += " (perfil público OR sitio oficial)";
  if (kind === "business") query += " (negocio OR empresa OR dirección comercial)";

  notice.textContent = "Abriendo resultados públicos en Google…";
  const url = "https://www.google.com/search?q=" + encodeURIComponent(query);
  window.open(url, "_blank", "noopener,noreferrer");
}
document.querySelector("#searchBtn").addEventListener("click", search);
nameInput.addEventListener("keydown", e => { if (e.key === "Enter") search(); });
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
