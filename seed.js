/**
 * seed.js — Importa tutti i componenti e profili in MongoDB Atlas
 * Esegui con: node seed.js
 */

require("dotenv").config();
const mongoose   = require("mongoose");
const Componente = require("./models/Componente");
const Profilo    = require("./models/Profilo");

// ════════════════════════════════════════════════════
//  COMPONENTI
// ════════════════════════════════════════════════════
const componenti = [

  // ── CPU (6) ──────────────────────────────────────
  { id:"cpu-001", categoria:"cpu", nome:"Intel Core i3-13100",   brand:"Intel", socket:"LGA1700", prezzo:120, profili:["ufficio","studio"],           amazon_url:"https://www.amazon.it/s?k=Intel+Core+i3-13100" },
  { id:"cpu-002", categoria:"cpu", nome:"Intel Core i5-13600K",  brand:"Intel", socket:"LGA1700", prezzo:290, profili:["gaming","creativo"],          amazon_url:"https://www.amazon.it/s?k=Intel+Core+i5-13600K" },
  { id:"cpu-003", categoria:"cpu", nome:"Intel Core i7-13700K",  brand:"Intel", socket:"LGA1700", prezzo:420, profili:["gaming","creativo"],          amazon_url:"https://www.amazon.it/s?k=Intel+Core+i7-13700K" },
  { id:"cpu-004", categoria:"cpu", nome:"Intel Core i9-13900K",  brand:"Intel", socket:"LGA1700", prezzo:580, profili:["creativo"],                   amazon_url:"https://www.amazon.it/s?k=Intel+Core+i9-13900K" },
  { id:"cpu-005", categoria:"cpu", nome:"AMD Ryzen 5 7600",      brand:"AMD",   socket:"AM5",     prezzo:230, profili:["gaming","ufficio"],           amazon_url:"https://www.amazon.it/s?k=AMD+Ryzen+5+7600" },
  { id:"cpu-006", categoria:"cpu", nome:"AMD Ryzen 7 7700X",     brand:"AMD",   socket:"AM5",     prezzo:350, profili:["gaming","creativo"],          amazon_url:"https://www.amazon.it/s?k=AMD+Ryzen+7+7700X" },
  { id:"cpu-007", categoria:"cpu", nome:"AMD Ryzen 9 7900X",     brand:"AMD",   socket:"AM5",     prezzo:480, profili:["creativo"],                   amazon_url:"https://www.amazon.it/s?k=AMD+Ryzen+9+7900X" },
  { id:"cpu-008", categoria:"cpu", nome:"AMD Ryzen 5 5600G",     brand:"AMD",   socket:"AM4",     prezzo:150, profili:["studio","ufficio"],           amazon_url:"https://www.amazon.it/s?k=AMD+Ryzen+5+5600G" },

  // ── SCHEDA MADRE / MOTHERBOARD (6) ───────────────
  { id:"mb-001", categoria:"motherboard", nome:"ASUS Prime B660M-A",       brand:"ASUS",    socket_mb:"LGA1700", chipset:"B660",  formato_mb:"Micro-ATX", prezzo:130, profili:["ufficio","studio"],  amazon_url:"https://www.amazon.it/s?k=ASUS+Prime+B660M-A" },
  { id:"mb-002", categoria:"motherboard", nome:"MSI PRO Z790-A WiFi",      brand:"MSI",     socket_mb:"LGA1700", chipset:"Z790",  formato_mb:"ATX",       prezzo:230, profili:["gaming","creativo"], amazon_url:"https://www.amazon.it/s?k=MSI+PRO+Z790-A+WiFi" },
  { id:"mb-003", categoria:"motherboard", nome:"Gigabyte Z790 AORUS Elite", brand:"Gigabyte",socket_mb:"LGA1700", chipset:"Z790",  formato_mb:"ATX",       prezzo:310, profili:["gaming","creativo"], amazon_url:"https://www.amazon.it/s?k=Gigabyte+Z790+AORUS+Elite" },
  { id:"mb-004", categoria:"motherboard", nome:"ASUS ROG Strix X670E-F",   brand:"ASUS",    socket_mb:"AM5",     chipset:"X670E", formato_mb:"ATX",       prezzo:420, profili:["gaming","creativo"], amazon_url:"https://www.amazon.it/s?k=ASUS+ROG+Strix+X670E" },
  { id:"mb-005", categoria:"motherboard", nome:"MSI MAG B650 Tomahawk",    brand:"MSI",     socket_mb:"AM5",     chipset:"B650",  formato_mb:"ATX",       prezzo:200, profili:["gaming","ufficio"],  amazon_url:"https://www.amazon.it/s?k=MSI+MAG+B650+Tomahawk" },
  { id:"mb-006", categoria:"motherboard", nome:"ASRock B450M Pro4",        brand:"ASRock",  socket_mb:"AM4",     chipset:"B450",  formato_mb:"Micro-ATX", prezzo:85,  profili:["studio","ufficio"],  amazon_url:"https://www.amazon.it/s?k=ASRock+B450M+Pro4" },

  // ── GPU (6) ──────────────────────────────────────
  { id:"gpu-001", categoria:"gpu", nome:"NVIDIA GTX 1650",      brand:"NVIDIA", vram:"4GB",  prezzo:170, profili:["studio","ufficio"],          amazon_url:"https://www.amazon.it/s?k=NVIDIA+GTX+1650" },
  { id:"gpu-002", categoria:"gpu", nome:"NVIDIA RTX 3060",      brand:"NVIDIA", vram:"12GB", prezzo:310, profili:["gaming"],                    amazon_url:"https://www.amazon.it/s?k=NVIDIA+RTX+3060" },
  { id:"gpu-003", categoria:"gpu", nome:"NVIDIA RTX 4070",      brand:"NVIDIA", vram:"12GB", prezzo:620, profili:["gaming","creativo"],         amazon_url:"https://www.amazon.it/s?k=NVIDIA+RTX+4070" },
  { id:"gpu-004", categoria:"gpu", nome:"NVIDIA RTX 4080 Super",brand:"NVIDIA", vram:"16GB", prezzo:1050,profili:["creativo"],                  amazon_url:"https://www.amazon.it/s?k=NVIDIA+RTX+4080+Super" },
  { id:"gpu-005", categoria:"gpu", nome:"AMD RX 6600",          brand:"AMD",    vram:"8GB",  prezzo:230, profili:["gaming"],                    amazon_url:"https://www.amazon.it/s?k=AMD+RX+6600" },
  { id:"gpu-006", categoria:"gpu", nome:"AMD RX 7800 XT",       brand:"AMD",    vram:"16GB", prezzo:480, profili:["gaming","creativo"],         amazon_url:"https://www.amazon.it/s?k=AMD+RX+7800+XT" },
  { id:"gpu-007", categoria:"gpu", nome:"Intel Arc A770",        brand:"Intel",  vram:"16GB", prezzo:280, profili:["ufficio","studio"],          amazon_url:"https://www.amazon.it/s?k=Intel+Arc+A770" },

  // ── RAM (6) ──────────────────────────────────────
  { id:"ram-001", categoria:"ram", nome:"8GB DDR4 3200MHz",   brand:"Kingston", capacita:"8GB",  prezzo:32,  profili:["studio","ufficio"],          amazon_url:"https://www.amazon.it/s?k=Kingston+8GB+DDR4+3200MHz" },
  { id:"ram-002", categoria:"ram", nome:"16GB DDR4 3200MHz",  brand:"Corsair",  capacita:"16GB", prezzo:58,  profili:["gaming","ufficio"],          amazon_url:"https://www.amazon.it/s?k=Corsair+16GB+DDR4+3200MHz" },
  { id:"ram-003", categoria:"ram", nome:"32GB DDR4 3600MHz",  brand:"G.Skill",  capacita:"32GB", prezzo:98,  profili:["gaming","creativo"],         amazon_url:"https://www.amazon.it/s?k=G.Skill+32GB+DDR4+3600MHz" },
  { id:"ram-004", categoria:"ram", nome:"16GB DDR5 5600MHz",  brand:"Kingston", capacita:"16GB", prezzo:88,  profili:["gaming"],                    amazon_url:"https://www.amazon.it/s?k=Kingston+16GB+DDR5+5600MHz" },
  { id:"ram-005", categoria:"ram", nome:"32GB DDR5 6000MHz",  brand:"Corsair",  capacita:"32GB", prezzo:148, profili:["gaming","creativo"],         amazon_url:"https://www.amazon.it/s?k=Corsair+32GB+DDR5+6000MHz" },
  { id:"ram-006", categoria:"ram", nome:"64GB DDR5 6400MHz",  brand:"G.Skill",  capacita:"64GB", prezzo:260, profili:["creativo"],                  amazon_url:"https://www.amazon.it/s?k=G.Skill+64GB+DDR5" },

  // ── STORAGE (6) ──────────────────────────────────
  { id:"sto-001", categoria:"storage", nome:"SSD 256GB SATA",    brand:"Kingston", capacita:"256GB", tipo:"SSD SATA", prezzo:28,  profili:["studio"],                    amazon_url:"https://www.amazon.it/s?k=Kingston+SSD+256GB+SATA" },
  { id:"sto-002", categoria:"storage", nome:"SSD 500GB NVMe",    brand:"Samsung",  capacita:"500GB", tipo:"NVMe",     prezzo:58,  profili:["ufficio","studio"],           amazon_url:"https://www.amazon.it/s?k=Samsung+980+500GB+NVMe" },
  { id:"sto-003", categoria:"storage", nome:"SSD 1TB NVMe",      brand:"Samsung",  capacita:"1TB",   tipo:"NVMe",     prezzo:95,  profili:["gaming","creativo"],          amazon_url:"https://www.amazon.it/s?k=Samsung+980+PRO+1TB" },
  { id:"sto-004", categoria:"storage", nome:"SSD 2TB NVMe",      brand:"WD Black", capacita:"2TB",   tipo:"NVMe",     prezzo:175, profili:["gaming","creativo"],          amazon_url:"https://www.amazon.it/s?k=WD+Black+SN850X+2TB" },
  { id:"sto-005", categoria:"storage", nome:"HDD 2TB 7200rpm",   brand:"Seagate",  capacita:"2TB",   tipo:"HDD",      prezzo:52,  profili:["ufficio"],                    amazon_url:"https://www.amazon.it/s?k=Seagate+Barracuda+2TB" },
  { id:"sto-006", categoria:"storage", nome:"SSD 4TB NVMe",      brand:"Crucial",  capacita:"4TB",   tipo:"NVMe",     prezzo:320, profili:["creativo"],                   amazon_url:"https://www.amazon.it/s?k=Crucial+T705+4TB+NVMe" },

  // ── PSU / ALIMENTATORE (6) ───────────────────────
  { id:"psu-001", categoria:"psu", nome:"550W 80+ Bronze",    brand:"Corsair",   watt:550, certificazione:"80+ Bronze",   prezzo:55,  profili:["studio","ufficio"],          amazon_url:"https://www.amazon.it/s?k=Corsair+CV550+Bronze" },
  { id:"psu-002", categoria:"psu", nome:"650W 80+ Gold",      brand:"Seasonic",  watt:650, certificazione:"80+ Gold",     prezzo:95,  profili:["gaming","ufficio"],          amazon_url:"https://www.amazon.it/s?k=Seasonic+Focus+GX+650W" },
  { id:"psu-003", categoria:"psu", nome:"750W 80+ Gold",      brand:"be quiet!", watt:750, certificazione:"80+ Gold",     prezzo:115, profili:["gaming"],                    amazon_url:"https://www.amazon.it/s?k=be+quiet+Pure+Power+750W+Gold" },
  { id:"psu-004", categoria:"psu", nome:"850W 80+ Gold",      brand:"EVGA",      watt:850, certificazione:"80+ Gold",     prezzo:140, profili:["gaming","creativo"],         amazon_url:"https://www.amazon.it/s?k=EVGA+SuperNOVA+850W+Gold" },
  { id:"psu-005", categoria:"psu", nome:"1000W 80+ Platinum", brand:"Corsair",   watt:1000,certificazione:"80+ Platinum", prezzo:195, profili:["creativo"],                  amazon_url:"https://www.amazon.it/s?k=Corsair+HX1000+Platinum" },
  { id:"psu-006", categoria:"psu", nome:"450W 80+ Bronze",    brand:"Chieftec",  watt:450, certificazione:"80+ Bronze",   prezzo:38,  profili:["studio"],                    amazon_url:"https://www.amazon.it/s?k=Chieftec+450W+Bronze" },

  // ── CASE (6) ─────────────────────────────────────
  { id:"cas-001", categoria:"case", nome:"Kolink Stronghold",       brand:"Kolink",         formato:"Micro-ATX", prezzo:45,  profili:["ufficio","studio"],          amazon_url:"https://www.amazon.it/s?k=Kolink+Stronghold" },
  { id:"cas-002", categoria:"case", nome:"NZXT H510 Flow",          brand:"NZXT",           formato:"ATX",       prezzo:95,  profili:["gaming"],                    amazon_url:"https://www.amazon.it/s?k=NZXT+H510+Flow" },
  { id:"cas-003", categoria:"case", nome:"Fractal Design Meshify 2",brand:"Fractal Design", formato:"ATX",       prezzo:140, profili:["creativo","gaming"],         amazon_url:"https://www.amazon.it/s?k=Fractal+Design+Meshify+2" },
  { id:"cas-004", categoria:"case", nome:"Cooler Master NR200P",    brand:"Cooler Master",  formato:"Mini-ITX",  prezzo:85,  profili:["ufficio"],                   amazon_url:"https://www.amazon.it/s?k=Cooler+Master+NR200P" },
  { id:"cas-005", categoria:"case", nome:"Lian Li Lancool 216",     brand:"Lian Li",        formato:"ATX",       prezzo:110, profili:["gaming","creativo"],         amazon_url:"https://www.amazon.it/s?k=Lian+Li+Lancool+216" },
  { id:"cas-006", categoria:"case", nome:"be quiet! Pure Base 500", brand:"be quiet!",      formato:"ATX",       prezzo:90,  profili:["ufficio","studio"],          amazon_url:"https://www.amazon.it/s?k=be+quiet+Pure+Base+500" },
];

// ── Profili ───────────────────────────────────────────
const profili = [
  { id:"gaming",   nome:"Gaming",   descrizione:"PC ottimizzato per i videogiochi", icona:"🎮", budget_consigliato:1500 },
  { id:"ufficio",  nome:"Ufficio",  descrizione:"PC per lavoro e produttività",     icona:"💼", budget_consigliato:600  },
  { id:"studio",   nome:"Studio",   descrizione:"PC per scuola e studio",           icona:"📚", budget_consigliato:500  },
  { id:"creativo", nome:"Creativo", descrizione:"PC per grafica, video e musica",   icona:"🎨", budget_consigliato:1800 },
];

// ── Main ──────────────────────────────────────────────
async function seed() {
  try {
    console.log("🔌 Connessione a MongoDB Atlas...");
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connesso!");

    await Componente.deleteMany({});
    await Profilo.deleteMany({});
    console.log("🗑️  Collezioni svuotate");

    await Componente.insertMany(componenti);
    console.log(`✅ Inseriti ${componenti.length} componenti`);

    await Profilo.insertMany(profili);
    console.log(`✅ Inseriti ${profili.length} profili`);

    // Riepilogo per categoria
    const categorie = [...new Set(componenti.map(c => c.categoria))];
    for (const cat of categorie) {
      const n = componenti.filter(c => c.categoria === cat).length;
      console.log(`   ${cat.padEnd(12)}: ${n} componenti`);
    }

    console.log("\n🎉 Seed completato con successo!");
  } catch (err) {
    console.error("❌ Errore seed:", err.message);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnesso da MongoDB");
  }
}

seed();
