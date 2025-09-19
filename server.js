// Backend Node.js avec Express et pg pour PostgreSQL

const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: "postgres", // Remplacez par votre utilisateur PostgreSQL
  host: "localhost",
  database: "geographie",
  password: "1234", // Remplacez par votre mot_de_passe
  port: 5432,
});

// Récupérer toutes les provinces
app.get("/provinces", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id_province, nom_province FROM provinces"
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Récupérer les communes pour une province
app.get("/communes/:provinceId", async (req, res) => {
  const { provinceId } = req.params;
  try {
    const result = await pool.query(
      "SELECT id_commune, nom_commune FROM communes WHERE id_province = $1",
      [provinceId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Récupérer les zones pour une commune
app.get("/zones/:communeId", async (req, res) => {
  const { communeId } = req.params;
  try {
    const result = await pool.query(
      "SELECT id_zone, nom_zone FROM zones WHERE id_commune = $1",
      [communeId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Récupérer les collines pour une zone
app.get("/collines/:zoneId", async (req, res) => {
  const { zoneId } = req.params;
  try {
    const result = await pool.query(
      "SELECT id_colline, nom_colline FROM collines WHERE id_zone = $1",
      [zoneId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Serveur backend démarré sur le port 3000");
});
