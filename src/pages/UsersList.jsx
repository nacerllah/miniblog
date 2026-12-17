import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function UsersList() {
  const { data: users, loading, error } = useFetch(API_URL + "/users");

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <>
      <h1>Auteurs</h1>
      <div className="grille">
        {users.map((user) => (
          <div key={user.id} className="carte">
            <h3>{user.name}</h3>
            <p>✉ {user.email}</p>
            <p>📍 {user.address.city}</p>
            <Link to={"/auteurs/" + user.id}>Voir le profil →</Link>
          </div>
        ))}
      </div>
    </>
  );
}