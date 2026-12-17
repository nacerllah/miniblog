import { NavLink } from "react-router-dom";

export default function Navbar() {
  const classeLien = ({ isActive }) => (isActive ? "lien actif" : "lien");

  return (
    <nav className="navbar">
      <span className="logo">MiniBlog Explorer</span>
      <NavLink to="/" end className={classeLien}>Accueil</NavLink>
      <NavLink to="/articles" className={classeLien}>Articles</NavLink>
      <NavLink to="/auteurs" className={classeLien}>Auteurs</NavLink>
      <NavLink to="/nouveau" className={classeLien}>Nouvel article</NavLink>
      <NavLink to="/favoris" className={classeLien}>Favoris</NavLink>
    </nav>
  );
}