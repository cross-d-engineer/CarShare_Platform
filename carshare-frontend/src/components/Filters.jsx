import { useState } from "react";

export default function Filters({ onSearch }) {
  const [city, setCity] = useState("");
  const [type, setType] = useState("");

  const handleSearch = () => {
    onSearch({ city, type });
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ marginRight: "10px" }}
      />

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        style={{ marginRight: "10px" }}
      >
        <option value="">Select Type</option>
        <option value="Sedan">Sedan</option>
        <option value="SUV">SUV</option>
        <option value="Truck">Truck</option>
      </select>

      <button onClick={handleSearch}>Search</button>
    </div>
  );
}