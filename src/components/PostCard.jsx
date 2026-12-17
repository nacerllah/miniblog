import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  const extrait = post.body.length > 100 ? post.body.slice(0, 100) + "…" : post.body;

  return (
    <div className="carte">
      <h3>{post.title}</h3>
      <p>{extrait}</p>
      <Link to={"/articles/" + post.id}>Lire la suite →</Link>
    </div>
  );
}