
const contenitoreNotizie = document.getElementById("notizie");

const urlNotizie = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSUlsQ4tWwz5Ckqil6tVT7EcdcruJ_b-dsosz48MbdWaJ03plVLIMVlZju19_n6Ih8MrxiJ8918xJ62/pub?gid=157517236&single=true&output=csv";

async function caricaNotizie() {
  try {
    const risposta = await fetch(urlNotizie);

    if (!risposta.ok) {
      throw new Error("Errore nel caricamento");
    }

    const testo = await risposta.text();

    const risultato = Papa.parse(testo, {
      header: true,
      skipEmptyLines: "greedy",
      dynamicTyping: false
    });

    if (
      risultato.errors.length > 0 ||
      !["titolo", "link", "data"].every(campo =>
        risultato.meta.fields?.includes(campo)
      )
    ) {
      throw new Error("CSV non valido");
    }

    const notizie = risultato.data
      .filter(notizia => notizia.titolo && notizia.link)
      .slice(0, 5);

    contenitoreNotizie.innerHTML = "";

    if (notizie.length === 0) {
      contenitoreNotizie.textContent =
        "Nessuna notizia disponibile.";
      return;
    }

    notizie.forEach(notizia => {
      const articolo = document.createElement("article");
      articolo.className = "notizia-card";

      const data = document.createElement("p");
      data.className = "notizia-data";

      const dataOriginale = new Date(notizia.data);

      data.textContent = isNaN(dataOriginale.getTime())
        ? notizia.data
        : dataOriginale.toLocaleDateString("it-IT", {
            day: "numeric",
            month: "long",
            year: "numeric"
          });

      const titolo = document.createElement("h3");
      const link = document.createElement("a");

      const indirizzo = new URL(notizia.link);

      if (!["https:", "http:"].includes(indirizzo.protocol)) {
        return;
      }

      link.href = indirizzo.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = notizia.titolo;

      titolo.appendChild(link);
      articolo.append(data, titolo);
      contenitoreNotizie.appendChild(articolo);
    });

  } catch (errore) {
    contenitoreNotizie.textContent =
      "Impossibile caricare le notizie. Riprova più tardi.";

    console.error(errore);
  }
}

caricaNotizie();
