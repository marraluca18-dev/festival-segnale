# Resoconto del lavoro con l'AI — Segnale

Data: 24 novembre 2026

- Ho utilizzato ChatGPT per analizzare la consegna,
  suddividerla in piccoli passaggi e comprendere
  il funzionamento di JSON, JavaScript e API.

- Ho fornito i file originali del sito e ho chiesto
  di essere guidato una modifica alla volta, senza
  delegare la realizzazione completa del progetto.

- Ho completato personalmente i due file JSON e
  creato il documento SCHEMA.md con il diagramma
  delle relazioni in Mermaid, seguendo le indicazioni
  ricevute.

- Ho utilizzato e integrato il codice JavaScript
  suggerito per generare dinamicamente le schede
  degli eventi, collegare le sedi, gestire gli errori
  e recuperare i dati meteorologici da Open-Meteo.
  Ho mantenuto lo stile grafico del sito originale.

- Durante il lavoro ho riscontrato alcuni problemi:
  uno spazio nel nome della cartella dati impediva
  il caricamento dei JSON, un tag HTML era in eccesso
  e la sezione meteo era inizialmente posizionata
  fuori dal contenitore principale. Ho individuato
  e corretto questi problemi con il supporto dell'AI.

- Ho verificato progressivamente le modifiche
  attraverso l'anteprima locale e la console di
  Google Chrome. Ho eseguito tutti e cinque i test
  richiesti dalla consegna, ripristinando i file
  originali dopo ogni prova.

- Ho controllato la visualizzazione responsive
  del sito a 375, 768 e 1280 pixel.

- Infine, ho aggiornato la repository GitHub
  esistente e verificato il corretto funzionamento
  del sito pubblicato su GitHub Pages.

L'AI è stata utilizzata come supporto didattico,
per ricevere spiegazioni, suggerimenti di codice
e assistenza nella risoluzione dei problemi.
Le modifiche e le verifiche sono state effettuate
personalmente.

---

## Nuova consegna — Dati da un foglio di calcolo

Data: 30 novembre 2026

- Ho utilizzato ChatGPT per analizzare la nuova consegna e suddividere il lavoro in passaggi, mantenendo le personalizzazioni del sito precedente.
- Ho chiesto all'AI di convertire i JSON in CSV. Ho importato i sei eventi e le tre sedi in Google Sheets, mantenendo le intestazioni originali, e ho pubblicato separatamente le due schede in formato CSV.
- Ho integrato il codice suggerito per utilizzare Papa Parse e sostituire la lettura dei JSON locali con quella dei CSV online. Ho compreso che gli identificativi vengono letti come stringhe e che `sede_id` collega ogni evento alla sede.
- Ho svolto i quattro test del Programma richiesti: modifica del nome di una sede, sede inesistente, assenza di eventi ed errore di caricamento. Ho ottenuto i risultati previsti. Durante il secondo test avevo inizialmente modificato la colonna `id` anziché `sede_id`; ho corretto l'errore con il supporto dell'AI.
- Ho svolto anche la parte facoltativa, creando la scheda `notizie` e importando il feed RSS di ANSA Piemonte. Ho integrato la sezione nella Home con il codice suggerito per `notizie.js` e le regole CSS. Un errore iniziale era dovuto alle intestazioni con iniziale maiuscola; dopo averle corrette ho visualizzato le cinque notizie con le date in italiano.
- Ho configurato lo script di aggiornamento orario seguendo la consegna, aggiungendo su suggerimento dell'AI `@OnlyCurrentDoc` per limitare le autorizzazioni relative ai fogli. Ho verificato la prima esecuzione, la presenza dell'attivatore e il parametro `?v=` nella formula A2. La prima esecuzione automatica oraria non è ancora stata verificata.
- Ho inviato all'AI uno ZIP aggiornato per un controllo del codice e ho chiesto di aggiornare la documentazione e rigenerare le copie CSV. L'analisi del codice non sostituisce le prove in un browser reale: i controlli finali responsive, dei servizi esterni e della pubblicazione online restano da confermare.

L'AI è stata utilizzata per spiegazioni, conversione dei dati, suggerimenti di codice, risoluzione degli errori, revisione del progetto e aggiornamento della documentazione. Ho applicato le modifiche al sito e configurato personalmente Google Sheets e Apps Script.
