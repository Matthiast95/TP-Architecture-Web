import { useState, useEffect } from "react";
import { supabase } from "./index";

export default function FileManager() {
  const [file, setFile] = useState(null);
  const [files, setFiles] = useState([]);

  // Charger la liste des fichiers au démarrage
  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
  const { data: { session } } = await supabase.auth.getSession();
  const user = session?.user;
  if (!user) return;

  const { data: filesData, error } = await supabase
    .from("files")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error || !filesData) return;

  const filesWithUrls = await Promise.all(
    filesData.map(async (f) => {
      const filePath = `${user.id}/${f.filename}`; // 🔹 inclure le dossier de l'utilisateur
      const { data: signedData, error: signedError } = await supabase.storage
        .from("user-files")
        .createSignedUrl(filePath, 60);
      if (signedError) {
        console.error("Erreur signed URL :", signedError);
        return { ...f, url: "#" };
      }
      return { ...f, url: signedData.signedUrl };
    })
  );

  setFiles(filesWithUrls);
};

  // Upload de fichier
  const uploadFile = async () => {
    if (!file) return alert("Aucun fichier sélectionné");

    const { data: { session } } = await supabase.auth.getSession();
    const user = session?.user;
    if (!user) return alert("Non connecté");

    const filePath = `${user.id}/${file.name}`;

    // Upload dans le bucket privé avec upsert pour remplacer si le fichier existe
    const { error: uploadError } = await supabase.storage
      .from("user-files")
      .upload(filePath, file, { upsert: true });

    if (uploadError) return alert("Erreur d’upload : " + uploadError.message);

    // Insertion dans la table files
    const { data: { session: sessionCheck } } = await supabase.auth.getSession();
    const userCheck = sessionCheck?.user;

    const { data: dbData, error: dbError } = await supabase
      .from("files")
      .insert([{ user_id: userCheck.id, filename: file.name, url: "" }]);

    if (dbError) return alert("Erreur en base : " + dbError.message);

    setFile(null);
    fetchFiles();
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Mes fichiers</h2>

      <div className="mb-3">
        <input
          type="file"
          className="form-control mb-2"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button className="btn btn-primary" onClick={uploadFile}>
          Uploader
        </button>
      </div>

      <ul className="list-group">
        {files.map((f) => (
          <li key={f.id} className="list-group-item">
            <a href={f.url} target="_blank" rel="noopener noreferrer">
              {f.filename}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
