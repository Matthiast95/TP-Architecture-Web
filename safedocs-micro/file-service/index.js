import express from "express";
import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY);

// 🔹 Upload metadata
app.post("/files", async (req, res) => {
  const { user_id, filename, url } = req.body;
  const { error } = await supabase
    .from("files")
    .insert([{ user_id, filename, url }]);
  if (error) return res.status(400).json({ error: error.message });
  res.json({ message: "Fichier ajouté" });
});

// 🔹 Liste des fichiers
app.get("/files/:user_id", async (req, res) => {
  const { user_id } = req.params;
  const { data, error } = await supabase
    .from("files")
    .select("*")
    .eq("user_id", user_id);
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

app.listen(4001, () => console.log("✅ File service running on port 4001"));

/*
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';

const app = express();
app.use(cors());
app.use(express.json());

// Initialisation Supabase
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("SUPABASE_URL ou SUPABASE_KEY non définie !");
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Route test
app.get("/", (req, res) => {
  res.send("File-service fonctionne !");
});

// Endpoint upload simple
app.post("/upload", async (req, res) => {
  const { user_id, filename, content } = req.body;

  if (!user_id || !filename || !content) {
    return res.status(400).json({ error: "Paramètres manquants" });
  }

  // Exemple d'insertion dans la table files
  const { data, error } = await supabase
    .from("files")
    .insert([{ user_id, filename, url: "" }]);

  if (error) return res.status(500).json({ error: error.message });

  res.json({ message: "Fichier ajouté avec succès", data });
});

// Démarrer le service
const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`File-service démarré sur le port ${PORT}`));
*/
