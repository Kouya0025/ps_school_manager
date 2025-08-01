import express from "express";
import db from "../connect.js";

const router = express.Router()

router.get("/", (req, res) => {
  db.query('SELECT 1 + 1 AS result', (err, results) => {
    if (err) {
      console.error('Erreur SQL :', err.message);
      return res.status(500).json({ error: 'Erreur interne' });
    }
    res.json({ message: 'Serveur fonctionnel', result: results[0].result });
  });
})

export default router