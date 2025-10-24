import express from "express";
import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

// 🔹 Route d'inscription
app.post("/signup", async (req, res) => {
  const { email, password } = req.body;
  const { error } = await supabase.auth.signUp({ email, password });
  if (error) return res.status(400).json({ error: error.message });
  res.json({ message: "Utilisateur créé" });
});

// 🔹 Route de connexion
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return res.status(400).json({ error: error.message });
  res.json({ token: data.session.access_token });
});

app.listen(4000, () => console.log("✅ Auth service running on port 4000"));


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

// Test endpoint
app.get("/", (req, res) => {
  res.send("Auth-service fonctionne !");
});

// Signup
app.post("/signup", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: "Email et mot de passe requis" });

  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) return res.status(400).json({ error: error.message });

  res.json({ message: "Inscription réussie", data });
});

// Login
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: "Email et mot de passe requis" });

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return res.status(400).json({ error: error.message });

  res.json({ message: "Connexion réussie", data });
});

// Vérification de session
app.get("/session", async (req, res) => {
  const { data } = await supabase.auth.getSession();
  res.json({ session: data.session });
});

// Démarrer le service
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Auth-service démarré sur le port ${PORT}`));


app.listen(3001,()=>console.log ('Auth service running on port 3001')) ;
*/
