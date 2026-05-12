# MEMORIA PROGETTO — Configuratore PC
# ENAIP Mantova | Studente: Mattia Sznicer | A.S. 2025/2026

---

## STATO ATTUALE: ✅ Sessione 7 completata

---

## STACK TECNOLOGICO
- **Backend:** Node.js + Express.js
- **Frontend:** EJS + Bootstrap 5 + Tabler Icons
- **Database:** MongoDB Atlas (cluster M0 free, regione Frankfurt)
- **ODM:** Mongoose
- **Sicurezza:** bcryptjs (hash password 10 rounds) + express-session
- **Dev tools:** nodemon, dotenv

## AVVIO PROGETTO
```
cd C:\Users\matti\Desktop\Tesina\Configuratore_PC
npm start
→ http://localhost:3005
```

## CREDENZIALI DEFAULT
- **Username:** mattia
- **Password:** Admin1234!
- (create con: node seed-utente.js)

## STRUTTURA CARTELLE
```
Configuratore_PC/
├── app.js                        ← Entry point, connessione MongoDB
├── seed.js                       ← Popola DB con 45 componenti + 4 profili
├── seed-utente.js                ← Crea utente admin con password cifrata
├── check-db.js                   ← Verifica contenuto DB (utility)
├── .env                          ← MONGODB_URI + PORT
├── models/
│   ├── Componente.js             ← Schema componenti hardware
│   ├── Profilo.js                ← Schema profili d'uso
│   ├── Anagrafica.js             ← Schema clienti
│   ├── Preventivo.js             ← Schema preventivi
│   └── Utente.js                 ← Schema utenti con passwordHash
├── Routes/
│   ├── public.routes.js          ← Definizione path URL
│   └── routes.routes.js          ← Router Express + API REST + auth
├── views/
│   ├── Layouts/
│   │   ├── index.ejs             ← Layout principale con sidebar
│   │   ├── index-without-nav.ejs ← Layout login
│   │   ├── head.ejs              ← CSS (path assoluti con /)
│   │   ├── script.ejs            ← JS (path assoluti con /)
│   │   ├── sidebar.ejs           ← Navigazione laterale
│   │   └── header.ejs            ← Barra superiore con nome utente + logout
│   └── Pages/
│       ├── login.ejs             ← Form login con errori + mostra/nascondi password
│       ├── dashboard.ejs         ← KPI + grafici Chart.js
│       ├── configuratore.ejs     ← Step 1-8, salva tutti i campi tecnici in sessionStorage
│       ├── risultato.ejs         ← Compatibilità HW + analisi prestazioni + bottoni Correggi
│       ├── preventivo.ejs        ← Generazione preventivo + salvataggio DB
│       ├── preventivo-dettaglio.ejs ← Dettaglio/modifica preventivo salvato
│       ├── preventivi.ejs        ← Lista con filtri e ricerca avanzata
│       ├── anagrafiche.ejs       ← Gestione clienti CRUD
│       └── reset.ejs             ← Svuota sessionStorage e torna al configuratore
└── public/
    └── assets/                   ← CSS, JS, immagini template
```

---

## DATABASE MONGODB ATLAS
- **Cluster:** ConfiguratorePC (M0 free)
- **DB:** configuratorePC
- **Collezioni:**
  - `componentes` — 45 componenti (8 CPU, 6 MB, 7 GPU, 6 RAM, 6 Storage, 6 PSU, 6 Case)
  - `profilos` — 4 profili (gaming, ufficio, studio, creativo)
  - `anagraficas` — clienti (CRUD completo)
  - `preventivos` — preventivi salvati (con populate cliente)
  - `utentes` — utenti con passwordHash bcrypt

---

## AUTENTICAZIONE
- **bcryptjs** — hash password con 10 rounds
- **express-session** — sessione server-side
- **requireAuth** — middleware che protegge TUTTE le pagine e API
- **Sessione contiene:** id, username, nome, cognome, email, ruolo (MAI la password)
- **Logout:** GET /logout → distrugge sessione → redirect login
- **Header:** mostra nome utente reale dalla sessione + iniziale colorata

---

## COMPATIBILITÀ HARDWARE (risultato.ejs)
Controlli implementati:
1. **Socket CPU ↔ Scheda Madre** — LGA1700/AM5/AM4 devono coincidere
2. **RAM DDR4/DDR5 ↔ Scheda Madre** — basato su chipset (B650→DDR5, B450→DDR4, ecc.)
3. **Wattaggio PSU** — consumo stimato CPU+GPU+80W base vs watt PSU
4. **Formato Case ↔ Scheda Madre** — ATX/Micro-ATX/Mini-ITX
- ❌ Errore → bottone "Genera Preventivo" bloccato + bottoni "Correggi →" su ogni card
- ⚠️ Warning → avviso ma si può procedere
- ✅ OK → tutto compatibile
- Badge "Non Compatibile" (nero) nelle card Analisi Prestazioni per componenti incompatibili
- Bottoni diretti per correggere ogni componente incompatibile (/configuratore#categoria)

---

## ANALISI PRESTAZIONI (risultato.ejs)
- Soglie min/ottimo per ogni categoria e profilo
- Punteggio 0-100 per componente (esclusi incompatibili dal calcolo)
- Livelli: Ottimo ✅ / Adeguato ⚠️ / Inadeguato ❌ / Non Compatibile ⬛
- Suggerimenti specifici per migliorare (solo componenti compatibili)

---

## API REST DISPONIBILI
| Metodo | Endpoint                    | Auth | Descrizione                        |
|--------|-----------------------------|------|------------------------------------|
| GET    | /api/profili                | ✅   | Lista profili d'uso                |
| GET    | /api/componenti/:categoria  | ✅   | Componenti per categoria e profilo |
| GET    | /api/anagrafiche            | ✅   | Lista/ricerca clienti (?q=)        |
| POST   | /api/anagrafiche            | ✅   | Crea cliente                       |
| PUT    | /api/anagrafiche/:id        | ✅   | Modifica cliente                   |
| DELETE | /api/anagrafiche/:id        | ✅   | Elimina cliente                    |
| GET    | /api/preventivi             | ✅   | Lista preventivi                   |
| GET    | /api/preventivi/:id         | ✅   | Singolo preventivo                 |
| POST   | /api/preventivi             | ✅   | Crea preventivo                    |
| PUT    | /api/preventivi/:id         | ✅   | Aggiorna preventivo                |
| DELETE | /api/preventivi/:id         | ✅   | Elimina preventivo                 |
| GET    | /api/stats                  | ✅   | Statistiche dashboard              |

---

## FLUSSO APPLICAZIONE
```
Login (bcrypt) → Dashboard → Configuratore
  → (profilo + 7 componenti con campi tecnici salvati in sessionStorage)
  → Riepilogo (compatibilità HW + analisi prestazioni + bottoni Correggi)
  → Preventivo (selezione cliente + salvataggio DB)
  → Preventivi Salvati (filtri/ricerca) → Dettaglio
  → Anagrafiche (CRUD clienti)
  → Logout
```

---

## TESTI PRESENTAZIONE
- Scritti nella Sessione 7
- 13 slide con testi specifici e dettagliati
- ~2.275 parole totali
- Argomento: creazione Web App con AI (Claude di Anthropic)
- Linguaggio accessibile, non tecnico-programmativo
- Include dati reali: 45 componenti, 5 collezioni DB, 12 API, 6 sessioni di lavoro, ~3.500 righe di codice

---

## NOTE TECNICHE IMPORTANTI
- Path CSS/JS assoluti (con /) in head.ejs e script.ejs
- `prevId` passato dal server solo per /preventivi/:id, inizializzato a '' nel layout
- sessionStorage mantiene la configurazione tra pagine
- Il configuratore salva TUTTI i campi tecnici (socket, chipset, watt, formato, ecc.)
- Usare /reset per svuotare il sessionStorage senza DevTools
- seed-utente.js va eseguito UNA VOLTA sola per creare l'admin
- risultato.ejs riscritto completamente nella Sessione 7 dopo corruzione parziale

---

## PROSSIMI POSSIBILI SVILUPPI
- [ ] Gestione componenti da UI (CRUD senza seed)
- [ ] Export Excel lista preventivi
- [ ] Pagina profilo utente (cambio password)
- [ ] Gestione multi-utente (aggiunta nuovi utenti da UI)
- [ ] Email automatica al cliente con PDF preventivo
