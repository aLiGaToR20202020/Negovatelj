const express = require("express");
const bodyParser = require("body-parser");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Baza podataka
const db = new sqlite3.Database("./upitnik.db");

db.run(`CREATE TABLE IF NOT EXISTS odgovori (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  visina TEXT,
  tezina TEXT,
  datum_rodjenja TEXT,
  mesto TEXT,
  pusac TEXT
)`);

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Ruta za formu
app.post("/posalji", (req, res) => {
  const { visina, tezina, datum_rodjenja, mesto, pusac } = req.body;
  db.run(
    "INSERT INTO odgovori (visina, tezina, datum_rodjenja, mesto, pusac) VALUES (?, ?, ?, ?, ?)",
    [visina, tezina, datum_rodjenja, mesto, pusac],
    (err) => {
      if (err) {
        console.error(err.message);
        res.send("Greška pri čuvanju podataka.");
      } else {
        res.send("Hvala! Vaši podaci su uspešno sačuvani.");
      }
    }
  );
});

// Pokretanje servera
app.listen(PORT, () => {
  console.log(`Server radi na portu ${PORT}`);
});