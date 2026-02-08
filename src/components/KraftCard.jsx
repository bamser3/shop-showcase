import "../styles/KraftCard.css";

export default function KraftCard({ kraft }) {
  return (
    <div className="kraft-card">
      <h4>{kraft.name}</h4>
      <p>{kraft.description}</p>
      <p>
        <strong>Location:</strong> {kraft.location}
      </p>
      <p>
        <strong>Price:</strong> ksh. {kraft.price.toFixed(2)}
      </p>
    </div>
  );
}
