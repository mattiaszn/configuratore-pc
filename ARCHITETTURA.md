# 🏗️ ARCHITETTURA - Configuratore PC

Documento tecnico che descrive l'architettura dell'applicazione.

---

## 📁 STRUTTURA CARTELLE PROGETTO

```
Configuratore_PC/
│
├── 📄 app.js                        ← Entry point Node.js / Express
├── 📄 package.json                  ← Dipendenze npm
├── 📄 .env                          ← Variabili d'ambiente (porta, ecc.)
├── 📄 .gitignore
│
├── 📁 Routes/
│   ├── 📄 public.routes.js          ← Mappa URL del progetto
│   └── 📄 routes.routes.js          ← Handler delle route Express
│
├── 📁 views/
│   ├── 📁 Layouts/                  ← Layout EJS condivisi
│   │   ├── 📄 index.ejs             ← Layout principale (con sidebar+header)
│   │   ├── 📄 index-without-nav.ejs ← Layout senza navigazione (login)
│   │   ├── 📄 header.ejs            ← Header dell'app
│   │   ├── 📄 sidebar.ejs           ← Sidebar di navigazione
│   │   ├── 📄 head.ejs              ← Tag <head> HTML
│   │   ├── 📄 meta.ejs              ← Meta tag
│   │   ├── 📄 style.ejs             ← Link CSS
│   │   └── 📄 script.ejs            ← Script JS a fondo pagina
│   │
│   └── 📁 Pages/                    ← Pagine specifiche del progetto
│       ├── 📄 login.ejs             ← Pagina login/ingresso
│       ├── 📄 dashboard.ejs         ← Home / Dashboard
│       ├── 📄 configuratore.ejs     ← Selezione componenti (pagina principale)
│       ├── 📄 risultato.ejs         ← Riepilogo configurazione
│       └── 📄 preventivo.ejs        ← Export/stampa preventivo
│
├── 📁 public/
│   └── 📁 assets/                   ← CSS, JS, immagini (dal template)
│       ├── 📁 css/
│       ├── 📁 js/
│       └── 📁 img/
│
└── 📁 data/                         ← Dati JSON statici
    ├── 📄 components.json           ← Catalogo componenti PC
    ├── 📄 profiles.json             ← Profili d'uso predefiniti
    └── 📄 compatibility.json        ← Regole compatibilità

```

---

## 🔄 FLUSSO APPLICAZIONE

```
Utente apre il browser
        │
        ▼
   GET /login
   (pagina di ingresso)
        │
        ▼
   GET /configuratore
   ┌─────────────────────────────┐
   │  1. Seleziona profilo d'uso │
   │  2. Seleziona CPU           │
   │  3. Seleziona GPU           │
   │  4. Seleziona RAM           │
   │  5. Seleziona Storage       │
   │  6. Seleziona Alimentatore  │
   │  7. Seleziona Case          │
   └─────────────────────────────┘
        │
        ▼
   POST /risultato
   (verifica compatibilità + calcolo prezzo)
        │
        ▼
   GET /preventivo
   (riepilogo stampabile)
```

---

## 🗃️ STRUTTURA DATI JSON

### components.json
```json
{
  "cpu": [
    {
      "id": "cpu-001",
      "nome": "Intel Core i5-13600K",
      "brand": "Intel",
      "socket": "LGA1700",
      "prezzo": 299,
      "profili": ["gaming", "lavoro"]
    }
  ],
  "gpu": [...],
  "ram": [...],
  "storage": [...],
  "alimentatore": [...],
  "case": [...]
}
```

### profiles.json
```json
[
  {
    "id": "gaming",
    "nome": "Gaming",
    "descrizione": "PC ottimizzato per i videogiochi",
    "icona": "🎮",
    "budget_consigliato": 1200
  },
  {
    "id": "ufficio",
    "nome": "Ufficio / Studio",
    "descrizione": "PC per lavoro e produttività",
    "icona": "💼",
    "budget_consigliato": 600
  }
]
```

### compatibility.json
```json
{
  "regole": [
    {
      "tipo": "cpu-scheda_madre",
      "descrizione": "CPU e scheda madre devono avere lo stesso socket"
    }
  ]
}
```

---

## ⚙️ CONFIGURAZIONE EXPRESS (app.js pulito)

```javascript
const express = require("express");
const app = express();
const path = require("path");
const expressLayouts = require("express-ejs-layouts");
const session = require("express-session");
require("dotenv").config();

const port = process.env.PORT || 3005;

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({ resave: false, saveUninitialized: true, secret: "configuratore-pc" }));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(expressLayouts);
app.set("layout", "Layouts/index");

const route = require("./Routes/routes.routes");
app.use("/", route);

app.listen(port, () => console.log(`Server avviato su http://localhost:${port}`));
```

---

## 🔌 ROUTE PRINCIPALI

| Metodo | URL | Descrizione |
|--------|-----|-------------|
| GET | `/` | Redirect a `/login` |
| GET | `/login` | Pagina di ingresso |
| GET | `/configuratore` | Pagina configuratore principale |
| POST | `/configuratore` | Elabora la selezione e redirect a risultato |
| GET | `/risultato` | Mostra riepilogo configurazione |
| GET | `/preventivo` | Pagina stampa preventivo |

---

## 📦 DIPENDENZE NPM

```json
{
  "express": "^4.21.2",
  "ejs": "^3.1.10",
  "express-ejs-layouts": "^2.5.1",
  "express-session": "^1.18.1",
  "dotenv": "^16.4.7",
  "nodemon": "^3.1.9"
}
```

> Rispetto al template originale, sono state rimosse le dipendenze non necessarie:
> webpack, mongoose, babel, css-loader, ecc.
