import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section>
      <h1>Bienvenue sur MiniBlog Explorer</h1>
      <p>
        Parcourez les articles, lisez leurs commentaires, découvrez leurs auteurs, gardez vos articles préférés en
        favoris et publiez un nouvel article.
      </p>
      <p>Les données viennent de l'API de test JSONPlaceholder.</p>
      <div className="actions">
        <Link to="/articles" className="bouton">Voir les articles</Link>
        <Link to="/auteurs" className="bouton secondaire">Voir les auteurs</Link>
      </div>
    </section>
  );
}