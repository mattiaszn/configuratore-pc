const express        = require("express");
const app            = express();
const path           = require("path");
const expressLayouts = require("express-ejs-layouts");
const session        = require("express-session");
const mongoose       = require("mongoose");
require("dotenv").config();

const port = process.env.PORT || 3005;

// ── Connessione MongoDB Atlas ─────────────────────────
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB Atlas connesso"))
  .catch(err => console.error("❌ Errore MongoDB:", err.message));

// ── Static files ──────────────────────────────────────
app.use(express.static(path.join(__dirname, "public")));

// ── Body parsing ──────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Session ───────────────────────────────────────────
app.use(session({
  resave: false,
  saveUninitialized: true,
  secret: "configuratore-pc-secret"
}));

// ── View engine (EJS + layouts) ───────────────────────
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(expressLayouts);
app.set("layout", "Layouts/index");

// ── Routes ────────────────────────────────────────────
const route = require("./Routes/routes.routes");
app.use("/", route);

// ── Start server ──────────────────────────────────────
app.listen(port, () => {
  console.log(`✅ Server avviato → http://localhost:${port}`);
});
