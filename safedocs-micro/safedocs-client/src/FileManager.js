import React, { useState, useEffect } from "react";

export default function FileManager({ user, onLogout }) {
  const [file, setFile] = useState(null);
  const [files, setFiles] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchFiles();
  }, []);

  async function fetchFiles() {
    const response = await fetch(`http://localhost:8080/files/${user.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await response.json();
    if (response.ok) setFiles(data);
  }

  async function uploadFile() {
    if (!file) return alert("Aucun fichier sélectionné");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("user_id", user.id);

    const response = await fetch("http://localhost:8080/files", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    if (!response.ok) {
      const err = await response.json();
      alert("Erreur d’upload : " + err.error);
    } else {
      alert("Fichier uploadé !");
      setFile(null);
      fetchFiles();
    }
  }

  return (
    <div className="file-manager">
      <h2>Bienvenue, {user.email}</h2>
      <button onClick={onLogout}>Se déconnecter</button>

      <div className="upload">
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <button onClick={uploadFile}>Uploader</button>
      </div>

      <ul>
        {files.map((f) => (
          <li key={f.id}>
            <a href={f.url} target="_blank" rel="noopener noreferrer">
              {f.filename}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
