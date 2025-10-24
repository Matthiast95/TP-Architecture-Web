import { useState } from "react";
import { supabase } from "./index";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function signIn(e) {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) alert(error.message);
    else alert("Connecté !");
  }

  async function signUp(e) {
    e.preventDefault();
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) alert(error.message);
    else alert("Inscription réussie !");
  }

  return (
    <div>
      <h2>Connexion / Inscription</h2>
      <form>
        <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Mot de passe" onChange={(e) => setPassword(e.target.value)} />
        <button onClick={signIn}>Connexion</button>
        <button onClick={signUp}>Inscription</button>
      </form>
    </div>
  );
}
