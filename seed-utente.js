/**
 * seed-utente.js — Crea il primo utente admin
 * Esegui con: node seed-utente.js
 *
 * Puoi modificare username, email e password qui sotto
 * prima di eseguire lo script.
 */

require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt   = require("bcryptjs");
const Utente   = require("./models/Utente");

// ── Dati utente da creare ─────────────────────────────
const UTENTE = {
  username: "mattia",
  email:    "mattia@enaip.it",
  password: "Admin1234!",   // ← cambia questa password
  nome:     "Mattia",
  cognome:  "Sznicer",
  ruolo:    "admin",
};
// ─────────────────────────────────────────────────────

async function seedUtente() {
  try {
    console.log("🔌 Connessione a MongoDB Atlas...");
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connesso!\n");

    // Controlla se esiste già
    const esiste = await Utente.findOne({ username: UTENTE.username });
    if (esiste) {
      console.log(`⚠️  Utente "${UTENTE.username}" già esistente.`);
      console.log("   Eliminalo prima con: Utente.deleteOne({ username: '...' })");
      console.log("   Oppure cambia il campo username nello script.");
      return;
    }

    // Hash della password (10 rounds = buon equilibrio sicurezza/velocità)
    const passwordHash = await bcrypt.hash(UTENTE.password, 10);

    await Utente.create({
      username:     UTENTE.username,
      email:        UTENTE.email,
      passwordHash,
      nome:         UTENTE.nome,
      cognome:      UTENTE.cognome,
      ruolo:        UTENTE.ruolo,
    });

    console.log("✅ Utente creato con successo!\n");
    console.log(`   Username : ${UTENTE.username}`);
    console.log(`   Email    : ${UTENTE.email}`);
    console.log(`   Password : ${UTENTE.password}`);
    console.log(`   Ruolo    : ${UTENTE.ruolo}`);
    console.log("\n🔐 La password è stata cifrata con bcrypt (10 rounds).");
    console.log("📌 Conserva queste credenziali — la password non è recuperabile dal DB.");

  } catch (err) {
    console.error("❌ Errore:", err.message);
  } finally {
    await mongoose.disconnect();
    console.log("\n🔌 Disconnesso da MongoDB.");
  }
}

seedUtente();
