import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();

app.use("/auth", createProxyMiddleware({ target: "http://auth-service:4000", changeOrigin: true }));
app.use("/files", createProxyMiddleware({ target: "http://file-service:4001", changeOrigin: true }));

app.listen(8080, () => console.log("🚀 API Gateway running on port 8080"));

/*
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 8080;
const AUTH_URL = process.env.AUTH_URL;
const FILE_URL = process.env.FILE_URL;

// Route test
app.get('/', (req, res) => {
  res.send('API Gateway fonctionne !');
});

// Proxy signup
app.post('/signup', async (req, res) => {
  const response = await fetch(`${AUTH_URL}/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req.body),
  });
  const data = await response.json();
  res.status(response.status).json(data);
});

// Proxy login
app.post('/login', async (req, res) => {
  const response = await fetch(`${AUTH_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req.body),
  });
  const data = await response.json();
  res.status(response.status).json(data);
});

// Proxy file upload
app.post('/upload', async (req, res) => {
  const response = await fetch(`${FILE_URL}/upload`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req.body),
  });
  const data = await response.json();
  res.status(response.status).json(data);
});

// Proxy list files
app.get('/files', async (req, res) => {
  const response = await fetch(`${FILE_URL}/files`);
  const data = await response.json();
  res.status(response.status).json(data);
});

// Démarrer le serveur
app.listen(PORT, () => console.log(`API Gateway démarré sur le port ${PORT}`));
*/