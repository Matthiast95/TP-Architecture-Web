import { useState, useEffect } from "react";
import { supabase } from "./index";
import Auth from "./Auth";
import FileManager from "./FileManager";
import LogoutButton from "./LogoutButton";

function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    // Écoute les changements de session
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    // Vérifie la session au chargement
    supabase.auth.getSession().then(({ data }) => setSession(data.session));

    return () => subscription.unsubscribe();
  }, []);

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>SafeDocs</h1>
      {!session ? (
        <Auth />
      ) : (
        <>
          <LogoutButton onLogout={() => setSession(null)} />
          <FileManager />
        </>
      )}
    </div>
  );
}

export default App;
