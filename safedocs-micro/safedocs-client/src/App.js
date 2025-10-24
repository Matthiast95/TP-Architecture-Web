import { useState, useEffect } from "react";
import { supabase } from "./index";
import Auth from "./Auth";
import FileManager from "./FileManager";
import LogoutButton from "./LogoutButton";

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <div className="App">
      {!user ? (
        <Auth onLogin={handleLogin} />
      ) : (
        <>
          <LogoutButton onLogout={() => setSession(null)} />
          <FileManager user={user} onLogout={handleLogout} />          
        </>
      )}
    </div>
  );
}

export default App;
