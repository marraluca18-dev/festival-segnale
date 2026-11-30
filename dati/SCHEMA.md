# Schema dei dati — Segnale

Aggiornamento: 30 novembre 2026

## 1. Entità e sorgenti dei dati

- **Evento:** appuntamento del festival.
- **Sede:** luogo in cui si svolgono gli eventi.
- **Notizia:** articolo del feed RSS di ANSA Piemonte, mostrato nella Home.

Il Programma legge le schede `eventi` e `sedi` del foglio Google «Segnale — dati», pubblicate separatamente in formato CSV. La Home legge la scheda `notizie` dello stesso foglio. I file locali JSON e CSV di eventi e sedi sono copie dei dati iniziali, non sorgenti utilizzate dal Programma.

## 2. Campi delle entità

### Evento (scheda eventi)

| Campo | Tipo nel CSV | Esempio |
|---|---|---|
| id | Stringa | 1 |
| titolo | Stringa | Lettere in movimento |
| data | Stringa (AAAA-MM-GG) | 2026-06-12 |
| orario | Stringa (HH:MM) | 10:00 |
| categoria | Stringa | Incontro |
| descrizione | Stringa | Come cambia un messaggio quando cambiano le lettere? |
| immagine | Stringa | assets/lettere-in-movimento.svg |
| immagine_alt | Stringa | Lettere geometriche disposte su una griglia |
| sede_id | Stringa | 1 |

### Sede (scheda sedi)

| Campo | Tipo nel CSV | Esempio |
|---|---|---|
| id | Stringa | 1 |
| nome | Stringa | Officina Nord — Sede centrale |
| indirizzo | Stringa | Corso Duca degli Abruzzi 24, Torino |

### Notizia (scheda notizie)

| Campo | Tipo nel CSV | Contenuto |
|---|---|---|
| titolo | Stringa | Titolo dell’articolo |
| link | Stringa (URL) | Collegamento all’articolo originale |
| data | Stringa | Data di pubblicazione fornita dal feed |

## 3. Chiavi primarie

Evento e Sede utilizzano il campo `id` come chiave primaria logica. L’identificativo è univoco e stabile. Nei JSON originali è numerico, mentre nei CSV viene letto come testo: Papa Parse usa `dynamicTyping: false`. Il confronto tra `id` e `sede_id` avviene quindi tra stringhe. La scheda notizie non prevede una chiave primaria e non è collegata alle altre entità.

## 4. Relazione tra le entità

Una sede può ospitare più eventi; ciascun evento è associato a una sede tramite `Evento.sede_id`, che fa riferimento a `Sede.id`. La relazione è uno-a-molti (1:N). Se la sede non viene trovata, la scheda mostra «Sede da definire».

## 5. Quantità dei dati

I dati iniziali comprendono sei eventi e tre sedi, con due eventi per sede. La Home mostra al massimo cinque notizie.

## 6. Modalità di aggiornamento

Il responsabile modifica le schede Google senza intervenire sui file del sito né effettuare commit. La pubblicazione CSV rende i dati leggibili pubblicamente; la modifica del documento rimane riservata agli utenti autorizzati. Le modifiche possono richiedere alcuni minuti per comparire.

La scheda notizie usa `CHOOSECOLS` e `IMPORTFEED` per recuperare titolo, link e data dal feed RSS ANSA Piemonte. Uno script Google Apps Script associato al documento modifica ogni ora il parametro `?v=` dell'indirizzo nella formula A2, mediante l'attivatore `aggiornaNotizie`. La prima esecuzione è stata verificata; l'effettiva esecuzione periodica e l'aggiornamento del feed dipendono anche dai servizi Google. L'annotazione `@OnlyCurrentDoc` limita l'autorizzazione relativa ai fogli al documento corrente.

## 7. Informazioni mostrate e gestione degli errori

`programma.js` recupera i due CSV con `fetch()` e li interpreta con Papa Parse, utilizzando le intestazioni e ignorando le righe vuote. Genera le card con titolo, data, orario, categoria, descrizione, immagine, testo alternativo e nome della sede. Gestisce l'assenza di eventi, le sedi inesistenti e gli errori di caricamento.

`notizie.js` legge il CSV delle notizie, verifica le intestazioni e mostra fino a cinque titoli collegati agli articoli originali, con date formattate in italiano quando interpretabili. La fonte ANSA è indicata nella Home. Gli errori delle notizie sono gestiti separatamente dalle altre funzionalità.

Il meteo continua a utilizzare l'API Open-Meteo tramite `meteo.js`, nella pagina Info e luoghi.

## 8. Schema Evento–Sede

```mermaid
erDiagram
    SEDE ||--o{ EVENTO : ospita
    SEDE {
        string id PK
        string nome
        string indirizzo
    }
    EVENTO {
        string id PK
        string titolo
        string data
        string orario
        string categoria
        string descrizione
        string immagine
        string immagine_alt
        string sede_id FK
    }
```
