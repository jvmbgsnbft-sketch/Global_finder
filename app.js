const form = document.querySelector("#searchForm");
const nameInput = document.querySelector("#person");
const countryInput = document.querySelector("#country");
const cityInput = document.querySelector("#city");
const notice = document.querySelector("#notice");

const searchLabels = {
  professional: "perfiles profesionales",
  public: "páginas y menciones públicas",
  business: "negocios y empresas"
};

function buildSearchQuery() {
  const name = nameInput.value.trim();
  const country = countryInput.value.trim();
  const city = cityInput.value.trim();
  const kind = document.querySelector('input[name="kind"]:checked').value;

  const terms = [`"${name}"`];
  if (country) terms.push(`"${country}"`);
  if (city) terms.push(`"${city}"`);

  if (kind === "professional") {
    terms.push("(perfil profesional OR LinkedIn OR trayectoria profesional)");
  } else if (kind === "public") {
    terms.push("(sitio oficial OR perfil público OR entrevista OR publicación)");
  } else if (kind === "business") {
    terms.push("(empresa OR negocio OR sitio oficial OR directorio comercial)");
  }
  return terms.join(" ");
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const name = nameInput.value.trim();

  if (!name) {
    notice.textContent = "Escribe un nombre o palabras clave antes de buscar.";
    nameInput.focus();
    return;
  }

  const kind = document.querySelector('input[name="kind"]:checked').value;
  const query = buildSearchQuery();
  const url = `https://www.google.com/search?q=${encodeURIComponent(query)}`;

  notice.textContent = `Abriendo una búsqueda web de ${searchLabels[kind]}. Revisa cada resultado y su fuente original.`;
  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (!opened) {
    notice.textContent = "El navegador bloqueó la ventana. Permite ventanas emergentes o abre Google y pega tu búsqueda.";
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(error => {
      console.info("El modo sin conexión no está disponible:", error);
    });
  });
}
