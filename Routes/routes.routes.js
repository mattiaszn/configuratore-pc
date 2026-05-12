const express       = require("express");
const bcrypt        = require("bcryptjs");
const route         = express.Router();
const public_routes = require("./public.routes");
const Componente    = require("../models/Componente");
const Profilo       = require("../models/Profilo");
const Anagrafica    = require("../models/Anagrafica");
const PreventivoM   = require("../models/Preventivo");
const Utente        = require("../models/Utente");

const LAYOUT_NAV    = "Layouts/index";
const LAYOUT_NO_NAV = "Layouts/index-without-nav";

// ════════════════════════════════════════════════════
//  MIDDLEWARE — active_path + utente in sessione
// ════════════════════════════════════════════════════

route.use(function (req, res, next) {
  res.locals.routes      = public_routes;
  res.locals.active_path = req.path.replace("/", "");
  res.locals.utente      = req.session.utente || null;
  next();
});

// ════════════════════════════════════════════════════
//  MIDDLEWARE — Protezione pagine (richiede login)
// ════════════════════════════════════════════════════

function requireAuth(req, res, next) {
  if (req.session && req.session.utente) return next();
  res.redirect(public_routes.login);
}

// ════════════════════════════════════════════════════
//  API — COMPONENTI & PROFILI
// ════════════════════════════════════════════════════

route.get("/api/profili", requireAuth, async (req, res) => {
  try { res.json(await Profilo.find({}).lean()); }
  catch { res.status(500).json({ errore: "Errore profili" }); }
});

route.get("/api/componenti/:categoria", requireAuth, async (req, res) => {
  try {
    const { categoria } = req.params;
    const { profilo }   = req.query;
    const valide = ["cpu","motherboard","gpu","ram","storage","psu","case"];
    if (!valide.includes(categoria)) return res.status(404).json({ errore: "Categoria non trovata" });
    let query = { categoria };
    if (profilo) query.profili = profilo;
    let items = await Componente.find(query).lean();
    if (items.length === 0) items = await Componente.find({ categoria }).lean();
    res.json(items);
  } catch { res.status(500).json({ errore: "Errore componenti" }); }
});

// ════════════════════════════════════════════════════
//  API — ANAGRAFICHE
// ════════════════════════════════════════════════════

route.get("/api/anagrafiche", requireAuth, async (req, res) => {
  try {
    const { q } = req.query;
    let filtro = {};
    if (q?.trim()) {
      const regex = new RegExp(q.trim(), "i");
      filtro = { $or: [{ nome: regex }, { cognome: regex }, { email: regex }] };
    }
    res.json(await Anagrafica.find(filtro).sort({ cognome: 1 }).limit(50).lean());
  } catch { res.status(500).json({ errore: "Errore anagrafiche" }); }
});

route.get("/api/anagrafiche/:id", requireAuth, async (req, res) => {
  try {
    const c = await Anagrafica.findById(req.params.id).lean();
    if (!c) return res.status(404).json({ errore: "Cliente non trovato" });
    res.json(c);
  } catch { res.status(500).json({ errore: "Errore" }); }
});

route.post("/api/anagrafiche", requireAuth, async (req, res) => {
  try {
    const { nome, cognome, email, telefono, indirizzo } = req.body;
    if (!nome || !cognome || !email)
      return res.status(400).json({ errore: "Nome, cognome ed email sono obbligatori" });
    const esiste = await Anagrafica.findOne({ email: email.toLowerCase().trim() });
    if (esiste) return res.status(409).json({ errore: "Email già registrata", cliente: esiste });
    res.status(201).json(await Anagrafica.create({ nome, cognome, email, telefono, indirizzo }));
  } catch (err) { res.status(500).json({ errore: err.message }); }
});

route.put("/api/anagrafiche/:id", requireAuth, async (req, res) => {
  try {
    const a = await Anagrafica.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!a) return res.status(404).json({ errore: "Cliente non trovato" });
    res.json(a);
  } catch (err) { res.status(500).json({ errore: err.message }); }
});

route.delete("/api/anagrafiche/:id", requireAuth, async (req, res) => {
  try { await Anagrafica.findByIdAndDelete(req.params.id); res.json({ ok: true }); }
  catch { res.status(500).json({ errore: "Errore eliminazione" }); }
});

// ════════════════════════════════════════════════════
//  API — PREVENTIVI
// ════════════════════════════════════════════════════

async function generaNumero() {
  const anno  = new Date().getFullYear();
  const count = await PreventivoM.countDocuments();
  return `PC-${anno}-${String(count + 1).padStart(4, "0")}`;
}

route.post("/api/preventivi", requireAuth, async (req, res) => {
  try {
    const { clienteId, profilo, componenti, totale, note } = req.body;
    if (!clienteId || !profilo || !componenti || totale === undefined)
      return res.status(400).json({ errore: "Dati mancanti" });
    const cliente = await Anagrafica.findById(clienteId);
    if (!cliente) return res.status(404).json({ errore: "Cliente non trovato" });
    const numero   = await generaNumero();
    const prev     = await PreventivoM.create({ numero, cliente: clienteId, profilo, componenti, totale, note: note || "" });
    const popolato = await PreventivoM.findById(prev._id).populate("cliente").lean();
    res.status(201).json(popolato);
  } catch (err) { res.status(500).json({ errore: err.message }); }
});

route.get("/api/preventivi", requireAuth, async (req, res) => {
  try { res.json(await PreventivoM.find({}).populate("cliente").sort({ createdAt: -1 }).lean()); }
  catch { res.status(500).json({ errore: "Errore" }); }
});

route.get("/api/preventivi/:id", requireAuth, async (req, res) => {
  try {
    const prev = await PreventivoM.findById(req.params.id).populate("cliente").lean();
    if (!prev) return res.status(404).json({ errore: "Preventivo non trovato" });
    res.json(prev);
  } catch { res.status(500).json({ errore: "Errore" }); }
});

route.put("/api/preventivi/:id", requireAuth, async (req, res) => {
  try {
    const { stato, note, componenti, totale, clienteId } = req.body;
    const upd = {};
    if (stato !== undefined)  upd.stato      = stato;
    if (note  !== undefined)  upd.note       = note;
    if (componenti)           upd.componenti = componenti;
    if (totale !== undefined) upd.totale     = totale;
    if (clienteId)            upd.cliente    = clienteId;
    const a = await PreventivoM.findByIdAndUpdate(req.params.id, upd, { new: true }).populate("cliente").lean();
    if (!a) return res.status(404).json({ errore: "Preventivo non trovato" });
    res.json(a);
  } catch (err) { res.status(500).json({ errore: err.message }); }
});

route.delete("/api/preventivi/:id", requireAuth, async (req, res) => {
  try { await PreventivoM.findByIdAndDelete(req.params.id); res.json({ ok: true }); }
  catch { res.status(500).json({ errore: "Errore eliminazione" }); }
});

// ════════════════════════════════════════════════════
//  API — STATISTICHE DASHBOARD
// ════════════════════════════════════════════════════

route.get("/api/stats", requireAuth, async (req, res) => {
  try {
    const [totPreventivi, totClienti, totComponenti, preventivi] = await Promise.all([
      PreventivoM.countDocuments(),
      Anagrafica.countDocuments(),
      Componente.countDocuments(),
      PreventivoM.find({}).populate("cliente", "nome cognome").lean(),
    ]);

    const fatturatoTotale = preventivi.reduce((s, p) => s + (p.totale || 0), 0);
    const fatturatoMedio  = totPreventivi > 0 ? Math.round(fatturatoTotale / totPreventivi) : 0;

    const perProfilo = {};
    preventivi.forEach(p => { perProfilo[p.profilo] = (perProfilo[p.profilo] || 0) + 1; });

    const perStato = { bozza: 0, inviato: 0, accettato: 0, rifiutato: 0 };
    preventivi.forEach(p => { perStato[p.stato] = (perStato[p.stato] || 0) + 1; });

    const oggi = new Date();
    const perMese = [];
    for (let i = 5; i >= 0; i--) {
      const inizio   = new Date(oggi.getFullYear(), oggi.getMonth() - i, 1);
      const fine     = new Date(oggi.getFullYear(), oggi.getMonth() - i + 1, 1);
      const label    = inizio.toLocaleDateString("it-IT", { month: "short", year: "2-digit" });
      const del_mese = preventivi.filter(p => { const d = new Date(p.createdAt); return d >= inizio && d < fine; });
      perMese.push({ label, count: del_mese.length, fatturato: del_mese.reduce((s, p) => s + (p.totale || 0), 0) });
    }

    const profiloTop = Object.entries(perProfilo).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";
    const ultimi = preventivi
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5)
      .map(p => ({
        id: p._id, numero: p.numero,
        cliente: p.cliente ? `${p.cliente.cognome} ${p.cliente.nome}` : "—",
        profilo: p.profilo, totale: p.totale, stato: p.stato,
        data: new Date(p.createdAt).toLocaleDateString("it-IT"),
      }));

    res.json({ totPreventivi, totClienti, totComponenti, fatturatoTotale, fatturatoMedio, perProfilo, perStato, perMese, profiloTop, ultimi });
  } catch (err) { res.status(500).json({ errore: err.message }); }
});

// ════════════════════════════════════════════════════
//  AUTENTICAZIONE
// ════════════════════════════════════════════════════

// Root → redirect
route.get("/", (req, res) => {
  if (req.session?.utente) return res.redirect(public_routes.dashboard);
  res.redirect(public_routes.login);
});

// Login GET
route.get(public_routes.login, (req, res) => {
  if (req.session?.utente) return res.redirect(public_routes.dashboard);
  res.render(LAYOUT_NO_NAV, {
    layout:   LAYOUT_NO_NAV,
    title:    "Accedi",
    page_path:"login",
    errore:   null,
    username: "",
  });
});

// Login POST — verifica con bcrypt
route.post(public_routes.login, async (req, res) => {
  const { username, password } = req.body;

  const renderErrore = (msg) => res.render(LAYOUT_NO_NAV, {
    layout:    LAYOUT_NO_NAV,
    title:     "Accedi",
    page_path: "login",
    errore:    msg,
    username:  username || "",
  });

  if (!username || !password)
    return renderErrore("Inserisci username e password.");

  try {
    // Cerca utente per username (case-insensitive)
    const utente = await Utente.findOne({ username: username.trim().toLowerCase() });
    if (!utente)
      return renderErrore("Username o password non corretti.");

    // Confronta password con hash
    const match = await bcrypt.compare(password, utente.passwordHash);
    if (!match)
      return renderErrore("Username o password non corretti.");

    // Login OK — salva in sessione (senza passwordHash!)
    req.session.utente = {
      id:       utente._id,
      username: utente.username,
      nome:     utente.nome,
      cognome:  utente.cognome,
      email:    utente.email,
      ruolo:    utente.ruolo,
    };

    res.redirect(public_routes.dashboard);
  } catch (err) {
    renderErrore("Errore del server. Riprova.");
  }
});

// Logout
route.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect(public_routes.login);
  });
});

// ════════════════════════════════════════════════════
//  PAGINE PROTETTE
// ════════════════════════════════════════════════════

route.get(public_routes.dashboard, requireAuth, (req, res) =>
  res.render(LAYOUT_NAV, { title: "Dashboard", page_path: "dashboard" }));

route.get(public_routes.configuratore, requireAuth, (req, res) =>
  res.render(LAYOUT_NAV, { title: "Configura il tuo PC", page_path: "configuratore" }));

route.get(public_routes.risultato, requireAuth, (req, res) =>
  res.render(LAYOUT_NAV, { title: "Riepilogo Configurazione", page_path: "risultato" }));

route.get(public_routes.preventivo, requireAuth, (req, res) =>
  res.render(LAYOUT_NAV, { title: "Preventivo", page_path: "preventivo" }));

route.get(public_routes.anagrafiche, requireAuth, (req, res) =>
  res.render(LAYOUT_NAV, { title: "Anagrafiche Clienti", page_path: "anagrafiche" }));

route.get(public_routes.preventivi, requireAuth, (req, res) =>
  res.render(LAYOUT_NAV, { title: "Preventivi Salvati", page_path: "preventivi" }));

route.get("/preventivi/:id", requireAuth, (req, res) =>
  res.render(LAYOUT_NAV, { title: "Dettaglio Preventivo", page_path: "preventivo-dettaglio", prevId: req.params.id }));

route.get("/reset", requireAuth, (req, res) =>
  res.render(LAYOUT_NAV, { title: "Reset Configurazione", page_path: "reset" }));

route.get("*", (req, res) => res.status(404).redirect(
  req.session?.utente ? public_routes.dashboard : public_routes.login
));

module.exports = route;
