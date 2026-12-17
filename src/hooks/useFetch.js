import { useState, useEffect } from "react";

export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Ressource introuvable (" + res.status + ")");
        return res.json();
      })
      .then((json) => setData(json))
      .catch((err) => {
        if (err.name === "AbortError") return;
        if (err instanceof TypeError) {
          setError("Impossible de joindre l'API : vérifiez votre connexion Internet.");
        } else {
          setError(err.message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}