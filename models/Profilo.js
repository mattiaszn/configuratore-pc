const mongoose = require("mongoose");

const ProfiloSchema = new mongoose.Schema({
  id:                { type: String, required: true, unique: true },
  nome:              { type: String, required: true },
  descrizione:       { type: String },
  icona:             { type: String },
  budget_consigliato:{ type: Number },
}, { timestamps: true });

module.exports = mongoose.model("Profilo", ProfiloSchema);
