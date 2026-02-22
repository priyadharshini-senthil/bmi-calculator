// DestinationCard.jsx

const DestinationCard = ({ destination }) => {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "10px",
      padding: "15px",
      width: "220px",
      textAlign: "center"
    }}>
      <img
        src={destination.image}
        alt={destination.name}
        style={{
          width: "100%",
          height: "130px",
          objectFit: "cover",
          borderRadius: "8px"
        }}
      />
      <h3>{destination.name}</h3>
      <p>{destination.description}</p>
      <button style={{
        padding: "6px 12px",
        background: "#1e4db7",
        color: "white",
        border: "none",
        cursor: "pointer"
      }}>
        View Details
      </button>
    </div>
  );
};

export default DestinationCard;