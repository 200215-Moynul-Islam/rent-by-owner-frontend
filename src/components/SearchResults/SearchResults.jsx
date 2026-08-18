import DestinationCard from "../DestinationCard/DestinationCard";

import "./SearchResults.css";

function SearchResults({ destinations, loading }) {
  if (loading) {
    return (
      <div className="search-results-status">
        Searching...
      </div>
    );
  }

  const results = Array.isArray(destinations)
    ? destinations
    : [];

  if (results.length === 0) {
    return (
      <div className="search-results-status">
        No destinations found.
      </div>
    );
  }

  return (
    <div className="search-results">
      {results.map((destination) => (
        <DestinationCard
          key={destination.id}
          destination={destination}
        />
      ))}
    </div>
  );
}

export default SearchResults;