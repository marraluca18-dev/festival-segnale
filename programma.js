
const contenitore = document.getElementById("eventi");

const urlEventi = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSUlsQ4tWwz5Ckqil6tVT7EcdcruJ_b-dsosz48MbdWaJ03plVLIMVlZju19_n6Ih8MrxiJ8918xJ62/pub?gid=476485409&single=true&output=csv";

const urlSedi = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSUlsQ4tWwz5Ckqil6tVT7EcdcruJ_b-dsosz48MbdWaJ03plVLIMVlZju19_n6Ih8MrxiJ8918xJ62/pub?gid=485529771&single=true&output=csv";

// Funzione per leggere i dati CSV da Google Sheets
async function leggiCSV(url, campiRichiesti) {
  const risposta = await fetch(url);

  if (!risposta.ok) {
    throw new Error("Errore nel caricamento del CSV");
  }

  const testo = await risposta.text();

  const risultato = Papa.parse(testo, {
    header: true,
    skipEmptyLines: "greedy",
    dynamicTyping: false
  });

  if (
    risultato.errors.length > 0 ||
    !campiRichiesti.every(campo =>
      risultato.meta.fields?.includes(campo)
    )
  ) {
    throw new Error("CSV non valido");
  }

  return risultato.data;
}

// Caricamento degli eventi e delle sedi
Promise.all([
  leggiCSV(urlEventi, [
    "id", "titolo", "data", "orario", "categoria",
    "descrizione", "immagine", "immagine_alt", "sede_id"
  ]),
  leggiCSV(urlSedi, ["id", "nome", "indirizzo"])
])
.then(([eventi, sedi]) => {
  contenitore.innerHTML = "";

  if (eventi.length === 0) {
    contenitore.innerHTML = "<p>Nessun evento disponibile.</p>";
    return;
  }

  eventi.forEach(evento => {
    const sede = sedi.find(sede => sede.id === evento.sede_id);

    const dataFormattata = new Date(evento.data + "T00:00:00")
      .toLocaleDateString("it-IT", {
        weekday: "long",
        day: "numeric",
        month: "long"
      });

    contenitore.innerHTML += `
      <article class="event-card">
        <img src="${evento.immagine}" alt="${evento.immagine_alt}" width="900" height="600">
        <div class="event-body">
          <p class="event-meta">${dataFormattata.charAt(0).toUpperCase() + dataFormattata.slice(1)} · ${evento.orario} · ${evento.categoria}</p>
          <h3>${evento.titolo}</h3>
          <p>${evento.descrizione}</p>
          <p class="event-place"><strong>Sede:</strong> ${sede?.nome ?? "Sede da definire"}</p>
        </div>
      </article>
    `;
  });
})
.catch(errore => {
  contenitore.innerHTML = "<p>Impossibile caricare il programma. Riprova più tardi.</p>";
  console.error(errore);
});
