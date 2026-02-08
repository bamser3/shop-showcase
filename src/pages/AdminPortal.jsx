import { useState } from "react";
import { useKraftContext } from "../context/KraftContext";
import "../styles/KraftForm.css";

export default function AdminPortal() {
  const { addKraft } = useKraftContext();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price || !location) return;
    addKraft({ name, description, price: parseFloat(price), location });
    setName("");
    setDescription("");
    setPrice("");
    setLocation("");
  };

  return (
    <div className="kraft-form-container">
      <h1>Admin Portal</h1>
      <form className="kraft-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Kraft Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />
        <button type="submit">Add Kraft</button>
      </form>
    </div>
  );
}
