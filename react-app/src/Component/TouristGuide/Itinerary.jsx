// Itinerary.jsx

import { itinerary } from "./data";

const Itinerary = () => {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "10px",
      padding: "20px",
      width: "300px"
    }}>
      <h2>Your Itinerary</h2>

      {itinerary.map((item, index) => (
        <div key={index} style={{marginBottom: "15px"}}>
          <strong>{item.place}</strong>
          <p>Date: {item.date}</p>
        </div>
      ))}

      <button style={{
        padding: "8px 15px",
        background: "#1e4db7",
        color: "white",
        border: "none",
        cursor: "pointer"
      }}>
        Manage Itinerary
      </button>
    </div>
  );
};

export default Itinerary;