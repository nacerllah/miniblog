import { useParams, useNavigate, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import { useFavorites } from "../context/FavoritesContext";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { data: post, loading, error } = useFetch(`${API_URL}/posts/${id}`);
  const { data: comments, loading: chargementCommentaires } = useFetch(`${API_URL}/posts/${id}/comments`);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  const favori = isFavorite(post.id);

  return (
    <article>
      <button className="bouton secondaire" onClick={() => navigate(-1)}>← Retour</button>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <p>
        <Link to={"/auteurs/" + post.userId}>Voir l'auteur</Link>
      </p>
      <button className="bouton" onClick={() => toggleFavorite(post)}>
        {favori ? " Retirer des favoris" : " Ajouter aux favoris"}
      </button>

      <h2>Commentaires ({comments?.length ?? 0})</h2>
      {chargementCommentaires && <Loader texte="Chargement des commentaires..." />}
      {comments?.map((c) => (
        <div key={c.id} className="commentaire">
          <strong>{c.email}</strong>
          <p>{c.body}</p>
        </div>
      ))}
    </article>
  );
}