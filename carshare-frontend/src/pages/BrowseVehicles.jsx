import { useState } from "react";
import { fetchVehicles } from "../api/vehicles";
import VehicleCard from "../components/VehicleCard";
import Filters from "../components/Filters";

export default function BrowseVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async ({ city, type }) => {
    try {
      setLoading(true);
      const results = await fetchVehicles(city, type);
      setVehicles(results);
    }catch (error) {
        console.error("Fetch Error:", error);
        alert(error.message);
      }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>CarShare Vehicles</h1>

      <Filters onSearch={handleSearch} />

      {loading && <p>Loading...</p>}

      {!loading && vehicles.length === 0 && <p>No vehicles found</p>}

      {vehicles.map((vehicle) => (
        <VehicleCard key={vehicle.vehicleId} vehicle={vehicle} />
      ))}
    </div>
  );
}