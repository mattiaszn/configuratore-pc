const mongoose = require("mongoose");

const PreventivoSchema = new mongoose.Schema({
  numero:     { type: String, required: true, unique: true },
  cliente:    { type: mongoose.Schema.Types.ObjectId, ref: "Anagrafica", required: true },
  profilo:    { type: String, required: true },
  componenti: {
    cpu:         { id: String, nome: String, brand: String, prezzo: Number, amazon_url: String },
    motherboard: { id: String, nome: String, brand: String, prezzo: Number, amazon_url: String },
    gpu:         { id: String, nome: String, brand: String, prezzo: Number, amazon_url: String },
    ram:         { id: String, nome: String, brand: String, prezzo: Number, amazon_url: String },
    storage:     { id: String, nome: String, brand: String, prezzo: Number, amazon_url: String },
    psu:         { id: String, nome: String, brand: String, prezzo: Number, amazon_url: String },
    case:        { id: String, nome: String, brand: String, prezzo: Number, amazon_url: String },
  },
  totale: { type: Number, required: true },
  note:   { type: String, default: "" },
  stato:  { type: String, enum: ["bozza","inviato","accettato","rifiutato"], default: "bozza" },
}, { timestamps: true });

module.exports = mongoose.model("Preventivo", PreventivoSchema);
