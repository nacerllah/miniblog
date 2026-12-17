import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function PostsList() {
  const { data: posts, loading, error } = useFetch(API_URL + "/posts");

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <>
      <h1>Articles</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={"/articles/" + post.id}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}