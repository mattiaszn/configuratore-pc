# CHANGELOG — Configuratore PC

## Sessione 5 — 2026/05/05
### Aggiunte
- **Analisi Prestazioni** nella pagina Riepilogo (`risultato.ejs`):
  - Logica `valutaComponente()` con soglie min/ottimo per profilo e categoria
  - Punteggio 0-100 per ogni componente basato sul prezzo relativo alle soglie
  - Barra di punteggio globale animata con colore dinamico (verde/arancio/rosso)
  - Card dettaglio per ogni componente con livello: Ottimo ✅ / Adeguato ⚠️ / Inadeguato ❌
  - Sezione Suggerimenti con indicazioni specifiche per migliorare la configurazione
  - Colonna "Prestazioni" nella tabella componenti con badge colorato
  - Verdetto globale con 4 livelli: eccellente, compatibile, parzialmente adeguato, non adeguato
  - Requisiti definiti per tutti e 4 i profili (gaming, creativo, ufficio, studio)

---

## Sessione 4 — 2026/05/05
### Aggiunte
- **Scheda Madre** aggiunta come categoria componente tra CPU e GPU
- Seed aggiornato con 45 componenti totali (6-8 per categoria)
- `models/Componente.js` aggiornato con campi chipset, socket_mb, formato_mb
- `models/Preventivo.js` aggiornato con campo motherboard nei componenti
- `configuratore.ejs` aggiornato: step 3 = Scheda Madre, specifiche tecniche su ogni card
- `risultato.ejs`, `preventivo.ejs`, `preventivo-dettaglio.ejs` aggiornati con motherboard
- Route API aggiornata: `motherboard` aggiunto alle categorie valide
- Fix path assoluti CSS/JS in `head.ejs` e `script.ejs` (risolto problema layout su `/preventivi/:id`)

---

## Sessione 3 — 2026/05/04
### Aggiunte
- Integrazione MongoDB Atlas (cluster M0 free)
- `models/Anagrafica.js` — clienti con nome, cognome, email, telefono, indirizzo
- `models/Preventivo.js` — preventivo con riferimento cliente, componenti, totale, stato, note
- `seed.js` — importa 30 componenti + 4 profili
- API CRUD complete per anagrafiche e preventivi
- Pagina `anagrafiche.ejs` — lista, ricerca live, modal nuovo/modifica/elimina
- Pagina `preventivi.ejs` — storico con badge stato, click su riga apre dettaglio
- Pagina `preventivo-dettaglio.ejs` — visualizzazione, modifica, cambio cliente/componenti, stampa, elimina
- Pagina `preventivo.ejs` aggiornata — selezione/creazione cliente + salvataggio in DB
- Numerazione automatica preventivi: PC-ANNO-XXXX
- Bottoni Amazon in tutte le pagine

---

## Sessione 1-2 — Setup iniziale
- Progetto Node.js + Express + EJS + Bootstrap
- Struttura cartelle, routing, layout sidebar, login, configuratore base
