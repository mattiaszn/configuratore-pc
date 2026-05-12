const mongoose = require("mongoose");

const ComponenteSchema = new mongoose.Schema({
  id:          { type: String, required: true, unique: true },
  categoria:   { type: String, required: true }, // cpu, motherboard, gpu, ram, storage, psu, case
  nome:        { type: String, required: true },
  brand:       { type: String },
  prezzo:      { type: Number, required: true },
  profili:     { type: [String], default: [] },
  amazon_url:  { type: String, default: "" },

  // CPU
  socket:         { type: String },
  // Motherboard
  chipset:        { type: String },
  socket_mb:      { type: String },
  formato_mb:     { type: String },
  // GPU
  vram:           { type: String },
  // RAM
  capacita:       { type: String },
  // Storage
  tipo:           { type: String },
  // PSU
  watt:           { type: Number },
  certificazione: { type: String },
  // Case
  formato:        { type: String },
}, { timestamps: true });

module.exports = mongoose.model("Componente", ComponenteSchema);
