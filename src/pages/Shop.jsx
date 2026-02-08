import { useState } from "react";
import { useKraftContext } from "../context/KraftContext";
import KraftCard from "../components/KraftCard";
import "../styles/Shop.css";

export default function Shop() {
  const { krafts, loading } = useKraftContext();
  const [locations, setLocations] = useState([]);

  const allLocations = Array.from(new Set(krafts.map((k) => k.location)));

  const filteredKrafts =
    locations.length === 0
      ? krafts
      : krafts.filter((k) => locations.includes(k.location));

  const toggleLocation = (loc) => {
    setLocations((prev) => {
      if (prev.includes(loc)) {
        return prev.filter((l) => l !== loc);
      } else {
        return [...prev, loc];
      }
    });
  };

  if (loading) return <p>Loading krafts...</p>;

  return (
    <div className="shop-container">
      <div className="filters">
        <h3>Filter by Location</h3>
        {allLocations.map((loc) => (
          <div>
            <label key={loc}>
              <input
                type="checkbox"
                className=""
                checked={locations.includes(loc)}
                onChange={() => toggleLocation(loc)}
              />
              {loc}
            </label>
          </div>
        ))}
      </div>

      <div className="kraft-grid">
        {filteredKrafts.map((kraft) => (
          <KraftCard key={kraft.id} kraft={kraft} />
        ))}
      </div>
    </div>
  );
}
