import { MapPin, Users } from "lucide-react";

import "./DestinationCard.css";

function capitalizeWords(value) {
  return value.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
}

function DestinationCard({ destination }) {
  const city = capitalizeWords(destination.city);
  const country = capitalizeWords(destination.country);

  return (
    <article className="destination-card">
      <div className="destination-accent" />

      <div className="destination-content">
        <div className="destination-location">
          <MapPin size={16} />
          <span>Destination</span>
        </div>

        <h3>{city}</h3>

        <p>{country}</p>

        <div className="destination-footer">
          <Users size={15} />

          <span>{Number(destination.population ?? 0).toLocaleString()}</span>

          <span className="population-label">people</span>
        </div>
      </div>
    </article>
  );
}

export default DestinationCard;
