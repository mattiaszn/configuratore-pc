/**
 * check-db.js — Verifica cosa c'è nel database
 * Esegui con: node check-db.js
 */
require("dotenv").config();
const mongoose   = require("mongoose");
const Componente = require("./models/Componente");

async function check() {
  try {
    console.log("🔌 Connessione a MongoDB Atlas...");
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connesso!\n");

    const totale = await Componente.countDocuments();
    console.log(`📦 Totale componenti nel DB: ${totale}`);

    const categorie = ["cpu","motherboard","gpu","ram","storage","psu","case"];
    for (const cat of categorie) {
      const n     = await Componente.countDocuments({ categoria: cat });
      const items = await Componente.find({ categoria: cat }).select("nome prezzo").lean();
      console.log(`\n  📂 ${cat.toUpperCase()} (${n} elementi):`);
      items.forEach(i => console.log(`     - ${i.nome} (€${i.prezzo})`));
    }

  } catch (err) {
    console.error("❌ Errore:", err.message);
  } finally {
    await mongoose.disconnect();
    console.log("\n🔌 Disconnesso.");
  }
}

check();
