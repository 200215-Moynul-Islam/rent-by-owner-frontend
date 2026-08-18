import { useEffect, useState } from "react";

import {
  MapContainer,
  Marker,
  Popup,
  Rectangle,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import "./MapView.css";

const MAX_BOUNDS_SIZE_KM = 50;

function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const earthRadiusKm = 6371;

  const latDifference = ((lat2 - lat1) * Math.PI) / 180;
  const lonDifference = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(latDifference / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(lonDifference / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadiusKm * c;
}

function MapInteraction({ mapMode, onMapLocationSelected, onBoundsSelected }) {
  const map = useMap();

  const [startPoint, setStartPoint] = useState(null);
  const [rectangleBounds, setRectangleBounds] = useState(null);

  useEffect(() => {
    if (mapMode === "bounds") {
      map.dragging.disable();
    } else {
      map.dragging.enable();
    }

    setStartPoint(null);
    setRectangleBounds(null);

    return () => {
      map.dragging.enable();
    };
  }, [map, mapMode]);

  useMapEvents({
    click(event) {
      if (mapMode !== "nearby") {
        return;
      }

      onMapLocationSelected(event.latlng);
    },

    mousedown(event) {
      if (mapMode !== "bounds") {
        return;
      }

      setStartPoint(event.latlng);

      setRectangleBounds([event.latlng, event.latlng]);
    },

    mousemove(event) {
      if (mapMode !== "bounds" || !startPoint) {
        return;
      }

      setRectangleBounds([startPoint, event.latlng]);
    },

    mouseup(event) {
      if (mapMode !== "bounds" || !startPoint) {
        return;
      }

      const north = Math.max(startPoint.lat, event.latlng.lat);

      const south = Math.min(startPoint.lat, event.latlng.lat);

      const east = Math.max(startPoint.lng, event.latlng.lng);

      const west = Math.min(startPoint.lng, event.latlng.lng);

      const widthKm = calculateDistanceKm(north, west, north, east);

      const heightKm = calculateDistanceKm(south, west, north, west);

      if (widthKm > MAX_BOUNDS_SIZE_KM || heightKm > MAX_BOUNDS_SIZE_KM) {
        setRectangleBounds(null);
        setStartPoint(null);

        alert(
          `Selected area is too large. Maximum allowed size is ${MAX_BOUNDS_SIZE_KM} km × ${MAX_BOUNDS_SIZE_KM} km.`
        );

        return;
      }

      const bounds = {
        north,
        south,
        east,
        west,
      };

      setRectangleBounds([
        [south, west],
        [north, east],
      ]);

      setStartPoint(null);

      onBoundsSelected(bounds);
    },
  });

  if (!rectangleBounds) {
    return null;
  }

  return (
    <Rectangle
      bounds={rectangleBounds}
      pathOptions={{
        color: "#2563eb",
        weight: 2,
        fillOpacity: 0.15,
      }}
    />
  );
}

function MapView({
  destinations,
  mapMode,
  radius,
  onRadiusChange,
  onMapLocationSelected,
  onBoundsSelected,
}) {
  const defaultCenter = [23.8103, 90.4125];

  const results = Array.isArray(destinations) ? destinations : [];

  const radiusOptions = [1, 2, 3, 5, 10, 15, 20, 25];

  return (
    <div className="map-container">
      {mapMode === "nearby" && (
        <div className="map-radius-control">
          <label htmlFor="map-radius">Radius</label>

          <select
            id="map-radius"
            value={radius}
            onChange={(event) => onRadiusChange(Number(event.target.value))}
          >
            {radiusOptions.map((value) => (
              <option key={value} value={value}>
                {value} km
              </option>
            ))}
          </select>
        </div>
      )}

      <MapContainer center={defaultCenter} zoom={6} className="map">
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapInteraction
          mapMode={mapMode}
          onMapLocationSelected={onMapLocationSelected}
          onBoundsSelected={onBoundsSelected}
        />

        {results.map((destination) => (
          <Marker
            key={destination.id}
            position={[destination.latitude, destination.longitude]}
          >
            <Popup>
              <strong>{destination.city}</strong>

              <br />

              {destination.country}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default MapView;
