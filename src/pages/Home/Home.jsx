import { useState } from "react";

import Header from "../../components/Header/Header";
import SearchBar from "../../components/SearchBar/SearchBar";
import SearchResults from "../../components/SearchResults/SearchResults";
import MapView from "../../components/MapView/MapView";

import {
  searchDestinations,
  getNearbyDestinations,
  getDestinationsWithinBounds,
} from "../../api/destination.service";

import "./Home.css";

function Home() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Nearby search is selected by default.
  const [mapMode, setMapMode] = useState("nearby");
  const [radius, setRadius] = useState(10);

  async function handleSearch(query) {
    try {
      setLoading(true);
      setError("");

      const response = await searchDestinations(query);

      setDestinations(response.data ?? response);
    } catch (error) {
      console.error("Search failed:", error);
      setError("Failed to search destinations.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDestinationSelect(destination) {
    try {
      setLoading(true);
      setError("");

      const response = await searchDestinations(destination.city);

      setDestinations(response.data ?? response);
    } catch (error) {
      console.error("Destination selection failed:", error);

      setError("Failed to load destinations.");
    } finally {
      setLoading(false);
    }
  }

  async function handleMapLocationSelected(latlng) {
    try {
      setLoading(true);

      const response = await getNearbyDestinations(
        latlng.lat,
        latlng.lng,
        radius
      );

      setDestinations(response.data ?? []);
    } catch (error) {
      console.error("Nearby search failed:", error);

      setDestinations([]);
    } finally {
      setLoading(false);
    }
  }

  async function handleBoundsSelected(bounds) {
    try {
      setLoading(true);
      setError("");

      const response = await getDestinationsWithinBounds(
        bounds.north,
        bounds.south,
        bounds.east,
        bounds.west
      );

      setDestinations(response.data ?? response);
    } catch (error) {
      console.error("Bounds search failed:", error);

      setError("Failed to search this area.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="home">
      <Header />

      <main className="main-content">
        <section className="search-panel">
          <div className="search-panel-header">
            <h2>Find a destination</h2>

            <p>Search for cities and locations.</p>
          </div>

          <SearchBar
            onSearch={handleSearch}
            onDestinationSelect={handleDestinationSelect}
          />

          {error && <div className="error-message">{error}</div>}

          <div className="results-header">
            <h3>Results</h3>

            <span>{destinations.length}</span>
          </div>

          <SearchResults destinations={destinations} loading={loading} />
        </section>

        <section className="map-panel">
          <div className="map-mode-selector">
            <button
              type="button"
              className={
                mapMode === "nearby"
                  ? "map-mode-option active"
                  : "map-mode-option"
              }
              onClick={() => setMapMode("nearby")}
            >
              <span className="radio-indicator">
                <span />
              </span>

              <span>Nearby</span>
            </button>

            <button
              type="button"
              className={
                mapMode === "bounds"
                  ? "map-mode-option active"
                  : "map-mode-option"
              }
              onClick={() => setMapMode("bounds")}
            >
              <span className="radio-indicator">
                <span />
              </span>

              <span>Area</span>
            </button>
          </div>

          <div className="map-instruction">
            {mapMode === "nearby"
              ? "Click a location to search nearby."
              : "Drag to select an area."}
          </div>

          <MapView
            destinations={destinations}
            mapMode={mapMode}
            radius={radius}
            onRadiusChange={setRadius}
            onMapLocationSelected={handleMapLocationSelected}
            onBoundsSelected={handleBoundsSelected}
          />
        </section>
      </main>
    </div>
  );
}

export default Home;
