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
  onMapLocationSelected,
  onBoundsSelected,
}) {
  const defaultCenter = [23.8103, 90.4125];

  const results = Array.isArray(destinations) ? destinations : [];

  return (
    <div className="map-container">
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
