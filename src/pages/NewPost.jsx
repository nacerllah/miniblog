import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";

export default function NewPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [succes, setSucces] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!succes) return;
    const timer = setTimeout(() => navigate("/articles"), 1500);
    return () => clearTimeout(timer);
  }, [succes, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      setMessage("Tous les champs sont obligatoires.");
      return;
    }

    setSending(true);
    setMessage("");

    try {
      const res = await fetch(API_URL + "/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), body: body.trim(), userId: 1 }),
      });
      if (!res.ok) throw new Error("Erreur " + res.status);
      const created = await res.json();
      setMessage(`Article créé avec l'id ${created.id} (simulation).`);
      setSucces(true);
    } catch {
      setMessage("Échec de l'envoi, réessayez.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <h1>Nouvel article</h1>
      <form className="formulaire" onSubmit={handleSubmit}>
        <label htmlFor="titre">Titre</label>
        <input id="titre" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Titre" />

        <label htmlFor="contenu">Contenu</label>
        <textarea id="contenu" rows="6" value={body} onChange={(e) => setBody(e.target.value)} placeholder="Contenu" />

        <button className="bouton" disabled={sending || succes}>
          {sending ? "Envoi..." : "Publier"}
        </button>
        {message && <p className={succes ? "succes" : "erreur"}>{message}</p>}
      </form>
    </>
  );
}