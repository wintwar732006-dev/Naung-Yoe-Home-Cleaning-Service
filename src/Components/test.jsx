import { useEffect, useState } from "react";

export default function Dashboard() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUser() {
      try {
        setLoading(true);
        const res = await fetch("/api/user", { signal: controller.signal });
        if (!res.ok) throw new Error("Failed to fetch user");
        const data = await res.json();
        setUser(data);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
    return () => controller.abort();
  }, []);

  return (
    <div>
      <button onClick={() => setCount((c) => c + 1)}>
        Count: {count}
      </button>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {user && <p>User: {user.name}</p>}
    </div>
  );
}