import { useEffect, useState } from "react";

const url = "http://localhost:3001/krafts";

export function useKrafts() {
  const [krafts, setKrafts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setKrafts(data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  function addKraft(kraft) {
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(kraft),
    })
      .then((res) => res.json())
      .then((newKraft) => setKrafts((prev) => [...prev, newKraft]))
      .catch((err) => console.error(err));
  }

  function deleteKraft(id) {
    fetch(`${url}/${id}`, { method: "DELETE" })
      .then(() => setKrafts((prev) => prev.filter((k) => k.id !== id)))
      .catch((err) => console.error(err));
  }

  function updateKraft(id, updates) {
    fetch(`${url}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    })
      .then((res) => res.json())
      .then((updated) =>
        setKrafts((prev) => prev.map((k) => (k.id === id ? updated : k)))
      )
      .catch((err) => console.error(err));
  }

  return { krafts, loading, addKraft, deleteKraft, updateKraft };
}
