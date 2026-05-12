const mongoose = require("mongoose");

const AnagraficaSchema = new mongoose.Schema({
  nome:     { type: String, required: true, trim: true },
  cognome:  { type: String, required: true, trim: true },
  email:    { type: String, required: true, trim: true, lowercase: true },
  telefono: { type: String, trim: true, default: "" },
  indirizzo:{ type: String, trim: true, default: "" },
}, { timestamps: true });

// Indice per ricerca veloce
AnagraficaSchema.index({ cognome: "text", nome: "text", email: "text" });

module.exports = mongoose.model("Anagrafica", AnagraficaSchema);
