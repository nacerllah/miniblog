import { createContext, useContext, useState, useEffect } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favoris");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("favoris", JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = (id) => favorites.some((p) => p.id === id);

  const toggleFavorite = (post) => {
    setFavorites((prev) =>
      prev.some((p) => p.id === post.id) ? prev.filter((p) => p.id !== post.id) : [...prev, post]
    );
  };

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);