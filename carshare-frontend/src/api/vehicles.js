import { API_BASE_URL } from "../config";

export async function fetchVehicles(city, type, nextToken = null) {
  let query = [];

  if (city) {
    query.push(`city=${encodeURIComponent(city)}`);
  }

  if (type) {
    query.push(`type=${encodeURIComponent(type)}`);
  }

  if (nextToken) {
    query.push(`nextToken=${encodeURIComponent(nextToken)}`);
  }

  const queryString = query.length ? `?${query.join("&")}` : "";

  const response = await fetch(
    `${API_BASE_URL}/vehicles/search${queryString}`
  );

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`API Error: ${response.status} - ${text}`);
  }

  const data = await response.json();

  return {
    vehicles: data.vehicles || [],
    nextToken: data.nextToken || null
  };
}