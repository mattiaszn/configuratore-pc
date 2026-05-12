# 💻 Configuratore PC

> Tesina di diploma — Mattia Sznicer  
> ENAIP Mantova | Indirizzo Informatica | A.S. 2025/2026

---

## Descrizione

Web application che permette di configurare un PC personalizzato scegliendo i componenti in base al proprio profilo d'uso e budget. Il sistema verifica la compatibilità tra i componenti e genera un preventivo finale.

---

## Tecnologie utilizzate

- **Node.js** — runtime JavaScript
- **Express.js** — framework web
- **EJS** — template engine per le viste
- **Bootstrap 5** — framework CSS per l'interfaccia
- **JSON** — archiviazione dati componenti

---

## Avvio del progetto

```bash
# Installa le dipendenze
npm install

# Avvia il server in modalità sviluppo
npm start

# Apri il browser su:
http://localhost:3005
```

---

## Struttura cartelle

```
Configuratore_PC/
├── app.js              ← Entry point
├── package.json        ← Dipendenze
├── .env                ← Configurazione
├── Routes/             ← Route Express
├── views/              ← Pagine EJS
│   ├── Layouts/        ← Layout condivisi
│   └── Pages/          ← Pagine del progetto
├── public/             ← Asset statici (CSS, JS, img)
└── data/               ← Dati JSON componenti
```

---

## File di progetto (memoria)

| File | Descrizione |
|------|-------------|
| `MEMORIA.md` | Stato corrente, decisioni, note sessioni |
| `CHANGELOG.md` | Storico di tutte le modifiche |
| `ARCHITETTURA.md` | Struttura tecnica e dati |
| `README.md` | Questo file |

---

## Autore

**Mattia Sznicer** — ENAIP Mantova, Aprile 2026
