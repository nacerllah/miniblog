import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page-404">
      <h1>404</h1>
      <p>Cette page n'existe pas.</p>
      <Link to="/" className="bouton">Retour à l'accueil</Link>
    </section>
  );
}