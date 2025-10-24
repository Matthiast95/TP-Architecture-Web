import React, { useState } from "react";

export default function Auth({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);

  async function handleSubmit(e) {
    e.preventDefault();

    const endpoint = isLogin ? "/auth/login" : "/auth/signup";
    const response = await fetch(`http://localhost:8080${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    if (!response.ok) return alert(data.error || "Erreur d'authentification");

    // Sauvegarder le token pour les appels suivants
    localStorage.setItem("token", data.token);
    onLogin(data.user);
  }

  return (
    <div className="auth-container">
      <h2>{isLogin ? "Connexion" : "Inscription"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">
          {isLogin ? "Se connecter" : "S'inscrire"}
        </button>
      </form>
      <p>
        {isLogin ? "Pas encore de compte ?" : "Déjà un compte ?"}{" "}
        <button onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "S'inscrire" : "Se connecter"}
        </button>
      </p>
    </div>
  );
}
