import { supabase } from "./index";

export default function LogoutButton({ onLogout }) {
  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      alert("Erreur lors de la déconnexion : " + error.message);
    } else {
      // Optionnel : callback pour notifier le parent que la session a changé
      if (onLogout) onLogout();
    }
  };

  return (
    <button className="btn btn-danger mb-3" onClick={handleLogout}>
      Déconnexion
    </button>
  );
}
