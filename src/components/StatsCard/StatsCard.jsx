import "./StatsCard.css";

function StatsCard({ icon, value, title }) {
  return (
    <div className="stats-card">
      <div className="stats-icon">{icon}</div>

      <div>
        <h2>{value}</h2>
        <p>{title}</p>
      </div>
    </div>
  );
}

export default StatsCard;