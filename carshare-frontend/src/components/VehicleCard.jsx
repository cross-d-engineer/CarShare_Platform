export default function VehicleCard({ vehicle }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
      <h3>
        {vehicle.make} {vehicle.model} ({vehicle.year})
      </h3>
      <p>Type: {vehicle.vehicleType}</p>
      <p>City: {vehicle.city}</p>
      <p>Price: ${vehicle.pricePerDay}/day</p>
    </div>
  );
}