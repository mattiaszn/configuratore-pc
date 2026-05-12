const mongoose = require("mongoose");

const UtenteSchema = new mongoose.Schema({
  username:     { type: String, required: true, unique: true, trim: true },
  email:        { type: String, required: true, unique: true, trim: true, lowercase: true },
  passwordHash: { type: String, required: true },
  nome:         { type: String, default: "" },
  cognome:      { type: String, default: "" },
  ruolo:        { type: String, enum: ["admin", "utente"], default: "utente" },
}, { timestamps: true });

module.exports = mongoose.model("Utente", UtenteSchema);
