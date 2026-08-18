import config from "../config/config";

async function request(endpoint, options = {}) {
  const response = await fetch(`${config.apiBaseUrl}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json();
}

export async function searchDestinations(query) {
  const params = new URLSearchParams({
    q: query,
  });

  return request(`/destinations/search?${params.toString()}`);
}

export async function autocompleteDestinations(query) {
  const params = new URLSearchParams({
    q: query,
  });

  return request(`/destinations/autocomplete?${params.toString()}`);
}

export async function getNearbyDestinations(latitude, longitude, radius) {
  const params = new URLSearchParams({
    lat: latitude,
    lon: longitude,
    radius,
  });

  return request(`/destinations/nearby?${params.toString()}`);
}

export async function getDestinationsWithinBounds(north, south, east, west) {
  const params = new URLSearchParams({
    north,
    south,
    east,
    west,
  });

  return request(`/destinations/within-bounds?${params.toString()}`);
}
