import { useParams, useNavigate, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function UserProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: user, loading, error } = useFetch(`${API_URL}/users/${id}`);
  const { data: posts, loading: chargementArticles } = useFetch(`${API_URL}/users/${id}/posts`);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section>
      <button className="bouton secondaire" onClick={() => navigate(-1)}>← Retour</button>
      <h1>{user.name}</h1>
      <p>✉ {user.email}</p>
      <p>📍 {user.address.city}</p>

      <h2>Ses articles ({posts?.length ?? 0})</h2>
      {chargementArticles && <Loader texte="Chargement des articles..." />}
      <ul>
        {posts?.map((post) => (
          <li key={post.id}>
            <Link to={"/articles/" + post.id}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}